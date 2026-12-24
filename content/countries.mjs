import { bulgaria } from './regions/bulgaria.mjs';
import { unitedKingdom } from './regions/united-kingdom.mjs';
import { germany } from './regions/germany.mjs';
import { switzerland } from './regions/switzerland.mjs';
import { austria } from './regions/austria.mjs';
import { europeMetroCountries } from './regions/europe-metros.mjs';
import { nationwideCountries } from './regions/nationwide.mjs';
import { DE_COUNTRIES, DE_AREA_NAMES } from './locales/de.mjs';
import { NATIVE_COUNTRIES, NATIVE_AREAS } from './locales/europe-native.mjs';

export const COUNTRIES = [
    bulgaria,
    unitedKingdom,
    germany,
    switzerland,
    austria,
    ...europeMetroCountries,
    ...nationwideCountries,
];

export const TOTAL_COUNTRIES = COUNTRIES.length;
export const TOTAL_AREAS = COUNTRIES.reduce(
    (sum, c) => sum + (c.nationwide ? 1 : c.areas.length),
    0
);

export const HOME_LANGS = ['en', 'bg', 'de'];

export function countrySupportedLangs(country) {
    const langs = ['en', 'bg', 'de'];
    for (const [lang, map] of Object.entries(NATIVE_COUNTRIES)) {
        if (map[country.slug]) langs.push(lang);
    }
    return langs;
}

export function areaSupportedLangs(country, area) {
    const langs = ['en', 'bg', 'de'];
    for (const [lang, countryMap] of Object.entries(NATIVE_AREAS)) {
        if (countryMap[country.slug]?.[area.slug]) langs.push(lang);
    }
    return langs;
}

export function countryPath(country, lang = 'en') {
    if (lang === 'en') return `/${country.slug}/`;
    const supported = countrySupportedLangs(country);
    if (!supported.includes(lang)) return `/${country.slug}/`;
    return `/${lang}/${country.slug}/`;
}

export function areaPath(country, area, lang = 'en') {
    if (lang === 'en') return `/${country.slug}/${area.slug}/`;
    const supported = areaSupportedLangs(country, area);
    if (!supported.includes(lang)) return `/${country.slug}/${area.slug}/`;
    return `/${lang}/${country.slug}/${area.slug}/`;
}

export function homeAlternatePaths() {
    return { en: '/', bg: '/bg/', de: '/de/' };
}

export function countryAlternatePaths(country) {
    const map = {};
    for (const lang of countrySupportedLangs(country)) {
        map[lang] = lang === 'en' ? `/${country.slug}/` : `/${lang}/${country.slug}/`;
    }
    return map;
}

export function areaAlternatePaths(country, area) {
    const map = {};
    for (const lang of areaSupportedLangs(country, area)) {
        map[lang] = lang === 'en'
            ? `/${country.slug}/${area.slug}/`
            : `/${lang}/${country.slug}/${area.slug}/`;
    }
    return map;
}

export function localizedCountryName(country, lang) {
    if (lang === 'en' || lang === 'bg') return country.name[lang];
    if (lang === 'de') return DE_COUNTRIES[country.slug]?.name || country.name.en;
    return NATIVE_COUNTRIES[lang]?.[country.slug]?.countryName || country.name.en;
}

export function localizedAreaName(country, area, lang) {
    if (lang === 'en' || lang === 'bg') return area.name[lang];
    if (lang === 'de') return DE_AREA_NAMES[country.slug]?.[area.slug] || area.name.en;
    return NATIVE_AREAS[lang]?.[country.slug]?.[area.slug]?.name || area.name.en;
}

