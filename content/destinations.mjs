// Destination spotlight pages (popular tourist/transit hubs that belong to an existing area pack)

export const DESTINATIONS = [
    {
        slug: 'mayrhofen-zillertal',
        countrySlug: 'austria',
        parentAreaSlug: 'tyrol',
        code: 'AT',
        tier: 1,
        langs: ['en', 'bg', 'de'],
        screenshots: ['mayrhofen-zillertal', 'tyrol-innsbruck'],
        areaServed: 'Mayrhofen, Zillertal, Tyrol, Austria',
        content: {
            en: {
                name: 'Mayrhofen & Zillertal',
                eyebrow: 'Austria · Tyrol (VVT & Zillertalbahn)',
                title: 'Mayrhofen & Zillertal Public Transport — Zillertalbahn, Hintertux Bus & Timetables | SPT',
                description: 'Offline bus and train timetables for Mayrhofen and the Zillertal valley: Zillertalbahn (Jenbach–Mayrhofen), Hintertux Glacier bus, Gerlos and ÖBB connections from Innsbruck.',
                h1: 'Mayrhofen & Zillertal Public Transport — Train, Bus & Offline Planner',
                lead: 'Plan journeys across Mayrhofen and the entire Zillertal valley: the Zillertalbahn railway from Jenbach, regional buses to Hintertux Glacier and Gerlos, and ÖBB rail connections to Innsbruck — all working offline in the Alps.',
                badges: ['Zillertalbahn (Jenbach–Mayrhofen)', 'Mayrhofen–Hintertux Buses', 'Offline Mountain Timetables', 'Select Austria → Tyrol'],
                howToSelectTitle: 'Which area to pick in SPT',
                howToSelectBody: 'Open Settings in SPT and choose <strong>Austria → Tyrol</strong>. One compact download covers all of Mayrhofen, the Zillertal valley, Innsbruck, Jenbach and every ÖBB train calling in Tyrol.',
                modes: 'Zillertalbahn trains (Jenbach–Fügen–Zell am Ziller–Mayrhofen), VVT regional buses (including Mayrhofen–Finkenberg–Tux–Hintertux and Zell–Gerlos–Königsleiten), and ÖBB S-Bahn, REX, Railjet & Nightjet connections at Jenbach',
                operators: 'Zillertalbahn, VVT (Verkehrsverbund Tirol), Postbus, ÖBB',
                cities: ['Mayrhofen', 'Hintertux Glacier', 'Finkenberg', 'Tux / Lanersbach', 'Hippach & Ramsau', 'Zell am Ziller', 'Gerlos & Königsleiten', 'Kaltenbach', 'Fügen', 'Jenbach (ÖBB hub)', 'Innsbruck'],
                liveSummary: 'Tyrol uses the official Mobilitätsverbünde Österreich / VVT and Austrian rail timetable, refreshed weekly. There is no open live feed for Tyrol yet, so departures and map positions follow the official schedule — and keep working reliably offline even when mobile signal drops in alpine valleys.',
                exclusionsTitle: 'Good to know for skiers & hikers',
                exclusionsBody: 'Cable cars and gondolas (such as Penkenbahn, Ahornbahn, Horbergbahn and Hintertux lifts) are not included, and neither are some resort-only ski buses (such as parts of the local Mayrhofen ski-bus network). All VVT regional buses, the Zillertalbahn and ÖBB rail connections are included.',
                editorial: [
                    '<strong>Seamless trips from Innsbruck or Munich right into the Zillertal.</strong> Because SPT’s Tyrol timetable includes both ÖBB trains and the Zillertalbahn plus VVT regional buses, you can plan a complete door-to-door journey from Innsbruck Airport or Innsbruck Hauptbahnhof via Jenbach straight to Mayrhofen, Finkenberg, Tux or Hintertux.',
                    '<strong>Built for mountain travel with poor reception.</strong> Once you download <strong>Austria → Tyrol</strong> before your trip, every bus stop, train platform transfer at Jenbach, departure schedule and walking route works completely offline — with zero ads, zero roaming surprises and no account required.',
                ],
                faqs: [
                    {
                        q: 'Which area do I download in SPT for Mayrhofen and Zillertal?',
                        a: 'Open Settings in SPT and select Austria → Tyrol. That single regional pack covers Mayrhofen, the entire Zillertal valley, Jenbach and Innsbruck.',
                    },
                    {
                        q: 'Does SPT include the Zillertalbahn from Jenbach to Mayrhofen?',
                        a: 'Yes. The full Zillertalbahn timetable between Jenbach, Fügen, Kaltenbach, Zell am Ziller, Hippach and Mayrhofen is included, along with connecting ÖBB trains at Jenbach.',
                    },
                    {
                        q: 'Can I check buses from Mayrhofen to Hintertux Glacier and Gerlos?',
                        a: 'Yes. Official VVT regional bus routes in the Zillertal — including Mayrhofen–Finkenberg–Tux–Hintertux, Zell am Ziller–Gerlos/Königsleiten and Jenbach–Mayrhofen — are included.',
                    },
                    {
                        q: 'Are cable cars and local Mayrhofen ski buses included?',
                        a: 'No. Cable cars/gondolas and some dedicated resort ski buses (such as the local Mayrhofen ski-bus network) are not part of the open VVT timetable feed.',
                    },
                    {
                        q: 'Does SPT work offline in the Zillertal?',
                        a: 'Yes. After downloading Tyrol, stop lookup, full timetables and transfer routing work completely offline.',
                    },
                ],
            },
            de: {
                name: 'Mayrhofen & Zillertal',
                eyebrow: 'Österreich · Tirol (VVT & Zillertalbahn)',
                title: 'ÖPNV Mayrhofen & Zillertal — Zillertalbahn, Bus Hintertux & Fahrpläne | SPT',
                description: 'Offline-Fahrpläne und Routenplaner für Mayrhofen und das Zillertal: Zillertalbahn (Jenbach–Mayrhofen), Bus nach Hintertux und Gerlos sowie ÖBB-Anschlüsse ab Innsbruck.',
                h1: 'Mayrhofen & Zillertal — Zillertalbahn, Busse & Offline-Fahrplan',
                lead: 'Planen Sie Fahrten in Mayrhofen und im gesamten Zillertal: Zillertalbahn ab Jenbach, Regionalbusse nach Hintertux und Gerlos sowie ÖBB-Züge Richtung Innsbruck — auch offline in den Bergen.',
                badges: ['Zillertalbahn (Jenbach–Mayrhofen)', 'Bus Mayrhofen–Hintertux', 'Offline in den Alpen', 'Region: Österreich → Tirol'],
                howToSelectTitle: 'Welche Region in SPT wählen?',
                howToSelectBody: 'Öffnen Sie in SPT die Einstellungen und wählen Sie <strong>Österreich → Tirol</strong>. Ein kompakter Download deckt ganz Mayrhofen, das Zillertal, Jenbach, Innsbruck und alle ÖBB-Züge in Tirol ab.',
                modes: 'Zillertalbahn (Jenbach–Fügen–Zell am Ziller–Mayrhofen), VVT-Regionalbusse (inkl. Mayrhofen–Finkenberg–Tux–Hintertux und Zell–Gerlos–Königsleiten) sowie ÖBB S-Bahn, REX, Railjet & Nightjet ab Jenbach',
                operators: 'Zillertalbahn, VVT (Verkehrsverbund Tirol), Postbus, ÖBB',
                cities: ['Mayrhofen', 'Hintertuxer Gletscher', 'Finkenberg', 'Tux / Lanersbach', 'Hippach & Ramsau', 'Zell am Ziller', 'Gerlos & Königsleiten', 'Kaltenbach', 'Fügen', 'Jenbach (ÖBB)', 'Innsbruck'],
                liveSummary: 'Tirol nutzt die offiziellen Fahrpläne der Mobilitätsverbünde Österreich / VVT und der ÖBB (wöchentlich aktualisiert). Für Tirol gibt es derzeit noch keine offenen Echtzeitdaten — Abfahrten und Karte folgen dem offiziellen Fahrplan und funktionieren dafür zuverlässig offline.',
                exclusionsTitle: 'Wichtiger Hinweis für Ski- & Wanderurlauber',
                exclusionsBody: 'Seilbahnen und Bergbahnen (wie Penkenbahn, Ahornbahn, Horbergbahn oder Hintertuxer Gletscherbahnen) sowie einzelne lokale Skibus-Netze (wie Teile des Mayrhofner Skibusses) sind im offenen VVT-Fahrplan nicht enthalten. Alle VVT-Regionalbusse, die Zillertalbahn und ÖBB-Züge sind enthalten.',
                editorial: [
                    '<strong>Nahtlose Anreise von Innsbruck oder München bis nach Mayrhofen.</strong> Da das Tirol-Paket sowohl ÖBB-Züge als auch die Zillertalbahn und VVT-Busse vereint, planen Sie Verbindungen vom Flughafen oder Hauptbahnhof Innsbruck über Jenbach direkt nach Mayrhofen, Finkenberg, Tux oder Hintertux in einer App.',
                    '<strong>Ideal für Urlaub im Zillertal ohne Roaming-Sorgen.</strong> Nach dem Download von <strong>Österreich → Tirol</strong> funktionieren Haltestellen, Umsteigezeiten in Jenbach und alle Fahrpläne komplett offline — ohne Werbung und ohne Benutzerkonto.',
                ],
                faqs: [
                    {
                        q: 'Welche Region muss ich in SPT für Mayrhofen und das Zillertal laden?',
                        a: 'Wählen Sie in den Einstellungen Österreich → Tirol. Dieses Paket umfasst Mayrhofen, das gesamte Zillertal, Jenbach und Innsbruck.',
                    },
                    {
                        q: 'Ist die Zillertalbahn von Jenbach nach Mayrhofen enthalten?',
                        a: 'Ja. Der komplette Fahrplan der Zillertalbahn zwischen Jenbach, Fügen, Kaltenbach, Zell am Ziller, Hippach und Mayrhofen samt ÖBB-Anschlüssen in Jenbach ist enthalten.',
                    },
                    {
                        q: 'Finde ich den Bus von Mayrhofen zum Hintertuxer Gletscher und nach Gerlos?',
                        a: 'Ja. Die offiziellen VVT-Regionalbusse im Zillertal — darunter Mayrhofen–Finkenberg–Tux–Hintertux sowie Zell am Ziller–Gerlos/Königsleiten — sind enthalten.',
                    },
                    {
                        q: 'Sind Bergbahnen und lokale Skibusse in Mayrhofen enthalten?',
                        a: 'Nein. Seilbahnen/Gondeln und einige reine Orts-Skibusse (wie das lokale Skibus-Netz in Mayrhofen) sind nicht Teil der offenen VVT-Daten.',
                    },
                ],
            },
            bg: {
                name: 'Майрхофен и Цилертал',
                eyebrow: 'Австрия · Тирол (VVT и Zillertalbahn)',
                title: 'Транспорт в Майрхофен и Цилертал — Zillertalbahn, автобус Хинтертукс и разписания | SPT',
                description: 'Офлайн разписания и маршрути за Майрхофен и долината Цилертал (Австрия): влак Zillertalbahn (Йенбах–Майрхофен), автобуси до ледника Хинтертукс и Герлос и връзки с Инсбрук.',
                h1: 'Обществен транспорт в Майрхофен и Цилертал — влакове и автобуси',
                lead: 'Планирайте пътувания в Майрхофен и цялата долина Цилертал: влакът Zillertalbahn от Йенбах, регионалните автобуси до Хинтертукс и Герлос и влаковете на ÖBB от Инсбрук — напълно офлайн в Алпите.',
                badges: ['Zillertalbahn (Йенбах–Майрхофен)', 'Автобус Майрхофен–Хинтертукс', 'Офлайн в планината', 'Изберете Австрия → Тирол'],
                howToSelectTitle: 'Кой район да изберете в SPT',
                howToSelectBody: 'Отворете Настройки в SPT и изберете <strong>Австрия → Тирол</strong>. Един пакет покрива Майрхофен, цялата долина Цилертал, Йенбах, Инсбрук и всички влакове на ÖBB в Тирол.',
                modes: 'Влакове Zillertalbahn (Йенбах–Фюген–Цел ам Цилер–Майрхофен), регионални автобуси VVT (вкл. Майрхофен–Хинтертукс и Герлос/Кьонигслайтен) и влакове ÖBB от Йенбах',
                operators: 'Zillertalbahn, VVT (Verkehrsverbund Tirol), Postbus, ÖBB',
                cities: ['Майрхофен', 'Ледник Хинтертукс', 'Финкенберг', 'Тукс / Ланерсбах', 'Хипах', 'Цел ам Цилер', 'Герлос и Кьонигслайтен', 'Фюген', 'Йенбах (ÖBB)', 'Инсбрук'],
                liveSummary: 'Тирол използва официалните разписания на Mobilitätsverbünde Österreich / VVT и ÖBB (обновявани седмично). За Тирол все още няма отворени данни на живо, но всички разписания и маршрути работят надеждно офлайн в планината.',
                exclusionsTitle: 'Полезно за скиори и туристи',
                exclusionsBody: 'Кабинковите лифтове (като Penkenbahn, Ahornbahn и лифтовете на Хинтертукс) и част от местните ски автобуси в Майрхофен не са включени в отворените данни на VVT. Включени са всички регионални автобуси VVT, Zillertalbahn и влаковете ÖBB.',
                editorial: [
                    '<strong>Лесно пътуване от Инсбрук или Мюнхен до Майрхофен.</strong> Пакетът за Тирол обединява влаковете на ÖBB, теснолинейката Zillertalbahn и регионалните автобуси на VVT — планирайте целия маршрут с прекачване на гара Йенбах директно до Майрхофен, Финкенберг или Хинтертукс.',
                    '<strong>Работи офлайн без роуминг изненади.</strong> Изтеглете <strong>Австрия → Тирол</strong> предварително и ползвайте разписанията и спирките без мобилен интернет и без реклами.',
                ],
                faqs: [
                    {
                        q: 'Кой пакет да изтегля в SPT за Майрхофен и Цилертал?',
                        a: 'Изберете Австрия → Тирол в Настройки. Пакетът покрива Майрхофен, цялата долина Цилертал, Йенбах и Инсбрук.',
                    },
                    {
                        q: 'Включени ли са Zillertalbahn и автобусът до Хинтертукс?',
                        a: 'Да. Разписанията на Zillertalbahn (Йенбах–Майрхофен) и регионалните автобуси на VVT до Хинтертукс и Герлос са включени.',
                    },
                    {
                        q: 'Включени ли са лифтовете и местните ски автобуси в Майрхофен?',
                        a: 'Не. Кабинковите лифтове и част от локалните ски автобуси в Майрхофен не присъстват в отворения VVT поток.',
                    },
                ],
            },
        },
    },
];

export function destinationPath(dest, lang = 'en') {
    if (lang === 'en') return `/${dest.countrySlug}/${dest.slug}/`;
    if (!dest.langs.includes(lang)) return `/${dest.countrySlug}/${dest.slug}/`;
    return `/${lang}/${dest.countrySlug}/${dest.slug}/`;
}

export function destinationAlternatePaths(dest) {
    const map = {};
    for (const lang of dest.langs) {
        map[lang] = lang === 'en'
            ? `/${dest.countrySlug}/${dest.slug}/`
            : `/${lang}/${dest.countrySlug}/${dest.slug}/`;
    }
    return map;
}
