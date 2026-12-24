export const nationwideCountries = [
    {
        slug: 'norway',
        code: 'NO',
        tier: 1,
        nationwide: true,
        dataSourceAnchor: 'no',
        name: { en: 'Norway', bg: 'Норвегия' },
        countLabel: { en: 'Nationwide', bg: 'Цялата страна' },
        liveBadges: {
            en: ['Live Vehicle GPS Nationwide', 'Live Entur Delays', 'Buses · Metro · Rail · Ferries'],
            bg: ['Позиции на живо (Entur)', 'Закъснения в цялата страна', 'Автобуси · Метро · Влакове · Фериботи'],
        },
        cities: {
            en: ['Oslo (Ruter)', 'Bergen (Skyss)', 'Trondheim (AtB)', 'Stavanger (Kolumbus)', 'Tromsø', 'Kristiansand', 'Drammen', 'Vy & SJ Nord rail'],
            bg: ['Осло (Ruter)', 'Берген (Skyss)', 'Трондхайм (AtB)', 'Ставангер (Kolumbus)', 'Тромсьо', 'Кристиансанд', 'влакове Vy'],
        },
        operators: {
            en: 'Entur national timetable & realtime — Ruter (Oslo), Vy, Flytoget, AtB (Trondheim), Skyss (Bergen), Kolumbus, Brakar, Troms Fylkestrafikk and Norwegian ferries',
            bg: 'Националната система Entur — Ruter (Осло), Vy, Flytoget, AtB (Трондхайм), Skyss (Берген), Kolumbus, фериботи и регионални превозвачи',
        },
        modes: {
            en: 'Buses, Oslo T-bane metro, trams (Oslo, Bergen, Trondheim), national & commuter trains and coastal/fjord ferries',
            bg: 'Автобуси, метро T-bane в Осло, трамваи, национални и крайградски влакове и фериботи',
        },
        summary: {
            en: 'Entur timetables cover buses, trains, metro, trams and ferries across Norway. Live Entur vehicle positions and delay forecasts update the map and departure boards nationwide wherever operators report them.',
            bg: 'Разписанията на Entur обхващат автобуси, влакове, метро, трамваи и фериботи в цяла Норвегия. Позициите на живо и прогнозите за закъснения от Entur обновяват картата и таблата за заминавания в цялата страна.',
        },
        screenshots: ['oslo-metro', 'oslo-vy-train', 'oslo-departures'],
        dataSourcesSummary: {
            en: 'Official Norwegian national GTFS timetable and live Entur Realtime feeds (NLOD 2.0) from developer.entur.no.',
            bg: 'Официално норвежко национално разписание и данни на живо от Entur Realtime (NLOD 2.0).',
        },
        seo: {
            title: {
                en: 'Norway Public Transport App — Live Oslo, Trondheim, Bergen & Entur Map | SPT',
                bg: 'Обществен транспорт в Норвегия — Осло, Трондхайм, Берген и Entur на живо | SPT',
            },
            description: {
                en: 'Follow live buses, Oslo metro, trams, Vy trains and ferries across Norway with official Entur real-time vehicle positions, live delay forecasts and offline routing.',
                bg: 'Следете автобуси, метро в Осло (Ruter), трамваи, влакове Vy и фериботи в цяла Норвегия с реални позиции и прогнози на живо от Entur.',
            },
            h1: {
                en: 'Norway Public Transport — Live Entur Map, Oslo Metro & Rail',
                bg: 'Обществен транспорт в Норвегия — карта на живо от Entur, Осло и влакове',
            },
            lead: {
                en: 'One nationwide download for all of Norway: live vehicle GPS and live delay forecasts from Entur across Oslo (Ruter), Vy trains, Trondheim (AtB), Bergen (Skyss), Stavanger and coastal ferries.',
                bg: 'Едно изтегляне за цяла Норвегия: позиции на живо и прогнози за закъснения от Entur за Осло (Ruter), влаковете Vy, Трондхайм (AtB), Берген (Skyss) и фериботите.',
            },
            editorial: {
                en: [
                    '<strong>Norway is one of SPT’s richest live-data countries.</strong> Powered by Entur’s unified national open data, one download covers the entire country — from Oslo’s T-bane metro, trams and buses to Vy intercity trains, Trondheim’s AtB buses, Bergen’s Bybanen and fjord ferries.',
                    'Live reported vehicle positions replace timetable estimates on the map automatically whenever operators report them, while live Entur delay and cancellation forecasts keep stop departure boards and journey planning accurate.',
                ],
                bg: [
                    '<strong>Норвегия е една от държавите с най-богати данни на живо в SPT.</strong> Благодарение на единната национална платформа Entur, един пакет обхваща цялата страна — от метрото, трамваите и автобусите в Осло до влаковете Vy, Трондхайм (AtB), Берген и фериботите.',
                    'Реалните позиции на превозните средства се показват директно на картата, а прогнозите за закъснения и отмени обновяват таблата по спирките и планирането на маршрути.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Does SPT show live vehicles across Oslo, Trondheim and Bergen?',
                        a: 'Yes. SPT streams live vehicle positions and delay forecasts from Entur across Norwegian operators that report live telemetry — including Ruter (Oslo), Vy trains, AtB (Trondheim), Skyss, Kolumbus and more.',
                    },
                    {
                        q: 'Are Norwegian ferries and regional trains included?',
                        a: 'Yes. Entur’s national timetable includes buses, trams, metro, passenger trains and ferries across Norway in one single download.',
                    },
                ],
                bg: [
                    {
                        q: 'Показва ли SPT превозните средства на живо в Осло, Трондхайм и Берген?',
                        a: 'Да. SPT получава позиции на живо и прогнози за закъснения от Entur за всички норвежки превозвачи, които ги публикуват — включително Ruter (Осло), Vy, AtB (Трондхайм), Skyss и Kolumbus.',
                    },
                    {
                        q: 'Включени ли са фериботите и влаковете в Норвегия?',
                        a: 'Да. Националното разписание на Entur обхваща автобуси, трамваи, метро, влакове и фериботи в цялата страна.',
                    },
                ],
            },
        },
        areas: [],
    },
    {
        slug: 'netherlands',
        code: 'NL',
        tier: 1,
        nationwide: true,
        dataSourceAnchor: 'nl',
        name: { en: 'Netherlands', bg: 'Нидерландия' },
        countLabel: { en: 'Nationwide', bg: 'Цялата страна' },
        liveBadges: {
            en: ['Live Vehicle GPS Nationwide', 'Live Delays & Cancellations', 'Live Service Alerts'],
            bg: ['Позиции на живо (OVapi)', 'Закъснения и отмени на живо', 'Известия в реално време'],
        },
        cities: {
            en: ['Amsterdam (GVB)', 'Rotterdam (RET)', 'The Hague (HTM)', 'Utrecht (U-OV)', 'Eindhoven', 'Groningen', 'Maastricht', 'Schiphol Airport & NS rail'],
            bg: ['Амстердам (GVB)', 'Ротердам (RET)', 'Хага (HTM)', 'Утрехт (U-OV)', 'Айндховен', 'Грьонинген', 'Летище Схипхол и влакове NS'],
        },
        operators: {
            en: 'OVapi national open transit data — NS (Nederlandse Spoorwegen), GVB (Amsterdam), RET (Rotterdam), HTM (The Hague), U-OV, Arriva, Connexxion, Keolis, Qbuzz, EBS, Transdev & Waterbus',
            bg: 'Национална отворена система OVapi — влакове NS, GVB (Амстердам), RET (Ротердам), HTM (Хага), U-OV, Arriva, Connexxion, Keolis, Qbuzz, EBS и фериботи',
        },
        modes: {
            en: 'NS Intercity & Sprinter trains, regional rail, Amsterdam & Rotterdam metro, trams (Amsterdam, Rotterdam, The Hague, Utrecht), city & R-net buses and IJ / Waterbus ferries',
            bg: 'Влакове NS (Intercity и Sprinter), метро в Амстердам и Ротердам, трамваи (Амстердам, Ротердам, Хага, Утрехт), градски и R-net автобуси и фериботи',
        },
        summary: {
            en: 'One nationwide download covers NS trains, metro, trams, buses and ferries across the Netherlands. Live OVapi GTFS-Realtime feeds stream vehicle GPS positions, delays, cancellations and service alerts nationwide.',
            bg: 'Едно изтегляне покрива влаковете NS, метро, трамваи, автобуси и фериботи в цяла Нидерландия. Данните на живо от OVapi показват реални GPS позиции, закъснения, отмени и известия в цялата страна.',
        },
        screenshots: ['amsterdam-centraal', 'amsterdam-damrak'],
        dataSourcesSummary: {
            en: 'Official Dutch national GTFS timetable and live GTFS-Realtime feeds (vehicle positions, trip updates & service alerts) from OVapi (gtfs.ovapi.nl, CC0 1.0).',
            bg: 'Национално нидерландско GTFS разписание и канали на живо (позиции, закъснения и известия) от OVapi (gtfs.ovapi.nl, CC0 1.0).',
        },
        seo: {
            title: {
                en: 'Netherlands Public Transport App — Live Amsterdam GVB, NS Trains & OVapi Map | SPT',
                bg: 'Обществен транспорт в Нидерландия — Амстердам, влакове NS и карта на живо | SPT',
            },
            description: {
                en: 'Follow live buses, trams, metro, IJ ferries and NS trains across the Netherlands with real-time OVapi vehicle GPS, live delays, service alerts and offline routing.',
                bg: 'Следете автобуси, трамваи, метро, фериботи и влакове NS в цяла Нидерландия с реални GPS позиции, закъснения и известия на живо от OVapi.',
            },
            h1: {
                en: 'Netherlands Public Transport — Live OVapi Map, NS Trains & GVB',
                bg: 'Обществен транспорт в Нидерландия — карта на живо, Амстердам и влакове NS',
            },
            lead: {
                en: 'One nationwide download for the Netherlands: live vehicle GPS, real-time delays and service alerts across Amsterdam (GVB), Rotterdam (RET), The Hague (HTM), Utrecht, Schiphol Airport and NS trains.',
                bg: 'Едно изтегляне за цяла Нидерландия: реални GPS позиции, закъснения и известия на живо за Амстердам (GVB), Ротердам (RET), Хага (HTM), Утрехт, Схипхол и влаковете NS.',
            },
            editorial: {
                en: [
                    '<strong>Full-stack live data across the entire Netherlands.</strong> Powered by OVapi’s unified open dataset, one download covers NS Intercity and Sprinter trains, GVB trams, metro and IJ ferries in Amsterdam, RET in Rotterdam, HTM in The Hague, U-OV in Utrecht and regional operators nationwide.',
                    'Live reported vehicle GPS positions update the map automatically, while real-time trip updates and service alerts keep stop departures, platform progress and multi-modal journey plans accurate.',
                ],
                bg: [
                    '<strong>Пълни данни на живо за цяла Нидерландия.</strong> Благодарение на отворените данни на OVapi един пакет обхваща влаковете NS, трамваите, метрото и фериботите GVB в Амстердам, RET в Ротердам, HTM в Хага, U-OV в Утрехт и регионалните автобуси в страната.',
                    'Реалните GPS позиции на превозните средства се обновяват автоматично върху картата, а закъсненията, отмените и известията поддържат таблата и маршрутите винаги точни.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Does SPT show live vehicles for Amsterdam (GVB), Rotterdam (RET) and NS trains?',
                        a: 'Yes. SPT streams nationwide OVapi GTFS-Realtime vehicle positions, delay updates and service alerts covering GVB (Amsterdam), RET (Rotterdam), HTM (The Hague), U-OV, regional operators and NS rail wherever live telemetry is published.',
                    },
                    {
                        q: 'Are Schiphol Airport trains, buses and Amsterdam IJ ferries included?',
                        a: 'Yes. Direct NS trains and R-net buses to Schiphol Airport as well as Amsterdam’s free GVB IJ ferries (F3, F4, F6, F7) are all included in the Netherlands pack.',
                    },
                ],
                bg: [
                    {
                        q: 'Показва ли SPT превозните средства на живо в Амстердам, Ротердам и за влаковете NS?',
                        a: 'Да. SPT получава националните канали на живо от OVapi за GPS позиции, закъснения и известия за GVB (Амстердам), RET (Ротердам), HTM (Хага), U-OV, регионалните автобуси и влаковете NS.',
                    },
                    {
                        q: 'Включени ли са връзките до летище Схипхол и фериботите в Амстердам?',
                        a: 'Да. Влаковете NS и автобусите R-net до летище Схипхол, както и фериботите на GVB през река IJ в Амстердам са включени в пакета за Нидерландия.',
                    },
                ],
            },
        },
        areas: [],
    },
    {
        slug: 'finland',
        code: 'FI',
        tier: 1,
        nationwide: true,
        dataSourceAnchor: 'fi',
        name: { en: 'Finland', bg: 'Финландия' },
        countLabel: { en: 'Nationwide', bg: 'Цялата страна' },
        liveBadges: {
            en: ['Live Helsinki (HSL) GPS & Delays', 'Live VR Train GPS & Delays', 'Live Turku (Föli) GPS'],
            bg: ['Хелзинки (HSL) на живо', 'Влакове VR на живо', 'Турку (Föli) на живо'],
        },
        cities: {
            en: ['Helsinki, Espoo & Vantaa (HSL)', 'Turku (Föli)', 'Tampere', 'Oulu', 'Jyväskylä', 'Kuopio', 'Lahti', 'VR national rail'],
            bg: ['Хелзинки, Еспоо и Вантаа (HSL)', 'Турку (Föli)', 'Тампере', 'Оулу', 'Ювяскюля', 'национални влакове VR'],
        },
        operators: {
            en: 'HSL (Helsinki Region Transport), VR (Finnish national rail / Digitraffic), Föli (Turku), Fintraffic national operators',
            bg: 'HSL (Хелзинки), VR (национални влакове / Digitraffic), Föli (Турку) и регионални превозвачи на Fintraffic',
        },
        modes: {
            en: 'Helsinki buses, trams, metro, commuter rail & Suomenlinna ferry, VR intercity/commuter trains, Turku & regional buses',
            bg: 'Автобуси, трамваи, метро и крайградски влакове в Хелзинки, влакове VR, автобуси в Турку и регионални линии',
        },
        summary: {
            en: 'Nationwide coverage combining Fintraffic timetables with VR rail. Live vehicle positions appear for Helsinki (HSL), Turku (Föli) and VR national trains, with live delays and cancellations for HSL and VR.',
            bg: 'Национално покритие, обединяващо Fintraffic и влаковете VR. Реални позиции на живо се показват за Хелзинки (HSL), Турку (Föli) и влаковете VR, със закъснения и отмени на живо за HSL и VR.',
        },
        screenshots: ['helsinki-metro', 'helsinki-departures', 'finland-vr-train', 'finland-vr-departures'],
        dataSourcesSummary: {
            en: 'Fintraffic national GTFS (CC BY 4.0) merged with VR / Fintraffic Digitraffic passenger rail timetables & live GTFS-RT (CC BY 4.0), HSL live vehicle positions & trip updates, and Turku Föli live SIRI-VM.',
            bg: 'Национално разписание на Fintraffic (CC BY 4.0), обединено с жп данните и позициите на живо на VR / Digitraffic (CC BY 4.0), HSL на живо за Хелзинки и Föli на живо за Турку.',
        },
        seo: {
            title: {
                en: 'Finland Public Transport App — Live Helsinki HSL, VR Trains & Turku Föli | SPT',
                bg: 'Обществен транспорт във Финландия — Хелзинки HSL, влакове VR и Турку на живо | SPT',
            },
            description: {
                en: 'Live vehicle GPS map, real-time delays and offline timetables across Finland: Helsinki (HSL metro, trams, buses, commuter rail), VR national trains and Turku (Föli).',
                bg: 'Карта на превозните средства на живо и разписания във Финландия: Хелзинки (HSL метро, трамваи, автобуси), национални влакове VR и автобуси в Турку (Föli).',
            },
            h1: {
                en: 'Finland Public Transport — Live Helsinki HSL, VR Rail & Turku',
                bg: 'Обществен транспорт във Финландия — Хелзинки HSL, влакове VR и Турку',
            },
            lead: {
                en: 'Track Helsinki HSL metro, trams, buses and commuter trains live on the map alongside live VR intercity trains and Turku Föli buses — all in one fast Finland download.',
                bg: 'Следете метрото, трамваите и автобусите в Хелзинки (HSL), националните влакове VR и автобусите в Турку (Föli) на живо на картата с едно изтегляне за цяла Финландия.',
            },
            editorial: {
                en: [
                    '<strong>Helsinki HSL + VR National Rail live together.</strong> SPT merges Finland’s Fintraffic open timetable with VR / Digitraffic passenger rail so you can plan seamless trips from a Helsinki tram or metro straight onto a VR train to Turku, Tampere or Oulu.',
                    'Live vehicle GPS positions update the map across <strong>Helsinki (HSL)</strong>, <strong>VR trains nationwide</strong> and <strong>Turku (Föli)</strong>, while live HSL and VR delay & cancellation feeds keep departure boards and trip plans up to date.',
                ],
                bg: [
                    '<strong>Хелзинки (HSL) и националните влакове VR на живо на едно място.</strong> SPT обединява националното разписание на Fintraffic с железопътните данни на VR / Digitraffic за лесно планиране от трамвай или метро в Хелзинки до влак към Турку, Тампере или Оулу.',
                    'Реалните GPS позиции обновяват картата за <strong>Хелзинки (HSL)</strong>, <strong>влаковете VR</strong> и <strong>Турку (Föli)</strong>, а актуалните закъснения и отмени държат таблата и маршрутите винаги точни.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Which Finnish services show live GPS positions on the map?',
                        a: 'Helsinki region (HSL buses, trams, metro and commuter rail), VR national passenger trains across Finland, and Turku (Föli) buses all show live reported vehicle locations on the map.',
                    },
                    {
                        q: 'Are HSL and VR train delays and cancellations included?',
                        a: 'Yes. Both Helsinki HSL and VR Digitraffic live trip updates adjust stop departures, vehicle details and journey planning.',
                    },
                ],
                bg: [
                    {
                        q: 'Кои линии във Финландия се виждат с GPS на живо?',
                        a: 'Районът на Хелзинки (HSL — автобуси, трамваи, метро и влакове), националните влакове VR и автобусите на Föli в Турку се показват с реални позиции на живо на картата.',
                    },
                    {
                        q: 'Отчитат ли се закъсненията и отмените за HSL и VR?',
                        a: 'Да. Данните на живо на HSL и VR обновяват таблата за заминавания, детайлите за превозните средства и планирането на маршрути.',
                    },
                ],
            },
        },
        areas: [],
    },
    {
        slug: 'estonia',
        code: 'EE',
        tier: 1,
        nationwide: true,
        dataSourceAnchor: 'ee',
        name: { en: 'Estonia', bg: 'Естония' },
        countLabel: { en: 'Nationwide', bg: 'Цялата страна' },
        liveBadges: {
            en: ['Live Tallinn Vehicle Map', 'Live Tallinn Stop Boards', 'Live Elron Train GPS'],
            bg: ['Карта на живо в Талин', 'Табла на живо в Талин', 'Влакове Elron на живо'],
        },
        cities: {
            en: ['Tallinn', 'Tartu', 'Pärnu', 'Narva', 'Viljandi', 'Rakvere', 'Saaremaa & Hiiumaa ferries'],
            bg: ['Талин', 'Тарту', 'Пярну', 'Нарва', 'Вилянди', 'фериботи до островите'],
        },
        operators: {
            en: 'Tallinn Public Transport (TLT), Elron passenger rail, Tartu city buses, regional county buses & ferry operators (Estonian Public Transport Register)',
            bg: 'Градски транспорт Талин (TLT), влакове Elron, градски автобуси в Тарту, регионални автобуси и фериботи',
        },
        modes: {
            en: 'Tallinn buses, trams & trolleybuses, Elron national trains, Tartu & regional buses and island ferries',
            bg: 'Автобуси, трамваи и тролейбуси в Талин, влакове Elron, автобуси в Тарту и страната и фериботи',
        },
        summary: {
            en: 'Covers Tallinn city transit, Tartu buses, regional buses, Elron trains and ferries. Live vehicle positions are shown for Tallinn and Elron trains, with live departure boards at Tallinn stops.',
            bg: 'Обхваща градския транспорт в Талин, автобусите в Тарту, регионалните автобуси, влаковете Elron и фериботите. Позиции на живо се показват за Талин и влаковете Elron, с табла на живо на спирките в Талин.',
        },
        screenshots: ['tallinn-live-map', 'estonia-elron-train'],
        dataSourcesSummary: {
            en: 'Unified national timetable from the Estonian Public Transport Register, live vehicle positions and stop boards from Tallinn Public Transport, and live train positions from Elron.',
            bg: 'Единно национално разписание от Естонския регистър на обществения транспорт, позиции и табла на живо от градския транспорт на Талин и позиции на живо на влаковете Elron.',
        },
        seo: {
            title: {
                en: 'Estonia Public Transport App — Live Tallinn Map, Boards & Elron Trains | SPT',
                bg: 'Обществен транспорт в Естония — Талин на живо и влакове Elron | SPT',
            },
            description: {
                en: 'Track Tallinn buses, trams and trolleybuses and Elron national trains live on the map, check live Tallinn stop departures, and browse Tartu, regional bus and ferry schedules across Estonia.',
                bg: 'Следете автобусите, трамваите и тролейбусите в Талин и влаковете Elron на живо на картата, проверявайте таблата в Талин и разписанията за цяла Естония.',
            },
            h1: {
                en: 'Estonia Public Transport — Live Tallinn Map & Elron Trains',
                bg: 'Обществен транспорт в Естония — Талин на живо и влакове Elron',
            },
            lead: {
                en: 'Live vehicle locations and live departure boards across Tallinn, live GPS tracking for Elron passenger trains nationwide, and complete offline timetables for Tartu, regional buses and ferries.',
                bg: 'Реални позиции и табла за заминавания на живо в Талин, GPS проследяване на влаковете Elron в цялата страна и пълни офлайн разписания за Тарту, регионални автобуси и фериботи.',
            },
            editorial: {
                en: [
                    '<strong>All of Estonia in a single fast download.</strong> In Tallinn, buses, trams and trolleybuses stream live positions directly onto the map and tapping any stop (such as Vabaduse väljak) loads live upcoming arrivals.',
                    'Outside the capital, <strong>Elron passenger trains</strong> report live GPS positions nationwide on the map, while Tartu buses, county buses and island ferries are ready for offline timetable browsing and trip planning.',
                ],
                bg: [
                    '<strong>Цяла Естония в едно бързо изтегляне.</strong> В Талин автобусите, трамваите и тролейбусите се движат на живо на картата, а отварянето на спирка (като Vabaduse väljak) зарежда актуални пристигания в реално време.',
                    'Извън столицата <strong>пътническите влакове Elron</strong> също се проследяват с GPS на живо по картата, а автобусите в Тарту, регионалните линии и фериботите са достъпни офлайн.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Does SPT show live Tallinn buses, trams and Elron trains?',
                        a: 'Yes. Both Tallinn city vehicles (buses, trams and trolleybuses) and Elron trains appear at their live locations on the map, and Tallinn stops display live departure boards.',
                    },
                    {
                        q: 'Are Tartu buses and Estonian ferries included?',
                        a: 'Yes. Tartu city buses, regional county buses and ferry crossings are included in the Estonia timetable.',
                    },
                ],
                bg: [
                    {
                        q: 'Показва ли SPT градския транспорт в Талин и влаковете Elron на живо?',
                        a: 'Да. Както превозните средства в Талин, така и влаковете Elron се показват на живо на картата, а спирките в Талин зареждат табла на живо.',
                    },
                    {
                        q: 'Включени ли са Тарту и фериботите в Естония?',
                        a: 'Да. Градските автобуси в Тарту, регионалните автобуси и фериботите са част от единния пакет за Естония.',
                    },
                ],
            },
        },
        areas: [],
    },
    {
        slug: 'lithuania',
        code: 'LT',
        tier: 1,
        nationwide: true,
        dataSourceAnchor: 'lt',
        name: { en: 'Lithuania', bg: 'Литва' },
        countLabel: { en: 'Nationwide', bg: 'Цялата страна' },
        liveBadges: {
            en: ['Live Vehicle GPS', 'Live Delays & Updates', 'Live Service Alerts'],
            bg: ['Позиции на живо (GPS)', 'Закъснения в реално време', 'Известия на живо'],
        },
        cities: {
            en: ['Vilnius (JUDU / VVT)', 'Kaunas', 'Klaipėda', 'Šiauliai', 'Panevėžys', 'Alytus', 'Trakai', 'LTG Link rail'],
            bg: ['Вилнюс (JUDU / VVT)', 'Каунас', 'Клайпеда', 'Шяуляй', 'Паневежис', 'Алитус', 'влакове LTG Link'],
        },
        operators: {
            en: 'VisiMaršrutai.lt (LTSA National Access Point) — JUDU / Vilniaus viešasis transportas, Kauno autobusai, Klaipėdos keleivinis transportas, LTG Link passenger rail & regional bus operators',
            bg: 'VisiMaršrutai.lt (Национална точка за достъп на Литва) — JUDU / VVT (Вилнюс), Каунас, Клайпеда, влакове LTG Link и регионални автобуси',
        },
        modes: {
            en: 'Vilnius & Kaunas trolleybuses, express buses (Greitieji 1G–6G), city & intercity buses, LTG Link national trains and Klaipėda ferries',
            bg: 'Тролейбуси във Вилнюс и Каунас, експресни автобуси (1G–6G), градски и междуградски автобуси, влакове LTG Link и фериботи в Клайпеда',
        },
        summary: {
            en: 'One nationwide download covers city transit across Vilnius, Kaunas, Klaipėda, Šiauliai and Panevėžys alongside intercity buses and LTG Link trains. Live VisiMaršrutai GTFS-Realtime feeds show real-time vehicle GPS, delays and service alerts.',
            bg: 'Едно изтегляне обхваща градския транспорт във Вилнюс, Каунас, Клайпеда, Шяуляй и Паневежис заедно с междуградските автобуси и влаковете LTG Link. Данните на живо от VisiMaršrutai показват реални GPS позиции, закъснения и известия.',
        },
        screenshots: ['vilnius-map', 'vilnius-station'],
        dataSourcesSummary: {
            en: 'Official Lithuanian national GTFS timetable and live GTFS-Realtime feeds (vehicle positions, trip updates & service alerts) from VisiMaršrutai.lt (Lithuanian Transport Safety Administration).',
            bg: 'Официално литовско национално GTFS разписание и канали на живо (позиции, закъснения и известия) от VisiMaršrutai.lt (LTSA).',
        },
        seo: {
            title: {
                en: 'Lithuania Public Transport App — Live Vilnius, Kaunas, Klaipėda & LTG Link | SPT',
                bg: 'Обществен транспорт в Литва — Вилнюс, Каунас, Клайпеда и влакове на живо | SPT',
            },
            description: {
                en: 'Track live buses and trolleybuses in Vilnius, Kaunas and Klaipėda, check real-time delays and service alerts, and plan LTG Link train and intercity trips across Lithuania.',
                bg: 'Следете автобуси и тролейбуси на живо във Вилнюс, Каунас и Клайпеда, проверявайте закъснения и известия и планирайте пътувания с влаковете LTG Link в цяла Литва.',
            },
            h1: {
                en: 'Lithuania Public Transport — Live Vilnius Map, Kaunas & LTG Link Rail',
                bg: 'Обществен транспорт в Литва — карта на живо за Вилнюс, Каунас и влакове',
            },
            lead: {
                en: 'Follow live buses and trolleybuses across Vilnius (JUDU), Kaunas and Klaipėda with real-time delays and service alerts, plus complete offline timetables for LTG Link trains and intercity routes.',
                bg: 'Следете автобусите и тролейбусите на живо във Вилнюс (JUDU), Каунас и Клайпеда със закъснения и известия в реално време, плюс пълни офлайн разписания за влаковете LTG Link и страната.',
            },
            editorial: {
                en: [
                    '<strong>All of Lithuania in one fast, ad-free download.</strong> Powered by Lithuania’s national VisiMaršrutai.lt open data portal, SPT combines Vilnius express buses (1G–6G), trolleybuses and city lines with Kaunas, Klaipėda, Šiauliai, Panevėžys, intercity coaches and LTG Link passenger trains.',
                    'Live GTFS-Realtime vehicle GPS positions, delay updates and service alerts keep the map and stop departures current wherever Lithuanian operators report live telemetry, while offline routing works even without mobile data.',
                ],
                bg: [
                    '<strong>Цяла Литва в едно бързо изтегляне без реклами.</strong> Чрез националния портал VisiMaršrutai.lt SPT обединява експресните автобуси (1G–6G), тролейбусите и градските линии във Вилнюс с Каунас, Клайпеда, Шяуляй, Паневежис, междуградските автобуси и влаковете LTG Link.',
                    'Реалните GPS позиции, закъсненията и известията в реално време обновяват картата и таблата по спирките, а офлайн маршрутизирането работи и без мобилен интернет.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Does SPT show live buses and trolleybuses in Vilnius, Kaunas and Klaipėda?',
                        a: 'Yes. SPT streams Lithuania’s national VisiMaršrutai.lt GTFS-Realtime feeds, showing live vehicle GPS positions, delay forecasts and service alerts across supported Lithuanian city and regional networks.',
                    },
                    {
                        q: 'Are LTG Link trains and Vilnius Airport buses included?',
                        a: 'Yes. LTG Link national passenger trains (such as Vilnius–Kaunas, Vilnius–Klaipėda and Vilnius–Trakai) as well as Vilnius Airport bus connections are included in the Lithuania download.',
                    },
                ],
                bg: [
                    {
                        q: 'Показва ли SPT автобусите и тролейбусите на живо във Вилнюс, Каунас и Клайпеда?',
                        a: 'Да. SPT използва националните канали на живо от VisiMaršrutai.lt за GPS позиции, актуални закъснения и известия за поддържаните градски и регионални мрежи в Литва.',
                    },
                    {
                        q: 'Включени ли са влаковете LTG Link и автобусите до летище Вилнюс?',
                        a: 'Да. Пътническите влакове на LTG Link (включително Вилнюс–Каунас, Вилнюс–Клайпеда и Вилнюс–Тракай), както и автобусите до летище Вилнюс са включени в пакета за Литва.',
                    },
                ],
            },
        },
        areas: [],
    },
    {
        slug: 'cyprus',
        code: 'CY',
        tier: 1,
        nationwide: true,
        dataSourceAnchor: 'cy',
        name: { en: 'Cyprus', bg: 'Кипър' },
        countLabel: { en: 'Whole Island', bg: 'Целият остров' },
        liveBadges: {
            en: ['Live Island-Wide Bus GPS', 'Live Departure Delays', 'All 7 Cypriot Operators'],
            bg: ['Автобуси на живо (GPS)', 'Закъснения на живо', 'Всички 7 оператора в Кипър'],
        },
        cities: {
            en: ['Nicosia (NPT)', 'Limassol (EMEL)', 'Larnaca (LPT)', 'Paphos (OSYPA)', 'Ayia Napa & Protaras (OSEA)', 'Larnaca & Paphos Airports', 'Intercity Buses'],
            bg: ['Никозия (NPT)', 'Лимасол (EMEL)', 'Ларнака (LPT)', 'Пафос (OSYPA)', 'Агия Напа и Протарас (OSEA)', 'Летища Ларнака и Пафос', 'Междуградски автобуси'],
        },
        operators: {
            en: 'Cyprus Public Transport (NPT Nicosia & LPT Larnaca), EMEL (Limassol), OSYPA (Paphos), OSEA (Famagusta), Intercity Buses & Pame Express',
            bg: 'Cyprus Public Transport (Никозия и Ларнака), EMEL (Лимасол), OSYPA (Пафос), OSEA (Фамагуста), Intercity Buses и Pame Express',
        },
        modes: {
            en: 'Urban city buses, airport shuttles, coastal resort routes and nationwide Intercity coaches across Cyprus',
            bg: 'Градски автобуси, летищни линии, крайбрежни маршрути и междуградски автобуси в цял Кипър',
        },
        summary: {
            en: 'One island-wide download merges all seven official Cypriot bus operators — Nicosia, Limassol, Larnaca, Paphos, Famagusta/Ayia Napa, Intercity Buses and Pame Express — with live GPS vehicle positions and departure delays.',
            bg: 'Едно изтегляне за целия остров обединява всички седем официални автобусни оператора в Кипър — Никозия, Лимасол, Ларнака, Пафос, Фамагуста/Агия Напа, междуградските линии и Pame Express — с реални GPS позиции и закъснения на живо.',
        },
        screenshots: ['cyprus-map'],
        dataSourcesSummary: {
            en: 'Official GTFS timetables and live GTFS-Realtime feeds (vehicle positions & trip updates) from Cyprus National Access Point / Motion Bus Card Open Data (motionbuscard.org.cy).',
            bg: 'Официални GTFS разписания и данни на живо (позиции и закъснения) от Националната точка за достъп на Кипър / Motion Bus Card Open Data (motionbuscard.org.cy).',
        },
        seo: {
            title: {
                en: 'Cyprus Public Transport App — Live Nicosia, Limassol, Larnaca, Paphos & Intercity Buses | SPT',
                bg: 'Обществен транспорт в Кипър — Никозия, Лимасол, Ларнака, Пафос и автобуси на живо | SPT',
            },
            description: {
                en: 'Track live buses across Cyprus on the map with official GPS positions and departure delays: Nicosia, Limassol, Larnaca, Paphos, Ayia Napa, airports and Intercity coaches.',
                bg: 'Следете автобусите в Кипър на живо на картата с официални GPS позиции и закъснения: Никозия, Лимасол, Ларнака, Пафос, Агия Напа, летища и междуградски линии.',
            },
            h1: {
                en: 'Cyprus Public Transport — Live Island-Wide Bus Map & Timetables',
                bg: 'Обществен транспорт в Кипър — карта на живо и разписания за целия остров',
            },
            lead: {
                en: 'All seven Cypriot bus networks in one fast download: live GPS tracking and departure delays across Nicosia, Limassol, Larnaca, Paphos, Ayia Napa/Protaras, airports and Intercity buses.',
                bg: 'Всички седем автобусни мрежи в Кипър в едно бързо изтегляне: GPS на живо и закъснения за Никозия, Лимасол, Ларнака, Пафос, Агия Напа, летищата и междуградските автобуси.',
            },
            editorial: {
                en: [
                    '<strong>Every urban and intercity bus in Cyprus in one unified timetable.</strong> SPT merges all seven official Motion Bus Card feeds — Nicosia (NPT), Limassol (EMEL), Larnaca (LPT), Paphos (OSYPA), Famagusta / Ayia Napa / Protaras (OSEA), Intercity Buses and Pame Express — unifying shared bus stops for effortless cross-island transfers.',
                    'Live GTFS-Realtime feeds stream bus GPS locations onto the map and adjust departure boards for delays across Cyprus, while offline schedules keep stops and routes available even without roaming data.',
                ],
                bg: [
                    '<strong>Всички градски и междуградски автобуси в Кипър в едно единно разписание.</strong> SPT обединява седемте официални оператора на Motion Bus Card — Никозия (NPT), Лимасол (EMEL), Ларнака (LPT), Пафос (OSYPA), Фамагуста / Агия Напа (OSEA), Intercity Buses и Pame Express.',
                    'Данните на живо показват реалните GPS позиции на автобусите и актуалните закъснения по спирките, а офлайн разписанията работят навсякъде на острова без роуминг.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Does SPT cover all bus operators in Cyprus, including Intercity and airport buses?',
                        a: 'Yes. All seven official operators (NPT Nicosia, EMEL Limassol, LPT Larnaca, OSYPA Paphos, OSEA Famagusta/Ayia Napa, Intercity Buses and Pame Express) plus Larnaca and Paphos airport links are merged into one Cyprus pack.',
                    },
                    {
                        q: 'Are buses in Cyprus shown with live GPS on the map?',
                        a: 'Yes. SPT streams official Cyprus GTFS-Realtime vehicle positions and trip delay updates across supported operators.',
                    },
                ],
                bg: [
                    {
                        q: 'Покрива ли SPT всички автобусни оператори в Кипър, включително междуградските и летищните линии?',
                        a: 'Да. Всички седем официални оператора (Никозия, Лимасол, Ларнака, Пафос, Фамагуста/Агия Напа, Intercity Buses и Pame Express) са обединени в един пакет за Кипър.',
                    },
                    {
                        q: 'Показват ли се автобусите в Кипър с GPS на живо?',
                        a: 'Да. SPT получава официалните GPS позиции и закъснения в реално време за поддържаните кипърски линии.',
                    },
                ],
            },
        },
        areas: [],
    },
    {
        slug: 'ireland',
        code: 'IE',
        tier: 1,
        nationwide: true,
        dataSourceAnchor: 'ie',
        name: { en: 'Ireland', bg: 'Ирландия' },
        countLabel: { en: 'Republic of Ireland', bg: 'Република Ирландия' },
        liveBadges: {
            en: ['Live Dublin Luas Boards', 'Live Irish Rail Boards', 'Nationwide NTA Buses'],
            bg: ['Табла Luas Дъблин на живо', 'Табла Irish Rail на живо', 'Автобуси NTA'],
        },
        cities: {
            en: ['Dublin', 'Cork', 'Galway', 'Limerick', 'Waterford', 'Kilkenny', 'DART & Commuter rail'],
            bg: ['Дъблин', 'Корк', 'Голуей', 'Лимерик', 'Уотърфорд', 'влакове DART'],
        },
        operators: {
            en: 'Transport for Ireland (NTA), Dublin Bus, Go-Ahead Ireland, Bus Éireann, Luas trams, Irish Rail (Iarnród Éireann)',
            bg: 'Transport for Ireland (NTA), Dublin Bus, Go-Ahead Ireland, Bus Éireann, трамваи Luas, Irish Rail',
        },
        modes: {
            en: 'Dublin Luas trams (Red & Green lines), Irish Rail (DART, Commuter & InterCity), city and regional buses',
            bg: 'Трамваи Luas в Дъблин (Red и Green line), влакове Irish Rail (DART, Commuter, InterCity), градски и регионални автобуси',
        },
        summary: {
            en: 'Plan trips on city and regional buses, Dublin’s Luas trams and Irish Rail trains across the Republic of Ireland. Live departure boards are available for Irish Rail stations and Dublin Luas stops; buses follow the timetable.',
            bg: 'Планирайте пътувания с градски и регионални автобуси, трамваите Luas в Дъблин и влаковете на Irish Rail в Република Ирландия. Гарите на Irish Rail и спирките на Luas показват табла на живо; автобусите са по разписание.',
        },
        screenshots: ['dublin-luas'],
        dataSourcesSummary: {
            en: 'Official national GTFS timetable from the National Transport Authority / Transport for Ireland (CC BY 4.0), with live stop forecasts directly from Irish Rail and Luas.',
            bg: 'Официално национално разписание от National Transport Authority / Transport for Ireland (CC BY 4.0) и табла на живо от Irish Rail и Luas.',
        },
        seo: {
            title: {
                en: 'Ireland Public Transport App — Live Dublin Luas, Irish Rail & TFI Buses | SPT',
                bg: 'Обществен транспорт в Ирландия — Дъблин Luas, Irish Rail и автобуси | SPT',
            },
            description: {
                en: 'Live departure boards for Dublin Luas trams and Irish Rail (DART, Commuter, InterCity), plus offline TFI bus timetables and route planning across the Republic of Ireland.',
                bg: 'Табла на живо за трамваите Luas в Дъблин и влаковете Irish Rail, плюс офлайн разписания за автобусите в Република Ирландия.',
            },
            h1: {
                en: 'Ireland Public Transport — Live Luas, Irish Rail & Bus Timetables',
                bg: 'Обществен транспорт в Ирландия — Luas и Irish Rail на живо',
            },
            lead: {
                en: 'Check live arrival forecasts for Dublin Luas Red and Green lines and Irish Rail stations (DART, Commuter, InterCity), plus complete offline Transport for Ireland bus timetables.',
                bg: 'Проверявайте актуални пристигания за трамваите Luas в Дъблин и гарите на Irish Rail, плюс пълни офлайн разписания за градските и регионалните автобуси в Ирландия.',
            },
            editorial: {
                en: [
                    '<strong>Fast rail and tram departures in Dublin and nationwide.</strong> Open any Luas tram stop or Irish Rail station (DART, Commuter or InterCity) to see live forecasts alongside full offline schedules.',
                    'City buses across Dublin, Cork, Galway and Limerick plus Bus Éireann regional services are stored locally on your device for quick offline journey planning. (Northern Ireland is covered separately under the United Kingdom.)',
                ],
                bg: [
                    '<strong>Бързи табла за трамваите и влаковете в Дъблин и страната.</strong> Отворете спирка на Luas или гара на Irish Rail (DART, Commuter, InterCity), за да видите прогнози на живо заедно с офлайн разписанията.',
                    'Градските автобуси в Дъблин, Корк, Голуей и Лимерик и регионалните линии на Bus Éireann са налични офлайн. (Северна Ирландия е включена в Обединеното кралство.)',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Which services in Ireland have live departures in SPT?',
                        a: 'Irish Rail stations (DART, Commuter and InterCity) and Dublin Luas tram stops (Red and Green lines) load live departure forecasts when opened. Buses and map positions follow the official TFI timetable.',
                    },
                    {
                        q: 'Where is Belfast / Northern Ireland?',
                        a: 'Northern Ireland (Translink buses and NI Railways) is available as a dedicated area under United Kingdom in Settings.',
                    },
                ],
                bg: [
                    {
                        q: 'Кои линии в Ирландия имат данни на живо?',
                        a: 'Гарите на Irish Rail и спирките на трамваите Luas в Дъблин зареждат прогнози на живо. Автобусите и позициите на картата следват официалното разписание.',
                    },
                    {
                        q: 'Включен ли е Белфаст (Северна Ирландия)?',
                        a: 'Северна Ирландия (Translink) е отделен регион в секцията Обединено кралство.',
                    },
                ],
            },
        },
        areas: [],
    },
    {
        slug: 'liechtenstein',
        code: 'LI',
        tier: 1,
        nationwide: true,
        dataSourceAnchor: 'li',
        name: { en: 'Liechtenstein', bg: 'Лихтенщайн' },
        countLabel: { en: 'Nationwide', bg: 'Цялата страна' },
        liveBadges: {
            en: ['Swiss Live Predictions', 'LIEmobil Buses', 'Cross-Border Rail'],
            bg: ['Прогнози на живо', 'Автобуси LIEmobil', 'Международни влакове'],
        },
        cities: {
            en: ['Vaduz', 'Schaan', 'Balzers', 'Triesen', 'Triesenberg', 'Eschen', 'Mauren', 'Feldkirch & Buchs links'],
            bg: ['Вадуц', 'Шаан', 'Балцерс', 'Тризен', 'Ешен', 'връзки с Фелдкирх и Бухс'],
        },
        operators: {
            en: 'LIEmobil (Verkehrsbetrieb LIECHTENSTEINmobil), ÖBB (Feldkirch–Buchs railway), PostAuto cross-border lines',
            bg: 'LIEmobil, ÖBB (линията Фелдкирх–Бухс), трансгранични линии PostAuto',
        },
        modes: {
            en: 'LIEmobil buses across all 11 municipalities plus cross-border buses and rail into Switzerland and Austria',
            bg: 'Автобуси LIEmobil във всички 11 общини и трансгранични влакове и автобуси към Швейцария и Австрия',
        },
        summary: {
            en: 'One timetable covers all 11 municipalities, including LIEmobil buses and cross-border trains (such as Feldkirch–Buchs). Official Swiss live predictions update departures and estimated vehicle positions when available.',
            bg: 'Едно разписание покрива всички 11 общини, включително автобусите на LIEmobil и международните влакове (Фелдкирх–Бухс). Швейцарските прогнози на живо коригират тръгванията и прогнозните позиции.',
        },
        screenshots: ['liechtenstein-map'],
        dataSourcesSummary: {
            en: 'Derived from the official Swiss national GTFS timetable and live predictions at opentransportdata.swiss.',
            bg: 'Извлечено от официалното швейцарско национално разписание и прогнозите на живо от opentransportdata.swiss.',
        },
        seo: {
            title: {
                en: 'Liechtenstein Public Transport App — LIEmobil Buses & Live Predictions | SPT',
                bg: 'Обществен транспорт в Лихтенщайн — Автобуси LIEmobil и прогнози на живо | SPT',
            },
            description: {
                en: 'LIEmobil bus timetables, cross-border trains (Feldkirch–Buchs & Sargans), live Swiss delay predictions and offline routing across all 11 municipalities of Liechtenstein.',
                bg: 'Разписания на автобусите LIEmobil, международни влакове, прогнози за закъснения на живо и офлайн маршрути за всички 11 общини в Лихтенщайн.',
            },
            h1: {
                en: 'Liechtenstein Public Transport — LIEmobil & Cross-Border Rail',
                bg: 'Обществен транспорт в Лихтенщайн — LIEmobil и влакове',
            },
            lead: {
                en: 'All 11 municipalities of Liechtenstein in one compact download — LIEmobil buses, cross-border trains to Buchs, Sargans and Feldkirch, and live Swiss delay predictions.',
                bg: 'Всички 11 общини в Лихтенщайн в един компактен пакет — автобуси LIEmobil, трансгранични влакове и швейцарски прогнози на живо.',
            },
            editorial: {
                en: [
                    '<strong>Every stop in Liechtenstein plus full cross-border connections.</strong> Rather than clipping routes at the border, SPT keeps complete cross-border trips to Buchs SG, Sargans and Feldkirch so regional commutes work cleanly.',
                    'Official Swiss live predictions from opentransportdata.swiss update departure boards and estimated map progress whenever live reports are published.',
                ],
                bg: [
                    '<strong>Всички спирки в Лихтенщайн плюс пълните трансгранични връзки.</strong> SPT запазва целите курсове до Бухс, Зарганс и Фелдкирх, а официалните швейцарски прогнози обновяват часовете на тръгване и картата.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Does Liechtenstein include buses to Switzerland and Austria?',
                        a: 'Yes. Every LIEmobil bus and cross-border train stopping inside Liechtenstein keeps its full route and stops across the border into Switzerland and Austria.',
                    },
                ],
                bg: [
                    {
                        q: 'Включва ли пакетът за Лихтенщайн връзките към Швейцария и Австрия?',
                        a: 'Да. Всички автобуси на LIEmobil и влакове, спиращи в Лихтенщайн, запазват целите си маршрути и спирки отвъд границата.',
                    },
                ],
            },
        },
        areas: [],
    },
    {
        slug: 'luxembourg',
        code: 'LU',
        tier: 2,
        nationwide: true,
        dataSourceAnchor: 'lu',
        name: { en: 'Luxembourg', bg: 'Люксембург' },
        countLabel: { en: 'Nationwide', bg: 'Цялата страна' },
        liveBadges: {
            en: ['Nationwide Offline Timetables', 'Tram · Trains · Buses', 'Offline Routing'],
            bg: ['Национални офлайн разписания', 'Трамвай · Влакове · Автобуси', 'Офлайн маршрути'],
        },
        cities: {
            en: ['Luxembourg City', 'Kirchberg', 'Esch-sur-Alzette', 'Differdange', 'Ettelbruck', 'Luxembourg Airport (Findel)'],
            bg: ['Люксембург', 'Кирхберг', 'Еш сюр Алзет', 'Диферданж', 'Летище Люксембург'],
        },
        operators: {
            en: 'Mobiliteit.lu, Luxtram, CFL (Luxembourg Railways), AVL, RGTR, TICE',
            bg: 'Mobiliteit.lu, Luxtram, CFL, AVL, RGTR, TICE',
        },
        modes: {
            en: 'Luxtram, CFL regional & cross-border trains, AVL city buses and RGTR nationwide buses',
            bg: 'Трамвай Luxtram, влакове CFL, градски автобуси AVL и национални автобуси RGTR',
        },
        summary: {
            en: 'One download covers trains, trams and buses across all of Luxembourg. Departures, journey planning and estimated map positions follow the official national schedule.',
            bg: 'Едно изтегляне обхваща влакове, трамваи и автобуси в цял Люксембург. Тръгванията, планирането на маршрути и позициите на картата са по официалното разписание.',
        },
        screenshots: ['luxembourg-map'],
        dataSourcesSummary: {
            en: 'Official national public transport GTFS timetable from Luxembourg’s Open Data Portal (data.public.lu, CC0).',
            bg: 'Официалното национално разписание от портала за отворени данни на Люксембург (data.public.lu, CC0).',
        },
        seo: {
            title: {
                en: 'Luxembourg Public Transport App — Luxtram, CFL Trains & RGTR Buses | SPT',
                bg: 'Обществен транспорт в Люксембург — Luxtram, влакове CFL и автобуси | SPT',
            },
            description: {
                en: 'Offline public transport timetables and journey planner for all of Luxembourg: Luxtram, CFL trains, AVL city buses and RGTR regional buses with zero ads.',
                bg: 'Офлайн разписания и планиране на маршрути за целия безплатен обществен транспорт в Люксембург: Luxtram, влакове CFL и автобуси AVL и RGTR.',
            },
            h1: {
                en: 'Luxembourg Public Transport — Nationwide Timetables & Route Planner',
                bg: 'Обществен транспорт в Люксембург — разписания и маршрути за цялата страна',
            },
            lead: {
                en: 'Every Luxtram, CFL train, AVL city bus and RGTR regional route across Luxembourg in one compact offline download — fast, private and ad-free.',
                bg: 'Всички линии на Luxtram, влаковете CFL и автобусите AVL и RGTR в Люксембург в едно компактно офлайн изтегляне — бързо и без реклами.',
            },
            editorial: {
                en: [
                    '<strong>Navigate Luxembourg’s fare-free public transport network effortlessly.</strong> One lightweight download gives you every stop, timetable and transfer route across Luxembourg City, Kirchberg, Findel Airport, Esch-sur-Alzette and the rest of the country.',
                    'Departures and estimated map positions follow the official schedule from data.public.lu, refreshed regularly and stored locally on your device.',
                ],
                bg: [
                    '<strong>Ориентирайте се лесно в обществения транспорт на Люксембург.</strong> Един компактен пакет съдържа всички спирки, разписания и маршрути с прекачване за цялата страна.',
                    'Тръгванията и прогнозните позиции на картата следват официалния график от data.public.lu и работят напълно офлайн.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Does SPT cover Luxtram and CFL trains in Luxembourg?',
                        a: 'Yes. Luxtram, CFL trains, AVL city buses and RGTR buses are all included in one nationwide timetable download.',
                    },
                ],
                bg: [
                    {
                        q: 'Включени ли са трамваят Luxtram и влаковете CFL?',
                        a: 'Да. Luxtram, влаковете CFL, градските автобуси AVL и регионалните автобуси RGTR са включени в един национален пакет.',
                    },
                ],
            },
        },
        areas: [],
    },
    {
        slug: 'denmark',
        code: 'DK',
        tier: 2,
        nationwide: true,
        dataSourceAnchor: 'dk',
        name: { en: 'Denmark', bg: 'Дания' },
        countLabel: { en: 'Nationwide', bg: 'Цялата страна' },
        liveBadges: {
            en: ['Rejseplanen Nationwide', 'Metro · Rail · Buses · Ferries', 'Offline Routing'],
            bg: ['Rejseplanen за цялата страна', 'Метро · Влакове · Автобуси · Фериботи', 'Офлайн маршрути'],
        },
        cities: {
            en: ['Copenhagen (København)', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg', 'Roskilde', 'Copenhagen Airport (CPH)'],
            bg: ['Копенхаген', 'Орхус', 'Одензе', 'Олборг', 'Роскиле', 'Летище Копенхаген'],
        },
        operators: {
            en: 'Rejseplanen / Rejsekort & Rejseplan A/S — DSB, Copenhagen Metro, Movia, Midttrafik, FynBus, Nordjyllands Trafikselskab, Sydtrafik',
            bg: 'Rejseplanen — DSB, Копенхагенско метро, Movia, Midttrafik, FynBus, Sydtrafik и фериботи',
        },
        modes: {
            en: 'Copenhagen Metro & S-tog, DSB trains, Aarhus & Odense light rail (Letbane), buses and domestic ferries',
            bg: 'Метро и S-tog в Копенхаген, влакове DSB, Letbane в Орхус и Одензе, автобуси и фериботи',
        },
        summary: {
            en: 'Plan trips on buses, trains, light rail and ferries across Denmark, including connections to the Copenhagen metro. Departures and estimated map positions follow the Rejseplanen timetable.',
            bg: 'Планирайте пътувания с автобус, влак и ферибот в Дания, включително с прекачване на метрото в Копенхаген. Тръгванията и позициите на картата са по разписанието на Rejseplanen.',
        },
        screenshots: ['copenhagen-map'],
        dataSourcesSummary: {
            en: 'Official national GTFS timetable published by Rejseplanen / Rejsekort & Rejseplan A/S (CC BY 4.0).',
            bg: 'Официално национално разписание от Rejseplanen / Rejsekort & Rejseplan A/S (CC BY 4.0).',
        },
        seo: {
            title: {
                en: 'Denmark Public Transport App — Copenhagen Metro, DSB Trains & Rejseplanen | SPT',
                bg: 'Обществен транспорт в Дания — Копенхаген метро, влакове DSB и Rejseplanen | SPT',
            },
            description: {
                en: 'Offline public transport timetables and journey planning across Denmark from Rejseplanen: Copenhagen Metro, S-tog, DSB trains, buses, light rail and ferries.',
                bg: 'Офлайн разписания и планиране на маршрути за цяла Дания по Rejseplanen: метро и S-tog в Копенхаген, влакове DSB, автобуси и фериботи.',
            },
            h1: {
                en: 'Denmark Public Transport — Nationwide Rejseplanen Timetables',
                bg: 'Обществен транспорт в Дания — разписания на Rejseplanen за цялата страна',
            },
            lead: {
                en: 'Browse timetables and plan multi-modal journeys across Denmark — Copenhagen Metro, S-tog, DSB trains, buses, Letbane and ferries — all stored offline on your device.',
                bg: 'Разглеждайте разписания и планирайте пътувания в Дания — метро и S-tog в Копенхаген, влакове DSB, автобуси и фериботи — напълно офлайн.',
            },
            editorial: {
                en: [
                    '<strong>One offline timetable for all of Denmark.</strong> Built from the official Rejseplanen national dataset, SPT lets you look up nearby stops, browse line timetables and plan door-to-door transfers across Zealand, Funen and Jutland even when roaming or underground.',
                    'Currently Denmark uses the scheduled Rejseplanen timetable for departures and estimated map positions (no live feeds yet).',
                ],
                bg: [
                    '<strong>Едно офлайн разписание за цяла Дания.</strong> Базирано на официалните данни на Rejseplanen, SPT позволява бързо търсене на спирки и маршрути в Копенхаген, Орхус, Одензе и цялата страна дори без интернет.',
                    'В момента Дания използва официалното разписание на Rejseplanen за тръгвания и прогнозни позиции на картата.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Does SPT cover Copenhagen Metro and DSB trains?',
                        a: 'Yes. Copenhagen Metro, S-tog, DSB trains, Movia/regional buses, Aarhus & Odense light rail and domestic ferries are included from the official Rejseplanen timetable.',
                    },
                ],
                bg: [
                    {
                        q: 'Включени ли са метрото в Копенхаген и влаковете DSB?',
                        a: 'Да. Копенхагенското метро, S-tog, влаковете DSB, автобусите и фериботите са включени от официалното разписание на Rejseplanen.',
                    },
                ],
            },
        },
        areas: [],
    },
    {
        slug: 'sweden',
        code: 'SE',
        tier: 2,
        nationwide: true,
        dataSourceAnchor: 'se',
        name: { en: 'Sweden', bg: 'Швеция' },
        countLabel: { en: 'Nationwide', bg: 'Цялата страна' },
        liveBadges: {
            en: ['Samtrafiken Nationwide', 'Stockholm Metro · Rail · Buses · Ferries', 'Offline Routing'],
            bg: ['Samtrafiken за цялата страна', 'Метро Стокхолм · Влакове · Автобуси', 'Офлайн маршрути'],
        },
        cities: {
            en: ['Stockholm (SL)', 'Gothenburg (Västtrafik)', 'Malmö (Skånetrafiken)', 'Uppsala', 'Linköping', 'Umeå', 'Arlanda links'],
            bg: ['Стокхолм (SL)', 'Гьотеборг (Västtrafik)', 'Малмьо (Skånetrafiken)', 'Упсала', 'Линшьопинг'],
        },
        operators: {
            en: 'Samtrafiken / Trafiklab (GTFS Sverige 2) — SL Stockholm, Västtrafik, Skånetrafiken, UL, SJ, MTR, regional operators',
            bg: 'Samtrafiken / Trafiklab — SL Стокхолм, Västtrafik, Skånetrafiken, SJ и регионални превозвачи',
        },
        modes: {
            en: 'Stockholm Tunnelbana metro, commuter rail (Pendeltåg), trams (Stockholm, Gothenburg, Norrköping, Lund), SJ & regional trains, buses and archipelago ferries',
            bg: 'Метро в Стокхолм (Tunnelbana), крайградски влакове, трамваи (Стокхолм, Гьотеборг), влакове SJ, автобуси и фериботи',
        },
        summary: {
            en: 'Nationwide timetables cover city and regional buses, trains, trams, ferries and the Stockholm metro from Samtrafiken / Trafiklab. Map positions are timetable estimates along straight lines between stops.',
            bg: 'Националните разписания от Samtrafiken / Trafiklab обхващат автобуси, влакове, трамваи, фериботи и метрото в Стокхолм. Позициите на картата се изчисляват по разписание по права линия между спирките.',
        },
        screenshots: ['stockholm-map'],
        dataSourcesSummary: {
            en: 'Official national GTFS timetable (GTFS Sverige 2) published by Samtrafiken / Trafiklab under CC0 1.0.',
            bg: 'Официално национално разписание (GTFS Sverige 2) от Samtrafiken / Trafiklab под лиценз CC0 1.0.',
        },
        seo: {
            title: {
                en: 'Sweden Public Transport App — Stockholm Metro, Gothenburg, Malmö & SJ | SPT',
                bg: 'Обществен транспорт в Швеция — Стокхолм метро, Гьотеборг, Малмьо и влакове | SPT',
            },
            description: {
                en: 'Offline public transport timetables and route planner across Sweden: Stockholm Tunnelbana metro & SL, Gothenburg Västtrafik, Malmö Skånetrafiken, SJ trains and ferries.',
                bg: 'Офлайн разписания и планиране на маршрути за цяла Швеция: метро в Стокхолм (SL), Гьотеборг (Västtrafik), Малмьо (Skånetrafiken), влакове и фериботи.',
            },
            h1: {
                en: 'Sweden Public Transport — Nationwide Timetables & Route Planner',
                bg: 'Обществен транспорт в Швеция — национални разписания и маршрути',
            },
            lead: {
                en: 'One nationwide download for Sweden: Stockholm Tunnelbana metro, Gothenburg trams, Malmö regional rail, SJ trains, buses and archipelago ferries — available completely offline.',
                bg: 'Едно изтегляне за цяла Швеция: метрото в Стокхолм, трамваите в Гьотеборг, влаковете в Малмьо и SJ, автобуси и фериботи — напълно офлайн.',
            },
            editorial: {
                en: [
                    '<strong>Every Swedish regional operator in one offline timetable.</strong> Built from Samtrafiken / Trafiklab’s open national dataset, SPT lets you search stops, inspect departures and plan transfers across Stockholm, Gothenburg, Malmö and rural Sweden without ads or tracking.',
                    'Sweden currently runs on scheduled timetables, and because the national feed omits road geometry for many routes, map markers interpolate on straight lines between stops.',
                ],
                bg: [
                    '<strong>Всички шведски превозвачи в едно офлайн разписание.</strong> Базирано на отворените данни на Samtrafiken / Trafiklab, SPT позволява търсене на спирки и планиране на маршрути в Стокхолм, Гьотеборг, Малмьо и цялата страна без реклами.',
                    'В момента Швеция работи по официалното разписание, а картата изчислява позициите по права линия между спирките.',
                ],
            },
            faqs: {
                en: [
                    {
                        q: 'Does SPT include Stockholm metro, Gothenburg trams and Skånetrafiken?',
                        a: 'Yes. All Swedish regional authorities and national trains published in Samtrafiken’s GTFS Sverige 2 dataset are included in one download.',
                    },
                ],
                bg: [
                    {
                        q: 'Включени ли са метрото в Стокхолм, трамваите в Гьотеборг и Skånetrafiken?',
                        a: 'Да. Всички регионални оператори и влакове от националния набор GTFS Sverige 2 на Samtrafiken са включени в един пакет.',
                    },
                ],
            },
        },
        areas: [],
    },
];
