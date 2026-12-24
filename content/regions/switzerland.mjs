function swissCanton({ slug, tier = 2, nameEn, nameBg, nativeName, citiesEn, citiesBg, operatorsEn, operatorsBg, modesEn, modesBg, neighbours, customCopy }) {
    return {
        slug,
        tier,
        name: { en: nameEn, bg: nameBg },
        nativeName,
        cities: { en: citiesEn, bg: citiesBg },
        operators: { en: operatorsEn, bg: operatorsBg },
        modes: { en: modesEn, bg: modesBg },
        liveCapabilities: {
            positions: false,
            delays: true,
            boards: true,
            alerts: false,
            badges: {
                en: ['Swiss Live Predictions', 'Delay-Adjusted Map', 'Full Through Trips'],
                bg: ['Швейцарски прогнози на живо', 'Прогнозна карта', 'Цели курсове'],
            },
            summary: {
                en: 'Official Swiss live delay and cancellation predictions from opentransportdata.swiss update stop departure boards, journey planning and estimated map positions across the canton. Complete through-trips beyond the cantonal border are included.',
                bg: 'Официалните швейцарски прогнози за закъснения и отмени от opentransportdata.swiss обновяват таблата за заминавания, планирането на маршрути и прогнозните позиции на картата в целия кантон. Включени са и целите курсове извън границата на кантона.',
            },
        },
        screenshots: ['vienna-stephansplatz', 'berlin-alexanderplatz'],
        neighbours,
        customCopy,
    };
}

