import { UI, SCREENSHOTS } from '../content/site.mjs';
import {
    countryPath,
    areaPath,
    countryAlternatePaths,
    areaAlternatePaths,
    localizedCountryName,
    localizedAreaName,
} from '../content/countries.mjs';
import { DE_COUNTRIES, buildGermanAreaCopy } from '../content/locales/de.mjs';
import { NATIVE_COUNTRIES, NATIVE_AREAS } from '../content/locales/europe-native.mjs';
import { DESTINATIONS, destinationPath, destinationAlternatePaths } from '../content/destinations.mjs';
import {
    esc,
    renderPage,
    renderBreadcrumbs,
    renderStoreActions,
    renderScreenshotsCarousel,
    breadcrumbJsonLd,
    organizationJsonLd,
    softwareAppJsonLd,
    faqJsonLd,
} from './layout.mjs';

function buildDefaultAreaCopy(country, area, lang) {
    if (lang === 'de') {
        const de = buildGermanAreaCopy(country, area);
        return {
            title: de.title,
            description: de.description,
            h1: de.h1,
            lead: de.lead,
            editorial: de.editorial,
            faqs: de.faqs,
            liveSummary: de.liveSummary,
            badges: de.badges,
            modes: area.modes.en,
            operators: area.operators.en,
            cities: area.cities.en,
        };
    }

    if (lang !== 'en' && lang !== 'bg') {
        const native = NATIVE_AREAS[lang]?.[country.slug]?.[area.slug];
        if (!native) throw new Error(`Missing native area copy for ${lang}/${country.slug}/${area.slug}`);
        const badges = native.badges || (lang === 'fr'
            ? ['Prévisions temps réel', 'Horaires hors ligne', 'Sans publicité']
            : ['Previsioni in tempo reale', 'Orari offline', 'Senza pubblicità']);
        const faqs = native.faqs || (lang === 'fr'
            ? [
                { q: `Quels transports sont couverts dans le canton (${native.name}) ?`, a: `${native.modes}, opérés par ${native.operators}.` },
                { q: `Les retards en temps réel sont-ils inclus pour ${native.name} ?`, a: native.liveSummary },
                { q: `Puis-je utiliser SPT hors ligne à ${native.name} ?`, a: `Oui. Après le téléchargement du canton dans les réglages, la recherche d’arrêts, les horaires et les itinéraires fonctionnent sans connexion.` },
            ]
            : [
                { q: `Quali mezzi sono coperti in ${native.name}?`, a: `${native.modes} gestiti da ${native.operators}.` },
                { q: `Sono inclusi i ritardi in tempo reale per il ${native.name}?`, a: native.liveSummary },
                { q: `Posso usare SPT offline in ${native.name}?`, a: `Sì. Dopo aver scaricato il cantone nelle impostazioni, fermate, orari e percorsi funzionano anche offline.` },
            ]);
        return {
            title: native.title,
            description: native.description,
            h1: native.h1,
            lead: native.lead,
            editorial: native.editorial || [
                `<strong>${esc(native.name)}</strong> — ${esc(native.lead)}`,
                esc(native.liveSummary),
            ],
            faqs,
            liveSummary: native.liveSummary,
            badges,
            modes: native.modes,
            operators: native.operators,
            cities: native.cities,
        };
    }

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
                { q: `Кои видове транспорт са включени в ${areaName}?`, a: `${area.modes.bg}, предоставени чрез ${area.operators.bg}.` },
                { q: `Има ли данни на живо за ${areaName}?`, a: area.liveCapabilities.summary.bg },
                { q: `Работи ли SPT офлайн в ${areaName}?`, a: `Да. След като изтеглите пакета за ${areaName} в Настройки, разглеждането на спирки, разписанията и планирането на маршрути работят и без мобилен интернет.` },
            ],
            liveSummary: area.liveCapabilities.summary.bg,
            badges: area.liveCapabilities.badges.bg,
            modes: area.modes.bg,
            operators: area.operators.bg,
            cities: area.cities.bg,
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
            { q: `What public transport is covered in ${areaName}?`, a: `SPT covers ${area.modes.en} across ${area.cities.en.join(', ')} using official schedules from ${area.operators.en}.` },
            { q: `Does ${areaName} have live departures or live vehicles in SPT?`, a: area.liveCapabilities.summary.en },
            { q: `Can I use SPT offline in ${areaName}?`, a: `Yes. Once you download ${areaName} in Settings, nearby stop lookup, line timetables and transfer journey planning all work offline with zero ads or account required.` },
        ],
        liveSummary: area.liveCapabilities.summary.en,
        badges: area.liveCapabilities.badges.en,
        modes: area.modes.en,
        operators: area.operators.en,
        cities: area.cities.en,
    };
}

