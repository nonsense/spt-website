import { UI, SCREENSHOTS } from '../content/site.mjs';
import { countryPath, areaPath } from '../content/countries.mjs';
import {
    esc,
    renderPage,
    renderBreadcrumbs,
    renderStoreActions,
    renderScreenshotsCarousel,
    breadcrumbJsonLd,
    softwareAppJsonLd,
    faqJsonLd,
} from './layout.mjs';

function buildDefaultAreaCopy(country, area, lang) {
    const isBg = lang === 'bg';
    const areaName = area.name[lang];
    const countryName = country.name[lang];
    const topCities = area.cities[lang].slice(0, 3).join(', ');
    const hasLivePos = area.liveCapabilities.positions;
    const hasLiveBoardOrDelay = area.liveCapabilities.delays || area.liveCapabilities.boards;

    if (isBg) {
        const livePhrase = hasLivePos
            ? 'карта на живо, разписания и маршрути'
            : hasLiveBoardOrDelay
                ? 'разписания, данни на живо и маршрути'
                : 'офлайн разписания и маршрути';
        const liveTag = hasLivePos
            ? 'позиции на живо, табла и офлайн маршрути'
            : hasLiveBoardOrDelay
                ? 'данни на живо за закъснения и офлайн маршрути'
                : 'офлайн разписания, близки спирки и маршрути';
        return {
            title: `Обществен транспорт ${areaName} (${countryName}) — ${livePhrase} | SPT`,
            description: `Обществен транспорт в ${areaName}, ${countryName} (${topCities}): ${liveTag} в SPT за iOS и Android без реклами.`,
            h1: `Обществен транспорт в ${areaName} — ${livePhrase}`,
            lead: `Разписания, близки спирки и планиране на маршрути за ${areaName} (${topCities}) с официалните данни на ${area.operators.bg}.`,
            editorial: [
                `<strong>Пълно регионално покритие за ${esc(areaName)} (${esc(countryName)}).</strong> Изтеглете пакета за ${esc(areaName)} в SPT и получете достъп до спирки, линии и маршрути с прекачване за ${esc(area.cities.bg.join(', '))}.`,
                `${esc(area.liveCapabilities.summary.bg)}`,
            ],
            faqs: [
                {
                    q: `Кои видове транспорт са включени в ${areaName}?`,
                    a: `${area.modes.bg}, предоставени чрез ${area.operators.bg}.`,
                },
                {
                    q: `Има ли данни на живо за ${areaName}?`,
                    a: area.liveCapabilities.summary.bg,
                },
                {
                    q: `Работи ли SPT офлайн в ${areaName}?`,
                    a: `Да. След като изтеглите пакета за ${areaName} в Настройки, разглеждането на спирки, разписанията и планирането на маршрути работят и без мобилен интернет.`,
                },
            ],
        };
    }

    const livePhrase = hasLivePos
        ? 'Live Map, Departures & Timetables'
        : hasLiveBoardOrDelay
            ? 'Live Delays, Departures & Timetables'
            : 'Offline Timetables & Route Planner';
    const liveTag = hasLivePos
        ? 'live bus GPS, live rail boards and offline route planning'
        : hasLiveBoardOrDelay
            ? 'live delay forecasts, nearby stops and offline routing'
            : 'offline timetables, nearby stops and route planning';

    return {
        title: `${areaName} Public Transport (${countryName}) — ${livePhrase} | SPT`,
        description: `Public transport in ${areaName}, ${countryName} (${topCities}): ${liveTag} in SPT for iOS and Android.`,
        h1: `${areaName} Public Transport — ${livePhrase}`,
        lead: `Explore ${area.modes.en.toLowerCase()} across ${areaName} (${topCities}) with official timetables from ${area.operators.en} — fast, private and completely ad-free.`,
        editorial: [
            `<strong>Everything in ${esc(areaName)}, ${esc(countryName)} in one fast download.</strong> Select ${esc(countryName)} → ${esc(areaName)} in SPT’s Settings to keep every stop, route and timetable for ${esc(area.cities.en.join(', '))} stored locally on your device.`,
            `${esc(area.liveCapabilities.summary.en)}`,
        ],
        faqs: [
            {
                q: `What public transport is covered in ${areaName}?`,
                a: `SPT covers ${area.modes.en} across ${area.cities.en.join(', ')} using official schedules from ${area.operators.en}.`,
            },
            {
                q: `Does ${areaName} have live departures or live vehicles in SPT?`,
                a: area.liveCapabilities.summary.en,
            },
            {
                q: `Can I use SPT offline in ${areaName}?`,
                a: `Yes. Once you download ${areaName} in Settings, nearby stop lookup, line timetables and transfer journey planning all work offline with zero ads or account required.`,
            },
        ],
    };
}