export const switzerland = {
    slug: 'switzerland',
    code: 'CH',
    tier: 1,
    nationwide: false,
    dataSourceAnchor: 'ch',
    name: { en: 'Switzerland', bg: 'Швейцария' },
    countLabel: { en: '26 cantons', bg: '26 кантона' },
    liveBadges: {
        en: ['Live Predictions All 26 Cantons', 'SBB · PostAuto · Trams · Boats', 'Zürich Extra Live Boards'],
        bg: ['Прогнози в 26 кантона', 'SBB · PostAuto · Трамваи · Кораби', 'Цюрих с допълнителни табла'],
    },
    summary: {
        en: 'Download any of Switzerland’s 26 cantons, including complete through trips beyond cantonal borders. All 26 cantons use official Swiss live predictions for departures, routing and estimated vehicle positions, with extra stop predictions and official VBZ/ZVV colours in Zürich.',
        bg: 'Изтеглете всеки от 26-те швейцарски кантона с целите курсове, които спират в него. Във всички 26 кантона тръгванията, маршрутите и прогнозните позиции отчитат официалните швейцарски данни на живо, а в Цюрих има допълнителни прогнози и официалните цветове и трасета на VBZ/ZVV.',
    },
    screenshots: ['vienna-stephansplatz', 'berlin-alexanderplatz'],
    dataSourcesSummary: {
        en: 'Official Swiss national GTFS timetable and live GTFS-RT predictions from opentransportdata.swiss, enriched in Zürich with VBZ/ZVV colours & route shapes (Stadt Zürich), SBB Infrastructure track geometry, and transport.opendata.ch stop departures.',
        bg: 'Официалното швейцарско национално GTFS разписание и прогнози на живо от opentransportdata.swiss, обогатени за Цюрих с цветове и трасета на VBZ/ZVV, жп трасета от SBB Infrastructure и табла от transport.opendata.ch.',
    },
    seo: {
        title: {
            en: 'Switzerland Public Transport App — All 26 Cantons, Zürich & SBB Live Delays | SPT',
            bg: 'Обществен транспорт в Швейцария — Всички 26 кантона, Цюрих и SBB на живо | SPT',
        },
        description: {
            en: 'Live Swiss public transport predictions, offline timetables and journey planning for all 26 cantons — SBB trains, S-Bahn, PostAuto, trams, city buses and boats, with official ZVV colours in Zürich.',
            bg: 'Швейцарски прогнози на живо, офлайн разписания и планиране на маршрути за всички 26 кантона — влакове SBB, S-Bahn, PostAuto, трамваи, автобуси и кораби, с официални цветове за Цюрих.',
        },
        h1: {
            en: 'Switzerland Public Transport — All 26 Cantons with Live Predictions',
            bg: 'Обществен транспорт в Швейцария — всички 26 кантона с прогнози на живо',
        },
        lead: {
            en: 'Pick any Swiss canton for fast offline SBB rail, S-Bahn, PostAuto, tram, bus and lake-boat timetables enhanced with official opentransportdata.swiss live delay and cancellation predictions.',
            bg: 'Изберете всеки от 26-те швейцарски кантона за бързи офлайн разписания на SBB, S-Bahn, PostAuto, трамваи, автобуси и кораби с официални прогнози за закъснения и отмени на живо.',
        },
        editorial: {
            en: [
                '<strong>Built around Switzerland’s integrated timetable.</strong> Every cantonal download includes complete through-journeys (trains, PostAuto buses, trams and boats) that call anywhere inside the canton — even when the train continues across the country.',
                'Official live predictions from <strong>opentransportdata.swiss</strong> cover all 26 cantons, updating stop departures, delay-aware route planning and estimated vehicle positions on the map. SPT handles Switzerland’s annual December timetable switch seamlessly without losing your favourite lines.',
            ],
            bg: [
                '<strong>Създадено за интегрирания швейцарски транспорт.</strong> Всеки кантонен пакет включва целите курсове на влакове SBB, PostAuto, трамваи, автобуси и кораби със спирки в кантона — включително спирките извън границите му.',
                'Официалните прогнози на живо от <strong>opentransportdata.swiss</strong> покриват всички 26 кантона и обновяват таблата за заминавания, планирането на маршрути и прогнозните позиции на картата, с плавно преминаване при годишната смяна на графика през декември.',
            ],
        },
        faqs: {
            en: [
                {
                    q: 'Do all 26 Swiss cantons have live delay and cancellation updates?',
                    a: 'Yes. Every canton receives official Swiss GTFS-RT predictions from opentransportdata.swiss for departures, journey planning and delay-adjusted map positions. Zürich also adds extra stop departure forecasts from transport.opendata.ch.',
                },
                {
                    q: 'Are vehicles on the Switzerland map live GPS?',
                    a: 'No — Swiss open feeds publish live delay predictions rather than raw vehicle GPS coordinates, so SPT shows delay-adjusted estimated positions along each route.',
                },
            ],
            bg: [
                {
                    q: 'Имат ли всички 26 швейцарски кантона актуални прогнози за закъснения?',
                    a: 'Да. Всеки кантон получава официалните прогнози на живо от opentransportdata.swiss за тръгвания, маршрути и прогнозни позиции на картата, а Цюрих добавя и табла от transport.opendata.ch.',
                },
                {
                    q: 'GPS на живо ли са позициите на картата в Швейцария?',
                    a: 'Не — швейцарските отворени данни предоставят прогнози за закъснения, а не GPS координати, затова картата показва прогнозни позиции, коригирани според актуалните закъснения.',
                },
            ],
        },
    },
    areas: [
        {
            slug: 'zurich',
            tier: 1,
            name: { en: 'Zürich', bg: 'Цюрих' },
            nativeName: 'Zürich (ZVV / VBZ)',
            cities: {
                en: ['Zürich', 'Zürich HB', 'Zürich Airport (Flughafen)', 'Winterthur', 'Uster', 'Dübendorf', 'Dietikon', 'Wädenswil'],
                bg: ['Цюрих', 'Zürich HB', 'Летище Цюрих', 'Винтертур', 'Устер', 'Дюбендорф'],
            },
            operators: {
                en: 'ZVV, VBZ (Verkehrsbetriebe Zürich), SBB, S-Bahn Zürich, Stadtbus Winterthur, VBG, PostAuto, ZSG lake boats',
                bg: 'ZVV, VBZ, SBB, S-Bahn Zürich, Stadtbus Winterthur, VBG, PostAuto, езерни кораби ZSG',
            },
            modes: {
                en: 'Zürich trams, trolleybuses & buses, S-Bahn Zürich, SBB intercity rail, funiculars and Lake Zürich boats',
                bg: 'Трамваи, тролейбуси и автобуси в Цюрих, S-Bahn, влакове SBB, фуникуляри и кораби по Цюрихското езеро',
            },
            liveCapabilities: {
                positions: false,
                delays: true,
                boards: true,
                alerts: false,
                badges: {
                    en: ['Official Swiss Live Predictions', 'Extra Stop Boards', 'Official VBZ/ZVV Colours & Shapes', 'SBB Track Geometry'],
                    bg: ['Швейцарски прогнози на живо', 'Допълнителни табла', 'Официални цветове VBZ/ZVV', 'ЖП трасета SBB'],
                },
                summary: {
                    en: 'Official Swiss live predictions (opentransportdata.swiss) adjust departures, journey planning and estimated map positions, supplemented by live stop forecasts from transport.opendata.ch. Enriched with official Stadt Zürich / ZVV line colours, tram/bus shapes and SBB Infrastructure rail track geometry.',
                    bg: 'Официалните прогнози от opentransportdata.swiss обновяват тръгванията, маршрутите и прогнозните позиции на картата, допълнени от таблата на transport.opendata.ch. Включва официалните цветове и трасета на VBZ/ZVV и железопътната геометрия на SBB.',
                },
            },
            screenshots: ['vienna-stephansplatz', 'berlin-alexanderplatz'],
            neighbours: ['aargau', 'zug', 'schwyz', 'st-gallen', 'thurgau', 'schaffhausen'],
            customCopy: {
                title: {
                    en: 'Zürich Public Transport App — ZVV, VBZ, S-Bahn & SBB Live Departures | SPT',
                    bg: 'Градски транспорт Цюрих — ZVV, VBZ, S-Bahn и SBB прогнози на живо | SPT',
                },
                description: {
                    en: 'Zürich trams, buses, S-Bahn, SBB trains and Lake Zürich boats with official VBZ/ZVV colours, live Swiss delay predictions, stop boards and offline routing in SPT.',
                    bg: 'Трамваи, автобуси, S-Bahn, влакове SBB и кораби в Цюрих с официални цветове на VBZ/ZVV, прогнози на живо, табла по спирки и офлайн маршрути в SPT.',
                },
                h1: {
                    en: 'Zürich Public Transport — Live Predictions, ZVV Trams & S-Bahn',
                    bg: 'Градски транспорт Цюрих — прогнози на живо, трамваи ZVV и S-Bahn',
                },
                lead: {
                    en: 'Navigate Zürich HB, VBZ trams, buses, S-Bahn Zürich, SBB trains and ZSG boats with official ZVV line colours, live Swiss delay predictions and fast offline trip planning.',
                    bg: 'Ориентирайте се лесно в Цюрих — трамваи и автобуси VBZ, S-Bahn, влакове SBB и кораби ZSG с официални цветове, прогнози на живо и бързо офлайн планиране.',
                },
            },
        },
        swissCanton({ slug: 'bern', tier: 1, nameEn: 'Bern', nameBg: 'Берн', nativeName: 'Bern / Berne', citiesEn: ['Bern', 'Biel/Bienne', 'Thun', 'Interlaken', 'Köniz', 'Burgdorf'], citiesBg: ['Берн', 'Бил/Биен', 'Тун', 'Интерлакен'], operatorsEn: 'BERNMOBIL, Libero, BLS, RBS, SBB, PostAuto', operatorsBg: 'BERNMOBIL, Libero, BLS, RBS, SBB, PostAuto', modesEn: 'Bern trams & buses, S-Bahn Bern, BLS & SBB trains, mountain railways and lake boats', modesBg: 'Трамваи и автобуси в Берн, S-Bahn, влакове BLS и SBB, кораби', neighbours: ['fribourg', 'solothurn', 'luzern', 'aargau', 'valais', 'vaud'] }),
        swissCanton({ slug: 'geneva', tier: 1, nameEn: 'Geneva', nameBg: 'Женева', nativeName: 'Genève (TPG / Léman Express)', citiesEn: ['Geneva', 'Geneva Airport', 'Carouge', 'Vernier', 'Meyrin', 'Annemasse links'], citiesBg: ['Женева', 'Летище Женева', 'Каруж', 'Верние'], operatorsEn: 'TPG (Transports publics genevois), Léman Express, SBB/CFF, Mouettes Genevoises', operatorsBg: 'TPG, Léman Express, SBB/CFF, Mouettes Genevoises', modesEn: 'Geneva trams, trolleybuses, buses, Léman Express cross-border rail, CFF trains and lake shuttles', modesBg: 'Трамваи, тролейбуси и автобуси TPG, Léman Express, влакове CFF и корабчета', neighbours: ['vaud'] }),
        swissCanton({ slug: 'basel-stadt', tier: 1, nameEn: 'Basel-Stadt', nameBg: 'Базел-град', nativeName: 'Basel-Stadt (BVB / TNW)', citiesEn: ['Basel', 'Basel SBB', 'Basel Badischer Bahnhof', 'Riehen', 'Bettingen'], citiesBg: ['Базел', 'Basel SBB', 'Риен'], operatorsEn: 'BVB (Basler Verkehrs-Betriebe), BLT, TNW, SBB, S-Bahn Basel', operatorsBg: 'BVB, BLT, TNW, SBB, S-Bahn Базел', modesEn: 'Basel trams (including cross-border lines), city buses and S-Bahn / SBB trains', modesBg: 'Трамваи в Базел, градски автобуси и влакове S-Bahn / SBB', neighbours: ['basel-landschaft', 'aargau', 'solothurn'] }),
        swissCanton({ slug: 'vaud', tier: 1, nameEn: 'Vaud', nameBg: 'Во', nativeName: 'Vaud / Lausanne', citiesEn: ['Lausanne', 'Montreux', 'Vevey', 'Yverdon-les-Bains', 'Nyon', 'Morges'], citiesBg: ['Лозана', 'Монтрьо', 'Веве', 'Ивердон', 'Нион'], operatorsEn: 'tl (Transports publics lausannois), Mobilis, LEB, MBC, CFF/SBB, CGN Lake Geneva boats', operatorsBg: 'tl Лозана, Mobilis, LEB, CFF/SBB, кораби CGN', modesEn: 'Lausanne Metro (M1 & M2), trolleybuses, buses, RER Vaud, CFF trains and Lake Geneva ferries', modesBg: 'Метро в Лозана (M1, M2), тролейбуси, автобуси, влакове RER/CFF и кораби', neighbours: ['geneva', 'fribourg', 'neuchatel', 'valais', 'bern'] }),
        swissCanton({ slug: 'lucerne', tier: 1, nameEn: 'Lucerne', nameBg: 'Люцерн', nativeName: 'Luzern', citiesEn: ['Lucerne (Luzern)', 'Emmen', 'Kriens', 'Horw', 'Sursee', 'Ebikon'], citiesBg: ['Люцерн', 'Емен', 'Кринс', 'Сурзе'], operatorsEn: 'vbl (Verkehrsbetriebe Luzern), Passepartout, SBB, Zentralbahn, BLS, SGV Lake Lucerne boats', operatorsBg: 'vbl Люцерн, Passepartout, SBB, Zentralbahn, кораби SGV', modesEn: 'Trolleybuses, buses, S-Bahn Luzern, SBB & Zentralbahn trains (with SBB track geometry on IR75) and lake boats', modesBg: 'Тролейбуси, автобуси, S-Bahn, влакове SBB и Zentralbahn и кораби по Люцернското езеро', neighbours: ['zug', 'aargau', 'bern', 'nidwalden', 'obwalden', 'schwyz'] }),
        swissCanton({ slug: 'aargau', nameEn: 'Aargau', nameBg: 'Ааргау', nativeName: 'Aargau', citiesEn: ['Aarau', 'Baden', 'Wettingen', 'Brugg', 'Wohlen', 'Zofingen'], citiesBg: ['Аарау', 'Баден', 'Ветинген', 'Бруг'], operatorsEn: 'A-Welle, BBA, RVBW, AVA (BDWM / WSB), SBB, PostAuto', operatorsBg: 'A-Welle, BBA, RVBW, AVA, SBB, PostAuto', modesEn: 'Regional rail, light rail, city & PostAuto buses and SBB trains', modesBg: 'Регионални влакове, автобуси и влакове SBB', neighbours: ['zurich', 'basel-landschaft', 'solothurn', 'bern', 'lucerne', 'zug'] }),
        swissCanton({ slug: 'appenzell-ausserrhoden', nameEn: 'Appenzell Ausserrhoden', nameBg: 'Апенцел Аусерроден', nativeName: 'Appenzell Ausserrhoden', citiesEn: ['Herisau', 'Teufen', 'Heiden', 'Speicher', 'Trogen'], citiesBg: ['Херизау', 'Тойфен', 'Хайден'], operatorsEn: 'Appenzeller Bahnen, Ostwind, Regiobus, PostAuto, SOB', operatorsBg: 'Appenzeller Bahnen, Ostwind, PostAuto, SOB', modesEn: 'Appenzeller Bahnen trains, PostAuto and regional buses', modesBg: 'Влакове Appenzeller Bahnen, PostAuto и регионални автобуси', neighbours: ['st-gallen', 'appenzell-innerrhoden', 'thurgau'] }),
        swissCanton({ slug: 'appenzell-innerrhoden', nameEn: 'Appenzell Innerrhoden', nameBg: 'Апенцел Инерроден', nativeName: 'Appenzell Innerrhoden', citiesEn: ['Appenzell', 'Wasserauen', 'Gonten', 'Schwende'], citiesBg: ['Апенцел', 'Васерауен'], operatorsEn: 'Appenzeller Bahnen, Ostwind, PostAuto', operatorsBg: 'Appenzeller Bahnen, Ostwind, PostAuto', modesEn: 'Narrow-gauge Appenzeller Bahnen rail and PostAuto buses', modesBg: 'Влакове Appenzeller Bahnen и автобуси PostAuto', neighbours: ['appenzell-ausserrhoden', 'st-gallen'] }),
        swissCanton({ slug: 'basel-landschaft', nameEn: 'Basel-Landschaft', nameBg: 'Базел-окръг', nativeName: 'Basel-Landschaft', citiesEn: ['Liestal', 'Allschwil', 'Reinach', 'Muttenz', 'Pratteln', 'Binningen'], citiesBg: ['Листал', 'Алшвил', 'Мутенц', 'Прателн'], operatorsEn: 'BLT (Baselland Transport), TNW, Waldenburgerbahn, SBB, PostAuto', operatorsBg: 'BLT, TNW, Waldenburgerbahn, SBB, PostAuto', modesEn: 'BLT trams, Waldenburgerbahn, S-Bahn Basel, buses and SBB rail', modesBg: 'Трамваи BLT, Waldenburgerbahn, S-Bahn, автобуси и влакове SBB', neighbours: ['basel-stadt', 'aargau', 'solothurn', 'jura'] }),
        swissCanton({ slug: 'fribourg', nameEn: 'Fribourg', nameBg: 'Фрибур', nativeName: 'Fribourg / Freiburg', citiesEn: ['Fribourg', 'Bulle', 'Murten/Morat', 'Villars-sur-Glâne', 'Romont'], citiesBg: ['Фрибур', 'Бюл', 'Муртен'], operatorsEn: 'TPF (Transports publics fribourgeois), Frimobil, SBB/CFF, BLS', operatorsBg: 'TPF, Frimobil, SBB/CFF, BLS', modesEn: 'Trolleybuses, regional buses, RER Fribourg and SBB/TPF trains', modesBg: 'Тролейбуси, регионални автобуси, RER и влакове SBB/TPF', neighbours: ['bern', 'vaud', 'neuchatel'] }),
        swissCanton({ slug: 'glarus', nameEn: 'Glarus', nameBg: 'Гларус', nativeName: 'Glarus', citiesEn: ['Glarus', 'Näfels', 'Schwanden', 'Linthal', 'Elm'], citiesBg: ['Гларус', 'Нефелс', 'Линтал'], operatorsEn: 'Autobetrieb Sernftal, Ostwind, SBB, SOB', operatorsBg: 'Ostwind, SBB, SOB, регионални автобуси', modesEn: 'S-Bahn Glarner Sprinter, SBB/SOB trains and valley buses', modesBg: 'Влакове SBB/SOB и регионални автобуси', neighbours: ['st-gallen', 'schwyz', 'uri', 'graubuenden'] }),
        swissCanton({ slug: 'graubuenden', nameEn: 'Graubünden', nameBg: 'Граубюнден', nativeName: 'Graubünden / Grisons', citiesEn: ['Chur', 'Davos', 'St. Moritz', 'Arosa', 'Landquart', 'Flims', 'Scuol'], citiesBg: ['Кур', 'Давос', 'Санкт Мориц', 'Ароза', 'Ландкварт'], operatorsEn: 'RhB (Rhaetian Railway), Chur Bus, Engadin Bus, PostAuto, SBB', operatorsBg: 'RhB (Ретийска железница), Chur Bus, Engadin Bus, PostAuto, SBB', modesEn: 'Rhaetian Railway (RhB) scenic and regional trains, PostAuto Alpine buses and city buses', modesBg: 'Влакове RhB, алпийски автобуси PostAuto и градски автобуси', neighbours: ['st-gallen', 'glarus', 'uri', 'ticino'] }),
        swissCanton({ slug: 'jura', nameEn: 'Jura', nameBg: 'Юра', nativeName: 'Jura', citiesEn: ['Delémont', 'Porrentruy', 'Saignelégier', 'Bassecourt'], citiesBg: ['Делемон', 'Порантрюи'], operatorsEn: 'CJ (Chemins de fer du Jura), Vagabond, CFF/SBB, PostAuto', operatorsBg: 'CJ, Vagabond, CFF/SBB, PostAuto', modesEn: 'Chemins de fer du Jura trains, CFF rail and PostAuto buses', modesBg: 'Влакове CJ и CFF, автобуси PostAuto', neighbours: ['basel-landschaft', 'solothurn', 'bern', 'neuchatel'] }),
        swissCanton({ slug: 'neuchatel', nameEn: 'Neuchâtel', nameBg: 'Нюшател', nativeName: 'Neuchâtel', citiesEn: ['Neuchâtel', 'La Chaux-de-Fonds', 'Le Locle', 'Boudry'], citiesBg: ['Нюшател', 'Ла Шо дьо Фон', 'Льо Локл'], operatorsEn: 'transN, Onde Verte, CFF/SBB, BLS, LNM boats', operatorsBg: 'transN, Onde Verte, CFF/SBB, BLS', modesEn: 'Trolleybuses, Littorail tram, funiculars, CFF/transN trains and buses', modesBg: 'Тролейбуси, трамвай Littorail, фуникуляри, влакове и автобуси', neighbours: ['vaud', 'fribourg', 'bern', 'jura'] }),
        swissCanton({ slug: 'nidwalden', nameEn: 'Nidwalden', nameBg: 'Нидвалден', nativeName: 'Nidwalden', citiesEn: ['Stans', 'Hergiswil', 'Buochs', 'Beckenried'], citiesBg: ['Щанс', 'Хергисвил', 'Буокс'], operatorsEn: 'Zentralbahn, PostAuto, Passepartout, SGV boats', operatorsBg: 'Zentralbahn, PostAuto, Passepartout, кораби SGV', modesEn: 'Zentralbahn trains, PostAuto buses and Lake Lucerne boats', modesBg: 'Влакове Zentralbahn, автобуси PostAuto и езерни кораби', neighbours: ['lucerne', 'obwalden', 'uri', 'schwyz'] }),
        swissCanton({ slug: 'obwalden', nameEn: 'Obwalden', nameBg: 'Обвалден', nativeName: 'Obwalden', citiesEn: ['Sarnen', 'Engelberg', 'Alpnach', 'Kerns', 'Sachseln'], citiesBg: ['Зарнен', 'Енгелберг', 'Алпнах'], operatorsEn: 'Zentralbahn, PostAuto, Passepartout', operatorsBg: 'Zentralbahn, PostAuto, Passepartout', modesEn: 'Zentralbahn rail (Lucerne–Interlaken & Engelberg) and PostAuto buses', modesBg: 'Влакове Zentralbahn и автобуси PostAuto', neighbours: ['lucerne', 'nidwalden', 'bern', 'uri'] }),
        swissCanton({ slug: 'schaffhausen', nameEn: 'Schaffhausen', nameBg: 'Шафхаузен', nativeName: 'Schaffhausen', citiesEn: ['Schaffhausen', 'Neuhausen am Rheinfall', 'Stein am Rhein', 'Thayngen'], citiesBg: ['Шафхаузен', 'Нойхаузен ам Райнфал', 'Щайн ам Райн'], operatorsEn: 'vbsh, Ostwind, SBB, Thurbo, DB Regio', operatorsBg: 'vbsh, Ostwind, SBB, Thurbo, DB Regio', modesEn: 'Trolleybuses, city & regional buses, S-Bahn and SBB/Thurbo trains', modesBg: 'Тролейбуси, градски и регионални автобуси, влакове SBB/Thurbo', neighbours: ['zurich', 'thurgau'] }),
        swissCanton({ slug: 'schwyz', nameEn: 'Schwyz', nameBg: 'Швиц', nativeName: 'Schwyz', citiesEn: ['Schwyz', 'Arth-Goldau', 'Einsiedeln', 'Pfäffikon SZ', 'Küssnacht', 'Brunnen'], citiesBg: ['Швиц', 'Арт-Голдау', 'Айнзиделн', 'Пфефикон'], operatorsEn: 'AAGS, SOB (Südostbahn), SBB, PostAuto, SGV & ZSG boats', operatorsBg: 'AAGS, SOB, SBB, PostAuto, езерни кораби', modesEn: 'SOB & SBB trains, S-Bahn, regional buses and lake boats', modesBg: 'Влакове SOB и SBB, S-Bahn, автобуси и кораби', neighbours: ['zurich', 'zug', 'lucerne', 'uri', 'glarus', 'st-gallen'] }),
        swissCanton({ slug: 'solothurn', nameEn: 'Solothurn', nameBg: 'Золотурн', nativeName: 'Solothurn', citiesEn: ['Solothurn', 'Olten', 'Grenchen', 'Zuchwil', 'Oensingen'], citiesBg: ['Золотурн', 'Олтен', 'Гренхен'], operatorsEn: 'BSU, BOGG, A-Welle, Libero, SBB, ASm, RBS, PostAuto', operatorsBg: 'BSU, BOGG, SBB, ASm, RBS, PostAuto', modesEn: 'Major SBB rail hub (Olten), regional trains and city/regional buses', modesBg: 'Влакове SBB (възел Олтен), регионални влакове и автобуси', neighbours: ['bern', 'aargau', 'basel-landschaft', 'jura'] }),
        swissCanton({ slug: 'st-gallen', nameEn: 'St. Gallen', nameBg: 'Санкт Гален', nativeName: 'St. Gallen', citiesEn: ['St. Gallen', 'Rapperswil-Jona', 'Wil', 'Buchs SG', 'Sargans', 'Rorschach'], citiesBg: ['Санкт Гален', 'Раперсвил-Йона', 'Вил', 'Бухс', 'Зарганс'], operatorsEn: 'VBSG, Ostwind, Thurbo, SOB, SBB, Appenzeller Bahnen, PostAuto, LIEmobil links', operatorsBg: 'VBSG, Ostwind, Thurbo, SOB, SBB, PostAuto', modesEn: 'St. Gallen trolleybuses & buses, S-Bahn St. Gallen, SBB/SOB/Thurbo trains and Lake Constance boats', modesBg: 'Тролейбуси и автобуси, S-Bahn, влакове SBB/SOB/Thurbo и кораби', neighbours: ['zurich', 'thurgau', 'appenzell-ausserrhoden', 'appenzell-innerrhoden', 'glarus', 'graubuenden', 'schwyz'] }),
        swissCanton({ slug: 'thurgau', nameEn: 'Thurgau', nameBg: 'Тургау', nativeName: 'Thurgau', citiesEn: ['Frauenfeld', 'Kreuzlingen', 'Weinfelden', 'Arbon', 'Romanshorn', 'Amriswil'], citiesBg: ['Фрауенфелд', 'Кройцлинген', 'Вайнфелден', 'Романсхорн'], operatorsEn: 'Ostwind, Thurbo, SBB, Frauenfeld–Wil-Bahn, PostAuto, Lake Constance ferries', operatorsBg: 'Ostwind, Thurbo, SBB, PostAuto, фериботи по Боденското езеро', modesEn: 'Thurbo & SBB regional rail, city & PostAuto buses and Lake Constance ferries', modesBg: 'Влакове Thurbo и SBB, автобуси PostAuto и фериботи', neighbours: ['zurich', 'schaffhausen', 'st-gallen'] }),
        swissCanton({ slug: 'ticino', nameEn: 'Ticino', nameBg: 'Тичино', nativeName: 'Ticino / Lugano', citiesEn: ['Lugano', 'Bellinzona', 'Locarno', 'Mendrisio', 'Chiasso', 'Ascona'], citiesBg: ['Лугано', 'Белиндзона', 'Локарно', 'Киасо'], operatorsEn: 'Arcobaleno, TPL Lugano, FART, FLP, TILO, SBB/FFS, PostAuto', operatorsBg: 'Arcobaleno, TPL Лугано, FART, FLP, TILO, SBB/FFS, PostAuto', modesEn: 'TILO cross-border regional trains, SBB Gotthard rail, city buses, funiculars and lake boats', modesBg: 'Влакове TILO и SBB, градски и регионални автобуси, фуникуляри и кораби', neighbours: ['graubuenden', 'uri', 'valais'] }),
        swissCanton({ slug: 'uri', nameEn: 'Uri', nameBg: 'Ури', nativeName: 'Uri', citiesEn: ['Altdorf', 'Flüelen', 'Andermatt', 'Göschenen', 'Erstfeld'], citiesBg: ['Алтдорф', 'Флюелен', 'Андермат', 'Гьошенен'], operatorsEn: 'Auto AG Uri, MGB (Matterhorn Gotthard Bahn), SOB Treno Gottardo, SBB, SGV boats', operatorsBg: 'Auto AG Uri, MGB, SOB, SBB, кораби SGV', modesEn: 'Gotthard rail (SOB/SBB), Matterhorn Gotthard Bahn, PostAuto Alpine passes and Lake Lucerne boats', modesBg: 'Влакове по коридора Готард, MGB, автобуси и езерни кораби', neighbours: ['schwyz', 'glarus', 'graubuenden', 'ticino', 'valais', 'bern', 'nidwalden', 'obwalden'] }),
        swissCanton({ slug: 'valais', nameEn: 'Valais', nameBg: 'Вале', nativeName: 'Valais / Wallis', citiesEn: ['Sion', 'Brig', 'Visp', 'Zermatt', 'Martigny', 'Sierre', 'Monthey'], citiesBg: ['Сион', 'Бриг', 'Висп', 'Цермат', 'Мартини'], operatorsEn: 'RegionAlps, MGB (Matterhorn Gotthard Bahn), TMR, SBB/CFF, BLS, PostAuto', operatorsBg: 'RegionAlps, MGB, TMR, SBB/CFF, BLS, PostAuto', modesEn: 'Rhône valley rail, Zermatt & Alpine narrow-gauge railways, PostAuto mountain buses and town buses', modesBg: 'Влакове в долината на Рона и до Цермат, алпийски автобуси PostAuto', neighbours: ['vaud', 'bern', 'uri', 'ticino'] }),
        swissCanton({ slug: 'zug', nameEn: 'Zug', nameBg: 'Цуг', nativeName: 'Zug', citiesEn: ['Zug', 'Baar', 'Cham', 'Rotkreuz', 'Steinhausen', 'Hünenberg'], citiesBg: ['Цуг', 'Баар', 'Хам', 'Роткройц'], operatorsEn: 'ZVB (Zugerland Verkehrsbetriebe), Tarifverbund Zug, SBB, Stadtbahn Zug', operatorsBg: 'ZVB, Tarifverbund Zug, SBB, Stadtbahn Zug', modesEn: 'Stadtbahn Zug, SBB intercity & regional rail (including SBB track geometry via Cham) and ZVB buses', modesBg: 'Stadtbahn Zug, влакове SBB (с точни жп трасета през Хам) и автобуси ZVB', neighbours: ['zurich', 'aargau', 'lucerne', 'schwyz'] }),
    ],
};