function resolveCountryCopy(country, lang) {
    if (lang === 'en' || lang === 'bg') {
        return {
            name: country.name[lang],
            countLabel: country.countLabel[lang],
            title: country.seo.title[lang],
            description: country.seo.description[lang],
            h1: country.seo.h1[lang],
            lead: country.seo.lead[lang],
            badges: country.liveBadges[lang],
            summary: country.summary[lang],
            dataSourcesSummary: country.dataSourcesSummary[lang],
            editorial: country.seo.editorial?.[lang] || [],
            faqs: country.seo.faqs?.[lang] || [],
            modes: country.modes?.[lang],
            operators: country.operators?.[lang],
            cities: country.cities?.[lang],
        };
    }
    if (lang === 'de') {
        const de = DE_COUNTRIES[country.slug];
        if (!de) throw new Error(`Missing German country copy for ${country.slug}`);
        return {
            name: de.name,
            countLabel: de.countLabel,
            title: de.title,
            description: de.description,
            h1: de.h1,
            lead: de.lead,
            badges: de.badges,
            summary: de.liveSummary || de.summary,
            dataSourcesSummary: de.dataSourcesSummary,
            editorial: de.editorial || [],
            faqs: de.faqs || [],
            modes: de.modes,
            operators: de.operators,
            cities: de.cities,
        };
    }
    const native = NATIVE_COUNTRIES[lang]?.[country.slug];
    if (!native) throw new Error(`Missing native country copy for ${lang}/${country.slug}`);
    return {
        name: native.countryName,
        countLabel: native.countLabel,
        title: native.title,
        description: native.description,
        h1: native.h1,
        lead: native.lead,
        badges: native.badges,
        summary: native.liveSummary,
        dataSourcesSummary: native.dataSourcesSummary,
        editorial: native.editorial || [],
        faqs: native.faqs || [],
        modes: native.modes,
        operators: native.operators,
        cities: native.cities,
    };
}

