import crypto from 'node:crypto';
import fs from 'node:fs';
import {
    SITE_URL,
    APP_STORE_ID,
    APP_STORE_URL,
    OG_LOCALE,
    LANG_SHORT_LABEL,
    GOOGLE_PLAY_URL,
    ANDROID_FDROID_REPO_URL,
    SUPPORT_EMAIL,
    UI,
    SCREENSHOTS,
} from '../content/site.mjs';
import { COUNTRIES, countryPath, localizedCountryName } from '../content/countries.mjs';

function assetVersion(relPath) {
    const data = fs.readFileSync(new URL(relPath, import.meta.url));
    return crypto.createHash('sha256').update(data).digest('hex').slice(0, 8);
}

const STYLES_VERSION = assetVersion('../assets/styles.css');
const SITE_JS_VERSION = assetVersion('../assets/site.js');

export function esc(str = '') {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

export function appleSvg() {
    return `<svg width="20" height="20" viewBox="0 0 22 22" fill="currentColor" aria-hidden="true"><path d="M14.473 1c.09 1.226-.354 2.427-1.054 3.296-.712.884-1.876 1.57-3.017 1.478-.115-1.196.406-2.44 1.062-3.21C12.19 1.658 13.44 1.04 14.473 1ZM18.5 15.28c-.537 1.17-1.184 2.253-2.128 3.327-.718.832-1.46 1.667-2.565 1.685-1.082.017-1.431-.643-2.668-.643-1.238 0-1.629.624-2.655.66-1.062.037-1.872-.9-2.597-1.728-1.42-1.637-2.51-4.127-2.532-6.527-.015-1.218.22-2.418.842-3.435.83-1.363 2.312-2.289 3.917-2.316 1.07-.02 2.08.72 2.734.72.655 0 1.883-.89 3.17-.758.54.022 2.057.218 3.033 1.644l-.073.046c-.515.316-1.93 1.184-1.912 3.065.02 2.244 1.968 2.99 1.989 2.998l-.55 1.263Z"/></svg>`;
}

export function androidSvg() {
    return `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7.35 7.2 5.85 4.6M16.65 7.2l1.5-2.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M7 9.25C7 7.46 8.46 6 10.25 6h3.5C15.54 6 17 7.46 17 9.25V16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9.25Z" fill="currentColor"/><path d="M5 11v4M19 11v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
}

export function renderStoreActions(lang) {
    const t = UI[lang] || UI.en;
    const storeUrl = APP_STORE_URL[lang] || APP_STORE_URL.en;
    return `<div class="hero-actions">
        <a href="${esc(storeUrl)}" class="store-btn" rel="noopener">${appleSvg()}<span>${esc(t.cta.appStore)}</span></a>
        <a href="${esc(t.androidHref)}" class="store-btn secondary">${androidSvg()}<span>${esc(t.cta.android)}</span></a>
    </div>`;
}

export function renderBreadcrumbs(items) {
    if (!items || items.length === 0) return '';
    const lis = items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        if (isLast || !item.href) {
            return `<li aria-current="page">${esc(item.label)}</li>`;
        }
        return `<li><a href="${esc(item.href)}">${esc(item.label)}</a></li>`;
    }).join('');
    return `<nav class="breadcrumbs" aria-label="Breadcrumb"><ol>${lis}</ol></nav>`;
}

export function breadcrumbJsonLd(items) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.label,
            item: `${SITE_URL}${item.href}`,
        })),
    };
}

export function organizationJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'SPT — Simple Public Transit',
        alternateName: ['SPT', 'Simple Public Transit', 'SPT — Sofia Public Transport'],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/icon-512.png`,
        email: SUPPORT_EMAIL,
        founder: {
            '@type': 'Person',
            name: 'Anton Evangelatov',
        },
        sameAs: [APP_STORE_URL.en, GOOGLE_PLAY_URL],
    };
}

export function websiteJsonLd() {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'SPT — Simple Public Transit',
        alternateName: ['SPT', 'Simple Public Transit'],
        url: `${SITE_URL}/`,
        inLanguage: Object.keys(OG_LOCALE),
        publisher: {
            '@id': `${SITE_URL}/#organization`,
        },
    };
}