function renderFaqsSection(faqs, lang) {
    if (!faqs || faqs.length === 0) return '';
    const t = UI[lang];
    return `<section class="place-section" aria-labelledby="faq-title">
        <div class="page-wrap">
            <h2 id="faq-title" class="section-heading">${esc(t.labels.faqTitle)}</h2>
            <div class="faq-list">
                ${faqs.map((item, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}>
                    <summary>${esc(item.q)}</summary>
                    <p>${esc(item.a)}</p>
                </details>`).join('\n                ')}
            </div>
        </div>
    </section>`;
}

export function renderCountryPage(country, lang = 'en') {
    const isBg = lang === 'bg';
    const t = UI[lang];
    const homeHref = isBg ? '/bg/' : '/';
    const cHref = countryPath(country, lang);
    const dataSourcesHref = `${isBg ? '/bg/data-sources/' : '/data-sources/'}#${lang}-${country.dataSourceAnchor}`;

    const breadcrumbs = [
        { label: t.labels.home, href: homeHref },
        { label: country.name[lang], href: cHref },
    ];

    const badgesHtml = country.liveBadges[lang].map(b =>
        `<span class="badge${country.tier === 1 ? ' live' : ''}">${esc(b)}</span>`
    ).join('');

    const firstShot = SCREENSHOTS[country.screenshots?.[0]];
    const ogImage = firstShot ? firstShot.fallback : '/icon-512.png';

    let detailsCards = '';
    if (country.nationwide) {
        detailsCards = `<section class="place-section">
            <div class="page-wrap">
                <div class="info-grid">
                    <div class="info-card">
                        <h2>${esc(t.labels.modesAndCities)}</h2>
                        <p><strong>${esc(isBg ? 'Видове транспорт:' : 'Modes:')}</strong> ${esc(country.modes[lang])}</p>
                        <p><strong>${esc(isBg ? 'Оператори:' : 'Operators:')}</strong> ${esc(country.operators[lang])}</p>
                        <ul class="city-chips">${country.cities[lang].map(c => `<li>${esc(c)}</li>`).join('')}</ul>
                    </div>
                    <div class="info-card">
                        <h2>${esc(t.labels.liveData)}</h2>
                        <p>${esc(country.summary[lang])}</p>
                    </div>
                    <div class="info-card">
                        <h2>${esc(t.labels.offlineRouting)}</h2>
                        <p>${esc(t.labels.offlineDesc)}</p>
                    </div>
                    <div class="info-card">
                        <h2>${esc(t.labels.dataSourcesCard)}</h2>
                        <p>${esc(country.dataSourcesSummary[lang])}</p>
                        <p><a href="${esc(dataSourcesHref)}">${esc(t.labels.dataSourcesLink)}</a></p>
                    </div>
                </div>
            </div>
        </section>`;
    } else {
        const areaCards = country.areas.map(area => {
            const href = areaPath(country, area, lang);
            const hasLive = area.liveCapabilities.positions || area.liveCapabilities.delays || area.liveCapabilities.boards;
            const liveLabel = area.liveCapabilities.badges[lang][0];
            return `<a class="area-card" href="${esc(href)}">
                <h3>${esc(area.name[lang])}</h3>
                <span class="area-cities">${esc(area.cities[lang].slice(0, 4).join(' · '))}</span>
                <div class="area-badges">
                    <span class="badge${hasLive ? ' live' : ''}">${esc(liveLabel)}</span>
                </div>
            </a>`;
        }).join('\n            ');

        detailsCards = `<section class="place-section" aria-labelledby="areas-title">
            <div class="page-wrap">
                <h2 id="areas-title" class="section-heading">${esc(t.labels.areasIn(country.name[lang]))}</h2>
                <p class="section-sub">${esc(isBg
                    ? `Изберете конкретен град или регион в ${country.name.bg}, за да видите покритите линии, данни на живо и разписания.`
                    : `Select any area in ${country.name.en} to view covered cities, operators, live capabilities and offline timetables.`
                )}</p>
                <div class="area-grid">
                    ${areaCards}
                </div>
            </div>
        </section>
        <section class="place-section">
            <div class="page-wrap">
                <div class="info-grid">
                    <div class="info-card">
                        <h2>${esc(t.labels.liveData)}</h2>
                        <p>${esc(country.summary[lang])}</p>
                    </div>
                    <div class="info-card">
                        <h2>${esc(t.labels.dataSourcesCard)}</h2>
                        <p>${esc(country.dataSourcesSummary[lang])}</p>
                        <p><a href="${esc(dataSourcesHref)}">${esc(t.labels.dataSourcesLink)}</a></p>
                    </div>
                </div>
            </div>
        </section>`;
    }

    const editorialHtml = country.seo.editorial?.[lang]?.length
        ? `<section class="place-section"><div class="page-wrap"><div class="editorial-block">${country.seo.editorial[lang].map(p => `<p>${p}</p>`).join('\n')}</div></div></section>`
        : '';

    const shotsSection = country.screenshots?.length
        ? renderScreenshotsCarousel({
            shotKeys: country.screenshots,
            lang,
            heading: isBg ? `SPT в ${country.name.bg}` : `SPT in ${country.name.en}`,
            subtitle: '',
            linkCaptions: false,
            bandClass: 'place-shots-band',
        })
        : '';

    const faqs = country.seo.faqs?.[lang] || [];

    const bodyHtml = `
${renderBreadcrumbs(breadcrumbs)}
<section class="place-hero">
    <div class="page-wrap">
        <div class="place-hero-card">
            <div class="place-eyebrow">
                <span class="code-badge" aria-hidden="true">${esc(country.code)}</span>
                <span>${esc(country.name[lang])} · ${esc(country.countLabel[lang])}</span>
            </div>
            <h1>${esc(country.seo.h1[lang])}</h1>
            <p class="place-lead">${esc(country.seo.lead[lang])}</p>
            <div class="badge-row">${badgesHtml}</div>
            ${renderStoreActions(lang)}
        </div>
    </div>
</section>
${shotsSection}
${editorialHtml}
${detailsCards}
${renderFaqsSection(faqs, lang)}
`;

    return renderPage({
        lang,
        title: country.seo.title[lang],
        description: country.seo.description[lang],
        canonicalPath: cHref,
        alternatePaths: {
            en: countryPath(country, 'en'),
            bg: countryPath(country, 'bg'),
        },
        activeNav: 'coverage',
        ogImage,
        jsonLd: [
            softwareAppJsonLd({
                lang,
                description: country.seo.description[lang],
                areaServed: country.name.en,
            }),
            breadcrumbJsonLd(breadcrumbs),
            faqJsonLd(faqs),
        ],
        bodyHtml,
    });
}

