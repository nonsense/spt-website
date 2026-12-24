function austriaScheduledArea({ slug, nameEn, nameBg, nativeName, citiesEn, citiesBg, operatorsEn, operatorsBg, modesEn, modesBg, notesEn, notesBg, neighbours }) {
    return {
        slug,
        tier: 2,
        name: { en: nameEn, bg: nameBg },
        nativeName,
        cities: { en: citiesEn, bg: citiesBg },
        operators: { en: operatorsEn, bg: operatorsBg },
        modes: { en: modesEn, bg: modesBg },
        liveCapabilities: {
            positions: false,
            delays: false,
            boards: false,
            alerts: false,
            badges: {
                en: ['Offline Timetables', 'ÖBB Trains Included', 'Offline Routing'],
                bg: ['Офлайн разписания', 'Вкл. влакове ÖBB', 'Офлайн маршрути'],
            },
            summary: {
                en: notesEn || 'Departures, offline journey planning and estimated map positions follow the official Mobilitätsverbünde Österreich regional and rail timetable (refreshed regularly).',
                bg: notesBg || 'Тръгванията, офлайн планирането на маршрути и прогнозните позиции на картата следват официалните регионални и жп разписания на Mobilitätsverbünde Österreich.',
            },
        },
        screenshots: ['tyrol-innsbruck', 'vienna-stephansplatz', 'graz-bus-live'],
        neighbours,
    };
}

