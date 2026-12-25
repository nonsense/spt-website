import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { SITE_URL, LAST_MODIFIED } from '../content/site.mjs';
import {
    COUNTRIES,
    HOME_LANGS,
    homeAlternatePaths,
    countrySupportedLangs,
    areaSupportedLangs,
    countryAlternatePaths,
    areaAlternatePaths,
} from '../content/countries.mjs';
import { renderHomePage } from '../templates/home.mjs';
import { renderCountryPage, renderAreaPage, renderDestinationPage } from '../templates/place.mjs';
import { renderStaticPage, STATIC_PAGE_SLUGS } from '../templates/static-pages.mjs';
import { DESTINATIONS, destinationAlternatePaths } from '../content/destinations.mjs';
import { GUIDES, guideAlternatePaths } from '../content/guides.mjs';
import { renderGuidePage } from '../templates/guides.mjs';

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
        const xLinks = Object.entries(entry.alternates).map(([code, href]) =>
            `    <xhtml:link rel="alternate" hreflang="${xmlEsc(code)}" href="${xmlEsc(SITE_URL + href)}" />`
        );
        xLinks.push(
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEsc(SITE_URL + entry.alternates.en)}" />`
        );
        return `  <url>
    <loc>${xmlEsc(loc)}</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <priority>${entry.priority}</priority>
${xLinks.join('\n')}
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
    return `# Allow standard search engines and AI search / grounding crawlers.
# Note: ensure Cloudflare's Managed robots.txt / AI Crawl Control does not override this file.
User-agent: Googlebot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: GoogleOther
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Applebot
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: *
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
        '/czechia /czech-republic/ 301',
        '/czechia/* /czech-republic/:splat 301',
        '/bg/czechia /bg/czech-republic/ 301',
        '/bg/czechia/* /bg/czech-republic/:splat 301',
        '/de/czechia /de/czech-republic/ 301',
        '/de/czechia/* /de/czech-republic/:splat 301',
        '/cs/czechia /cs/czech-republic/ 301',
        '/cs/czechia/* /cs/czech-republic/:splat 301',
    ].join('\n') + '\n';
}

export async function generateSite({ root, dist }) {
    const writes = [];
    const sitemapEntries = [];

    function addRouteGroup({ alternates, priority, render }) {
        for (const [lang, urlPath] of Object.entries(alternates)) {
            writes.push(writeRouteHtml(dist, urlPath, render(lang)));
            sitemapEntries.push({ loc: urlPath, alternates, priority });
        }
    }

    // 1. Homepage (EN, BG, DE)
    addRouteGroup({
        alternates: homeAlternatePaths(),
        priority: '1.0',
        render: (lang) => renderHomePage(lang),
    });

    // 2. Core static pages (EN + BG + DE)
    for (const slug of STATIC_PAGE_SLUGS) {
        addRouteGroup({
            alternates: { en: `/${slug}/`, bg: `/bg/${slug}/`, de: `/de/${slug}/` },
            priority: slug === 'android' || slug === 'data-sources' ? '0.8' : '0.6',
            render: (lang) => renderStaticPage(root, slug, lang),
        });
    }

    // 3. Country & Area pages (EN + BG + native European languages: DE, FR, IT, NO, FI, ET, DA, SV)
    for (const country of COUNTRIES) {
        addRouteGroup({
            alternates: countryAlternatePaths(country),
            priority: country.tier === 1 ? '0.9' : '0.8',
            render: (lang) => renderCountryPage(country, lang),
        });

        for (const area of country.areas) {
            addRouteGroup({
                alternates: areaAlternatePaths(country, area),
                priority: area.tier === 1 ? '0.9' : '0.7',
                render: (lang) => renderAreaPage(country, area, lang),
            });
        }
    }

    // 4. Destination spotlight pages (e.g., Mayrhofen & Zillertal)
    const countryBySlug = new Map(COUNTRIES.map(c => [c.slug, c]));
    for (const dest of DESTINATIONS) {
        const country = countryBySlug.get(dest.countrySlug);
        const parentArea = country.areas.find(a => a.slug === dest.parentAreaSlug);
        addRouteGroup({
            alternates: destinationAlternatePaths(dest),
            priority: '0.8',
            render: (lang) => renderDestinationPage(country, parentArea, dest, lang),
        });
    }

    // 5. Evergreen guide & comparison pages (EN, BG, DE)
    for (const guide of Object.values(GUIDES)) {
        addRouteGroup({
            alternates: guideAlternatePaths(guide.slug),
            priority: guide.priority || '0.8',
            render: (lang) => renderGuidePage(guide.slug, lang),
        });
    }

    await Promise.all(writes);
    await writeFile(path.join(dist, 'sitemap.xml'), buildSitemapXml(sitemapEntries), 'utf8');
    await writeFile(path.join(dist, 'robots.txt'), buildRobotsTxt(), 'utf8');
    await writeFile(path.join(dist, '_redirects'), buildRedirects(), 'utf8');

    return {
        pagesGenerated: sitemapEntries.length,
        countriesCount: COUNTRIES.length,
        languagesCount: new Set([...HOME_LANGS, ...COUNTRIES.flatMap(c => [
            ...countrySupportedLangs(c),
            ...c.areas.flatMap(a => areaSupportedLangs(c, a)),
        ])]).size,
    };
}
