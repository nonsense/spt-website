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
    organizationJsonLd,
    websiteJsonLd,
    softwareAppJsonLd,
    faqJsonLd,
} from './layout.mjs';
import { renderCoverageMatrixTable } from './guides.mjs';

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

    const summaryContent = isDe
        ? {
            heading: 'Was ist SPT (Simple Public Transit)?',
            body: `SPT ist eine kostenlose, werbefreie ÖPNV-App für iPhone (iOS 17+) und Android (Google Play, F-Droid & signierte FOSS-APK), die ${TOTAL_AREAS} Regionen in ${TOTAL_COUNTRIES} europäischen Ländern abdeckt. Jede Region lädt den offiziellen GTFS-Fahrplan lokal aufs Smartphone für echte Offline-Routenplanung — und ergänzt online Live-GPS-Fahrzeuge in 12 Ländern sowie Live-Verspätungen oder Abfahrtstafeln in 17 Ländern, ganz ohne Tracking oder Benutzerkonto.`,
            stats: [
                { v: `${TOTAL_COUNTRIES} Länder · ${TOTAL_AREAS} Regionen`, l: 'Europa in einer App' },
                { v: '12 Länder Live-GPS', l: '17 mit Live-Verspätungen/Tafeln' },
                { v: '100 % Offline-Routing', l: 'GTFS-Fahrpläne lokal gespeichert' },
                { v: '0 Werbung · 0 Tracking', l: 'Kostenlos für iOS & Android' },
            ],
            guides: [
                { href: t.offlineHref, title: 'Offline-ÖPNV-Routenplaner für Europa →', desc: 'Wie echtes Offline-Umsteigen ohne Roaming funktioniert' },
                { href: t.compareHref, title: 'SPT vs. Google Maps, Citymapper & Moovit →', desc: 'Ehrlicher Funktionsvergleich zu Werbung, Datenschutz & Offline-Modus' },
            ],
            matrixHeading: 'Alle 20 Länder auf einen Blick (Live-Daten & Offline-Abdeckung)',
            matrixSub: 'Jedes Land unten unterstützt nach dem Download Offline-Haltestellen, Fahrpläne und Routenplanung.',
            areasHeading: 'Alle 81 Regionen nach Land durchsuchen',
            faqs: [
                {
                    q: 'Funktioniert SPT wirklich offline ohne mobiles Internet?',
                    a: `Ja. Nach dem Herunterladen einer der ${TOTAL_AREAS} Regionen in den Einstellungen liegen alle Haltestellen, Linien, Fahrpläne und Umsteigezeiten lokal auf dem Gerät. Haltestellensuche, Fahrpläne und Routenplanung funktionieren auch im Flugmodus oder ohne Roaming.`,
                },
                {
                    q: 'Ist SPT kostenlos und werbefrei?',
                    a: 'Ja. SPT ist auf iOS und Android komplett kostenlos, enthält keine Werbung, keine Abo-Paywalls, keine Analyse- oder Tracking-SDKs und erfordert kein Benutzerkonto.',
                },
                {
                    q: 'In welchen Ländern zeigt SPT Live-Fahrzeugpositionen (GPS) auf der Karte?',
                    a: 'SPT zeigt Live-GPS-Positionen in 12 europäischen Ländern: Bulgarien (Sofia, Stara Sagora, Blagoewgrad), Großbritannien (BODS-Busse), Niederlande (OVapi), Tschechien (Prag PID), Portugal (Lissabon Carris), Rumänien (Bukarest STB), Kroatien (Zagreb ZET), Zypern, Norwegen (Entur), Finnland (Helsinki HSL, Turku Föli, VR-Züge), Litauen und Estland (Tallinn & Elron).',
                },
                {
                    q: 'Welche Länder haben Live-Verspätungen oder Live-Abfahrtstafeln?',
                    a: 'Insgesamt 17 Länder bieten Echtzeitdaten — darunter alle 16 deutschen Bundesländer (DELFI, VBB Berlin/Brandenburg, KVV), alle 26 Schweizer Kantone und Liechtenstein (opentransportdata.swiss), Österreich (Wiener Linien & Steiermark/Graz), Großbritannien (TfL London & National Rail mit Gleisen), Irland (Irish Rail & Luas) sowie die 12 Länder mit Live-GPS.',
                },
                {
                    q: 'Gibt es SPT für iPhone und Android (auch ohne Google Play Services)?',
                    a: 'Ja. SPT ist im Apple App Store für iOS 17+ verfügbar sowie für Android 8+ über Google Play Testing, das offizielle F-Droid-Repository von SPT und als direkt signierte FOSS-APK ganz ohne Google Play Services.',
                },
                {
                    q: 'Woher stammen die Fahrpläne und Echtzeitdaten in SPT?',
                    a: 'SPT nutzt ausschließlich offizielle offene Verkehrsdaten (GTFS und GTFS-Realtime) von Verkehrsverbünden und nationalen Zugangspunkten wie mobi.nrw/DELFI, VBB, opentransportdata.swiss, Mobilitätsverbünde Österreich, Wiener Linien, TfL, BODS, OVapi, PID, Entur und Sofia Traffic.',
                },
            ],
        }
        : isBg
            ? {
                heading: 'Какво е SPT (Simple Public Transit)?',
                body: `SPT е безплатно приложение за обществен транспорт без реклами за iPhone (iOS 17+) и Android (Google Play, F-Droid и подписан FOSS APK), което покрива ${TOTAL_AREAS} района в ${TOTAL_COUNTRIES} европейски държави. Всеки район съхранява официалното GTFS разписание локално на телефона за истинско офлайн планиране на маршрути — а онлайн добавя GPS позиции на живо в 12 държави и закъснения или табла на живо в 17 държави, без проследяване и без акаунт.`,
                stats: [
                    { v: `${TOTAL_COUNTRIES} държави · ${TOTAL_AREAS} района`, l: 'Европа в едно приложение' },
                    { v: '12 държави с GPS на живо', l: '17 със закъснения или табла' },
                    { v: '100% офлайн маршрути', l: 'GTFS разписания локално' },
                    { v: '0 реклами · 0 проследяване', l: 'Безплатно за iOS и Android' },
                ],
                guides: [
                    { href: t.offlineHref, title: 'Офлайн планиране на маршрути в Европа →', desc: 'Как работят спирките, разписанията и прекачванията без роуминг' },
                    { href: t.compareHref, title: 'SPT срещу Google Maps, Citymapper и Moovit →', desc: 'Честно сравнение за реклами, поверителност и офлайн режим' },
                ],
                matrixHeading: 'Всички 20 държави на един поглед (на живо и офлайн)',
                matrixSub: 'Всяка държава по-долу поддържа офлайн спирки, разписания и планиране на маршрути след изтегляне.',
                areasHeading: 'Разгледайте всички 81 района по държава',
                faqs: [
                    {
                        q: 'Работи ли SPT наистина офлайн без мобилен интернет?',
                        a: `Да. След като изтеглите някой от ${TOTAL_AREAS}-те района в Настройки, всички спирки, линии, разписания и прекачвания се съхраняват локално на телефона. Търсенето на спирки, разписанията и планирането на маршрути работят дори в метрото или без роуминг.`,
                    },
                    {
                        q: 'Наистина ли е безплатно и без реклами?',
                        a: 'Да. SPT е напълно безплатно за iOS и Android — без реклами, без абонаменти, без аналитика или проследяващи SDK-та и без нужда от регистрация.',
                    },
                    {
                        q: 'В кои държави SPT показва GPS позиции на живо на картата?',
                        a: 'SPT показва GPS позиции на живо в 12 европейски държави: България (София, Стара Загора, Благоевград), Великобритания (автобуси BODS), Нидерландия (OVapi), Чехия (Прага PID), Португалия (Лисабон Carris), Румъния (Букурещ STB), Хърватия (Загреб ZET), Кипър, Норвегия (Entur), Финландия (Хелзинки HSL, Турку Föli, влакове VR), Литва и Естония (Талин и Elron).',
                    },
                    {
                        q: 'Кои държави имат закъснения или табла за заминавания на живо?',
                        a: 'Общо 17 държави поддържат данни на живо — включително всички 5 български града, Великобритания (TfL Лондон и National Rail с перони), Германия (DELFI, VBB Берлин, KVV), Швейцария (26 кантона) и Лихтенщайн, Австрия (Виена и Щирия/Грац), Ирландия (Irish Rail и Luas) и 12-те държави с GPS на живо.',
                    },
                    {
                        q: 'Налично ли е SPT за iPhone и Android (включително F-Droid)?',
                        a: 'Да. SPT е в Apple App Store за iOS 17+ и за Android 8+ чрез Google Play testing, нашето F-Droid хранилище и директен подписан FOSS APK без Google Play Services.',
                    },
                    {
                        q: 'Откъде SPT взима разписанията и данните на живо?',
                        a: 'От официални отворени транспортни данни (GTFS и GTFS-Realtime) като Sofia Traffic (ЦГМ), sipbg.gov.bg, TfL, BODS, National Rail, OVapi, PID/Golemio, TPBI, ZET, Carris, Entur, HSL, opentransportdata.swiss, DELFI/VBB и Wiener Linien.',
                    },
                ],
            }
            : {
                heading: 'What is SPT (Simple Public Transit)?',
                body: `SPT is a free, ad-free public transport app for iPhone (iOS 17+) and Android (Google Play, F-Droid & signed FOSS APK) covering ${TOTAL_AREAS} areas across ${TOTAL_COUNTRIES} European countries. Every area stores its official GTFS timetable locally on your phone for true offline transfer routing — while layering live GPS vehicle maps in 12 countries and live delays or departure boards in 17 countries, with zero tracking and no account required.`,
                stats: [
                    { v: `${TOTAL_COUNTRIES} Countries · ${TOTAL_AREAS} Areas`, l: 'One app across Europe' },
                    { v: '12 Countries Live GPS', l: '17 with live delays or boards' },
                    { v: '100% Offline Routing', l: 'Full GTFS timetables on-device' },
                    { v: '0 Ads · 0 Tracking', l: 'Free on iOS & Android (FOSS)' },
                ],
                guides: [
                    { href: t.offlineHref, title: 'Offline Public Transport Planner for Europe →', desc: 'How true offline stop search, schedules and transfer routing work without roaming' },
                    { href: t.compareHref, title: 'SPT vs. Google Maps, Citymapper & Moovit →', desc: 'Honest comparison of offline routing, ads, privacy, live GPS and trade-offs' },
                ],
                matrixHeading: 'All 20 European countries at a glance',
                matrixSub: 'Every country below supports offline stop lookup, full timetables and transfer routing once downloaded — plus live data where official feeds are published.',
                areasHeading: 'Browse all 81 downloadable areas by country',
                faqs: [
                    {
                        q: 'Does SPT really work offline without mobile data?',
                        a: `Yes. Once you download any of SPT’s ${TOTAL_AREAS} areas in Settings, every stop, route, timetable and platform transfer is stored locally on your device. Stop search, schedules and multi-transfer journey planning all work offline — including underground or with roaming turned off.`,
                    },
                    {
                        q: 'Is SPT really free with no ads or tracking?',
                        a: 'Yes. SPT is completely free on iOS and Android with zero banner ads, no paid subscription tiers, no analytics or ad-tracking SDKs, and no user account required.',
                    },
                    {
                        q: 'Which European countries have live GPS vehicle positions on the map?',
                        a: 'SPT shows live reported GPS vehicle locations in 12 countries: Bulgaria (Sofia, Stara Zagora, Blagoevgrad), Great Britain (BODS buses), the Netherlands (OVapi), Czech Republic (Prague PID), Portugal (Lisbon Carris), Romania (Bucharest STB), Croatia (Zagreb ZET), Cyprus (all 7 operators), Norway (Entur), Finland (Helsinki HSL, Turku Föli, VR trains), Lithuania (VisiMaršrutai) and Estonia (Tallinn & Elron trains).',
                    },
                    {
                        q: 'Which countries have live departure boards or live delay predictions?',
                        a: 'Seventeen countries have live updates — including all 12 live-GPS countries plus Germany (all 16 states via DELFI, VBB Berlin/Brandenburg and KVV), Switzerland (all 26 cantons) and Liechtenstein, Austria (Vienna Wiener Linien & Styria/Graz), United Kingdom (London TfL & GB National Rail with platforms) and Ireland (Irish Rail & Dublin Luas).',
                    },
                    {
                        q: 'Is SPT available on both iOS and Android (including F-Droid)?',
                        a: 'Yes. SPT runs on iOS 17+ via the Apple App Store and on Android 8+ via Google Play testing, SPT’s F-Droid repository, and direct signed FOSS APK downloads with zero Google Play Services required.',
                    },
                    {
                        q: 'Where does SPT get its timetables and live transit data?',
                        a: 'SPT uses official open transit data (GTFS and GTFS-Realtime) published by transit authorities and national access points — including Sofia Traffic, TfL, BODS, National Rail, OVapi, PID/Golemio, TPBI, ZET, Carris, Motion Bus Card, Entur, HSL/Digitraffic, opentransportdata.swiss, DELFI/VBB and Wiener Linien.',
                    },
                ],
            };

    const homeShotKeys = isDe ? HOME_DE_SHOTS : isBg ? HOME_BG_SHOTS : HOME_MULTI_CITY_SHOTS;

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

