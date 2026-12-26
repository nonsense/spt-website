import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import {
    COUNTRIES,
    TOTAL_COUNTRIES,
    TOTAL_AREAS,
    countryAlternatePaths,
    areaAlternatePaths,
    localizedCountryName,
} from '../content/countries.mjs';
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

const KNOWN_LANG_PREFIXES = new Set(['bg', 'de', 'fr', 'it', 'no', 'fi', 'et', 'da', 'sv', 'nl', 'lt', 'cs', 'ro', 'hr', 'pt', 'el']);

function expectedLangFromRel(rel) {
    const firstSeg = rel.split('/').filter(Boolean)[0];
    return KNOWN_LANG_PREFIXES.has(firstSeg) ? firstSeg : 'en';
}

test('site build covers all 20 countries, 81 areas and 17 languages with reciprocal hreflang and clean SEO', () => {
    assert.equal(TOTAL_COUNTRIES, 20);
    assert.equal(TOTAL_AREAS, 81);

    execFileSync(process.execPath, ['scripts/build-pages.mjs'], { cwd: root, stdio: 'pipe' });

    // Every country and area page exists in every declared language
    for (const country of COUNTRIES) {
        for (const urlPath of Object.values(countryAlternatePaths(country))) {
            assert.ok(urlPathToFile(urlPath), `Missing generated country page: ${urlPath}`);
        }
        for (const area of country.areas) {
            for (const urlPath of Object.values(areaAlternatePaths(country, area))) {
                assert.ok(urlPathToFile(urlPath), `Missing generated area page: ${urlPath}`);
            }
        }
    }

    const htmlFiles = walkHtmlFiles(dist);
    // 98 routes * 3 full languages (EN, BG, DE) = 294 + 26 native European pages (FR, IT, NO, FI, ET, DA, SV, NL, LT, CS, RO, HR, PT, EL) = 320
    assert.equal(htmlFiles.length, 320, `Expected 320 HTML pages, found ${htmlFiles.length}`);

    const seenTitles = new Map();
    const seenDescriptions = new Map();
    const hreflangByUrl = new Map();
    const idsByFile = new Map();

    function getIds(filePath) {
        if (!idsByFile.has(filePath)) {
            const content = fs.readFileSync(filePath, 'utf8');
            idsByFile.set(filePath, new Set([...content.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])));
        }
        return idsByFile.get(filePath);
    }

    for (const file of htmlFiles) {
        const rel = '/' + path.relative(dist, file).replace(/\\/g, '/');
        const html = fs.readFileSync(file, 'utf8');
        const expectedLang = expectedLangFromRel(rel);

        assert.match(html, new RegExp(`<html lang="${expectedLang}">`), `Wrong <html lang> on ${rel}`);
        assert.ok(!html.includes('undefined') && !html.includes('&amp;amp;'), `Suspicious artifact in ${rel}`);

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

        const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)">/);
        assert.ok(canonicalMatch && canonicalMatch[1].startsWith(SITE_URL + '/'), `Missing canonical on ${rel}`);
        const canonicalPath = canonicalMatch[1].replace(SITE_URL, '');

        const alternates = new Map();
        for (const m of html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)) {
            const [, code, href] = m;
            const targetPath = href.replace(SITE_URL, '');
            assert.ok(urlPathToFile(targetPath), `Broken hreflang target ${targetPath} on ${rel}`);
            alternates.set(code, targetPath);
        }
        assert.ok(
            alternates.has('en') && alternates.has('bg') && alternates.has('de') && alternates.has('x-default'),
            `Missing base EN/BG/DE hreflang on ${rel}`
        );
        assert.equal(alternates.get(expectedLang), canonicalPath, `Self hreflang mismatch on ${rel}`);
        hreflangByUrl.set(canonicalPath, { lang: expectedLang, alternates });

        const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
        assert.ok(ldMatches.length >= 1, `Missing JSON-LD on ${rel}`);
        for (const m of ldMatches) {
            assert.doesNotThrow(() => JSON.parse(m[1]), `Invalid JSON-LD on ${rel}`);
        }

        if (expectedLang === 'bg') {
            assert.match(title, /[А-Яа-я]/, `Bulgarian title lacks Cyrillic on ${rel}: ${title}`);
            const h1Match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
            assert.ok(h1Match && /[А-Яа-я]/.test(h1Match[1]), `Bulgarian H1 lacks Cyrillic on ${rel}`);
        }

        // Verify all internal href/src/srcset paths and #hash targets resolve
        for (const m of html.matchAll(/(?:href|src|srcset)="(\/[^"]*)"/g)) {
            const ref = m[1];
            const targetFile = urlPathToFile(ref);
            assert.ok(targetFile, `Broken internal reference "${ref}" in ${rel}`);
            if (ref.includes('#')) {
                const hash = ref.split('#')[1];
                assert.ok(getIds(targetFile).has(hash), `Broken hash #${hash} in "${ref}" on ${rel}`);
            }
        }
    }

    // Strict reciprocal hreflang verification across all 237 pages
    for (const [urlPath, info] of hreflangByUrl.entries()) {
        for (const [code, targetPath] of info.alternates.entries()) {
            if (code === 'x-default') continue;
            const peer = hreflangByUrl.get(targetPath);
            assert.ok(peer, `hreflang peer missing for ${urlPath} -> ${targetPath}`);
            assert.equal(
                peer.alternates.get(info.lang),
                urlPath,
                `Non-reciprocal hreflang: ${urlPath} (${info.lang}) points to ${targetPath} (${code}), which does not link back`
            );
        }
    }
});