function renderFaqsSection(faqs, lang) {
    if (!faqs || faqs.length === 0) return '';
    const t = UI[lang] || UI.en;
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
    const t = UI[lang] || UI.en;
    const copy = resolveCountryCopy(country, lang);
    const cHref = countryPath(country, lang);
    const dataSourceLangAnchor = lang === 'bg' ? 'bg' : lang === 'de' ? 'de' : 'en';
    const dataSourcesHref = `${t.dataSourcesHref}#${dataSourceLangAnchor}-${country.dataSourceAnchor}`;

    const breadcrumbs = [
        { label: t.labels.home, href: t.homeHref },
        { label: copy.name, href: cHref },
    ];

    const badgesHtml = copy.badges.map(b =>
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
                        <p><strong>${esc(t.labels.modesPrefix)}</strong> ${esc(copy.modes)}</p>
                        <p><strong>${esc(t.labels.operatorsPrefix)}</strong> ${esc(copy.operators)}</p>
                        <ul class="city-chips">${copy.cities.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
                    </div>
                    <div class="info-card">
                        <h2>${esc(t.labels.liveData)}</h2>
                        <p>${esc(copy.summary)}</p>
                    </div>
                    <div class="info-card">
                        <h2>${esc(t.labels.offlineRouting)}</h2>
                        <p>${esc(t.labels.offlineDesc)}</p>
                    </div>
                    <div class="info-card">
                        <h2>${esc(t.labels.dataSourcesCard)}</h2>
                        <p>${esc(copy.dataSourcesSummary)}</p>
                        <p><a href="${esc(dataSourcesHref)}">${esc(t.labels.dataSourcesLink)}</a></p>
                    </div>
                </div>
            </div>
        </section>`;
    } else {
        const areaCards = country.areas.map(area => {
            const href = areaPath(country, area, lang);
            const aName = localizedAreaName(country, area, lang);
            const hasLive = area.liveCapabilities.positions || area.liveCapabilities.delays || area.liveCapabilities.boards;
            const liveLabel = lang === 'bg'
                ? area.liveCapabilities.badges.bg[0]
                : lang === 'de'
                    ? buildGermanAreaCopy(country, area).badges[0]
                    : lang === 'fr'
                        ? 'Prévisions temps réel'
                        : area.liveCapabilities.badges.en[0];
            const cityList = (lang === 'bg' ? area.cities.bg : area.cities.en).slice(0, 4).join(' · ');
            return `<a class="area-card" href="${esc(href)}">
                <h3>${esc(aName)}</h3>
                <span class="area-cities">${esc(cityList)}</span>
                <div class="area-badges">
                    <span class="badge${hasLive ? ' live' : ''}">${esc(liveLabel)}</span>
                </div>
            </a>`;
        }).join('\n            ');

        const countryDests = DESTINATIONS.filter(d => d.countrySlug === country.slug && d.langs.includes(lang));
        const destCards = countryDests.map(dest => {
            const dCopy = dest.content[lang] || dest.content.en;
            return `<a class="area-card" href="${esc(destinationPath(dest, lang))}">
                <h3>${esc(dCopy.name)}</h3>
                <span class="area-cities">${esc(dCopy.cities.slice(0, 4).join(' · '))}</span>
                <div class="area-badges">
                    <span class="badge tier">${esc(dCopy.badges[0])}</span>
                </div>
            </a>`;
        }).join('\n            ');

        detailsCards = `<section class="place-section" aria-labelledby="areas-title">
            <div class="page-wrap">
                <h2 id="areas-title" class="section-heading">${esc(t.labels.areasIn(copy.name))}</h2>
                <div class="area-grid">
                    ${areaCards}
                    ${destCards}
                </div>
            </div>
        </section>
        <section class="place-section">
            <div class="page-wrap">
                <div class="info-grid">
                    <div class="info-card">
                        <h2>${esc(t.labels.liveData)}</h2>
                        <p>${esc(copy.summary)}</p>
                    </div>
                    <div class="info-card">
                        <h2>${esc(t.labels.dataSourcesCard)}</h2>
                        <p>${esc(copy.dataSourcesSummary)}</p>
                        <p><a href="${esc(dataSourcesHref)}">${esc(t.labels.dataSourcesLink)}</a></p>
                    </div>
                </div>
            </div>
        </section>`;
    }

    const editorialHtml = copy.editorial.length
        ? `<section class="place-section"><div class="page-wrap"><div class="editorial-block">${copy.editorial.map(p => `<p>${p}</p>`).join('\n')}</div>${t.labels.appUiNote ? `<div class="note-box">${esc(t.labels.appUiNote)}</div>` : ''}</div></section>`
        : (t.labels.appUiNote ? `<section class="place-section"><div class="page-wrap"><div class="note-box">${esc(t.labels.appUiNote)}</div></div></section>` : '');

    const shotsSection = country.screenshots?.length
        ? renderScreenshotsCarousel({
            shotKeys: country.screenshots,
            lang,
            heading: t.labels.shotsIn(copy.name),
            subtitle: '',
            linkCaptions: false,
            bandClass: 'place-shots-band',
        })
        : '';

    const bodyHtml = `
${renderBreadcrumbs(breadcrumbs)}
<section class="place-hero">
    <div class="page-wrap">
        <div class="place-hero-card">
            <div class="place-eyebrow">
                <span class="code-badge" aria-hidden="true">${esc(country.code)}</span>
                <span>${esc(copy.name)} · ${esc(copy.countLabel)}</span>
            </div>
            <h1>${esc(copy.h1)}</h1>
            <p class="place-lead">${esc(copy.lead)}</p>
            <div class="badge-row">${badgesHtml}</div>
            ${renderStoreActions(lang)}
        </div>
    </div>
</section>
${shotsSection}
${editorialHtml}
${detailsCards}
${renderFaqsSection(copy.faqs, lang)}
`;

    return renderPage({
        lang,
        title: copy.title,
        description: copy.description,
        canonicalPath: cHref,
        alternatePaths: countryAlternatePaths(country),
        activeNav: 'coverage',
        ogImage,
        jsonLd: [
            organizationJsonLd(),
            softwareAppJsonLd({
                lang,
                description: copy.description,
                areaServed: country.name.en,
                screenshots: country.screenshots || [],
            }),
            breadcrumbJsonLd(breadcrumbs),
            faqJsonLd(copy.faqs),
        ],
        bodyHtml,
    });
}

export function renderAreaPage(country, area, lang = 'en') {
    const t = UI[lang] || UI.en;
    const cName = localizedCountryName(country, lang);
    const aName = localizedAreaName(country, area, lang);
    const cHref = countryPath(country, lang);
    const aHref = areaPath(country, area, lang);
    const dataSourceLangAnchor = lang === 'bg' ? 'bg' : lang === 'de' ? 'de' : 'en';
    const dataSourcesHref = `${t.dataSourcesHref}#${dataSourceLangAnchor}-${country.dataSourceAnchor}`;

    const defaults = buildDefaultAreaCopy(country, area, lang);
    const title = (lang === 'en' || lang === 'bg') && area.customCopy?.title?.[lang] ? area.customCopy.title[lang] : defaults.title;
    const description = (lang === 'en' || lang === 'bg') && area.customCopy?.description?.[lang] ? area.customCopy.description[lang] : defaults.description;
    const h1 = (lang === 'en' || lang === 'bg') && area.customCopy?.h1?.[lang] ? area.customCopy.h1[lang] : defaults.h1;
    const lead = (lang === 'en' || lang === 'bg') && area.customCopy?.lead?.[lang] ? area.customCopy.lead[lang] : defaults.lead;
    const editorial = (lang === 'en' || lang === 'bg') && area.customCopy?.editorial?.[lang] ? area.customCopy.editorial[lang] : defaults.editorial;
    const faqs = (lang === 'en' || lang === 'bg') && area.customCopy?.faqs?.[lang] ? area.customCopy.faqs[lang] : defaults.faqs;

    const dataSourcesSummary = lang === 'bg'
        ? country.dataSourcesSummary.bg
        : lang === 'de'
            ? (DE_COUNTRIES[country.slug]?.dataSourcesSummary || country.dataSourcesSummary.en)
            : (NATIVE_COUNTRIES[lang]?.[country.slug]?.dataSourcesSummary || country.dataSourcesSummary.en);

    const breadcrumbs = [
        { label: t.labels.home, href: t.homeHref },
        { label: cName, href: cHref },
        { label: aName, href: aHref },
    ];

    const hasLive = area.liveCapabilities.positions || area.liveCapabilities.delays || area.liveCapabilities.boards;
    const badgesHtml = defaults.badges.map((b, i) =>
        `<span class="badge${hasLive && i < 2 ? ' live' : ''}">${esc(b)}</span>`
    ).join('');

    const shotKeys = area.screenshots?.length ? area.screenshots : country.screenshots || [];
    const firstShot = SCREENSHOTS[shotKeys[0]];
    const ogImage = firstShot ? firstShot.fallback : '/icon-512.png';

    const shotsSection = shotKeys.length
        ? renderScreenshotsCarousel({
            shotKeys,
            lang,
            heading: t.labels.shotsIn(aName),
            subtitle: '',
            linkCaptions: false,
            bandClass: 'place-shots-band',
        })
        : '';

    const areaBySlug = new Map(country.areas.map(a => [a.slug, a]));
    const neighbours = (area.neighbours || [])
        .map(slug => areaBySlug.get(slug))
        .filter(Boolean);

    const childDests = DESTINATIONS.filter(
        d => d.countrySlug === country.slug && d.parentAreaSlug === area.slug && d.langs.includes(lang)
    );
    const neighbourHtml = `<section class="place-section" aria-labelledby="related-title">
        <div class="page-wrap">
            <h2 id="related-title" class="section-heading">${esc(t.labels.relatedAreas(cName))}</h2>
            <ul class="neighbor-list">
                <li><a href="${esc(cHref)}">← ${esc(t.labels.allAreasIn(cName))}</a></li>
                ${childDests.map(d => `<li><a href="${esc(destinationPath(d, lang))}">${esc((d.content[lang] || d.content.en).name)}</a></li>`).join('\n                ')}
                ${neighbours.map(n => `<li><a href="${esc(areaPath(country, n, lang))}">${esc(localizedAreaName(country, n, lang))}</a></li>`).join('\n                ')}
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
                <span>${esc(cName)} · ${esc(area.nativeName || aName)}</span>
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
        ${t.labels.appUiNote ? `<div class="note-box">${esc(t.labels.appUiNote)}</div>` : ''}
    </div>
</section>
<section class="place-section">
    <div class="page-wrap">
        <div class="info-grid">
            <div class="info-card">
                <h2>${esc(t.labels.modesAndCities)}</h2>
                <p><strong>${esc(t.labels.modesPrefix)}</strong> ${esc(defaults.modes)}</p>
                <p><strong>${esc(t.labels.operatorsPrefix)}</strong> ${esc(defaults.operators)}</p>
                <ul class="city-chips">${defaults.cities.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
            </div>
            <div class="info-card">
                <h2>${esc(t.labels.liveData)}</h2>
                <p>${esc(defaults.liveSummary)}</p>
            </div>
            <div class="info-card">
                <h2>${esc(t.labels.offlineRouting)}</h2>
                <p>${esc(t.labels.offlineDesc)}</p>
            </div>
            <div class="info-card">
                <h2>${esc(t.labels.dataSourcesCard)}</h2>
                <p>${esc(dataSourcesSummary)}</p>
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
        alternatePaths: areaAlternatePaths(country, area),
        activeNav: 'coverage',
        ogImage,
        jsonLd: [
            organizationJsonLd(),
            softwareAppJsonLd({
                lang,
                description,
                areaServed: `${area.name.en}, ${country.name.en}`,
                screenshots: shotKeys,
            }),
            breadcrumbJsonLd(breadcrumbs),
            faqJsonLd(faqs),
        ],
        bodyHtml,
    });
}

export function renderDestinationPage(country, parentArea, dest, lang = 'en') {
    const t = UI[lang] || UI.en;
    const copy = dest.content[lang] || dest.content.en;
    const cName = localizedCountryName(country, lang);
    const pName = localizedAreaName(country, parentArea, lang);
    const cHref = countryPath(country, lang);
    const pHref = areaPath(country, parentArea, lang);
    const dHref = destinationPath(dest, lang);
    const dataSourceLangAnchor = lang === 'bg' ? 'bg' : lang === 'de' ? 'de' : 'en';
    const dataSourcesHref = `${t.dataSourcesHref}#${dataSourceLangAnchor}-${country.dataSourceAnchor}`;

    const dataSourcesSummary = lang === 'bg'
        ? country.dataSourcesSummary.bg
        : lang === 'de'
            ? (DE_COUNTRIES[country.slug]?.dataSourcesSummary || country.dataSourcesSummary.en)
            : country.dataSourcesSummary.en;

    const breadcrumbs = [
        { label: t.labels.home, href: t.homeHref },
        { label: cName, href: cHref },
        { label: pName, href: pHref },
        { label: copy.name, href: dHref },
    ];

    const badgesHtml = copy.badges.map((b, i) =>
        `<span class="badge${i < 2 ? ' tier' : ''}">${esc(b)}</span>`
    ).join('');

    const firstShot = SCREENSHOTS[dest.screenshots?.[0]];
    const ogImage = firstShot ? firstShot.fallback : '/icon-512.png';

    const shotsSection = dest.screenshots?.length
        ? renderScreenshotsCarousel({
            shotKeys: dest.screenshots,
            lang,
            heading: t.labels.shotsIn(copy.name),
            subtitle: '',
            linkCaptions: false,
            bandClass: 'place-shots-band',
        })
        : '';

    const bodyHtml = `
${renderBreadcrumbs(breadcrumbs)}
<section class="place-hero">
    <div class="page-wrap">
        <div class="place-hero-card">
            <div class="place-eyebrow">
                <span class="code-badge" aria-hidden="true">${esc(dest.code)}</span>
                <span>${esc(copy.eyebrow)}</span>
            </div>
            <h1>${esc(copy.h1)}</h1>
            <p class="place-lead">${esc(copy.lead)}</p>
            <div class="badge-row">${badgesHtml}</div>
            ${renderStoreActions(lang)}
        </div>
    </div>
</section>
${shotsSection}
<section class="place-section">
    <div class="page-wrap">
        <div class="editorial-block">
            ${copy.editorial.map(p => `<p>${p}</p>`).join('\n            ')}
        </div>
        <div class="note-box"><strong>${esc(copy.howToSelectTitle)}:</strong> ${copy.howToSelectBody}</div>
        ${t.labels.appUiNote ? `<div class="note-box">${esc(t.labels.appUiNote)}</div>` : ''}
    </div>
</section>
<section class="place-section">
    <div class="page-wrap">
        <div class="info-grid">
            <div class="info-card">
                <h2>${esc(t.labels.modesAndCities)}</h2>
                <p><strong>${esc(t.labels.modesPrefix)}</strong> ${esc(copy.modes)}</p>
                <p><strong>${esc(t.labels.operatorsPrefix)}</strong> ${esc(copy.operators)}</p>
                <ul class="city-chips">${copy.cities.map(c => `<li>${esc(c)}</li>`).join('')}</ul>
            </div>
            <div class="info-card">
                <h2>${esc(t.labels.liveData)}</h2>
                <p>${esc(copy.liveSummary)}</p>
            </div>
            <div class="info-card">
                <h2>${esc(copy.exclusionsTitle)}</h2>
                <p>${esc(copy.exclusionsBody)}</p>
            </div>
            <div class="info-card">
                <h2>${esc(t.labels.dataSourcesCard)}</h2>
                <p>${esc(dataSourcesSummary)}</p>
                <p><a href="${esc(dataSourcesHref)}">${esc(t.labels.dataSourcesLink)}</a></p>
            </div>
        </div>
    </div>
</section>
<section class="place-section" aria-labelledby="related-title">
    <div class="page-wrap">
        <h2 id="related-title" class="section-heading">${esc(t.labels.relatedAreas(cName))}</h2>
        <ul class="neighbor-list">
            <li><a href="${esc(pHref)}">← ${esc(pName)}</a></li>
            <li><a href="${esc(cHref)}">${esc(t.labels.allAreasIn(cName))}</a></li>
            <li><a href="${esc(areaPath(country, country.areas.find(a => a.slug === 'salzburg'), lang))}">${esc(localizedAreaName(country, country.areas.find(a => a.slug === 'salzburg'), lang))}</a></li>
            <li><a href="${esc(areaPath(country, country.areas.find(a => a.slug === 'vorarlberg'), lang))}">${esc(localizedAreaName(country, country.areas.find(a => a.slug === 'vorarlberg'), lang))}</a></li>
        </ul>
    </div>
</section>
${renderFaqsSection(copy.faqs, lang)}
`;

    return renderPage({
        lang,
        title: copy.title,
        description: copy.description,
        canonicalPath: dHref,
        alternatePaths: destinationAlternatePaths(dest),
        activeNav: 'coverage',
        ogImage,
        jsonLd: [
            organizationJsonLd(),
            softwareAppJsonLd({
                lang,
                description: copy.description,
                areaServed: dest.areaServed,
                screenshots: dest.screenshots || [],
            }),
            breadcrumbJsonLd(breadcrumbs),
            faqJsonLd(copy.faqs),
        ],
        bodyHtml,
    });
}

