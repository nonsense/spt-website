import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { COUNTRIES, TOTAL_COUNTRIES, TOTAL_AREAS, countryPath, areaPath } from '../content/countries.mjs';
import { SITE_URL } from '../content/site.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = path.join(root, 'dist');

function walkHtmlFiles(dir, out = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
            walkHtmlFiles(full, out);
        } else if (entry.name.endsWith('.html')) {
            out.push(full);
        }
    }
    return out;
}

function urlPathToFile(urlPath) {
    const clean = urlPath.split('#')[0].split('?')[0];
    if (clean === '/') return path.join(dist, 'index.html');
    const rel = clean.replace(/^\/+/, '');
    const asFile = path.join(dist, rel);
    if (fs.existsSync(asFile) && fs.statSync(asFile).isFile()) return asFile;
    const asIndex = path.join(dist, rel, 'index.html');
    if (fs.existsSync(asIndex) && fs.statSync(asIndex).isFile()) return asIndex;
    return null;
}

test('site build covers all 13 countries and 74 areas in EN and BG with full SEO metadata', () => {
    assert.equal(TOTAL_COUNTRIES, 13);
    assert.equal(TOTAL_AREAS, 74);

    execFileSync(process.execPath, ['scripts/build-pages.mjs'], { cwd: root, stdio: 'pipe' });

    // Every country and area page exists in both EN and BG
    for (const country of COUNTRIES) {
        for (const lang of ['en', 'bg']) {
            const cPath = countryPath(country, lang);
            assert.ok(urlPathToFile(cPath), `Missing generated country page: ${cPath}`);
            for (const area of country.areas) {
                const aPath = areaPath(country, area, lang);
                assert.ok(urlPathToFile(aPath), `Missing generated area page: ${aPath}`);
            }
        }
    }

    const htmlFiles = walkHtmlFiles(dist);
    // 1 home + 4 static + 13 countries + 66 sub-areas = 84 pages * 2 languages = 168 HTML files
    assert.equal(htmlFiles.length, 168, `Expected 168 HTML pages, found ${htmlFiles.length}`);

    const seenTitles = new Map();
    const seenDescriptions = new Map();

    for (const file of htmlFiles) {
        const rel = '/' + path.relative(dist, file).replace(/\\/g, '/');
        const html = fs.readFileSync(file, 'utf8');
        const isBg = rel.startsWith('/bg/');

        // Correct <html lang>
        assert.match(html, isBg ? /<html lang="bg">/ : /<html lang="en">/, `Wrong lang on ${rel}`);

        // Unique <title> and <meta name="description">
        const titleMatch = html.match(/<title>([^<]+)<\/title>/);
        assert.ok(titleMatch, `Missing <title> on ${rel}`);
        const title = titleMatch[1].trim();
        assert.ok(!seenTitles.has(title), `Duplicate <title> "${title}" on ${rel} and ${seenTitles.get(title)}`);
        seenTitles.set(title, rel);

        const descMatch = html.match(/<meta name="description" content="([^"]+)">/);
        assert.ok(descMatch, `Missing meta description on ${rel}`);
        const desc = descMatch[1].trim();
        assert.ok(desc.length >= 80 && desc.length <= 220, `Meta description length (${desc.length}) out of range on ${rel}`);
        assert.match(desc, /[.!]$/, `Meta description should end with sentence punctuation on ${rel}: "${desc}"`);
        assert.ok(!seenDescriptions.has(desc), `Duplicate meta description on ${rel} and ${seenDescriptions.get(desc)}`);
        seenDescriptions.set(desc, rel);

        // Canonical & hreflang tags
        const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)">/);
        assert.ok(canonicalMatch && canonicalMatch[1].startsWith(SITE_URL + '/'), `Missing canonical on ${rel}`);
        for (const hreflang of ['en', 'bg', 'x-default']) {
            const hlMatch = html.match(new RegExp(`<link rel="alternate" hreflang="${hreflang}" href="([^"]+)">`));
            assert.ok(hlMatch, `Missing hreflang="${hreflang}" on ${rel}`);
            const targetPath = hlMatch[1].replace(SITE_URL, '');
            assert.ok(urlPathToFile(targetPath), `Broken hreflang target ${targetPath} on ${rel}`);
        }

        // Valid JSON-LD blocks
        const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
        assert.ok(ldMatches.length >= 1, `Missing JSON-LD on ${rel}`);
        for (const m of ldMatches) {
            assert.doesNotThrow(() => JSON.parse(m[1]), `Invalid JSON-LD on ${rel}`);
        }

        // Bulgarian pages must contain Cyrillic in title and H1
        if (isBg) {
            assert.match(title, /[А-Яа-я]/, `Bulgarian title lacks Cyrillic on ${rel}: ${title}`);
            const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
            assert.ok(h1Match && /[А-Яа-я]/.test(h1Match[1]), `Bulgarian H1 lacks Cyrillic on ${rel}`);
        }

        // All root-relative internal links & images resolve in dist/
        const refs = [
            ...[...html.matchAll(/(?:href|src|srcset)="(\/[^"]*)"/g)].map(m => m[1]),
        ];
        for (const ref of refs) {
            assert.ok(urlPathToFile(ref), `Broken internal reference "${ref}" in ${rel}`);
        }
    }
});

test('Sofia Bulgarian landing page targets градски транспорт София in Cyrillic', () => {
    const sofiaBg = fs.readFileSync(path.join(dist, 'bg/bulgaria/sofia/index.html'), 'utf8');
    assert.match(sofiaBg, /<title>[^<]*Градски транспорт София[^<]*<\/title>/);
    assert.match(sofiaBg, /<h1[^>]*>[^<]*Градски транспорт София[^<]*<\/h1>/);
    assert.match(sofiaBg, /градски транспорт София/);
    assert.match(sofiaBg, /Център за градска мобилност|ЦГМ/);
    assert.match(sofiaBg, /screen1\.webp/);
});

test('sitemap.xml, robots.txt and _redirects are valid and complete', () => {
    const robots = fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8');
    assert.match(robots, new RegExp(`Sitemap: ${SITE_URL}/sitemap\\.xml`));

    const redirects = fs.readFileSync(path.join(dist, '_redirects'), 'utf8');
    assert.match(redirects, /\/privacy\.html \/privacy\/ 301/);

    const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    assert.equal(locs.length, 168);
    for (const loc of locs) {
        assert.ok(loc.startsWith(SITE_URL + '/'));
        const urlPath = loc.replace(SITE_URL, '');
        assert.ok(urlPathToFile(urlPath), `Sitemap URL does not resolve in dist/: ${loc}`);
    }
});
