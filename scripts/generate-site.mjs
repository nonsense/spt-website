import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { SITE_URL, LAST_MODIFIED } from '../content/site.mjs';
import { COUNTRIES, countryPath, areaPath } from '../content/countries.mjs';
import { renderHomePage } from '../templates/home.mjs';
import { renderCountryPage, renderAreaPage } from '../templates/place.mjs';
import { renderStaticPage, STATIC_PAGE_SLUGS } from '../templates/static-pages.mjs';

async function writeRouteHtml(dist, urlPath, html) {
    const cleanRel = urlPath.replace(/^\/+/, '');
    const outDir = cleanRel ? path.join(dist, cleanRel) : dist;
    await mkdir(outDir, { recursive: true });
    await writeFile(path.join(outDir, 'index.html'), html, 'utf8');
}

function xmlEsc(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function buildSitemapXml(entries) {
    const urls = entries.map(entry => {
        const loc = `${SITE_URL}${entry.loc}`;
        const enUrl = `${SITE_URL}${entry.alternates.en}`;
        const bgUrl = `${SITE_URL}${entry.alternates.bg}`;
        return `  <url>
    <loc>${xmlEsc(loc)}</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <priority>${entry.priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${xmlEsc(enUrl)}" />
    <xhtml:link rel="alternate" hreflang="bg" href="${xmlEsc(bgUrl)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEsc(enUrl)}" />
  </url>`;
    }).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

function buildRobotsTxt() {
    return `User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

function buildRedirects() {
    return [
        '/index.html / 301',
        '/android.html /android/ 301',
        '/data-sources.html /data-sources/ 301',
        '/support.html /support/ 301',
        '/privacy.html /privacy/ 301',
    ].join('\n') + '\n';
}

export async function generateSite({ root, dist }) {
    const writes = [];
    const sitemapEntries = [];

    function addBilingualPage({ enPath, bgPath, priority, renderEn, renderBg }) {
        const alternates = { en: enPath, bg: bgPath };
        writes.push(writeRouteHtml(dist, enPath, renderEn()));
        writes.push(writeRouteHtml(dist, bgPath, renderBg()));
        sitemapEntries.push({ loc: enPath, alternates, priority });
        sitemapEntries.push({ loc: bgPath, alternates, priority });
    }

    // 1. Homepage (EN + BG)
    addBilingualPage({
        enPath: '/',
        bgPath: '/bg/',
        priority: '1.0',
        renderEn: () => renderHomePage('en'),
        renderBg: () => renderHomePage('bg'),
    });

    // 2. Core static pages (android, data-sources, support, privacy)
    for (const slug of STATIC_PAGE_SLUGS) {
        addBilingualPage({
            enPath: `/${slug}/`,
            bgPath: `/bg/${slug}/`,
            priority: slug === 'android' || slug === 'data-sources' ? '0.8' : '0.6',
            renderEn: () => renderStaticPage(root, slug, 'en'),
            renderBg: () => renderStaticPage(root, slug, 'bg'),
        });
    }

    // 3. Country & Area pages (13 countries, 74 areas -> 79 distinct paths per language)
    for (const country of COUNTRIES) {
        addBilingualPage({
            enPath: countryPath(country, 'en'),
            bgPath: countryPath(country, 'bg'),
            priority: country.tier === 1 ? '0.9' : '0.8',
            renderEn: () => renderCountryPage(country, 'en'),
            renderBg: () => renderCountryPage(country, 'bg'),
        });

        for (const area of country.areas) {
            addBilingualPage({
                enPath: areaPath(country, area, 'en'),
                bgPath: areaPath(country, area, 'bg'),
                priority: area.tier === 1 ? '0.9' : '0.7',
                renderEn: () => renderAreaPage(country, area, 'en'),
                renderBg: () => renderAreaPage(country, area, 'bg'),
            });
        }
    }

    await Promise.all(writes);
    await writeFile(path.join(dist, 'sitemap.xml'), buildSitemapXml(sitemapEntries), 'utf8');
    await writeFile(path.join(dist, 'robots.txt'), buildRobotsTxt(), 'utf8');
    await writeFile(path.join(dist, '_redirects'), buildRedirects(), 'utf8');

    return {
        pagesGenerated: sitemapEntries.length,
        countriesCount: COUNTRIES.length,
    };
}
