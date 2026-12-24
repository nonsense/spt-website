import { cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = fileURLToPath(new URL('../dist/', import.meta.url));

const deployableExtensions = new Set([
  '.css',
  '.gif',
  '.html',
  '.ico',
  '.jpg',
  '.jpeg',
  '.js',
  '.json',
  '.png',
  '.svg',
  '.txt',
  '.webmanifest',
  '.webp',
  '.xml',
]);
const deployableSpecialFiles = new Set(['_headers', '_redirects']);
const deployableSubdirs = new Set(['assets', 'screenshots']);
const generatorPath = join(root, 'scripts/generate-site.mjs');
const hasGenerator = existsSync(generatorPath);
const generatedRootPages = new Set([
  'index.html',
  'android.html',
  'data-sources.html',
  'support.html',
  'privacy.html',
]);

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });

// Deploy only tracked website assets from top-level and explicit static asset
// directories (assets/, screenshots/). Never upload local JSON, englang
// metadata, credentials, scripts, tests, content sources or the separately
// managed data/ tree.
const entries = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' })
  .split('\0')
  .filter(Boolean);

const assetsToCopy = entries.filter(name => {
  if (['package.json', 'package-lock.json', 'englang.json'].includes(name)) return false;
  if (hasGenerator && generatedRootPages.has(name)) return false;
  if (name.includes('/')) {
    const topDir = name.split('/')[0];
    if (!deployableSubdirs.has(topDir)) return false;
    return deployableExtensions.has(extname(name).toLowerCase());
  }
  return deployableSpecialFiles.has(name) || deployableExtensions.has(extname(name).toLowerCase());
});

await Promise.all(assetsToCopy.map(async name => {
  const dest = join(dist, name);
  await mkdir(dirname(dest), { recursive: true });
  await cp(join(root, name), dest);
}));

if (hasGenerator) {
  const { generateSite } = await import(pathToFileURL(generatorPath).href);
  const summary = await generateSite({ root, dist });
  console.log(`Built Cloudflare Pages assets in dist/ (${summary.pagesGenerated} HTML pages across ${summary.countriesCount} countries)`);
} else {
  console.log('Built Cloudflare Pages assets in dist/');
}