export const austria = {
    slug: 'austria',
    code: 'AT',
    tier: 1,
    nationwide: false,
    dataSourceAnchor: 'at',
    name: { en: 'Austria', bg: 'Австрия' },
    countLabel: { en: '7 regions', bg: '7 региона' },
    liveBadges: {
        en: ['Live Vienna Boards', 'Live Styria Delays', 'ÖBB Rail Nationwide'],
        bg: ['Табла на живо във Виена', 'Закъснения в Щирия', 'Влакове ÖBB'],
    },
    summary: {
        en: 'Seven regional transport association areas covering all of Austria plus ÖBB trains. Vienna includes live Wiener Linien U-Bahn, tram and bus departure boards; Styria includes live delay updates; other regions follow the official timetable.',
        bg: 'Седем регионални транспортни зони, покриващи цяла Австрия заедно с влаковете на ÖBB. Виена включва табла на живо на Wiener Linien за U-Bahn, трамваи и автобуси; Щирия има актуални данни за закъсненията; останалите региони са по разписание.',
    },
    screenshots: ['vienna-stephansplatz', 'graz-bus-live', 'graz-departures', 'tyrol-innsbruck'],
    dataSourcesSummary: {
        en: 'Official regional & Austrian rail timetables from Mobilitätsverbünde Österreich OG (data.mobilitaetsverbuende.at), live Vienna departure boards from Wiener Linien Open Data (CC BY 4.0), and live Styria delay updates from Verbund Linie.',
        bg: 'Официални регионални и железопътни разписания от Mobilitätsverbünde Österreich OG (data.mobilitaetsverbuende.at), табла на живо във Виена от Wiener Linien Open Data (CC BY 4.0) и закъснения в Щирия от Verbund Linie.',
    },
    seo: {
        title: {
            en: 'Austria Public Transport App — Vienna Live Boards, Graz & All 7 Regions | SPT',
            bg: 'Обществен транспорт в Австрия — Виена, Грац, Тирол и всички 7 региона | SPT',
        },
        description: {
            en: 'Public transport timetables, offline route planning and live departures across Austria: live Wiener Linien boards in Vienna, live delays in Styria (Graz), plus Tyrol, Salzburg, Upper Austria, Carinthia and Vorarlberg.',
            bg: 'Разписания, маршрути и данни на живо за обществения транспорт в Австрия: табла на живо във Виена (Wiener Linien), закъснения в Щирия (Грац) и всички 7 региона с влаковете на ÖBB.',
        },
        h1: {
            en: 'Austria Public Transport — Vienna, Styria & All 7 Regions',
            bg: 'Обществен транспорт в Австрия — Виена, Щирия и всички 7 региона',
        },
        lead: {
            en: 'Explore all seven Austrian transport associations plus ÖBB rail: live Wiener Linien U-Bahn, tram and bus boards in Vienna, live delay updates in Styria and Graz, and fast offline routing across Austria.',
            bg: 'Всички седем австрийски транспортни региона плюс влаковете на ÖBB: табла на живо във Виена (Wiener Linien), закъснения на живо в Щирия и Грац и бързо офлайн планиране на маршрути.',
        },
        editorial: {
            en: [
                '<strong>Every Austrian Verkehrsverbund, plus trains calling in the region.</strong> Each of SPT’s seven Austrian areas pairs the official Mobilitätsverbünde Österreich regional timetable with ÖBB S-Bahn, REX, Railjet and regional rail services calling inside the area.',
                'In the <strong>Vienna region</strong>, opening any Vienna stop fetches live Wiener Linien arrival times for U-Bahn, trams and buses. In <strong>Styria</strong>, live Verbund Linie delay forecasts adjust Graz and regional departures as well as estimated vehicle positions on the map.',
            ],
            bg: [
                '<strong>Всички австрийски транспортни зони плюс влаковете на ÖBB.</strong> Всеки от седемте региона в SPT комбинира официалното разписание на Mobilitätsverbünde Österreich с влаковете S-Bahn, REX и Railjet на ÖBB, които спират в района.',
                'Във <strong>Виенския регион</strong> отварянето на спирка във Виена зарежда часове на живо от Wiener Linien за U-Bahn, трамваи и автобуси. В <strong>Щирия</strong> прогнозите за закъснения от Verbund Linie обновяват тръгванията и картата в Грац и региона.',
            ],
        },
        faqs: {
            en: [
                {
                    q: 'Which parts of Austria have live transit data in SPT?',
                    a: 'Vienna stops show live Wiener Linien departure boards (U-Bahn, trams and buses), and Styria (including Graz) has live delay updates from Verbund Linie. Upper Austria, Salzburg, Carinthia, Tyrol and Vorarlberg use the official timetable.',
                },
                {
                    q: 'Are ÖBB trains included in every Austrian region?',
                    a: 'Yes. Every regional download includes ÖBB and other railway services calling in that area, so you can plan bus-to-train transfers seamlessly.',
                },
            ],
            bg: [
                {
                    q: 'Кои региони в Австрия имат данни на живо в SPT?',
                    a: 'Спирките във Виена показват табла на живо на Wiener Linien (U-Bahn, трамваи и автобуси), а Щирия (вкл. Грац) има актуални данни за закъснения от Verbund Linie. Останалите пет региона използват официалното разписание.',
                },
                {
                    q: 'Включени ли са влаковете на ÖBB във всеки регион?',
                    a: 'Да. Всеки регионален пакет включва влаковете на ÖBB и други жп превозвачи със спирки в района, за да планирате лесно прекачванията.',
                },
            ],
        },
    },
    areas: [
        {
            slug: 'vienna',
            tier: 1,
            name: { en: 'Vienna region', bg: 'Виенски регион' },
            nativeName: 'Wien / VOR',
            cities: {
                en: ['Vienna (Wien)', 'Vienna Airport (CAT & S7)', 'St. Pölten', 'Wiener Neustadt', 'Eisenstadt', 'Baden', 'Klosterneuburg'],
                bg: ['Виена (Wien)', 'Летище Виена (S7 / CAT)', 'Санкт Пьолтен', 'Винер Нойщат', 'Айзенщат', 'Баден'],
            },
            operators: {
                en: 'Wiener Linien, VOR (Verkehrsverbund Ost-Region), ÖBB, Wiener Lokalbahnen (Badner Bahn), Postbus',
                bg: 'Wiener Linien, VOR (Виена, Долна Австрия и Бургенланд), ÖBB, Wiener Lokalbahnen (Badner Bahn), Postbus',
            },
            modes: {
                en: 'Vienna U-Bahn (U1–U6), trams, city & regional buses, S-Bahn, Badner Bahn and ÖBB trains across Vienna, Lower Austria and Burgenland',
                bg: 'Метро U-Bahn (U1–U6), трамваи, градски и регионални автобуси, S-Bahn, Badner Bahn и влакове на ÖBB за Виена, Долна Австрия и Бургенланд',
            },
            liveCapabilities: {
                positions: false,
                delays: false,
                boards: true,
                alerts: false,
                badges: {
                    en: ['Live Wiener Linien Boards', 'U-Bahn · Trams · Buses', 'VOR & ÖBB Offline Routing'],
                    bg: ['Табла Wiener Linien на живо', 'U-Bahn · Трамваи · Автобуси', 'VOR и ÖBB офлайн маршрути'],
                },
                summary: {
                    en: 'Opening any Vienna stop loads live Wiener Linien departure times (CC BY 4.0) for U-Bahn, trams and city buses. Lower Austria, Burgenland, ÖBB rail and map positions follow the official VOR / Mobilitätsverbünde Österreich timetable.',
                    bg: 'При отваряне на спирка във Виена се зареждат часове на живо от Wiener Linien Open Data (CC BY 4.0) за U-Bahn, трамваи и автобуси. Долна Австрия, Бургенланд, влаковете на ÖBB и позициите на картата следват официалното разписание на VOR.',
                },
            },
            screenshots: ['vienna-stephansplatz'],
            neighbours: ['styria', 'upper-austria'],
            customCopy: {
                title: {
                    en: 'Vienna Public Transport — Live Wiener Linien U-Bahn, Tram & Bus Boards | SPT',
                    bg: 'Градски транспорт Виена — Табла на живо на Wiener Linien, U-Bahn и VOR | SPT',
                },
                description: {
                    en: 'Check live Wiener Linien departures for Vienna U-Bahn, trams and buses, plus offline timetables and journey planning across Vienna, Lower Austria and Burgenland (VOR).',
                    bg: 'Проверявайте табла на живо на Wiener Linien за виенското метро (U-Bahn), трамваи и автобуси, плюс офлайн разписания и маршрути за Виена, Долна Австрия и Бургенланд (VOR).',
                },
                h1: {
                    en: 'Vienna Region Public Transport — Live Wiener Linien Boards & VOR',
                    bg: 'Градски транспорт Виена — табла Wiener Linien на живо и регион VOR',
                },
                lead: {
                    en: 'Live Wiener Linien arrival boards for U-Bahn, trams and buses across Vienna, paired with complete VOR and ÖBB timetables for Lower Austria and Burgenland.',
                    bg: 'Табла на живо от Wiener Linien за U-Bahn, трамваи и автобуси във Виена, съчетани с пълните разписания на VOR и ÖBB за Долна Австрия и Бургенланд.',
                },
            },
        },
        {
            slug: 'styria',
            tier: 1,
            name: { en: 'Styria', bg: 'Щирия' },
            nativeName: 'Steiermark / Graz',
            cities: {
                en: ['Graz', 'Leoben', 'Kapfenberg', 'Bruck an der Mur', 'Leibnitz', 'Schladming'],
                bg: ['Грац', 'Леобен', 'Капфенберг', 'Брук ан дер Мур', 'Лайбниц', 'Шладминг'],
            },
            operators: {
                en: 'Verbund Linie, Holding Graz Linien, ÖBB, Steiermarkbahn, RegioBus',
                bg: 'Verbund Linie, Holding Graz Linien, ÖBB, Steiermarkbahn, RegioBus',
            },
            modes: {
                en: 'Graz trams and city buses, Styria regional buses, S-Bahn Steiermark and ÖBB trains (ski lifts excluded)',
                bg: 'Трамваи и градски автобуси в Грац, регионални автобуси в Щирия, S-Bahn и влакове ÖBB (без ски лифтове)',
            },
            liveCapabilities: {
                positions: false,
                delays: true,
                boards: true,
                alerts: false,
                badges: {
                    en: ['Live Verbund Linie Delays', 'Delay-Adjusted Map', 'Graz Trams & Buses'],
                    bg: ['Закъснения Verbund Linie на живо', 'Прогнозна карта', 'Трамваи и автобуси Грац'],
                },
                summary: {
                    en: 'Live delay updates from Verbund Linie adjust Graz tram/bus and Styria regional departure boards and estimated vehicle positions on the map.',
                    bg: 'Актуалните данни за закъсненията от Verbund Linie обновяват тръгванията в Грац и Щирия и коригират прогнозните позиции на картата.',
                },
            },
            screenshots: ['graz-bus-live', 'graz-departures'],
            neighbours: ['vienna', 'carinthia', 'upper-austria', 'salzburg'],
            customCopy: {
                title: {
                    en: 'Graz & Styria Public Transport — Live Verbund Linie Delays & Map | SPT',
                    bg: 'Градски транспорт Грац и Щирия — Закъснения на живо и разписания | SPT',
                },
                description: {
                    en: 'Live delay-adjusted departures and map tracking for Graz trams, buses and Styria regional transport (Verbund Linie + ÖBB trains) on iOS and Android.',
                    bg: 'Тръгвания със закъснения на живо и карта за трамваите и автобусите в Грац и Щирия (Verbund Linie и влакове ÖBB) в SPT за iOS и Android.',
                },
                h1: {
                    en: 'Styria & Graz Public Transport — Live Delays & Timetables',
                    bg: 'Градски транспорт Щирия и Грац — закъснения на живо и разписания',
                },
                lead: {
                    en: 'Follow Graz trams, city buses, Verbund Linie regional services and ÖBB trains across Styria with live delay updates and offline journey planning.',
                    bg: 'Следете трамваите и автобусите в Грац, регионалните линии на Verbund Linie и влаковете на ÖBB в Щирия с актуални закъснения и офлайн маршрути.',
                },
            },
        },
        austriaScheduledArea({
            slug: 'tyrol',
            nameEn: 'Tyrol',
            nameBg: 'Тирол',
            nativeName: 'Tirol / Innsbruck',
            citiesEn: ['Innsbruck', 'Jenbach', 'Mayrhofen (Zillertal)', 'Kufstein', 'Kitzbühel', 'Lienz', 'Imst'],
            citiesBg: ['Инсбрук', 'Йенбах', 'Майрхофен (Цилертал)', 'Куфщайн', 'Кицбюел', 'Лиенц'],
            operatorsEn: 'VVT (Verkehrsverbund Tirol), IVB Innsbruck, Zillertalbahn, ÖBB S-Bahn Tirol, Postbus',
            operatorsBg: 'VVT, IVB Инсбрук, Zillertalbahn, ÖBB S-Bahn Tirol, Postbus',
            modesEn: 'Innsbruck trams & city buses, Stubaitalbahn, Hungerburgbahn, Zillertalbahn, VVT regional buses and ÖBB trains (cable cars and some ski buses excluded)',
            modesBg: 'Трамваи и автобуси в Инсбрук, Stubaitalbahn, Hungerburgbahn, Zillertalbahn, регионални автобуси VVT и влакове ÖBB (без лифтове и част от ски автобусите)',
            neighbours: ['salzburg', 'vorarlberg', 'carinthia'],
        }),
        austriaScheduledArea({
            slug: 'upper-austria',
            nameEn: 'Upper Austria',
            nameBg: 'Горна Австрия',
            nativeName: 'Oberösterreich / Linz',
            citiesEn: ['Linz', 'Wels', 'Steyr', 'Gmunden', 'Braunau am Inn', 'Bad Ischl', 'Hallstatt rail'],
            citiesBg: ['Линц', 'Велс', 'Щайр', 'Гмунден', 'Бад Ишъл'],
            operatorsEn: 'OÖVV (Oberösterreichischer Verkehrsverbund), Linz AG Linien, ÖBB, Stern & Hafferl',
            operatorsBg: 'OÖVV, Linz AG Linien, ÖBB, Stern & Hafferl',
            modesEn: 'Linz trams, Pöstlingbergbahn, trolleybuses, city & regional buses, S-Bahn OÖ and ÖBB trains',
            modesBg: 'Трамваи и тролейбуси в Линц, Pöstlingbergbahn, градски и регионални автобуси, S-Bahn и влакове ÖBB',
            neighbours: ['vienna', 'salzburg', 'styria'],
        }),
        austriaScheduledArea({
            slug: 'salzburg',
            nameEn: 'Salzburg',
            nameBg: 'Залцбург',
            nativeName: 'Salzburg',
            citiesEn: ['Salzburg', 'Hallein', 'Zell am See', 'Bischofshofen', 'St. Johann im Pongau', 'Saalfelden'],
            citiesBg: ['Залцбург', 'Халайн', 'Цел ам Зее', 'Бишофсхофен', 'Заалфелден'],
            operatorsEn: 'Salzburg Verkehr (SVV), Salzburg AG Obus, Pinzgauer Lokalbahn, ÖBB S-Bahn Salzburg',
            operatorsBg: 'Salzburg Verkehr (SVV), тролейбуси Salzburg AG, Pinzgauer Lokalbahn, ÖBB S-Bahn',
            modesEn: 'Salzburg Obus trolleybuses, city & regional buses, S-Bahn Salzburg and ÖBB rail',
            modesBg: 'Тролейбуси Obus в Залцбург, градски и регионални автобуси, S-Bahn и влакове ÖBB',
            neighbours: ['tyrol', 'upper-austria', 'styria', 'carinthia'],
        }),
        austriaScheduledArea({
            slug: 'carinthia',
            nameEn: 'Carinthia',
            nameBg: 'Каринтия',
            nativeName: 'Kärnten / Klagenfurt',
            citiesEn: ['Klagenfurt', 'Villach', 'Wolfsberg', 'Spittal an der Drau', 'Velden am Wörthersee'],
            citiesBg: ['Клагенфурт', 'Филах', 'Волфсберг', 'Шпитал ан дер Драу'],
            operatorsEn: 'Kärntner Linien, KMG Klagenfurt Mobil, ÖBB S-Bahn Kärnten, Postbus',
            operatorsBg: 'Kärntner Linien, KMG Klagenfurt Mobil, ÖBB S-Bahn Kärnten, Postbus',
            modesEn: 'City buses in Klagenfurt and Villach, regional buses, S-Bahn Kärnten and ÖBB trains',
            modesBg: 'Градски автобуси в Клагенфурт и Филах, регионални автобуси, S-Bahn и влакове ÖBB',
            neighbours: ['styria', 'salzburg', 'tyrol'],
        }),
        austriaScheduledArea({
            slug: 'vorarlberg',
            nameEn: 'Vorarlberg',
            nameBg: 'Форарлберг',
            nativeName: 'Vorarlberg',
            citiesEn: ['Bregenz', 'Dornbirn', 'Feldkirch', 'Bludenz', 'Lustenau', 'Montafon'],
            citiesBg: ['Брегенц', 'Дорнбирн', 'Фелдкирх', 'Блуденц', 'Лустенау'],
            operatorsEn: 'VMOBIL (Verkehrsverbund Vorarlberg), Landbus, Stadtbus, Montafonerbahn, ÖBB S-Bahn Vorarlberg',
            operatorsBg: 'VMOBIL, Landbus, Stadtbus, Montafonerbahn, ÖBB S-Bahn Vorarlberg',
            modesEn: 'City & regional buses, S-Bahn Vorarlberg, Montafonerbahn and cross-border rail to Switzerland and Liechtenstein',
            modesBg: 'Градски и регионални автобуси, S-Bahn Vorarlberg, Montafonerbahn и влакове към Швейцария и Лихтенщайн',
            neighbours: ['tyrol'],
        }),
    ],
};
