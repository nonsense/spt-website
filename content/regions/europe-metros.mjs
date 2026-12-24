// Metropolitan single-city European countries (Czech Republic/Prague, Romania/Bucharest, Croatia/Zagreb, Portugal/Lisbon).

export const europeMetroCountries = [
    {
        slug: 'czech-republic',
        code: 'CZ',
        tier: 1,
        nationwide: false,
        dataSourceAnchor: 'cz',
        name: { en: 'Czech Republic', bg: 'Чехия' },
        countLabel: { en: '1 area (Prague)', bg: '1 район (Прага)' },
        liveBadges: {
            en: ['Live PID Vehicle GPS', 'Live Delays & Cancellations', 'Live Service Alerts'],
            bg: ['Позиции на живо (PID)', 'Закъснения на живо', 'Известия в реално време'],
        },
        summary: {
            en: 'Prague Integrated Transport (PID) covers Prague metro, trams, buses, ferries, suburban trains and Central Bohemia. Live Golemio GTFS-Realtime feeds stream vehicle GPS positions, delays and service alerts.',
            bg: 'Интегрираният транспорт на Прага (PID) обхваща метро, трамваи, автобуси, фериботи, крайградски влакове и Средна Бохемия. Данните на живо от Golemio показват GPS позиции, закъснения и известия.',
        },
        screenshots: ['prague-map'],
        dataSourcesSummary: {
            en: 'Official PID static GTFS timetable (data.pid.cz, CC BY 4.0) and live GTFS-Realtime feeds (vehicle positions, trip updates & service alerts) from Golemio.',
            bg: 'Официално GTFS разписание на PID (data.pid.cz, CC BY 4.0) и канали на живо (позиции, закъснения и известия) от Golemio.',
        },
        seo: {
            title: {
                en: 'Czech Republic Public Transport App — Live Prague PID Trams & Metro | SPT',
                bg: 'Обществен транспорт в Чехия — Прага PID на живо, метро и трамваи | SPT',
            },
            description: {
                en: 'Follow live Prague trams, buses, suburban S-trains and metro across Prague and Central Bohemia with official PID / Golemio live GPS, delays, alerts and offline routing.',
                bg: 'Следете трамваите, автобусите, метрото и влаковете в Прага и Средна Бохемия на живо с официалните GPS позиции, закъснения и известия на PID / Golemio.',
            },
            h1: {
                en: 'Czech Republic Public Transport — Live Prague PID Map & Timetables',
                bg: 'Обществен транспорт в Чехия — карта на живо за Прага (PID)',
            },
            lead: {
                en: 'Track live trams, buses, ferries and S-trains across Prague and Central Bohemia with official PID / Golemio real-time vehicle GPS, live delays and service alerts — zero ads.',
                bg: 'Следете трамваите, автобусите, фериботите и крайградските влакове в Прага и Средна Бохемия с реални GPS позиции, закъснения и известия от PID / Golemio без реклами.',
            },
            editorial: {
                en: [
                    '<strong>Prague and Central Bohemia with full live PID tracking.</strong> One fast download covers Prague Metro (Lines A, B, C), day and night trams, city and regional buses, Vltava ferries and PID S-trains across the entire Central Bohemian region.',
                    'Live GTFS-Realtime feeds from <strong>Golemio</strong> update vehicle positions on the map, adjust departure boards for delays and cancellations, and surface official service alerts automatically.',
                ],
                bg: [
                    '<strong>Прага и Средна Бохемия с пълно проследяване на живо от PID.</strong> Един пакет обхваща метрото (линии A, B, C), дневни и нощни трамваи, автобуси, фериботи по Вълтава и крайградски влакове в цяла Средна Бохемия.',
                    'Каналите в реално време на <strong>Golemio</strong> обновяват позициите на картата, закъсненията по спирките и официалните известия за промени в движението.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Which areas of the Czech Republic are currently covered in SPT?',
                        a: 'SPT covers Prague and the entire Central Bohemian region integrated into PID (Pražská integrovaná doprava), including metro, trams, buses, ferries and suburban S-trains.',
                    },
                    {
                        q: 'Are Prague trams and buses tracked live with GPS?',
                        a: 'Yes. SPT streams official Golemio GTFS-Realtime vehicle positions, delay updates and service alerts across Prague and Central Bohemia.',
                    },
                ],
                bg: [
                    {
                        q: 'Кои райони на Чехия се поддържат в SPT?',
                        a: 'SPT покрива Прага и цяла Средна Бохемия чрез системата PID (метро, трамваи, автобуси, фериботи и крайградски влакове).',
                    },
                    {
                        q: 'Следят ли се трамваите и автобусите в Прага с GPS на живо?',
                        a: 'Да. SPT получава официалните данни на живо от Golemio за GPS позиции, закъснения и известия.',
                    },
                ],
            },
        },
        areas: [
            {
                slug: 'prague',
                tier: 1,
                name: { en: 'Prague', bg: 'Прага' },
                nativeName: 'Praha',
                cities: {
                    en: ['Prague (Praha)', 'Václav Havel Airport (PRG)', 'Kladno', 'Mladá Boleslav', 'Beroun', 'Kolín', 'Kutná Hora', 'Central Bohemia'],
                    bg: ['Прага', 'Летище Прага (PRG)', 'Кладно', 'Млада Болеслав', 'Бероун', 'Колин', 'Кутна Хора'],
                },
                operators: {
                    en: 'PID (Pražská integrovaná doprava), DPP (Prague Public Transit), České dráhy S-trains & regional bus operators',
                    bg: 'PID (Пражки интегриран транспорт), DPP, крайградски влакове на České dráhy и регионални автобуси',
                },
                modes: {
                    en: 'Prague Metro (A, B, C), day & night trams, city & regional buses, Vltava river ferries, funicular and PID S-trains',
                    bg: 'Метро Прага (A, B, C), дневни и нощни трамваи, градски и регионални автобуси, фериботи и крайградски влакове',
                },
                screenshots: ['prague-map'],
                liveCapabilities: {
                    positions: true,
                    delays: true,
                    boards: false,
                    alerts: true,
                    badges: {
                        en: ['Live Vehicle GPS', 'Live Delays & Updates', 'Live Service Alerts'],
                        bg: ['Позиции на живо (GPS)', 'Закъснения на живо', 'Известия PID'],
                    },
                    summary: {
                        en: 'Live GPS vehicle positions, departure delays and service alerts come from PID / Golemio (CC BY 4.0) across Prague and Central Bohemia; runs without live telemetry follow the offline timetable.',
                        bg: 'Реалните GPS позиции, закъсненията и известията идват в реално време от PID / Golemio (CC BY 4.0) за Прага и Средна Бохемия; при липса на данни на живо се използва офлайн разписанието.',
                    },
                },
            },
        ],
    },
    {
        slug: 'romania',
        code: 'RO',
        tier: 1,
        nationwide: false,
        dataSourceAnchor: 'ro',
        name: { en: 'Romania', bg: 'Румъния' },
        countLabel: { en: '1 area (Bucharest)', bg: '1 район (Букурещ)' },
        liveBadges: {
            en: ['Live STB Vehicle GPS', 'Live Delays & Updates', 'Live Service Alerts'],
            bg: ['Позиции на живо (STB)', 'Закъснения на живо', 'Известия TPBI'],
        },
        summary: {
            en: 'Covers Bucharest and Ilfov County: STB buses, trams and trolleybuses, Metrorex underground lines (M1–M5), night buses and airport links. Live TPBI feeds provide vehicle GPS, delays and service alerts.',
            bg: 'Обхваща Букурещ и окръг Илфов: автобуси, трамваи и тролейбуси на STB, метро Metrorex (M1–M5), нощни линии и връзки с летището. Данните на живо от TPBI дават GPS позиции, закъснения и известия.',
        },
        screenshots: ['bucharest-map'],
        dataSourcesSummary: {
            en: 'Official Bucharest-Ilfov GTFS timetable and live GTFS-Realtime feeds (vehicle positions, trip updates & service alerts) from TPBI (gtfs.tpbi.ro, CC0 1.0).',
            bg: 'Официално GTFS разписание и канали на живо (позиции, закъснения и известия) за Букурещ-Илфов от TPBI (gtfs.tpbi.ro, CC0 1.0).',
        },
        seo: {
            title: {
                en: 'Romania Public Transport App — Live Bucharest STB Map, Metrorex & Delays | SPT',
                bg: 'Обществен транспорт в Румъния — Букурещ STB и Metrorex на живо | SPT',
            },
            description: {
                en: 'Track live STB buses, trams and trolleybuses in Bucharest and Ilfov alongside Metrorex metro schedules, real-time delays, service alerts and offline trip planning.',
                bg: 'Следете автобусите, трамваите и тролейбусите на STB в Букурещ и Илфов на живо заедно с метрото Metrorex, закъсненията, известията и офлайн маршрутите.',
            },
            h1: {
                en: 'Romania Public Transport — Live Bucharest STB Map & Metrorex',
                bg: 'Обществен транспорт в Румъния — Букурещ на живо (STB и Metrorex)',
            },
            lead: {
                en: 'Live GPS vehicle tracking, real-time delays and service alerts across Bucharest and Ilfov (STB buses, trams, trolleybuses, night buses) plus Metrorex underground timetables.',
                bg: 'Реални GPS позиции, закъснения и известия в реално време за Букурещ и Илфов (автобуси, трамваи и тролейбуси STB), плюс разписания за метрото Metrorex.',
            },
            editorial: {
                en: [
                    '<strong>Complete Bucharest & Ilfov transit in one compact download.</strong> Built from TPBI’s official CC0 dataset, SPT brings together STB trams, buses, trolleybuses, night buses (N101–N122), Henri Coandă Airport Express (100) and all five Metrorex metro lines.',
                    'Live TPBI GTFS-Realtime feeds stream real-time GPS locations onto the map, update stop departure boards for delays and cancellations, and display official service alerts.',
                ],
                bg: [
                    '<strong>Пълният градски транспорт на Букурещ и Илфов в един компактен пакет.</strong> Базиран на официалните отворени данни на TPBI (CC0), SPT обединява трамваи, автобуси, тролейбуси, нощни линии (N101–N122), експрес 100 до летище Отопени и петте линии на метрото Metrorex.',
                    'Каналите на живо на TPBI показват реалните GPS позиции на картата, обновяват закъсненията по спирките и показват актуалните известия.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Does SPT show live STB buses, trams and trolleybuses in Bucharest?',
                        a: 'Yes. SPT streams official TPBI GTFS-Realtime vehicle positions, delay updates and service alerts across Bucharest and Ilfov.',
                    },
                    {
                        q: 'Are Bucharest Metrorex lines and the Otopeni Airport bus included?',
                        a: 'Yes. All five Metrorex lines (M1–M5) and Airport Express bus 100 are included in the Bucharest pack.',
                    },
                ],
                bg: [
                    {
                        q: 'Показва ли SPT автобусите, трамваите и тролейбусите на STB на живо в Букурещ?',
                        a: 'Да. SPT получава официалните канали на живо от TPBI за GPS позиции, закъснения и известия за Букурещ и Илфов.',
                    },
                    {
                        q: 'Включени ли са метрото Metrorex и автобус 100 до летище Отопени?',
                        a: 'Да. Всички пет линии на метрото (M1–M5) и експресният автобус 100 до летището са включени в пакета за Букурещ.',
                    },
                ],
            },
        },
        areas: [
            {
                slug: 'bucharest',
                tier: 1,
                name: { en: 'Bucharest', bg: 'Букурещ' },
                nativeName: 'București',
                cities: {
                    en: ['Bucharest (București)', 'Otopeni / Henri Coandă Airport (OTP)', 'Voluntari', 'Popești-Leordeni', 'Bragadiru', 'Ilfov County'],
                    bg: ['Букурещ', 'Летище Отопени (OTP)', 'Волунтари', 'Попещ-Леордени', 'Окръг Илфов'],
                },
                operators: {
                    en: 'TPBI (Asociația de Dezvoltare Intercomunitară pentru Transport Public București-Ilfov), STB SA, Metrorex SA, STV SA',
                    bg: 'TPBI, STB SA, Metrorex SA, STV SA',
                },
                modes: {
                    en: 'STB buses, trams, trolleybuses, night buses (N101–N122), Airport Express 100 and Metrorex metro (M1–M5)',
                    bg: 'Автобуси, трамваи, тролейбуси, нощни линии (N101–N122), експрес 100 и метро Metrorex (M1–M5)',
                },
                screenshots: ['bucharest-map'],
                liveCapabilities: {
                    positions: true,
                    delays: true,
                    boards: false,
                    alerts: true,
                    badges: {
                        en: ['Live Vehicle GPS', 'Live Delays & Updates', 'Live Service Alerts'],
                        bg: ['Позиции на живо (GPS)', 'Закъснения на живо', 'Известия TPBI'],
                    },
                    summary: {
                        en: 'Live GPS vehicle positions, departure delays and service alerts come from TPBI Bucharest-Ilfov (CC0); Metrorex and runs without live telemetry follow the offline timetable.',
                        bg: 'Реалните GPS позиции, закъсненията и известията идват в реално време от TPBI Букурещ-Илфов (CC0); метрото и курсовете без данни на живо следват офлайн разписанието.',
                    },
                },
            },
        ],
    },
    {
        slug: 'croatia',
        code: 'HR',
        tier: 1,
        nationwide: false,
        dataSourceAnchor: 'hr',
        name: { en: 'Croatia', bg: 'Хърватия' },
        countLabel: { en: '1 area (Zagreb)', bg: '1 район (Загреб)' },
        liveBadges: {
            en: ['Live ZET Tram & Bus GPS', 'Live ZET Delays', 'HŽPP Commuter & Rail'],
            bg: ['Трамваи и автобуси ZET на живо', 'Закъснения на живо', 'Влакове HŽPP'],
        },
        summary: {
            en: 'Covers ZET trams, buses, night lines and cable car in Zagreb merged with HŽPP trains calling in Zagreb. Live ZET GTFS-Realtime feeds show real-time tram and bus GPS positions and delays.',
            bg: 'Обхваща трамваите, автобусите и нощните линии на ZET в Загреб заедно с влаковете HŽPP, спиращи в града. Каналите на живо от ZET показват реални GPS позиции и закъснения.',
        },
        screenshots: ['zagreb-map'],
        dataSourcesSummary: {
            en: 'Official ZET Zagreb static GTFS and live GTFS-Realtime feed (zet.hr) merged with HŽ Putnički prijevoz national rail GTFS (hzpp.hr, CC0).',
            bg: 'Официално GTFS разписание и данни на живо от ZET Загреб (zet.hr), обединени с жп разписанието на HŽ Putnički prijevoz (hzpp.hr, CC0).',
        },
        seo: {
            title: {
                en: 'Croatia Public Transport App — Live Zagreb ZET Trams, Buses & HŽPP Rail | SPT',
                bg: 'Обществен транспорт в Хърватия — Загреб ZET на живо и влакове HŽPP | SPT',
            },
            description: {
                en: 'Track live ZET trams and buses across Zagreb on the map, check real-time delays, and plan multimodal transfers with HŽPP commuter and intercity trains offline.',
                bg: 'Следете трамваите и автобусите на ZET в Загреб на живо на картата, проверявайте закъсненията и планирайте пътувания с влаковете HŽPP офлайн.',
            },
            h1: {
                en: 'Croatia Public Transport — Live Zagreb ZET Map & HŽPP Rail',
                bg: 'Обществен транспорт в Хърватия — карта на живо за Загреб (ZET)',
            },
            lead: {
                en: 'Follow Zagreb’s iconic blue ZET trams and city buses live on the map with real-time delays, combined with HŽPP commuter and intercity trains in one compact download.',
                bg: 'Следете трамваите и автобусите на ZET в Загреб на живо на картата с актуални закъснения, заедно с влаковете на HŽPP в един компактен пакет.',
            },
            editorial: {
                en: [
                    '<strong>ZET trams & buses live alongside HŽPP rail.</strong> SPT merges official ZET Zagreb timetables with HŽ Putnički prijevoz trains calling at Zagreb Glavni kolodvor and suburban stations so multimodal trips across the city and out toward Karlovac, Sisak, Split and Rijeka plan cleanly.',
                    'Live ZET GTFS-Realtime data streams tram and bus GPS locations directly onto the map and adjusts departure boards for live delays.',
                ],
                bg: [
                    '<strong>Трамваите и автобусите на ZET на живо заедно с влаковете HŽPP.</strong> SPT обединява официалните данни на ZET Загреб с влаковете на HŽ Putnički prijevoz, спиращи в града, за удобно планиране на маршрути с прекачване.',
                    'Данните на живо от ZET показват реалните GPS позиции на трамваите и автобусите и обновяват часовете на тръгване по спирките.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Does SPT show live ZET trams and buses in Zagreb?',
                        a: 'Yes. SPT streams official ZET Zagreb GTFS-Realtime vehicle positions and delay updates for trams and buses across Zagreb.',
                    },
                    {
                        q: 'Are HŽPP trains included in Zagreb?',
                        a: 'Yes. Every HŽPP commuter and intercity train calling in the Zagreb area is merged into the Zagreb timetable pack.',
                    },
                ],
                bg: [
                    {
                        q: 'Показва ли SPT трамваите и автобусите на ZET на живо в Загреб?',
                        a: 'Да. SPT получава официалните GPS позиции и закъснения на живо от ZET Загреб.',
                    },
                    {
                        q: 'Включени ли са влаковете на HŽPP в пакета за Загреб?',
                        a: 'Да. Всички крайградски и междуградски влакове на HŽPP, спиращи в района на Загреб, са включени в пакета.',
                    },
                ],
            },
        },
        areas: [
            {
                slug: 'zagreb',
                tier: 1,
                name: { en: 'Zagreb', bg: 'Загреб' },
                nativeName: 'Zagreb',
                cities: {
                    en: ['Zagreb', 'Velika Gorica & Airport (ZAG)', 'Zaprešić', 'Sesvete', 'Dugo Selo', 'HŽPP Glavni kolodvor links'],
                    bg: ['Загреб', 'Велика Горица и Летище Загреб', 'Запрешич', 'Сесвете', 'Влакове от Главна гара Загреб'],
                },
                operators: {
                    en: 'ZET (Zagrebački električni tramvaj) and HŽ Putnički prijevoz (Croatian Railways)',
                    bg: 'ZET (Загребски електрически трамвай) и HŽ Putnički prijevoz (Хърватски железници)',
                },
                modes: {
                    en: 'ZET day & night trams, city & suburban buses, Sljeme cable car and HŽPP commuter & intercity trains',
                    bg: 'Дневни и нощни трамваи на ZET, градски и крайградски автобуси и влакове на HŽPP',
                },
                screenshots: ['zagreb-map'],
                liveCapabilities: {
                    positions: true,
                    delays: true,
                    boards: false,
                    alerts: false,
                    badges: {
                        en: ['Live ZET GPS', 'Live ZET Delays', 'HŽPP Rail Included'],
                        bg: ['ZET на живо (GPS)', 'Закъснения ZET', 'Влакове HŽPP'],
                    },
                    summary: {
                        en: 'Live tram and bus GPS positions and departure delays come from ZET Zagreb. HŽPP trains and runs without live telemetry follow the offline timetable.',
                        bg: 'Реалните GPS позиции и закъснения на трамваите и автобусите идват от ZET Загреб. Влаковете HŽPP и курсовете без данни на живо следват офлайн разписанието.',
                    },
                },
            },
        ],
    },
    {
        slug: 'portugal',
        code: 'PT',
        tier: 1,
        nationwide: false,
        dataSourceAnchor: 'pt',
        name: { en: 'Portugal', bg: 'Португалия' },
        countLabel: { en: '1 area (Lisbon)', bg: '1 район (Лисабон)' },
        liveBadges: {
            en: ['Live Carris & Carris Met. GPS', 'Live Service Alerts', 'Metro & CP Rail Included'],
            bg: ['Carris и Carris Met. на живо', 'Известия на живо', 'Метро и влакове CP'],
        },
        summary: {
            en: 'Covers the entire Lisbon Metropolitan Area: Carris trams (including 28E and 15E) and city buses, Carris Metropolitana suburban buses, Metro de Lisboa (4 lines) and CP trains calling in Lisbon. Live GPS and service alerts stream from Carris Metropolitana and Carris.',
            bg: 'Обхваща целия район на Лисабон: трамваи (включително 28E и 15E) и автобуси на Carris, крайградски автобуси Carris Metropolitana, метро (4 линии) и влакове CP. Реални GPS позиции и известия на живо от Carris Metropolitana и Carris.',
        },
        screenshots: ['lisbon-map'],
        dataSourcesSummary: {
            en: 'Official GTFS timetables and live feeds from Carris Metropolitana (CC BY 4.0) and Carris (CC0), merged with Metro de Lisboa and CP — Comboios de Portugal timetables (CC0).',
            bg: 'Официални GTFS разписания и данни на живо от Carris Metropolitana (CC BY 4.0) и Carris (CC0), обединени с метрото на Лисабон и влаковете CP (CC0).',
        },
        seo: {
            title: {
                en: 'Portugal Public Transport App — Live Lisbon Carris Trams, Metro & CP Rail | SPT',
                bg: 'Обществен транспорт в Португалия — Лисабон Carris, метро и влакове на живо | SPT',
            },
            description: {
                en: 'Track live Carris trams (28E, 15E) and buses and Carris Metropolitana buses across Lisbon, with live alerts, Metro de Lisboa, CP commuter rail and offline trip planning.',
                bg: 'Следете трамваите (28E, 15E) и автобусите на Carris и Carris Metropolitana в Лисабон на живо, заедно с известия, метро и влакове CP офлайн.',
            },
            h1: {
                en: 'Portugal Public Transport — Live Lisbon Carris, Metro & Rail',
                bg: 'Обществен транспорт в Португалия — Лисабон на живо (Carris и метро)',
            },
            lead: {
                en: 'One unified download for the Lisbon Metropolitan Area: live GPS for Carris trams & buses and Carris Metropolitana, live service alerts, all four Metro de Lisboa lines and CP trains.',
                bg: 'Един общ пакет за Лисабон и околностите: GPS на живо за трамваите и автобусите на Carris и Carris Metropolitana, известия, четирите линии на метрото и влаковете CP.',
            },
            editorial: {
                en: [
                    '<strong>All four major Lisbon transit networks merged into one seamless app.</strong> Plan trips across Carris historic trams (28E, 15E, 12E) and city buses, Carris Metropolitana suburban routes (Sintra, Cascais, Almada, Setúbal), Metro de Lisboa (Blue, Yellow, Green, Red lines) and CP trains.',
                    'Live GPS vehicle positions merge both <strong>Carris Metropolitana</strong> and <strong>Carris</strong> directly onto the map, accompanied by live Carris Metropolitana service alerts.',
                ],
                bg: [
                    '<strong>Четирите основни транспортни мрежи на Лисабон в едно приложение.</strong> Планирайте пътувания с историческите трамваи (28E, 15E, 12E) и автобуси на Carris, крайградските линии Carris Metropolitana (Синтра, Кашкайш, Алмада, Сетубал), метрото на Лисабон и влаковете CP.',
                    'Реалните GPS позиции обединяват <strong>Carris Metropolitana</strong> и <strong>Carris</strong> директно върху картата, заедно с актуални известия в реално време.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Does SPT show Lisbon’s Tram 28E, Carris buses and Carris Metropolitana live?',
                        a: 'Yes. SPT merges live GPS vehicle positions from both Carris and Carris Metropolitana onto the Lisbon map, plus live service alerts from Carris Metropolitana.',
                    },
                    {
                        q: 'Are Metro de Lisboa, Sintra and Cascais trains included?',
                        a: 'Yes. All four Metro de Lisboa lines (Blue, Yellow, Green, Red) and CP trains calling in the Lisbon Metropolitan Area (including Sintra, Cascais and Azambuja lines) are included.',
                    },
                ],
                bg: [
                    {
                        q: 'Показва ли SPT трамвай 28E, автобусите на Carris и Carris Metropolitana на живо?',
                        a: 'Да. SPT обединява реалните GPS позиции на Carris и Carris Metropolitana върху картата на Лисабон, плюс известия на живо от Carris Metropolitana.',
                    },
                    {
                        q: 'Включени ли са метрото в Лисабон и влаковете към Синтра и Кашкайш?',
                        a: 'Да. Всички четири линии на Metro de Lisboa и влаковете на CP за района на Лисабон (включително Синтра и Кашкайш) са включени.',
                    },
                ],
            },
        },
        areas: [
            {
                slug: 'lisbon',
                tier: 1,
                name: { en: 'Lisbon', bg: 'Лисабон' },
                nativeName: 'Lisboa',
                cities: {
                    en: ['Lisbon (Lisboa)', 'Lisbon Airport (LIS)', 'Sintra', 'Cascais', 'Oeiras', 'Almada', 'Amadora', 'Setúbal'],
                    bg: ['Лисабон', 'Летище Лисабон (LIS)', 'Синтра', 'Кашкайш', 'Алмада', 'Амадора', 'Сетубал'],
                },
                operators: {
                    en: 'Carris Metropolitana, Carris, Metro de Lisboa and CP (Comboios de Portugal)',
                    bg: 'Carris Metropolitana, Carris, Metro de Lisboa и влакове CP',
                },
                modes: {
                    en: 'Carris trams (12E, 15E, 24E, 25E, 28E), city buses, Carris Metropolitana suburban buses, Metro de Lisboa (4 lines) and CP trains',
                    bg: 'Трамваи Carris (12E, 15E, 28E), градски автобуси, крайградски автобуси Carris Metropolitana, метро (4 линии) и влакове CP',
                },
                screenshots: ['lisbon-map'],
                liveCapabilities: {
                    positions: true,
                    delays: false,
                    boards: false,
                    alerts: true,
                    badges: {
                        en: ['Live Bus & Tram GPS', 'Live Service Alerts', 'Metro & CP Rail'],
                        bg: ['GPS на живо (Carris)', 'Известия на живо', 'Метро и влакове CP'],
                    },
                    summary: {
                        en: 'Live bus and tram GPS positions stream from both Carris Metropolitana and Carris, with live service alerts from Carris Metropolitana. Metro de Lisboa and CP trains follow the offline timetable.',
                        bg: 'Реалните GPS позиции на автобусите и трамваите идват от Carris Metropolitana и Carris, заедно с известия на живо от Carris Metropolitana. Метрото и влаковете CP следват офлайн разписанието.',
                    },
                },
            },
        ],
    },
];