export function renderAreaPage(country, area, lang = 'en') {
    const isBg = lang === 'bg';
    const t = UI[lang];
    const homeHref = isBg ? '/bg/' : '/';
    const cHref = countryPath(country, lang);
    const aHref = areaPath(country, area, lang);
    const dataSourcesHref = `${isBg ? '/bg/data-sources/' : '/data-sources/'}#${lang}-${country.dataSourceAnchor}`;

    const defaults = buildDefaultAreaCopy(country, area, lang);
    const title = area.customCopy?.title?.[lang] || defaults.title;
    const description = area.customCopy?.description?.[lang] || defaults.description;
    const h1 = area.customCopy?.h1?.[lang] || defaults.h1;
    const lead = area.customCopy?.lead?.[lang] || defaults.lead;
    const editorial = area.customCopy?.editorial?.[lang] || defaults.editorial;
    const faqs = area.customCopy?.faqs?.[lang] || defaults.faqs;

    const breadcrumbs = [
        { label: t.labels.home, href: homeHref },
        { label: country.name[lang], href: cHref },
        { label: area.name[lang], href: aHref },
    ];

    const hasLive = area.liveCapabilities.positions || area.liveCapabilities.delays || area.liveCapabilities.boards;
    const badgesHtml = area.liveCapabilities.badges[lang].map((b, i) =>
        `<span class="badge${hasLive && i < 2 ? ' live' : ''}">${esc(b)}</span>`
    ).join('');

    const shotKeys = area.screenshots?.length ? area.screenshots : country.screenshots || [];
    const firstShot = SCREENSHOTS[shotKeys[0]];
    const ogImage = firstShot ? firstShot.fallback : '/icon-512.png';

    const shotsSection = shotKeys.length
        ? renderScreenshotsCarousel({
            shotKeys,
            lang,
            heading: isBg ? `Как изглежда SPT за ${area.name.bg}` : `See SPT in action`,
            subtitle: '',
            linkCaptions: false,
            bandClass: 'place-shots-band',
        })
        : '';

    const areaBySlug = new Map(country.areas.map(a => [a.slug, a]));
    const neighbours = (area.neighbours || [])
        .map(slug => areaBySlug.get(slug))
        .filter(Boolean);

    const neighbourHtml = `<section class="place-section" aria-labelledby="related-title">
        <div class="page-wrap">
            <h2 id="related-title" class="section-heading">${esc(t.labels.relatedAreas(country.name[lang]))}</h2>
            <ul class="neighbor-list">
                <li><a href="${esc(cHref)}">← ${esc(isBg ? `Всички райони в ${country.name.bg}` : `All areas in ${country.name.en}`)}</a></li>
                ${neighbours.map(n => `<li><a href="${esc(areaPath(country, n, lang))}">${esc(n.name[lang])}</a></li>`).join('\n                ')}
            </ul>
        </div>
    </section>`;

    const bodyHtml = `
${renderBreadcrumbs(breadcrumbs)}
<section class="place-hero">
    <div class="page-wrap">
        <div class="place-hero-card">
            <div class="place-eyebrow">
                <span class="code-badge" aria-hidden="true">${esc(country.code)}</span>
                <span>${esc(country.name[lang])} · ${esc(area.nativeName || area.name[lang])}</span>
            </div>
            <h1>${esc(h1)}</h1>
            <p class="place-lead">${esc(lead)}</p>
            <div class="badge-row">${badgesHtml}</div>
            ${renderStoreActions(lang)}
        </div>
    </div>
</section>
${shotsSection}
<section class="place-section">
    <div class="page-wrap">
        <div class="editorial-block">
            ${editorial.map(p => `<p>${p}</p>`).join('\n            ')}
        </div>
    </div>
</section>
<section class="place-section">
    <div class="page-wrap">
        <div class="info-grid">
            <div class="info-card">
                <h2>${esc(t.labels.modesAndCities)}</h2>
                <p><strong>${esc(isBg ? 'Транспорт:' : 'Modes:')}</strong> ${esc(area.modes[lang])}</p>
                <p><strong>${esc(isBg ? 'Оператори:' : 'Operators:')}</strong> ${esc(area.operators[lang])}</p>
                <ul class="city-chips">${area.cities[lang].map(c => `<li>${esc(c)}</li>`).join('')}</ul>
            </div>
            <div class="info-card">
                <h2>${esc(t.labels.liveData)}</h2>
                <p>${esc(area.liveCapabilities.summary[lang])}</p>
            </div>
            <div class="info-card">
                <h2>${esc(t.labels.offlineRouting)}</h2>
                <p>${esc(t.labels.offlineDesc)}</p>
            </div>
            <div class="info-card">
                <h2>${esc(t.labels.dataSourcesCard)}</h2>
                <p>${esc(country.dataSourcesSummary[lang])}</p>
                <p><a href="${esc(dataSourcesHref)}">${esc(t.labels.dataSourcesLink)}</a></p>
            </div>
        </div>
    </div>
</section>
${neighbourHtml}
${renderFaqsSection(faqs, lang)}
`;

    return renderPage({
        lang,
        title,
        description,
        canonicalPath: aHref,
        alternatePaths: {
            en: areaPath(country, area, 'en'),
            bg: areaPath(country, area, 'bg'),
        },
        activeNav: 'coverage',
        ogImage,
        jsonLd: [
            softwareAppJsonLd({
                lang,
                description,
                areaServed: `${area.name.en}, ${country.name.en}`,
            }),
            breadcrumbJsonLd(breadcrumbs),
            faqJsonLd(faqs),
        ],
        bodyHtml,
    });
}
