import fs from 'node:fs';
import path from 'node:path';
import { UI, SITE_URL, LAST_MODIFIED } from '../content/site.mjs';
import { COUNTRIES } from '../content/countries.mjs';
import { DE_STATIC_PAGES } from '../content/locales/de-static.mjs';
import {
    renderPage,
    renderBreadcrumbs,
    breadcrumbJsonLd,
    organizationJsonLd,
    softwareAppJsonLd,
    faqJsonLd,
} from './layout.mjs';

const STATIC_PAGE_META = {
    android: {
        sourceFile: 'android.html',
        navKey: 'android',
        en: {
            title: 'SPT for Android — Google Play, F-Droid & Signed APK | SPT',
            description: 'Download SPT (Simple Public Transit) for Android via Google Play testing, our F-Droid repository, or direct signed FOSS APK. Zero ads, zero tracking.',
            breadcrumb: 'Android',
        },
        bg: {
            title: 'SPT за Android — Google Play, F-Droid и подписан APK | SPT',
            description: 'Изтеглете SPT за Android чрез затвореното тестване в Google Play, нашето F-Droid хранилище или директно подписания FOSS APK. Без реклами и проследяване.',
            breadcrumb: 'Android',
        },
    },
    'data-sources': {
        sourceFile: 'data-sources.html',
        navKey: 'data-sources',
        en: {
            title: 'Transit Data Sources & Live Feeds (20 Countries) — SPT',
            description: 'Where SPT gets its timetables, route maps and live vehicle feeds across all 20 supported European countries, including open-data licences and attributions.',
            breadcrumb: 'Data Sources',
        },
        bg: {
            title: 'Източници на транспортни данни и информация на живо (20 държави) — SPT',
            description: 'Откъде SPT получава разписанията, трасетата и данните на живо за всички 20 поддържани европейски държави, включително лицензите за отворени данни.',
            breadcrumb: 'Източници на данни',
        },
    },
    support: {
        sourceFile: 'support.html',
        navKey: 'support',
        en: {
            title: 'Support & FAQ — SPT Simple Public Transit',
            description: 'Help, frequently asked questions and contact information for SPT on iOS and Android: live data, offline timetables, switching areas and reporting issues.',
            breadcrumb: 'Support',
        },
        bg: {
            title: 'Поддръжка и често задавани въпроси — SPT',
            description: 'Помощ, често задавани въпроси и контакт за SPT за iOS и Android: данни на живо, офлайн разписания, избор на град и докладване на проблеми.',
            breadcrumb: 'Поддръжка',
        },
    },
    privacy: {
        sourceFile: 'privacy.html',
        navKey: 'privacy',
        en: {
            title: 'Privacy Policy — SPT Simple Public Transit',
            description: 'SPT collects no personal data, uses no ads, analytics or tracking SDKs, and processes location only on your device while you use the app.',
            breadcrumb: 'Privacy Policy',
        },
        bg: {
            title: 'Политика за поверителност — SPT',
            description: 'SPT не събира лични данни, няма реклами, аналитика или проследяване и обработва локацията само на устройството ви, докато ползвате приложението.',
            breadcrumb: 'Политика за поверителност',
        },
    },
};

function extractLangBlock(html, lang) {
    const startRegex = lang === 'en'
        ? /<div\s+lang="en"\s+class="lang-content(?:\s+show)?">/
        : /<div\s+lang="bg"\s+class="lang-content(?:\s+show)?">/;
    const match = startRegex.exec(html);
    if (!match) {
        throw new Error(`Could not find lang="${lang}" block`);
    }
    const startIdx = match.index + match[0].length;
    // Walk nested <div> / </div> tags to find the matching closing tag
    const tagRegex = /<\/?div\b[^>]*>/gi;
    tagRegex.lastIndex = startIdx;
    let depth = 1;
    let endIdx = -1;
    let m;
    while ((m = tagRegex.exec(html)) !== null) {
        if (m[0].startsWith('</')) {
            depth -= 1;
            if (depth === 0) {
                endIdx = m.index;
                break;
            }
        } else {
            depth += 1;
        }
    }
    if (endIdx === -1) {
        throw new Error(`Unclosed lang="${lang}" block`);
    }
    return html.slice(startIdx, endIdx).trim();
}

function rewriteRelativeLinks(innerHtml, lang) {
    const prefix = lang === 'bg' ? '/bg' : '';
    return innerHtml
        .replace(/href="index\.html(#[^"]*)?"/g, (_, hash = '') => `href="${prefix}/${hash}"`)
        .replace(/href="android\.html(#[^"]*)?"/g, (_, hash = '') => `href="${prefix}/android/${hash}"`)
        .replace(/href="data-sources\.html(#[^"]*)?"/g, (_, hash = '') => `href="${prefix}/data-sources/${hash}"`)
        .replace(/href="support\.html(#[^"]*)?"/g, (_, hash = '') => `href="${prefix}/support/${hash}"`)
        .replace(/href="privacy\.html(#[^"]*)?"/g, (_, hash = '') => `href="${prefix}/privacy/${hash}"`)
        .replace(/src="icon-256\.png"/g, 'src="/icon-256.png"');
}