export function softwareAppJsonLd({
    lang,
    description,
    areaServed,
    screenshots = [],
    platform = 'all',
    softwareVersion,
    downloadUrl,
}) {
    const t = UI[lang] || UI.en;
    const isAndroid = platform === 'android';
    const screenshotUrls = screenshots
        .map(key => SCREENSHOTS[key]?.fallback)
        .filter(Boolean)
        .slice(0, 6)
        .map(p => `${SITE_URL}${p}`);

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'MobileApplication',
        '@id': isAndroid ? `${SITE_URL}/android/#app` : `${SITE_URL}/#app`,
        name: isAndroid ? 'SPT — Simple Public Transit (Android)' : 'SPT — Simple Public Transit',
        alternateName: ['SPT', 'Simple Public Transit', 'SPT — Sofia Public Transport'],
        operatingSystem: isAndroid ? 'Android 8.0+' : 'iOS 17+, Android 8.0+',
        applicationCategory: 'TravelApplication',
        applicationSubCategory: 'Public Transit',
        isAccessibleForFree: true,
        inLanguage: ['en', 'bg'],
        description,
        url: isAndroid ? `${SITE_URL}${t.androidHref}` : `${SITE_URL}${t.homeHref}`,
        image: `${SITE_URL}/icon-512.png`,
        downloadUrl: downloadUrl || (isAndroid ? GOOGLE_PLAY_URL : (APP_STORE_URL[lang] || APP_STORE_URL.en)),
        installUrl: isAndroid
            ? [GOOGLE_PLAY_URL, ANDROID_FDROID_REPO_URL]
            : [APP_STORE_URL[lang] || APP_STORE_URL.en, GOOGLE_PLAY_URL, ANDROID_FDROID_REPO_URL],
        sameAs: [APP_STORE_URL.en, GOOGLE_PLAY_URL],
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        featureList: [
            'Live GPS vehicle map across 12 European countries',
            'Real-time stop departure boards, delays and platform numbers',
            'Offline public transport timetables and door-to-door transfer routing across 20 European countries (81 areas)',
            'Nearby stops with walking distance and favourite line filtering',
            'Zero ads, zero analytics or tracking SDKs, and no account required',
        ],
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
        },
    };
    if (softwareVersion) {
        schema.softwareVersion = softwareVersion;
    }
    if (screenshotUrls.length > 0) {
        schema.screenshot = screenshotUrls;
    }
    if (areaServed) {
        schema.areaServed = areaServed;
    }
    return schema;
}

export function faqJsonLd(faqs) {
    if (!faqs || faqs.length === 0) return null;
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(item => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
            },
        })),
    };
}

export function renderScreenshotsCarousel({ shotKeys, lang, heading, subtitle, linkCaptions = true, bandClass = 'screenshots' }) {
    const t = UI[lang] || UI.en;
    const valid = shotKeys.map(key => SCREENSHOTS[key]).filter(Boolean);
    if (valid.length === 0) return '';

    const slides = valid.map(shot => {
        const captionText = shot.city[lang] || shot.city.en;
        const linkHref = shot.link?.[lang] || shot.link?.en;
        const captionHtml = linkCaptions && linkHref
            ? `<a href="${esc(linkHref)}">${esc(captionText)}</a>`
            : esc(captionText);
        return `<figure class="shot-slide">
            <div class="phone-frame">
                <picture>
                    <source srcset="${esc(shot.webp)}" type="image/webp">
                    <img src="${esc(shot.fallback)}" width="${shot.width}" height="${shot.height}" loading="lazy" decoding="async" alt="${esc(shot.alt[lang] || shot.alt.en)}">
                </picture>
            </div>
            <figcaption class="shot-caption">${captionHtml}</figcaption>
        </figure>`;
    }).join('\n');

    return `<section class="${bandClass}">
        <h2 class="section-title">${esc(heading)}</h2>
        ${subtitle ? `<p class="section-title-sub">${esc(subtitle)}</p>` : ''}
        <div class="screenshots-carousel">
            <button class="screenshots-arrow prev" type="button" aria-label="${esc(t.labels.prevShot)}" data-scroll-screenshots="prev">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <div class="screenshots-scroll">
                ${slides}
            </div>
            <button class="screenshots-arrow next" type="button" aria-label="${esc(t.labels.nextShot)}" data-scroll-screenshots="next">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
            </button>
        </div>
    </section>`;
}

