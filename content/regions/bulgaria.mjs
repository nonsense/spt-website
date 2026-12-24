export const bulgaria = {
    slug: 'bulgaria',
    code: 'BG',
    tier: 1,
    nationwide: false,
    dataSourceAnchor: 'bg',
    name: { en: 'Bulgaria', bg: 'България' },
    countLabel: { en: '5 cities', bg: '5 града' },
    liveBadges: {
        en: ['Live Vehicle Map', 'Live Delays', 'Sofia Alerts'],
        bg: ['Карта на живо', 'Закъснения на живо', 'Известия за София'],
    },
    summary: {
        en: 'Sofia shows live surface vehicles and service alerts; its metro follows the timetable. Stara Zagora and Blagoevgrad show live vehicle positions. In Pleven and Yambol, live delay reports update departures and estimated positions.',
        bg: 'В София наземният транспорт и известията за промени са на живо, а метрото е по разписание. В Стара Загора и Благоевград картата показва превозните средства на живо. В Плевен и Ямбол актуалните данни за закъсненията обновяват тръгванията и прогнозните позиции.',
    },
    screenshots: ['sofia-map', 'stara-zagora-map', 'blagoevgrad-map', 'sofia-nearby', 'sofia-stop', 'sofia-planner-results'],
    dataSourcesSummary: {
        en: 'Official GTFS & GTFS-Realtime feeds from Sofia Traffic (Sofia Urban Mobility Centre), Bulgaria’s National Access Point (sipbg.gov.bg, CC BY 4.0) for Stara Zagora and Blagoevgrad, Mobility Database for Pleven, and LiveTransport for Yambol.',
        bg: 'Официални GTFS и GTFS-Realtime данни от Sofia Traffic (Център за градска мобилност), Националната точка за достъп (sipbg.gov.bg, CC BY 4.0) за Стара Загора и Благоевград, Mobility Database за Плевен и LiveTransport за Ямбол.',
    },
    seo: {
        title: {
            en: 'Bulgaria Public Transport — Live Map & Timetables for Sofia, Stara Zagora & More | SPT',
            bg: 'Градски транспорт в България — София, Стара Загора, Благоевград, Плевен и Ямбол | SPT',
        },
        description: {
            en: 'Live public transport maps, departure times, delays and offline route planning in Bulgaria: Sofia, Stara Zagora, Blagoevgrad, Pleven and Yambol. Free for iOS and Android.',
            bg: 'Карта на градския транспорт на живо, разписания по спирки, закъснения и маршрути в България: градски транспорт София, Стара Загора, Благоевград, Плевен и Ямбол. Безплатно за iOS и Android.',
        },
        h1: {
            en: 'Public Transport in Bulgaria — Live Map & Timetables',
            bg: 'Градски транспорт в България — карта на живо и разписания',
        },
        lead: {
            en: 'Follow live buses, trams and trolleybuses in Sofia, Stara Zagora and Blagoevgrad, check live delay updates in Pleven and Yambol, and plan journeys across Bulgaria with zero ads.',
            bg: 'Следете градски транспорт София, Стара Загора и Благоевград на живо на картата, проверявайте актуални закъснения в Плевен и Ямбол и планирайте маршрути без реклами и без регистрация.',
        },
        editorial: {
            en: [
                '<strong>SPT was built in Sofia first</strong> and provides some of its deepest live coverage across Bulgaria. Every supported Bulgarian city uses official open GTFS schedules stored right on your phone for instant stop search and offline route planning.',
                'In <strong>Sofia</strong>, buses, trams and trolleybuses report live GPS locations on the map, departure boards reflect real-time delays and cancellations, and official Sofia Traffic alerts keep you informed about route changes. <strong>Stara Zagora</strong> and <strong>Blagoevgrad</strong> also stream live vehicle locations from Bulgaria’s National Access Point, while <strong>Pleven</strong> and <strong>Yambol</strong> update departures and map progress with live delay feeds.',
            ],
            bg: [
                '<strong>SPT е създадено първо за градски транспорт София</strong> и предлага най-пълната си поддръжка в реално време именно в България. Всеки от петте поддържани града използва официални отворени разписания, съхранени локално на телефона ви за мигновено търсене на спирки и офлайн планиране на маршрути.',
                'В <strong>София</strong> автобусите, трамваите и тролейбусите се движат на живо върху картата, таблата по спирките отчитат реални закъснения, а в раздела „Известия“ виждате официалните съобщения на Центъра за градска мобилност (ЦГМ). В <strong>Стара Загора</strong> и <strong>Благоевград</strong> превозните средства също се следят на живо на картата, а в <strong>Плевен</strong> и <strong>Ямбол</strong> данните за закъсненията обновяват часовете на тръгване и прогнозните позиции.',
            ],
        },
        faqs: {
            en: [
                {
                    q: 'Which Bulgarian cities are supported in SPT?',
                    a: 'SPT supports five cities in Bulgaria: Sofia, Stara Zagora, Blagoevgrad, Pleven and Yambol. You can switch between cities at any time in Settings.',
                },
                {
                    q: 'Is the app interface available in Bulgarian Cyrillic?',
                    a: 'Yes. Both the iOS and Android apps are fully localized in Bulgarian and English, with stop names displayed directly from official Bulgarian feeds.',
                },
                {
                    q: 'Which Bulgarian cities show live GPS vehicle positions?',
                    a: 'Sofia (buses, trams and trolleybuses), Stara Zagora and Blagoevgrad show live reported vehicle positions on the map. Pleven and Yambol show live delay updates on departures and delay-adjusted map positions.',
                },
            ],
            bg: [
                {
                    q: 'Кои градове в България се поддържат от SPT?',
                    a: 'SPT поддържа пет града в България: София, Стара Загора, Благоевград, Плевен и Ямбол. Можете да превключвате между тях по всяко време в Настройки.',
                },
                {
                    q: 'Има ли приложението интерфейс на български език?',
                    a: 'Да. Както версията за iOS, така и версията за Android са изцяло преведени на български и английски език, а имената на спирките и маршрутите са на кирилица от официалните данни.',
                },
                {
                    q: 'В кои градове в България превозните средства се виждат на живо на картата?',
                    a: 'В София (автобуси, трамваи и тролейбуси), Стара Загора и Благоевград превозните средства се показват с реални GPS позиции на живо. В Плевен и Ямбол приложението показва актуални закъснения по спирките и коригирани прогнозни позиции.',
                },
            ],
        },
    },
    areas: [
        {
            slug: 'sofia',
            tier: 1,
            name: { en: 'Sofia', bg: 'София' },
            nativeName: 'София',
            cities: {
                en: ['Sofia city centre', 'Sofia Airport (Metro M4)', 'Mladost', 'Lyulin', 'Studentski Grad', 'Vitosha & suburban lines'],
                bg: ['Център София', 'Летище София (Метро M4)', 'Младост', 'Люлин', 'Студентски град', 'крайградски автобусни линии'],
            },
            operators: {
                en: 'Sofia Urban Mobility Centre (Sofia Traffic / ЦГМ), Stolichen Avtotransport, Stolichen Elektrotransport, Metropoliten EAD',
                bg: 'Център за градска мобилност (ЦГМ / Sofia Traffic), Столичен автотранспорт, Столичен електротранспорт, Метрополитен ЕАД',
            },
            modes: {
                en: 'Buses, trams, trolleybuses, night buses and Sofia Metro (M1, M2, M3, M4)',
                bg: 'Автобуси, трамваи, тролейбуси, нощен транспорт и Софийско метро (линии M1, M2, M3, M4)',
            },
            liveCapabilities: {
                positions: true,
                delays: true,
                boards: true,
                alerts: true,
                badges: {
                    en: ['Live GPS Map', 'Live Delays', 'Service Alerts', 'Offline Metro & Routes'],
                    bg: ['Карта на живо (GPS)', 'Закъснения на живо', 'Известия от ЦГМ', 'Метро и офлайн маршрути'],
                },
                summary: {
                    en: 'Live GPS vehicle locations on the map for all Sofia buses, trams and trolleybuses, live delay & cancellation predictions on stop departure boards and in the journey planner, plus official Sofia Traffic service alerts and planned route changes. Sofia Metro trains follow the official timetable.',
                    bg: 'Реални GPS позиции на живо на картата за всички автобуси, трамваи и тролейбуси в София, актуални прогнози и закъснения по спирките и при планиране на маршрут, както и официални известия и планирани промени от Sofia Traffic (ЦГМ). Софийското метро се движи по официалното разписание.',
                },
            },
            screenshots: ['sofia-map', 'sofia-nearby', 'sofia-stop', 'sofia-timetable', 'sofia-vehicle', 'sofia-favourites', 'sofia-planner-search', 'sofia-planner-results', 'sofia-walking'],
            neighbours: ['blagoevgrad', 'pleven', 'stara-zagora', 'yambol'],
            customCopy: {
                title: {
                    en: 'Sofia Public Transport — Live Map, Bus, Tram & Metro Timetables | SPT',
                    bg: 'Градски транспорт София — Карта на живо, разписания и маршрути | SPT',
                },
                description: {
                    en: 'Track Sofia public transport live on the map: buses, trams, trolleybuses, Sofia Metro timetables, nearby stops, delays, Sofia Traffic alerts and offline route planning.',
                    bg: 'Следете градски транспорт София на живо на картата с SPT: автобуси, трамваи, тролейбуси и метро, разписание по спирки, закъснения, известия от ЦГМ и планиране на маршрути за iOS и Android.',
                },
                h1: {
                    en: 'Sofia Public Transport — Live Map, Departures & Route Planner',
                    bg: 'Градски транспорт София — карта на живо, разписания и маршрути',
                },
                lead: {
                    en: 'See live buses, trams and trolleybuses across Sofia, check real-time stop departures and Sofia Metro schedules, read official Sofia Traffic alerts, and plan door-to-door trips without ads.',
                    bg: 'Проследявайте автобуси, трамваи и тролейбуси на живо върху картата на София, проверявайте разписанията и следващите тръгвания от близките спирки, следете софийското метро и известията от ЦГМ — напълно безплатно и без реклами.',
                },
                editorial: {
                    en: [
                        '<strong>Everything you need for getting around Sofia</strong> in one fast, lightweight app. SPT connects directly to Sofia Traffic’s official GTFS and GTFS-Realtime feeds so every bus, tram and trolleybus appears at its live location on the map with official route paths and line colours.',
                        'Tap any stop in Sofia to see aggregated departures across nearby poles, or tap a vehicle to follow its live stop-by-stop progress and delay status. Save your daily lines to Favourites to filter the map, browse full weekday and weekend timetables, and check official planned route changes in the Alerts tab.',
                        'Need to get across town or to Sofia Airport? The built-in <strong>journey planner</strong> combines walking directions with metro, tram, bus and trolleybus transfers — including a metro-only option and live delay awareness — and works even offline once the schedule is downloaded.',
                    ],
                    bg: [
                        '<strong>Всичко за градски транспорт София на едно място</strong> — бързо, ясно и без реклами. SPT използва официалните отворени данни на Центъра за градска мобилност (ЦГМ / Sofia Traffic), за да показва всеки автобус, трамвай и тролейбус на реалната му позиция на картата заедно с точните трасета и цветове на линиите.',
                        'Отворете която и да е спирка, за да видите следващите тръгвания и оставащите минути в реално време, или изберете конкретно превозно средство, за да проследите движението му спирка по спирка. Добавете ежедневните си линии в „Любими“, за да филтрирате картата, преглеждайте пълните делнични и празнични разписания и следете планираните промени в движението в раздела „Известия“.',
                        'Вграденото <strong>планиране на маршрути за София</strong> комбинира ходене пеша с прекачвания между метро (M1, M2, M3, M4 — включително до Летище София), трамваи, тролейбуси и автобуси, с опция само за метро и отчитане на актуалните закъснения.',
                    ],
                },
                faqs: {
                    en: [
                        {
                            q: 'Does SPT show Sofia buses, trams and trolleybuses live on the map?',
                            a: 'Yes. SPT displays live reported GPS vehicle positions from Sofia Traffic for buses, trams and trolleybuses across Sofia, updating automatically every few seconds.',
                        },
                        {
                            q: 'Are Sofia Metro lines M1, M2, M3 and M4 included?',
                            a: 'Yes. All four Sofia Metro lines and stations are included in the map, stop departures, timetables and route planner. Because Sofia Metro does not publish live GPS feeds, metro trains follow the official schedule.',
                        },
                        {
                            q: 'Does SPT show Sofia Traffic disruptions and planned route changes?',
                            a: 'Yes. Official service alerts and planned route detours published by Sofia Traffic appear directly in the Alerts tab.',
                        },
                        {
                            q: 'Can I check Sofia timetables and plan routes offline?',
                            a: 'Yes. The entire Sofia timetable database is stored locally on your iPhone or Android device, so browsing stops, checking schedules and planning routes work without mobile data. Internet is only needed for live GPS positions, delays and alerts.',
                        },
                    ],
                    bg: [
                        {
                            q: 'Показва ли SPT автобусите, трамваите и тролейбусите в София на живо?',
                            a: 'Да. SPT показва реалните GPS позиции на автобуси, трамваи и тролейбуси от официалния поток на Sofia Traffic (ЦГМ), с автоматично обновяване на картата.',
                        },
                        {
                            q: 'Включено ли е софийското метро (M1, M2, M3 и M4)?',
                            a: 'Да. Всички линии и станции на софийското метро са включени в картата, спирките, разписанията и планирането на маршрути. Тъй като метрото не публикува GPS позиции на живо, влаковете се показват по официалното разписание.',
                        },
                        {
                            q: 'Показва ли приложението известия за промени в маршрутите в София?',
                            a: 'Да. Официалните съобщения за аварии, ремонти и планирани промени в маршрутите от ЦГМ (Sofia Traffic) се показват в раздела „Известия“.',
                        },
                        {
                            q: 'Мога ли да проверявам разписанието на градски транспорт София без интернет?',
                            a: 'Да. Пълното разписание за София се съхранява локално на телефона ви, така че търсенето на спирки, разписанията и планирането на маршрути работят и офлайн. Интернет е нужен само за позициите на живо, закъсненията и известията.',
                        },
                    ],
                },
            },
        },
        {
            slug: 'stara-zagora',
            tier: 1,
            name: { en: 'Stara Zagora', bg: 'Стара Загора' },
            nativeName: 'Стара Загора',
            cities: {
                en: ['Stara Zagora', 'Zheleznik', 'Zora', 'Kazanski', 'Suburban villages'],
                bg: ['Стара Загора', 'ж.к. Железник', 'ж.к. Зора', 'кв. Казански', 'прилежащи села в общината'],
            },
            operators: {
                en: 'Trolleybus and Bus Transport EOOD Stara Zagora (via Bulgaria National Access Point, sipbg.gov.bg)',
                bg: 'Тролейбусни и автобусни превози ЕООД — Стара Загора (чрез Националната точка за достъп sipbg.gov.bg)',
            },
            modes: {
                en: 'City trolleybuses, city buses and municipal suburban bus lines',
                bg: 'Градски тролейбуси, градски автобуси и общински крайградски линии',
            },
            liveCapabilities: {
                positions: true,
                delays: true,
                boards: true,
                alerts: false,
                badges: {
                    en: ['Live GPS Map', 'Live Delays', 'Offline Routing'],
                    bg: ['Карта на живо (GPS)', 'Закъснения на живо', 'Офлайн маршрути'],
                },
                summary: {
                    en: 'Live vehicle GPS locations on the map and live arrival/delay updates for Stara Zagora trolleybuses and buses from Bulgaria’s National Access Point (sipbg.gov.bg).',
                    bg: 'Реални GPS позиции на тролейбусите и автобусите на живо върху картата и актуални прогнози за пристигане от Националната точка за достъп (sipbg.gov.bg).',
                },
            },
            screenshots: ['stara-zagora-map', 'sofia-nearby', 'sofia-stop', 'sofia-planner-results'],
            neighbours: ['sofia', 'yambol', 'pleven', 'blagoevgrad'],
            customCopy: {
                title: {
                    en: 'Stara Zagora Public Transport — Live Bus & Trolleybus Map | SPT',
                    bg: 'Градски транспорт Стара Загора — Карта на живо и разписания | SPT',
                },
                description: {
                    en: 'Live bus and trolleybus locations, stop departure times, delays and route planning for Stara Zagora public transport on iOS and Android.',
                    bg: 'Следете градски транспорт Стара Загора на живо на картата с SPT: автобуси и тролейбуси в реално време, разписания по спирки, близки спирки и планиране на маршрути.',
                },
                h1: {
                    en: 'Stara Zagora Public Transport — Live Map & Timetables',
                    bg: 'Градски транспорт Стара Загора — карта на живо и разписания',
                },
                lead: {
                    en: 'Track Stara Zagora trolleybuses and buses live on the map, view upcoming departures at nearby stops and plan journeys with official municipal data.',
                    bg: 'Проследявайте тролейбусите и автобусите в Стара Загора на живо на картата, вижте следващите тръгвания от близките спирки и планирайте маршрути по официалните общински данни.',
                },
            },
        },
        {
            slug: 'blagoevgrad',
            tier: 1,
            name: { en: 'Blagoevgrad', bg: 'Благоевград' },
            nativeName: 'Благоевград',
            cities: {
                en: ['Blagoevgrad centre', 'Elenovo', 'Strumsko', 'Alen Mak', 'Municipal bus lines'],
                bg: ['Център Благоевград', 'ж.к. Еленово', 'кв. Струмско', 'ж.к. Ален мак', 'общински автобусни линии'],
            },
            operators: {
                en: 'Blagoevgrad Municipal Public Transport (via Bulgaria National Access Point, sipbg.gov.bg)',
                bg: 'Градски транспорт Благоевград (чрез Националната точка за достъп sipbg.gov.bg)',
            },
            modes: {
                en: 'City and municipal bus lines across Blagoevgrad',
                bg: 'Градски и общински автобусни линии в Благоевград',
            },
            liveCapabilities: {
                positions: true,
                delays: true,
                boards: true,
                alerts: false,
                badges: {
                    en: ['Live GPS Map', 'Live Delays', 'Offline Routing'],
                    bg: ['Карта на живо (GPS)', 'Закъснения на живо', 'Офлайн маршрути'],
                },
                summary: {
                    en: 'Live bus GPS positions on the map and live departure updates from Bulgaria’s National Access Point (sipbg.gov.bg), backed by local offline timetables.',
                    bg: 'Реални GPS позиции на автобусите на живо върху картата и актуални тръгвания от Националната точка за достъп (sipbg.gov.bg), с локално офлайн разписание.',
                },
            },
            screenshots: ['blagoevgrad-map', 'sofia-nearby', 'sofia-stop', 'sofia-planner-results'],
            neighbours: ['sofia', 'stara-zagora', 'pleven', 'yambol'],
            customCopy: {
                title: {
                    en: 'Blagoevgrad Public Transport — Live Bus Map & Timetables | SPT',
                    bg: 'Градски транспорт Благоевград — Карта на живо и разписания | SPT',
                },
                description: {
                    en: 'Follow Blagoevgrad buses live on the map, check stop departure boards, browse timetables and plan routes in SPT for iOS and Android.',
                    bg: 'Следете градски транспорт Благоевград на живо на картата с SPT: автобуси в реално време, разписания по спирки, близки спирки и маршрути за iOS и Android.',
                },
                h1: {
                    en: 'Blagoevgrad Public Transport — Live Map & Timetables',
                    bg: 'Градски транспорт Благоевград — карта на живо и разписания',
                },
                lead: {
                    en: 'See live buses in Blagoevgrad on the map, check real-time departures at nearby stops and browse complete schedules offline.',
                    bg: 'Вижте автобусите в Благоевград на живо на картата, проверете реалните тръгвания от близките спирки и разглеждайте разписанията офлайн.',
                },
            },
        },
        {
            slug: 'pleven',
            tier: 1,
            name: { en: 'Pleven', bg: 'Плевен' },
            nativeName: 'Плевен',
            cities: {
                en: ['Pleven centre', 'Storgozia', 'Druzhba', 'Kaylaka', 'Municipal lines'],
                bg: ['Център Плевен', 'ж.к. Сторгозия', 'ж.к. Дружба', 'парк Кайлъка', 'общински линии'],
            },
            operators: {
                en: 'Trolleybus Transport EOOD Pleven (via Mobility Database open GTFS & live delay feed)',
                bg: 'Тролейбусен транспорт ЕООД — Плевен (отворени GTFS данни и актуални закъснения)',
            },
            modes: {
                en: 'Trolleybuses and city buses across Pleven',
                bg: 'Тролейбуси и градски автобуси в Плевен',
            },
            liveCapabilities: {
                positions: false,
                delays: true,
                boards: true,
                alerts: false,
                badges: {
                    en: ['Live Delays', 'Delay-Adjusted Map', 'Offline Timetables'],
                    bg: ['Закъснения на живо', 'Прогнозна карта', 'Офлайн разписания'],
                },
                summary: {
                    en: 'Live delay updates adjust stop departure boards and estimated trolleybus/bus positions along each route in Pleven.',
                    bg: 'Актуалните данни за закъсненията обновяват часовете на тръгване по спирките и коригират прогнозните позиции на тролейбусите и автобусите в Плевен.',
                },
            },
            screenshots: ['sofia-timetable', 'sofia-stop', 'sofia-nearby', 'sofia-planner-results'],
            neighbours: ['sofia', 'stara-zagora', 'yambol', 'blagoevgrad'],
            customCopy: {
                title: {
                    en: 'Pleven Public Transport — Live Delays & Trolleybus Timetables | SPT',
                    bg: 'Градски транспорт Плевен — Разписания и закъснения на живо | SPT',
                },
                description: {
                    en: 'Check Pleven trolleybus and bus timetables, live delay updates, nearby stops and offline journey planning in SPT for iOS and Android.',
                    bg: 'Проверете разписанията на градски транспорт Плевен с SPT: тролейбуси и автобуси, закъснения на живо, близки спирки и планиране на маршрути за iOS и Android.',
                },
                h1: {
                    en: 'Pleven Public Transport — Live Delays & Timetables',
                    bg: 'Градски транспорт Плевен — разписания и закъснения на живо',
                },
                lead: {
                    en: 'View Pleven trolleybus and bus departures updated with live delay reports, browse full route schedules and plan trips across the city.',
                    bg: 'Вижте тръгванията на тролейбусите и автобусите в Плевен с актуални закъснения, разглеждайте пълните разписания и планирайте маршрути в града.',
                },
            },
        },
        {
            slug: 'yambol',
            tier: 1,
            name: { en: 'Yambol', bg: 'Ямбол' },
            nativeName: 'Ямбол',
            cities: {
                en: ['Yambol centre', 'Zlaten Rog', 'Diana', 'Graf Ignatiev', 'Kargon'],
                bg: ['Център Ямбол', 'ж.к. Златен рог', 'ж.к. Диана', 'ж.к. Граф Игнатиев', 'кв. Каргон'],
            },
            operators: {
                en: 'Yambol Public Transport (open GTFS & live delay feed via LiveTransport)',
                bg: 'Градски транспорт Ямбол (отворени GTFS данни и актуални закъснения чрез LiveTransport)',
            },
            modes: {
                en: 'City bus routes across Yambol',
                bg: 'Градски автобусни линии в Ямбол',
            },
            liveCapabilities: {
                positions: false,
                delays: true,
                boards: true,
                alerts: false,
                badges: {
                    en: ['Live Delays', 'Delay-Adjusted Map', 'Offline Timetables'],
                    bg: ['Закъснения на живо', 'Прогнозна карта', 'Офлайн разписания'],
                },
                summary: {
                    en: 'Live delay reports update upcoming stop departures and adjust estimated vehicle positions along Yambol bus routes.',
                    bg: 'Актуалните данни за закъсненията обновяват предстоящите тръгвания и коригират прогнозните позиции по автобусните линии в Ямбол.',
                },
            },
            screenshots: ['sofia-timetable', 'sofia-stop', 'sofia-nearby', 'sofia-planner-results'],
            neighbours: ['stara-zagora', 'sofia', 'pleven', 'blagoevgrad'],
            customCopy: {
                title: {
                    en: 'Yambol Public Transport — Bus Timetables & Live Delays | SPT',
                    bg: 'Градски транспорт Ямбол — Разписания и закъснения на живо | SPT',
                },
                description: {
                    en: 'Browse Yambol bus timetables, live delay updates, nearby stops and offline route planning in SPT for iOS and Android.',
                    bg: 'Разглеждайте разписанията на градски транспорт Ямбол с SPT: автобусни линии, закъснения на живо, близки спирки и планиране на маршрути за iOS и Android.',
                },
                h1: {
                    en: 'Yambol Public Transport — Timetables & Live Delays',
                    bg: 'Градски транспорт Ямбол — разписания и закъснения на живо',
                },
                lead: {
                    en: 'Check Yambol bus schedules, live delay-adjusted departure times and nearby stops in a fast, ad-free app.',
                    bg: 'Проверете разписанията на автобусите в Ямбол, тръгванията с актуални закъснения и близките спирки в бързо приложение без реклами.',
                },
            },
        },
    ],
};