test('flagship native-language landing pages contain real local transit keywords and city screenshots', () => {
    const checks = [
        ['bg/bulgaria/sofia/index.html', /Градски транспорт София/, /screen1\.webp/],
        ['bg/bulgaria/stara-zagora/index.html', /Градски транспорт Стара Загора/, /stara-zagora-map\.webp/],
        ['bg/bulgaria/blagoevgrad/index.html', /Градски транспорт Благоевград/, /blagoevgrad-map\.webp/],
        ['bg/bulgaria/pleven/index.html', /Градски транспорт Плевен/, /pleven-map\.webp/],
        ['bg/bulgaria/yambol/index.html', /Градски транспорт Ямбол/, /yambol-map\.webp/],
        ['de/index.html', /ÖPNV/, /berlin-alexanderplatz\.webp/],
        ['de/germany/berlin/index.html', /ÖPNV Berlin/, /VBB/],
        ['de/austria/vienna/index.html', /Wiener Linien/, /vienna-stephansplatz\.webp/],
        ['de/switzerland/zurich/index.html', /ÖV.*Zürich/, /zurich-map\.webp/],
        ['fr/switzerland/geneva/index.html', /Transports publics.*Genève/, /geneva-map\.webp/],
        ['fr/luxembourg/index.html', /Transports publics.*Luxembourg/, /luxembourg-map\.webp/],
        ['it/switzerland/ticino/index.html', /Trasporto pubblico.*Ticino/, /TILO/],
        ['no/norway/index.html', /Kollektivtransport.*Norge/, /oslo-metro\.webp/],
        ['fi/finland/index.html', /Julkinen liikenne.*Suom/, /helsinki-metro\.webp/],
        ['et/estonia/index.html', /Ühistransport.*Eesti/, /tallinn-live-map\.webp/],
        ['da/denmark/index.html', /Offentlig transport.*Danmark/, /copenhagen-map\.webp/],
        ['sv/sweden/index.html', /Kollektivtrafik.*Sverige/, /stockholm-map\.webp/],
        ['austria/mayrhofen-zillertal/index.html', /Mayrhofen &amp; Zillertal/, /mayrhofen-zillertal\.webp/],
        ['de/austria/mayrhofen-zillertal/index.html', /Zillertalbahn/, /mayrhofen-zillertal\.webp/],
        ['bg/austria/mayrhofen-zillertal/index.html', /Майрхофен и Цилертал/, /mayrhofen-zillertal\.webp/],
        ['de/android/index.html', /SPT für Android/, /F-Droid/],
        ['de/data-sources/index.html', /Datenquellen/, /Mobilitätsverbünde/],
        ['de/support/index.html', /SPT Hilfe/, /Häufige Fragen/],
        ['de/privacy/index.html', /Datenschutzerklärung/, /Standort/],
        ['de/bulgaria/sofia/index.html', /ÖPNV in Sofia/, /screen1\.webp/],
        ['de/united-kingdom/london/index.html', /ÖPNV in London/, /london-buses\.webp/],
        ['de/norway/index.html', /Öffentlicher Verkehr in Norwegen/, /oslo-metro\.webp/],
        ['de/finland/index.html', /Öffentlicher Verkehr in Finnland/, /helsinki-metro\.webp/],
        ['liechtenstein/index.html', /Liechtenstein Public Transport/, /liechtenstein-map\.webp/],
        ['de/liechtenstein/index.html', /LIEmobil/, /liechtenstein-map\.webp/],
        ['netherlands/index.html', /Netherlands Public Transport/, /amsterdam-centraal\.webp/],
        ['bg/netherlands/index.html', /Обществен транспорт в Нидерландия/, /amsterdam-centraal\.webp/],
        ['de/netherlands/index.html', /Öffentlicher Verkehr in den Niederlanden/, /amsterdam-centraal\.webp/],
        ['nl/netherlands/index.html', /Openbaar vervoer in Nederland/, /amsterdam-centraal\.webp/],
        ['lithuania/index.html', /Lithuania Public Transport/, /vilnius-map\.webp/],
        ['bg/lithuania/index.html', /Обществен транспорт в Литва/, /vilnius-map\.webp/],
        ['de/lithuania/index.html', /Öffentlicher Verkehr in Litauen/, /vilnius-map\.webp/],
        ['lt/lithuania/index.html', /Viešasis transportas Lietuvoje/, /vilnius-map\.webp/],
        ['czech-republic/prague/index.html', /Prague/, /prague-map\.webp/],
        ['cs/czech-republic/prague/index.html', /MHD Praha/, /prague-map\.webp/],
        ['romania/bucharest/index.html', /Bucharest/, /bucharest-map\.webp/],
        ['ro/romania/bucharest/index.html', /Transport public.*București/, /bucharest-map\.webp/],
        ['croatia/zagreb/index.html', /Zagreb/, /zagreb-map\.webp/],
        ['hr/croatia/zagreb/index.html', /ZET Zagreb/, /zagreb-map\.webp/],
        ['portugal/lisbon/index.html', /Lisbon/, /lisbon-map\.webp/],
        ['pt/portugal/lisbon/index.html', /Transportes públicos.*Lisboa/, /lisbon-map\.webp/],
        ['cyprus/index.html', /Cyprus Public Transport/, /cyprus-map\.webp/],
        ['bg/cyprus/index.html', /Обществен транспорт в Кипър/, /cyprus-map\.webp/],
        ['de/cyprus/index.html', /Öffentlicher Verkehr auf Zypern/, /cyprus-map\.webp/],
        ['el/cyprus/index.html', /Δημόσιες συγκοινωνίες.*Κύπρο/, /cyprus-map\.webp/],
    ];
    for (const [rel, keywordRe, shotRe] of checks) {
        const html = fs.readFileSync(path.join(dist, rel), 'utf8');
        assert.match(html, keywordRe, `Keyword check failed on ${rel}`);
        assert.match(html, shotRe, `Screenshot check failed on ${rel}`);
    }
});

