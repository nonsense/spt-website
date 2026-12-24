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
            { code: 'BG', name: 'България', subtitle: 'Автобуси, трамваи и тролейбуси на живо (GPS) в София, Стара Загора и Благоевград, закъснения в Плевен и Ямбол, известия и метро.', badge: 'Карта на живо + Известия', href: '/bg/bulgaria/' },
            { code: 'UK', name: 'Обединено кралство', subtitle: 'Автобуси на живо (BODS) във Великобритания, табла TfL в Лондон и перони National Rail на живо.', badge: 'TfL + Автобуси + Влакове', href: '/bg/united-kingdom/' },
            { code: 'NL', name: 'Нидерландия', subtitle: 'Позиции, закъснения и известия на живо от OVapi за Амстердам (GVB), Ротердам (RET), Хага, Утрехт и NS.', badge: 'GPS + Известия на живо', href: '/bg/netherlands/' },
            { code: 'CZ', name: 'Чехия', subtitle: 'Трамваи, автобуси, фериботи и крайградски влакове PID на живо в Прага и Средна Бохемия + известия.', badge: 'GPS + Известия на живо', href: '/bg/czech-republic/' },
            { code: 'PT', name: 'Португалия', subtitle: 'Трамваи (28E, 15E) и автобуси на живо от Carris и Carris Met. в Лисабон, известия, метро и влакове CP.', badge: 'Carris + Метро + CP', href: '/bg/portugal/' },
            { code: 'RO', name: 'Румъния', subtitle: 'Автобуси, трамваи и тролейбуси STB на живо в Букурещ и Илфов, закъснения, известия TPBI и метро Metrorex.', badge: 'GPS + Известия на живо', href: '/bg/romania/' },
            { code: 'HR', name: 'Хърватия', subtitle: 'Трамваи и автобуси ZET на живо със закъснения в Загреб + крайградски и междуградски влакове HŽPP.', badge: 'ZET на живо + HŽPP', href: '/bg/croatia/' },
            { code: 'CY', name: 'Кипър', subtitle: 'Автобуси на живо (GPS) и закъснения в цял Кипър — Никозия, Лимасол, Ларнака, Пафос и междуградски линии.', badge: 'Цялата страна на живо', href: '/bg/cyprus/' },
            { code: 'NO', name: 'Норвегия', subtitle: 'Позиции и прогнози на живо от Entur за Осло, Трондхайм, Берген, фериботи и влакове Vy.', badge: 'Цялата страна на живо', href: '/bg/norway/' },
            { code: 'FI', name: 'Финландия', subtitle: 'Хелзинки (HSL), национални влакове VR и Турку (Föli) с позиции и закъснения на живо.', badge: 'HSL · VR · Föli на живо', href: '/bg/finland/' },
            { code: 'LT', name: 'Литва', subtitle: 'Автобуси и тролейбуси на живо във Вилнюс, Каунас и Клайпеда, известия и влакове LTG Link.', badge: 'GPS + Известия на живо', href: '/bg/lithuania/' },
            { code: 'EE', name: 'Естония', subtitle: 'Карта и табла на живо в Талин, плюс реални позиции на влаковете Elron в цялата страна.', badge: 'Талин + Elron на живо', href: '/bg/estonia/' },
            { code: 'CH', name: 'Швейцария', subtitle: 'Официални прогнози на живо във всички 26 кантона, плюс цветове ZVV и табла в Цюрих.', badge: '26 кантона на живо', href: '/bg/switzerland/' },
            { code: 'AT', name: 'Австрия', subtitle: 'Табла на живо на Wiener Linien във Виена, актуални закъснения в Щирия (Грац) и влакове ÖBB в 7 региона.', badge: 'Wiener Linien + Грац', href: '/bg/austria/' },
            { code: 'DE', name: 'Германия', subtitle: 'VBB на живо в Берлин и Бранденбург, KVV в Баден-Вюртемберг и прогнози DELFI в 16 провинции.', badge: 'VBB · KVV · DELFI', href: '/bg/germany/' },
        ];
    }
    return [
        { code: 'BG', name: 'Bulgaria', subtitle: 'Live GPS buses, trams & trolleybuses in Sofia, Stara Zagora & Blagoevgrad, live delays in Pleven & Yambol, Sofia alerts and metro.', badge: 'Live GPS + Alerts', href: '/bulgaria/' },
        { code: 'UK', name: 'United Kingdom', subtitle: 'Live BODS bus GPS across Great Britain, live National Rail platforms, and live TfL Tube, DLR & Elizabeth line boards in London.', badge: 'Live TfL + Buses + Rail', href: '/united-kingdom/' },
        { code: 'NL', name: 'Netherlands', subtitle: 'Nationwide OVapi live GPS, delays & alerts across Amsterdam (GVB), Rotterdam (RET), The Hague, Utrecht & NS trains.', badge: 'Live GPS + Alerts', href: '/netherlands/' },
        { code: 'CZ', name: 'Czech Republic', subtitle: 'Live PID trams, buses, ferries & suburban trains across Prague and Central Bohemia with Golemio delays & service alerts.', badge: 'Live GPS + Alerts', href: '/czech-republic/' },
        { code: 'PT', name: 'Portugal', subtitle: 'Live Carris trams (28E, 15E) & Carris Metropolitana buses in Lisbon, live alerts, Metro de Lisboa & CP rail.', badge: 'Live GPS + Alerts', href: '/portugal/' },
        { code: 'RO', name: 'Romania', subtitle: 'Live STB buses, trams & trolleybuses across Bucharest & Ilfov, TPBI delays & service alerts plus Metrorex.', badge: 'Live GPS + Alerts', href: '/romania/' },
        { code: 'HR', name: 'Croatia', subtitle: 'Live ZET trams & buses across Zagreb with real-time delays plus HŽPP commuter and intercity rail.', badge: 'Live ZET + HŽPP Rail', href: '/croatia/' },
        { code: 'CY', name: 'Cyprus', subtitle: 'Live nationwide bus GPS and delays merging all 7 official Cypriot operators across Nicosia, Limassol, Larnaca & Paphos.', badge: 'Live Nationwide', href: '/cyprus/' },
        { code: 'NO', name: 'Norway', subtitle: 'Nationwide Entur live vehicle positions and delay forecasts across Oslo, Vy rail, Trondheim, Bergen & ferries.', badge: 'Live Nationwide', href: '/norway/' },
        { code: 'FI', name: 'Finland', subtitle: 'Live vehicle GPS and delays for Helsinki (HSL), VR national trains nationwide and Turku (Föli) buses.', badge: 'Live HSL · VR · Föli', href: '/finland/' },
        { code: 'LT', name: 'Lithuania', subtitle: 'Live GPS buses & trolleybuses, delays and alerts across Vilnius, Kaunas & Klaipėda plus LTG Link rail.', badge: 'Live GPS + Alerts', href: '/lithuania/' },
        { code: 'EE', name: 'Estonia', subtitle: 'Live vehicle map and stop departure boards in Tallinn, plus live Elron passenger train tracking nationwide.', badge: 'Live Tallinn + Elron', href: '/estonia/' },
        { code: 'CH', name: 'Switzerland', subtitle: 'Official Swiss live predictions across all 26 cantons, plus official VBZ/ZVV colours & boards in Zürich.', badge: 'Live All 26 Cantons', href: '/switzerland/' },
        { code: 'AT', name: 'Austria', subtitle: 'Live Wiener Linien U-Bahn, tram & bus boards in Vienna, live Verbund Linie delays in Styria (Graz) & all 7 ÖBB regions.', badge: 'Live Boards + Delays', href: '/austria/' },
        { code: 'DE', name: 'Germany', subtitle: 'Live VBB updates in Berlin & Brandenburg, KVV in Baden-Württemberg and DELFI delays across all 16 states.', badge: 'Live VBB · KVV · DELFI', href: '/germany/' },
    ];
}
