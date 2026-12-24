import { UI, HOME_MULTI_CITY_SHOTS, HOME_BG_SHOTS, HOME_DE_SHOTS } from '../content/site.mjs';
import {
    COUNTRIES,
    TOTAL_COUNTRIES,
    TOTAL_AREAS,
    countryPath,
    areaPath,
    homeAlternatePaths,
    localizedCountryName,
    localizedAreaName,
    getFeaturedPlaces,
} from '../content/countries.mjs';
import { DE_HOME, DE_COUNTRIES } from '../content/locales/de.mjs';
import {
    esc,
    renderPage,
    renderStoreActions,
    renderScreenshotsCarousel,
    softwareAppJsonLd,
} from './layout.mjs';

export function renderHomePage(lang = 'en') {
    const isBg = lang === 'bg';
    const isDe = lang === 'de';
    const t = UI[lang];

    const title = isDe
        ? DE_HOME.title
        : isBg
            ? 'SPT — Градски транспорт София, България и Европа | Карта на живо и разписания'
            : `SPT — Simple Public Transit | Live Maps, Departures & Timetables Across ${TOTAL_COUNTRIES} Countries`;

    const description = isDe
        ? DE_HOME.description
        : isBg
            ? `Градски транспорт София, България и още ${TOTAL_COUNTRIES - 1} европейски държави на живо: карта на превозните средства, близки спирки, разписания и планиране на маршрути в ${TOTAL_AREAS} района без реклами.`
            : `Track live public transport vehicles, check real-time stop departures and plan journeys offline across ${TOTAL_AREAS} areas in ${TOTAL_COUNTRIES} European countries — including Sofia, London, Prague, Lisbon, Amsterdam and Zürich.`;

    const heroH1 = isDe
        ? DE_HOME.h1
        : isBg
            ? 'Обществен транспорт на живо — София, България и Европа'
            : 'Simple Public Transit';

    const heroLead = isDe
        ? DE_HOME.lead
        : isBg
            ? `Следете градски транспорт София и още ${TOTAL_AREAS - 1} района в ${TOTAL_COUNTRIES} европейски държави: позиции на живо, близки спирки, разписания и планиране на маршрути без реклами.`
            : `Find your next departure, follow live vehicles on the map and plan door-to-door public transport journeys across ${TOTAL_AREAS} areas in ${TOTAL_COUNTRIES} European countries — with zero ads or tracking.`;

    const features = isDe
        ? DE_HOME.features
        : isBg
            ? [
                {
                    h: 'Карта на транспорта на живо',
                    p: 'Следете автобуси, трамваи, тролейбуси и влакове на живо в България, Великобритания, Нидерландия, Чехия, Португалия, Румъния, Хърватия, Кипър, Литва, Норвегия, Финландия и Естония.',
                },
                {
                    h: 'Близки спирки',
                    p: 'Вижте спирките около вас с пешеходно разстояние и предстоящи тръгвания, групирани удобно по спирка.',
                },
                {
                    h: 'Линии, разписания и маршрути',
                    p: 'Разглеждайте линии и графици за автобуси, трамваи, метро, влакове и фериботи и планирайте маршрути с прекачване дори офлайн.',
                },
                {
                    h: 'Любими линии',
                    p: 'Запазете линиите, които ползвате всеки ден, за бърз достъп до разписания и филтриране на картата.',
                },
                {
                    h: 'Часове на тръгване и перони',
                    p: 'Проверявайте следващите тръгвания с реални закъснения, табла на живо (TfL, National Rail, Wiener Linien, Талин, Luas) и номера на перони.',
                },
            ]
            : [
                {
                    h: 'Live Vehicle Map',
                    p: 'Follow live GPS vehicles across Europe — including Bulgaria, the United Kingdom, the Netherlands, the Czech Republic, Portugal, Romania, Croatia, Cyprus, Lithuania, Norway, Finland and Estonia.',
                },
                {
                    h: 'Nearby Stops',
                    p: 'Find stops near you with walking distance and live upcoming departures at a glance.',
                },
                {
                    h: 'Routes & Offline Planner',
                    p: 'Browse buses, trams, metro, rail and ferries and plan door-to-door journeys offline once your area’s timetable is downloaded.',
                },
                {
                    h: 'Favourites',
                    p: 'Star your daily lines for instant timetable access and filter the map and departure lists to the services you ride.',
                },
                {
                    h: 'Live Departure Boards',
                    p: 'Check next departures with live delays, cancellations and platform numbers across Sofia, London TfL, GB National Rail, Switzerland, Vienna, Berlin, Norway, Finland, Tallinn and Ireland.',
                },
            ];

    const featured = isDe ? DE_HOME.spotlight : getFeaturedPlaces(lang);
    const featuredCards = featured.map(item => `<a class="place-card" href="${esc(item.href)}">
        <div class="place-card-top">
            <span class="code-badge" aria-hidden="true">${esc(item.code)}</span>
            <span class="badge live">${esc(item.badge)}</span>
        </div>
        <h3>${esc(item.name)}</h3>
        <p>${esc(item.subtitle)}</p>
        <span class="place-card-cta">${esc(t.labels.exploreArea(item.name))}</span>
    </a>`).join('\n');

    // On /de/, show DACHL countries first in the accordion
    const orderedCountries = isDe
        ? [
            ...COUNTRIES.filter(c => ['germany', 'austria', 'switzerland', 'liechtenstein'].includes(c.slug)),
            ...COUNTRIES.filter(c => !['germany', 'austria', 'switzerland', 'liechtenstein'].includes(c.slug)),
        ]
        : COUNTRIES;

    const coverageItems = orderedCountries.map((country, idx) => {
        const cHref = countryPath(country, lang);
        const cName = localizedCountryName(country, lang);
        const deCountry = isDe ? DE_COUNTRIES[country.slug] : null;
        const cCount = deCountry?.countLabel || country.countLabel[isBg ? 'bg' : 'en'];
        const cSummary = deCountry?.summary || country.summary[isBg ? 'bg' : 'en'];
        const areaLinks = country.nationwide
            ? ''
            : `<ul>${country.areas.map(area =>
                `<li><a href="${esc(areaPath(country, area, lang))}">${esc(localizedAreaName(country, area, lang))}</a></li>`
            ).join('')}</ul>`;
        const openAttr = idx === 0 ? ' open' : '';
        return `<details class="region"${openAttr}>
            <summary>
                <b class="code" aria-hidden="true">${esc(country.code)}</b>
                <strong>${esc(cName)}</strong>
                <em>${esc(cCount)}</em>
            </summary>
            <div class="region-body">
                <p>${esc(cSummary)}</p>
                <a class="region-country-link" href="${esc(cHref)}">${esc(t.labels.viewCountryPage(cName))}</a>
                ${areaLinks}
            </div>
        </details>`;
    }).join('\n');

    const shotsHeading = isDe
        ? 'SPT in Berlin, Wien, Zürich und ganz Europa'
        : isBg
            ? 'Разгледайте SPT в София и Европа'
            : 'Explore SPT across Europe';
    const shotsSub = isDe
        ? 'Echte Screenshots aus Berlin, Wien, Zürich, Prag, Amsterdam, Lissabon, Zagreb, Bukarest, Graz und Innsbruck.'
        : isBg
            ? 'Истински екрани от София, Букурещ, Прага, Лисабон, Загреб, Амстердам, Лондон, Цюрих, Виена и Никозия.'
            : 'Real screenshots from Sofia, London, Amsterdam, Lisbon, Prague, Bucharest, Zagreb, Zürich, Vienna, Berlin, Oslo, Helsinki, Vilnius and Nicosia.';
    const spotlightTitle = isDe
        ? DE_HOME.spotlightTitle
        : isBg
            ? 'Къде SPT работи най-силно на живо'
            : 'Where SPT shines with live data';
    const spotlightSub = isDe
        ? DE_HOME.spotlightSub
        : isBg
            ? `Отворете страницата на избрана държава за подробности, снимки от приложението и данните в реално време, или разгледайте всички ${TOTAL_COUNTRIES} държави и ${TOTAL_AREAS} района по-долу.`
            : `Jump straight to SPT’s flagship live-data countries, or browse all ${TOTAL_COUNTRIES} countries and ${TOTAL_AREAS} areas below.`;
    const coverageLead = isDe
        ? `SPT unterstützt ${TOTAL_AREAS} Fahrplanregionen in ${TOTAL_COUNTRIES} Ländern. Wählen Sie ein Land oder eine Region für Details zu Betreibern und Echtzeitdaten.`
        : isBg
            ? `SPT поддържа ${TOTAL_AREAS} района в ${TOTAL_COUNTRIES} държави. Изберете държава или район, за да видите пълното покритие и данните на живо.`
            : `SPT supports ${TOTAL_AREAS} timetable areas across ${TOTAL_COUNTRIES} countries. Open any country or area page to see covered cities, operators and live transit feeds.`;

    const uiNoteHtml = t.labels.appUiNote
        ? `<div class="page-wrap" style="padding-top: 24px;"><div class="note-box">${esc(t.labels.appUiNote)}</div></div>`
        : '';

    const bodyHtml = `
<section class="hero">
    <img src="/icon-512.png" alt="SPT app icon" width="240" height="240" class="hero-icon">
    <h1>${esc(heroH1)}</h1>
    <p>${esc(heroLead)}</p>
    ${renderStoreActions(lang)}
</section>

<section class="features">
    <div class="features-grid">
        ${features.map(f => `<div class="feature-card"><h3>${esc(f.h)}</h3><p>${esc(f.p)}</p></div>`).join('\n        ')}
    </div>
</section>
${uiNoteHtml}

<section class="spotlight" aria-labelledby="spotlight-title">
    <div class="spotlight-inner">
        <h2 id="spotlight-title" class="section-heading">${esc(spotlightTitle)}</h2>
        <p class="section-sub">${esc(spotlightSub)}</p>
        <div class="spotlight-grid">
            ${featuredCards}
        </div>
    </div>
</section>

${renderScreenshotsCarousel({
    shotKeys: isDe ? HOME_DE_SHOTS : isBg ? HOME_BG_SHOTS : HOME_MULTI_CITY_SHOTS,
    lang,
    heading: shotsHeading,
    subtitle: shotsSub,
    linkCaptions: true,
    bandClass: 'screenshots',
})}

<section class="cities" id="coverage" aria-labelledby="coverage-title">
    <div class="cities-card">
        <h2 id="coverage-title">${esc(t.labels.countries)}</h2>
        <p>${esc(coverageLead)}</p>
        ${coverageItems}
        <a class="coverage-docs-link" href="${esc(t.dataSourcesHref)}">${esc(t.labels.dataSourcesLink)}</a>
    </div>
</section>
`;

    return renderPage({
        lang,
        title,
        description,
        canonicalPath: t.homeHref,
        alternatePaths: homeAlternatePaths(),
        activeNav: 'home',
        ogImage: isDe ? '/screenshots/berlin-alexanderplatz.jpg' : '/screen1.png',
        jsonLd: [
            softwareAppJsonLd({
                lang,
                description,
                areaServed: COUNTRIES.map(c => c.name.en),
            }),
        ],
        bodyHtml,
    });
}