test('sitemap.xml, robots.txt and _redirects are valid and complete', () => {
    const robots = fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8');
    assert.match(robots, new RegExp(`Sitemap: ${SITE_URL}/sitemap\\.xml`));
    for (const bot of ['Googlebot', 'Google-Extended', 'GoogleOther', 'OAI-SearchBot', 'GPTBot', 'ClaudeBot', 'PerplexityBot', 'Applebot-Extended']) {
        assert.match(robots, new RegExp(`User-agent: ${bot}\\nAllow: /`), `robots.txt should explicitly allow ${bot}`);
    }

    const redirects = fs.readFileSync(path.join(dist, '_redirects'), 'utf8');
    assert.match(redirects, /\/privacy\.html \/privacy\/ 301/);

    const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
    assert.equal(locs.length, 320);
    for (const loc of locs) {
        assert.ok(loc.startsWith(SITE_URL + '/'));
        const urlPath = loc.replace(SITE_URL, '');
        assert.ok(urlPathToFile(urlPath), `Sitemap URL does not resolve in dist/: ${loc}`);
    }
});

test('enriched JSON-LD, homepage matrix/FAQ, support FAQPage, and offline/compare guides are present', () => {
    function extractSchemas(rel) {
        const html = fs.readFileSync(path.join(dist, rel), 'utf8');
        return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
            .map(m => JSON.parse(m[1]));
    }

    for (const rel of ['index.html', 'bg/index.html', 'de/index.html']) {
        const html = fs.readFileSync(path.join(dist, rel), 'utf8');
        const schemas = extractSchemas(rel);
        const types = new Set(schemas.map(s => s['@type']));
        assert.ok(types.has('Organization'), `Missing Organization JSON-LD on ${rel}`);
        assert.ok(types.has('WebSite'), `Missing WebSite JSON-LD on ${rel}`);
        assert.ok(types.has('MobileApplication'), `Missing MobileApplication JSON-LD on ${rel}`);
        assert.ok(types.has('FAQPage'), `Missing FAQPage JSON-LD on ${rel}`);

        const app = schemas.find(s => s['@type'] === 'MobileApplication');
        assert.equal(app['@id'], `${SITE_URL}/#app`);
        assert.equal(app.isAccessibleForFree, true);
        assert.ok(Array.isArray(app.alternateName) && app.alternateName.includes('SPT — Sofia Public Transport'));
        assert.ok(Array.isArray(app.screenshot) && app.screenshot.length >= 3);
        assert.ok(Array.isArray(app.featureList) && app.featureList.length >= 4);

        assert.match(html, /<table>[\s\S]*?<tbody>/, `Missing 20-country HTML matrix table on ${rel}`);
        assert.match(html, /offline-europe\//, `Missing link to offline-europe guide on ${rel}`);
        assert.match(html, /compare\//, `Missing link to compare guide on ${rel}`);
        assert.match(html, /href="\/assets\/styles\.css\?v=[0-9a-f]{8}"/, `Missing cache-busted styles.css URL on ${rel}`);
        assert.match(html, /src="\/assets\/site\.js\?v=[0-9a-f]{8}"/, `Missing cache-busted site.js URL on ${rel}`);
    }

    for (const rel of ['support/index.html', 'bg/support/index.html', 'de/support/index.html']) {
        const schemas = extractSchemas(rel);
        const faq = schemas.find(s => s['@type'] === 'FAQPage');
        assert.ok(faq && faq.mainEntity.length >= 6, `Missing parsed FAQPage JSON-LD on ${rel}`);
    }

    for (const rel of ['android/index.html', 'bg/android/index.html', 'de/android/index.html']) {
        const schemas = extractSchemas(rel);
        const app = schemas.find(s => s['@type'] === 'MobileApplication');
        assert.ok(app && app.operatingSystem.includes('Android'), `Missing Android MobileApplication JSON-LD on ${rel}`);
        assert.ok(app.softwareVersion, `Missing softwareVersion on ${rel}`);
    }

    for (const rel of ['data-sources/index.html', 'bg/data-sources/index.html', 'de/data-sources/index.html']) {
        const schemas = extractSchemas(rel);
        const dataset = schemas.find(s => s['@type'] === 'Dataset');
        assert.ok(dataset, `Missing Dataset JSON-LD on ${rel}`);
        assert.ok(dataset.license, `Missing Dataset license on ${rel}`);
        assert.equal(dataset.license['@type'], 'CreativeWork', `Dataset license should be CreativeWork on ${rel}`);
        assert.ok(typeof dataset.license.name === 'string' && dataset.license.name.length > 0, `Missing Dataset license name on ${rel}`);
        assert.ok(typeof dataset.license.url === 'string' && dataset.license.url.startsWith(`${SITE_URL}/`), `Invalid Dataset license URL on ${rel}`);
    }

    for (const rel of [
        'offline-europe/index.html',
        'bg/offline-europe/index.html',
        'de/offline-europe/index.html',
        'compare/index.html',
        'bg/compare/index.html',
        'de/compare/index.html',
    ]) {
        const html = fs.readFileSync(path.join(dist, rel), 'utf8');
        const schemas = extractSchemas(rel);
        const types = new Set(schemas.map(s => s['@type']));
        assert.ok(types.has('MobileApplication') && types.has('FAQPage') && types.has('BreadcrumbList'), `Incomplete JSON-LD on ${rel}`);
        assert.match(html, /<table/, `Missing structured HTML table on ${rel}`);
        if (rel.endsWith('compare/index.html')) {
            assert.match(html, /london-tube\.webp/, `Compare page should use current London screenshot on ${rel}`);
            assert.match(html, /lisbon-map\.webp/, `Compare page should use current Lisbon screenshot on ${rel}`);
            assert.doesNotMatch(html, /\/screen1\.(png|webp)|london-buses\.(jpg|webp)/, `Compare page should not use outdated screenshots on ${rel}`);
        }
    }
});

test('homepage spotlight cards consistently use localized country names as titles', () => {
    for (const [rel, lang] of [['index.html', 'en'], ['bg/index.html', 'bg'], ['de/index.html', 'de']]) {
        const html = fs.readFileSync(path.join(dist, rel), 'utf8');
        const validCountryNames = new Set(COUNTRIES.map(c => localizedCountryName(c, lang)));
        const spotlightSection = html.match(/<section class="spotlight"[\s\S]*?<\/section>/);
        assert.ok(spotlightSection, `Missing spotlight section in ${rel}`);
        const cardTitles = [...spotlightSection[0].matchAll(/<a class="place-card"[\s\S]*?<h3>([^<]+)<\/h3>/g)].map(m => m[1]);
        assert.ok(cardTitles.length >= 12, `Expected spotlight cards in ${rel}, got ${cardTitles.length}`);
        for (const title of cardTitles) {
            assert.ok(validCountryNames.has(title), `Spotlight title "${title}" in ${rel} is not a country name`);
        }
    }
});
