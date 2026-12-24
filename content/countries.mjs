import { bulgaria } from './regions/bulgaria.mjs';
import { unitedKingdom } from './regions/united-kingdom.mjs';
import { germany } from './regions/germany.mjs';
import { switzerland } from './regions/switzerland.mjs';
import { austria } from './regions/austria.mjs';
import { nationwideCountries } from './regions/nationwide.mjs';

export const COUNTRIES = [
    bulgaria,
    unitedKingdom,
    germany,
    switzerland,
    austria,
    ...nationwideCountries,
];

export const TOTAL_COUNTRIES = COUNTRIES.length;
export const TOTAL_AREAS = COUNTRIES.reduce(
    (sum, c) => sum + (c.nationwide ? 1 : c.areas.length),
    0
);

export function countryPath(country, lang = 'en') {
    return lang === 'bg' ? `/bg/${country.slug}/` : `/${country.slug}/`;
}

export function areaPath(country, area, lang = 'en') {
    return lang === 'bg'
        ? `/bg/${country.slug}/${area.slug}/`
        : `/${country.slug}/${area.slug}/`;
}

export function getFeaturedPlaces(lang = 'en') {
    // Spotlight where SPT works best — Bulgaria/Sofia first on BG, balanced flagship showcase on EN
    if (lang === 'bg') {
        return [
            { code: 'BG', name: 'София', subtitle: 'Автобуси, трамваи и тролейбуси на живо (GPS), известия от ЦГМ и метро.', badge: 'Карта на живо + Известия', href: '/bg/bulgaria/sofia/' },
            { code: 'BG', name: 'Стара Загора', subtitle: 'Реални GPS позиции на тролейбуси и автобуси и актуални тръгвания.', badge: 'Карта на живо (GPS)', href: '/bg/bulgaria/stara-zagora/' },
            { code: 'BG', name: 'Благоевград', subtitle: 'Автобуси на живо върху картата и офлайн разписания по спирки.', badge: 'Карта на живо (GPS)', href: '/bg/bulgaria/blagoevgrad/' },
            { code: 'UK', name: 'Лондон', subtitle: 'Автобуси на живо, табла на TfL за Tube и Elizabeth line, перони National Rail.', badge: 'TfL + Автобуси + Влакове', href: '/bg/united-kingdom/london/' },
            { code: 'NO', name: 'Норвегия', subtitle: 'Позиции и прогнози на живо от Entur за Осло, Трондхайм, Берген и влакове Vy.', badge: 'Цялата страна на живо', href: '/bg/norway/' },
            { code: 'FI', name: 'Финландия', subtitle: 'Хелзинки (HSL), влакове VR и Турку (Föli) с позиции и закъснения на живо.', badge: 'HSL · VR · Föli на живо', href: '/bg/finland/' },
            { code: 'CH', name: 'Цюрих и Швейцария', subtitle: 'Официални прогнози на живо във всички 26 кантона и официални цветове ZVV.', badge: '26 кантона на живо', href: '/bg/switzerland/zurich/' },
            { code: 'AT', name: 'Виена и Щирия', subtitle: 'Табла на живо на Wiener Linien във Виена и актуални закъснения в Грац.', badge: 'Wiener Linien + Грац', href: '/bg/austria/vienna/' },
            { code: 'DE', name: 'Берлин и Германия', subtitle: 'VBB на живо в Берлин и Бранденбург, KVV и DELFI прогнози в 16 провинции.', badge: 'VBB · KVV · DELFI', href: '/bg/germany/berlin/' },
        ];
    }
    return [
        { code: 'BG', name: 'Sofia', subtitle: 'Live GPS buses, trams & trolleybuses, Sofia Traffic alerts, delays and metro timetables.', badge: 'Live GPS + Alerts', href: '/bulgaria/sofia/' },
        { code: 'UK', name: 'London', subtitle: 'Live BODS bus GPS, live TfL Tube/DLR/Elizabeth boards, National Rail platforms & alerts.', badge: 'Live TfL + Buses + Rail', href: '/united-kingdom/london/' },
        { code: 'NO', name: 'Norway', subtitle: 'Nationwide Entur live vehicle positions and delay forecasts across Oslo, Vy rail, Trondheim & Bergen.', badge: 'Live Nationwide', href: '/norway/' },
        { code: 'FI', name: 'Finland', subtitle: 'Live vehicle GPS and delays for Helsinki (HSL), VR national trains and Turku (Föli).', badge: 'Live HSL · VR · Föli', href: '/finland/' },
        { code: 'CH', name: 'Zürich & Switzerland', subtitle: 'Official Swiss live predictions across all 26 cantons, plus official VBZ/ZVV colours & boards in Zürich.', badge: 'Live All 26 Cantons', href: '/switzerland/zurich/' },
        { code: 'EE', name: 'Estonia', subtitle: 'Live vehicle map and stop departure boards in Tallinn, plus live Elron passenger train tracking.', badge: 'Live Tallinn + Elron', href: '/estonia/' },
        { code: 'AT', name: 'Vienna & Styria', subtitle: 'Live Wiener Linien U-Bahn, tram & bus boards in Vienna, plus live Verbund Linie delays in Graz.', badge: 'Live Boards + Delays', href: '/austria/vienna/' },
        { code: 'DE', name: 'Berlin & Germany', subtitle: 'Live VBB updates in Berlin & Brandenburg, KVV in Baden-Württemberg and DELFI delays across 16 states.', badge: 'Live VBB · KVV · DELFI', href: '/germany/berlin/' },
        { code: 'IE', name: 'Ireland', subtitle: 'Live departure boards for Dublin Luas trams and Irish Rail stations plus nationwide TFI bus schedules.', badge: 'Live Luas + Irish Rail', href: '/ireland/' },
    ];
}