<section class="summary-band" aria-labelledby="about-spt-title">
    <div class="page-wrap">
        <div class="summary-card">
            <h2 id="about-spt-title" class="section-heading">${esc(summaryContent.heading)}</h2>
            <p class="summary-lead">${esc(summaryContent.body)}</p>
            <div class="stats-grid">
                ${summaryContent.stats.map(s => `<div class="stat-pill"><strong>${esc(s.v)}</strong><span>${esc(s.l)}</span></div>`).join('\n                ')}
            </div>
            <div class="guide-links-grid">
                ${summaryContent.guides.map(g => `<a class="guide-link-card" href="${esc(g.href)}"><strong>${esc(g.title)}</strong><span>${esc(g.desc)}</span></a>`).join('\n                ')}
            </div>
        </div>
    </div>
</section>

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
    shotKeys: homeShotKeys,
    lang,
    heading: shotsHeading,
    subtitle: shotsSub,
    linkCaptions: true,
    bandClass: 'screenshots',
})}

<section class="cities" id="coverage" aria-labelledby="coverage-title">
    <div class="cities-matrix-wrap">
        <h2 id="coverage-title" class="section-heading">${esc(summaryContent.matrixHeading)}</h2>
        <p class="section-sub">${esc(summaryContent.matrixSub)}</p>
        ${renderCoverageMatrixTable(lang)}
    </div>
    <div class="cities-card">
        <h3>${esc(summaryContent.areasHeading)}</h3>
        <p>${esc(coverageLead)}</p>
        ${coverageItems}
        <a class="coverage-docs-link" href="${esc(t.dataSourcesHref)}">${esc(t.labels.dataSourcesLink)}</a>
    </div>
</section>

<section class="home-faq" aria-labelledby="home-faq-title">
    <div class="page-wrap">
        <h2 id="home-faq-title" class="section-heading">${esc(t.labels.faqTitle)}</h2>
        <div class="faq-list">
            ${summaryContent.faqs.map((item, idx) => `<details class="faq-item"${idx === 0 ? ' open' : ''}>
                <summary>${esc(item.q)}</summary>
                <p>${esc(item.a)}</p>
            </details>`).join('\n            ')}
        </div>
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
            organizationJsonLd(),
            websiteJsonLd(),
            softwareAppJsonLd({
                lang,
                description,
                areaServed: COUNTRIES.map(c => c.name.en),
                screenshots: homeShotKeys,
            }),
            faqJsonLd(summaryContent.faqs),
        ],
        bodyHtml,
    });
}