export function renderPage({
    lang = 'en',
    title,
    description,
    canonicalPath,
    alternatePaths,
    activeNav = '',
    ogImage = '/icon-512.png',
    jsonLd = [],
    bodyHtml,
}) {
    const t = UI[lang] || UI.en;
    const altEntries = Object.entries(alternatePaths || { en: '/', bg: '/bg/' });
    const enHref = alternatePaths?.en || '/';
    const canonicalUrl = `${SITE_URL}${canonicalPath}`;
    const ogImageUrl = ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`;
    const ogLocale = OG_LOCALE[lang] || 'en_GB';

    const hreflangTags = [
        ...altEntries.map(([code, href]) =>
            `<link rel="alternate" hreflang="${esc(code)}" href="${esc(SITE_URL + href)}">`
        ),
        `<link rel="alternate" hreflang="x-default" href="${esc(SITE_URL + enHref)}">`,
    ].join('\n    ');

    const ogAltLocaleTags = altEntries
        .filter(([code]) => code !== lang)
        .map(([code]) => `<meta property="og:locale:alternate" content="${OG_LOCALE[code] || 'en_GB'}">`)
        .join('\n    ');

    const langToggleLinks = altEntries.map(([code, href]) => {
        const label = LANG_SHORT_LABEL[code] || code.toUpperCase();
        const activeAttr = code === lang ? ' class="active" aria-current="true"' : '';
        return `<a href="${esc(href)}" hreflang="${esc(code)}"${activeAttr}>${esc(label)}</a>`;
    }).join('\n            ');

    const ldScripts = jsonLd
        .filter(Boolean)
        .map(obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`)
        .join('\n    ');

    const footerCountries = COUNTRIES.map(c =>
        `<a href="${esc(countryPath(c, lang))}">${esc(localizedCountryName(c, lang))}</a>`
    ).join('\n            ');

    return `<!DOCTYPE html>
<html lang="${esc(lang)}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <meta name="apple-itunes-app" content="app-id=${APP_STORE_ID}">
    <link rel="canonical" href="${esc(canonicalUrl)}">
    ${hreflangTags}
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${esc(t.fullBrand)}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:url" content="${esc(canonicalUrl)}">
    <meta property="og:image" content="${esc(ogImageUrl)}">
    <meta property="og:locale" content="${ogLocale}">
    ${ogAltLocaleTags}
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(title)}">
    <meta name="twitter:description" content="${esc(description)}">
    <meta name="twitter:image" content="${esc(ogImageUrl)}">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
    <link rel="icon" type="image/x-icon" href="/favicon.ico">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <link rel="stylesheet" href="/assets/styles.css?v=${STYLES_VERSION}">
    ${ldScripts}
</head>
<body>
<header class="site-header">
    <a class="site-brand" href="${esc(t.homeHref)}">
        <img src="/icon-256.png" alt="" width="28" height="28" class="brand-icon">
        <span>${esc(t.brand)}</span>
    </a>
    <button class="menu-btn" id="menuBtn" aria-label="Toggle menu">
        <span></span><span></span><span></span>
    </button>
    <div class="header-dropdown" id="headerDropdown">
        <nav class="site-nav" aria-label="Main navigation">
            <a href="${esc(t.homeHref)}"${activeNav === 'home' ? ' aria-current="page"' : ''}>${esc(t.nav.home)}</a>
            <a href="${esc(t.coverageHref)}"${activeNav === 'coverage' ? ' aria-current="page"' : ''}>${esc(t.nav.coverage)}</a>
            <a href="${esc(t.androidHref)}"${activeNav === 'android' ? ' aria-current="page"' : ''}>${esc(t.nav.android)}</a>
            <a href="${esc(t.dataSourcesHref)}"${activeNav === 'data-sources' ? ' aria-current="page"' : ''}>${esc(t.nav.dataSources)}</a>
            <a href="${esc(t.supportHref)}"${activeNav === 'support' ? ' aria-current="page"' : ''}>${esc(t.nav.support)}</a>
            <a href="${esc(t.privacyHref)}"${activeNav === 'privacy' ? ' aria-current="page"' : ''}>${esc(t.nav.privacy)}</a>
        </nav>
        <div class="lang-toggle" aria-label="Language">
            ${langToggleLinks}
        </div>
    </div>
</header>

<main>
${bodyHtml}
</main>

<footer>
    <div class="footer-inner">
        <div class="footer-links">
            <a href="${esc(t.homeHref)}">${esc(t.nav.home)}</a>
            <a href="${esc(t.offlineHref || '/offline-europe/')}">${esc(t.nav.offline || 'Offline Europe')}</a>
            <a href="${esc(t.compareHref || '/compare/')}">${esc(t.nav.compare || 'Compare Apps')}</a>
            <a href="${esc(t.androidHref)}">${esc(t.nav.android)}</a>
            <a href="${esc(t.dataSourcesHref)}">${esc(t.nav.dataSources)}</a>
            <a href="${esc(t.privacyHref)}">${esc(t.nav.privacy)}</a>
            <a href="${esc(t.supportHref)}">${esc(t.nav.support)}</a>
        </div>
        <div class="footer-countries" aria-label="${esc(t.footer.countriesHeading)}">
            ${footerCountries}
        </div>
        <span>${esc(t.footer.copyright)} · ${esc(t.footer.disclaimer)}</span>
    </div>
</footer>
<script src="/assets/site.js?v=${SITE_JS_VERSION}" defer></script>
</body>
</html>
`;
}