export function getFeaturedPlaces(lang = 'en') {
    if (lang === 'bg') {
        return [
            { code: 'BG', name: 'София', subtitle: 'Автобуси, трамваи и тролейбуси на живо (GPS), известия от ЦГМ и метро.', badge: 'Карта на живо + Известия', href: '/bg/bulgaria/sofia/' },
            { code: 'BG', name: 'Стара Загора', subtitle: 'Реални GPS позиции на тролейбуси и автобуси и актуални тръгвания.', badge: 'Карта на живо (GPS)', href: '/bg/bulgaria/stara-zagora/' },
            { code: 'BG', name: 'Благоевград', subtitle: 'Автобуси на живо върху картата и офлайн разписания по спирки.', badge: 'Карта на живо (GPS)', href: '/bg/bulgaria/blagoevgrad/' },
            { code: 'UK', name: 'Лондон', subtitle: 'Автобуси на живо, табла на TfL за Tube и Elizabeth line, перони National Rail.', badge: 'TfL + Автобуси + Влакове', href: '/bg/united-kingdom/london/' },
            { code: 'NL', name: 'Нидерландия', subtitle: 'Позиции, закъснения и известия на живо от OVapi за Амстердам (GVB), Ротердам, Хага и NS.', badge: 'GPS + Известия на живо', href: '/bg/netherlands/' },
            { code: 'NO', name: 'Норвегия', subtitle: 'Позиции и прогнози на живо от Entur за Осло, Трондхайм, Берген и влакове Vy.', badge: 'Цялата страна на живо', href: '/bg/norway/' },
            { code: 'FI', name: 'Финландия', subtitle: 'Хелзинки (HSL), влакове VR и Турку (Föli) с позиции и закъснения на живо.', badge: 'HSL · VR · Föli на живо', href: '/bg/finland/' },
            { code: 'LT', name: 'Литва', subtitle: 'Автобуси и тролейбуси на живо във Вилнюс, Каунас и Клайпеда, известия и влакове LTG Link.', badge: 'GPS + Известия на живо', href: '/bg/lithuania/' },
            { code: 'EE', name: 'Естония', subtitle: 'Карта и табла на живо в Талин, плюс реални позиции на влаковете Elron в цялата страна.', badge: 'Талин + Elron на живо', href: '/bg/estonia/' },
            { code: 'CH', name: 'Цюрих и Швейцария', subtitle: 'Официални прогнози на живо във всички 26 кантона и официални цветове ZVV.', badge: '26 кантона на живо', href: '/bg/switzerland/zurich/' },
            { code: 'AT', name: 'Виена и Щирия', subtitle: 'Табла на живо на Wiener Linien във Виена и актуални закъснения в Грац.', badge: 'Wiener Linien + Грац', href: '/bg/austria/vienna/' },
            { code: 'DE', name: 'Берлин и Германия', subtitle: 'VBB на живо в Берлин и Бранденбург, KVV и DELFI прогнози в 16 провинции.', badge: 'VBB · KVV · DELFI', href: '/bg/germany/berlin/' },
            { code: 'CZ', name: 'Прага (PID)', subtitle: 'Трамваи, автобуси и крайградски влакове на живо в Прага и Средна Бохемия + известия.', badge: 'GPS + Известия на живо', href: '/bg/czechia/prague/' },
            { code: 'RO', name: 'Букурещ (STB)', subtitle: 'Автобуси, трамваи и тролейбуси на живо в Букурещ и Илфов + метро Metrorex.', badge: 'GPS + Известия на живо', href: '/bg/romania/bucharest/' },
            { code: 'PT', name: 'Лисабон (Carris)', subtitle: 'Трамваи (28E, 15E) и автобуси на живо от Carris и Carris Met., метро и влакове CP.', badge: 'Carris + Метро + CP', href: '/bg/portugal/lisbon/' },
        ];
    }
    return [
        { code: 'BG', name: 'Sofia', subtitle: 'Live GPS buses, trams & trolleybuses, Sofia Traffic alerts, delays and metro timetables.', badge: 'Live GPS + Alerts', href: '/bulgaria/sofia/' },
        { code: 'UK', name: 'London', subtitle: 'Live BODS bus GPS, live TfL Tube/DLR/Elizabeth boards, National Rail platforms & alerts.', badge: 'Live TfL + Buses + Rail', href: '/united-kingdom/london/' },
        { code: 'NL', name: 'Netherlands', subtitle: 'Nationwide OVapi live GPS, delays & alerts across Amsterdam (GVB), Rotterdam (RET), The Hague & NS trains.', badge: 'Live GPS + Alerts', href: '/netherlands/' },
        { code: 'CZ', name: 'Prague (PID)', subtitle: 'Live PID trams, buses, ferries & suburban trains across Prague and Central Bohemia with delays & alerts.', badge: 'Live GPS + Alerts', href: '/czechia/prague/' },
        { code: 'PT', name: 'Lisbon', subtitle: 'Live Carris trams (28E, 15E) & Carris Metropolitana buses, live alerts, Metro de Lisboa & CP rail.', badge: 'Live GPS + Alerts', href: '/portugal/lisbon/' },
        { code: 'RO', name: 'Bucharest', subtitle: 'Live STB buses, trams & trolleybuses across Bucharest & Ilfov, live delays & alerts plus Metrorex.', badge: 'Live GPS + Alerts', href: '/romania/bucharest/' },
        { code: 'HR', name: 'Zagreb', subtitle: 'Live ZET trams & buses with real-time delays plus HŽPP commuter and intercity rail.', badge: 'Live ZET + HŽPP Rail', href: '/croatia/zagreb/' },
        { code: 'NO', name: 'Norway', subtitle: 'Nationwide Entur live vehicle positions and delay forecasts across Oslo, Vy rail, Trondheim & Bergen.', badge: 'Live Nationwide', href: '/norway/' },
        { code: 'FI', name: 'Finland', subtitle: 'Live vehicle GPS and delays for Helsinki (HSL), VR national trains and Turku (Föli).', badge: 'Live HSL · VR · Föli', href: '/finland/' },
        { code: 'LT', name: 'Lithuania', subtitle: 'Live GPS buses & trolleybuses, delays and alerts across Vilnius, Kaunas & Klaipėda plus LTG Link rail.', badge: 'Live GPS + Alerts', href: '/lithuania/' },
        { code: 'CY', name: 'Cyprus', subtitle: 'Live island-wide bus GPS and delays merging all 7 official Cypriot operators from Nicosia to Paphos.', badge: 'Live Island-Wide', href: '/cyprus/' },
        { code: 'CH', name: 'Zürich & Switzerland', subtitle: 'Official Swiss live predictions across all 26 cantons, plus official VBZ/ZVV colours & boards in Zürich.', badge: 'Live All 26 Cantons', href: '/switzerland/zurich/' },
        { code: 'EE', name: 'Estonia', subtitle: 'Live vehicle map and stop departure boards in Tallinn, plus live Elron passenger train tracking.', badge: 'Live Tallinn + Elron', href: '/estonia/' },
        { code: 'AT', name: 'Vienna & Styria', subtitle: 'Live Wiener Linien U-Bahn, tram & bus boards in Vienna, plus live Verbund Linie delays in Graz.', badge: 'Live Boards + Delays', href: '/austria/vienna/' },
        { code: 'DE', name: 'Berlin & Germany', subtitle: 'Live VBB updates in Berlin & Brandenburg, KVV in Baden-Württemberg and DELFI delays across 16 states.', badge: 'Live VBB · KVV · DELFI', href: '/germany/berlin/' },
    ];
}