function stripHtml(html) {
    return html
        .replace(/<[^>]+>/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function extractFaqItems(innerHtml) {
    const dlMatch = innerHtml.match(/<dl\s+class="faq"[^>]*>([\s\S]*?)<\/dl>/i);
    if (!dlMatch) return [];
    const items = [];
    const pairRegex = /<dt[^>]*>([\s\S]*?)<\/dt>\s*<dd[^>]*>([\s\S]*?)<\/dd>/gi;
    let m;
    while ((m = pairRegex.exec(dlMatch[1])) !== null) {
        const q = stripHtml(m[1]);
        const a = stripHtml(m[2]);
        if (q && a) items.push({ q, a });
    }
    return items;
}

function extractAndroidMeta(innerHtml) {
    const apkMatch = innerHtml.match(/href="(https:\/\/spt\.fyi\/fdroid\/[^"]+\.apk)"/);
    const verMatch = innerHtml.match(/Version\s+([0-9]+\.[0-9]+\.[0-9]+(?:\s*\(\d+\))?)/);
    return {
        downloadUrl: apkMatch ? apkMatch[1] : undefined,
        softwareVersion: verMatch ? verMatch[1] : '1.0.0',
    };
}

function buildStaticJsonLd(slug, lang, pageHref, pageMeta, innerHtml, breadcrumbs) {
    const schemas = [organizationJsonLd(), breadcrumbJsonLd(breadcrumbs)];

    if (slug === 'support') {
        const faqs = extractFaqItems(innerHtml);
        if (faqs.length > 0) schemas.push(faqJsonLd(faqs));
    } else if (slug === 'android') {
        const { downloadUrl, softwareVersion } = extractAndroidMeta(innerHtml);
        schemas.push(softwareAppJsonLd({
            lang,
            description: pageMeta.description,
            areaServed: COUNTRIES.map(c => c.name.en),
            screenshots: ['sofia-map', 'london-buses', 'berlin-alexanderplatz', 'amsterdam-centraal'],
            platform: 'android',
            softwareVersion,
            downloadUrl,
        }));
    } else if (slug === 'data-sources') {
        schemas.push({
            '@context': 'https://schema.org',
            '@type': 'Dataset',
            name: 'SPT European Public Transport GTFS & Live Feeds Directory',
            description: pageMeta.description,
            url: `${SITE_URL}${pageHref}`,
            license: {
                '@type': 'CreativeWork',
                name: 'Respective upstream open-data licences (CC BY 4.0, CC0 1.0, CC BY-SA, OGL v3.0, NLOD 2.0, ODbL)',
                url: `${SITE_URL}${pageHref}`,
            },
            dateModified: LAST_MODIFIED,
            inLanguage: lang,
            isAccessibleForFree: true,
            spatialCoverage: COUNTRIES.map(c => c.name.en).join(', '),
            creator: { '@id': `${SITE_URL}/#organization` },
            publisher: { '@id': `${SITE_URL}/#organization` },
        });
    }

    return schemas;
}

export function renderStaticPage(rootDir, slug, lang = 'en') {
    const meta = STATIC_PAGE_META[slug];
    if (!meta) throw new Error(`Unknown static page slug: ${slug}`);

    const t = UI[lang] || UI.en;
    let inner;
    let pageMeta;
    if (lang === 'de') {
        const de = DE_STATIC_PAGES[slug];
        if (!de) throw new Error(`Missing German static page for ${slug}`);
        inner = de.html.trim();
        pageMeta = de;
    } else {
        const raw = fs.readFileSync(path.join(rootDir, meta.sourceFile), 'utf8');
        inner = rewriteRelativeLinks(extractLangBlock(raw, lang), lang);
        pageMeta = meta[lang];
    }

    const pageHref = lang === 'en' ? `/${slug}/` : `/${lang}/${slug}/`;
    const breadcrumbs = [
        { label: t.labels.home, href: t.homeHref },
        { label: pageMeta.breadcrumb, href: pageHref },
    ];

    const bodyHtml = `
${renderBreadcrumbs(breadcrumbs)}
<div class="content">
${inner}
</div>
`;

    return renderPage({
        lang,
        title: pageMeta.title,
        description: pageMeta.description,
        canonicalPath: pageHref,
        alternatePaths: {
            en: `/${slug}/`,
            bg: `/bg/${slug}/`,
            de: `/de/${slug}/`,
        },
        activeNav: meta.navKey,
        jsonLd: buildStaticJsonLd(slug, lang, pageHref, pageMeta, inner, breadcrumbs),
        bodyHtml,
    });
}

export const STATIC_PAGE_SLUGS = Object.keys(STATIC_PAGE_META);
