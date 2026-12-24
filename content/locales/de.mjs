// Native German (de) SEO content for all 20 countries and 81 areas.
import {
    DE_OTHER_COUNTRIES,
    DE_OTHER_AREA_NAMES,
    DE_OTHER_AREA_CUSTOM,
} from './de-global.mjs';

export const DE_HOME = {
    title: 'SPT — ÖPNV & Fahrplan-App für Deutschland, Österreich, Schweiz & Europa',
    description: 'Live-Abfahrten, Verspätungen, Haltestellen in der Nähe und Offline-Routenplaner für alle 16 Bundesländer, 7 Regionen in Österreich, 26 Schweizer Kantone und 16 weitere Länder — ohne Werbung.',
    h1: 'ÖPNV-Karte, Live-Abfahrten & Offline-Fahrpläne',
    lead: 'Finden Sie die nächste Abfahrt, verfolgen Sie Bus, Bahn, Tram, U-Bahn und S-Bahn und planen Sie Verbindungen in 81 Regionen aus 20 europäischen Ländern — schnell, privat und völlig werbefrei.',
    features: [
        {
            h: 'Live-Karte & Fahrzeugpositionen',
            p: 'Verfolgen Sie Live-Fahrzeuge in unterstützten Ländern (Tschechien, Rumänien, Kroatien, Portugal, Zypern, Niederlande, Litauen, Bulgarien, Vereinigtes Königreich, Norwegen, Finnland, Estland) und verspätungskorrigierte Positionen in DACHL.',
        },
        {
            h: 'Haltestellen in der Nähe',
            p: 'Sehen Sie sofort die nächsten Haltestellen mit Gehzeit und kommenden Abfahrten — ohne Tracking oder Account.',
        },
        {
            h: 'Offline-Fahrpläne & Routenplaner',
            p: 'Der Fahrplan Ihrer Region liegt lokal auf dem Smartphone. Linien, Haltestellen und Umsteigeverbindungen funktionieren auch ohne mobiles Netz.',
        },
        {
            h: 'Favoriten & Linienfilter',
            p: 'Speichern Sie Ihre täglichen Linien für schnellen Zugriff und filtern Sie Karte und Abfahrtstafeln gezielt danach.',
        },
        {
            h: 'Echtzeit-Abfahrten & Verspätungen',
            p: 'Live-Prognosen u. a. über DELFI, VBB, KVV, Wiener Linien, Verbund Linie (Graz), opentransportdata.swiss (alle 26 Kantone), PID Prag, OVapi (Niederlande), TfL und National Rail.',
        },
    ],
    spotlightTitle: 'Wo SPT mit Echtzeitdaten besonders stark ist',
    spotlightSub: 'Direkt zu den beliebtesten Ländern mit Echtzeitdaten — oder entdecken Sie alle 20 Länder und 81 Regionen weiter unten.',
    spotlight: [
        { code: 'DE', name: 'Deutschland', subtitle: 'Alle 16 Bundesländer mit Live-Verspätungen von VBB (Berlin & Brandenburg), KVV (Raum Karlsruhe) und DELFI bundesweit samt OSM- & NVBW-Strecken.', badge: 'VBB · KVV · DELFI', href: '/de/germany/' },
        { code: 'AT', name: 'Österreich', subtitle: 'Wiener Linien Echtzeit-Abfahrten in Wien, Live-Verspätungen von Verbund Linie in der Steiermark (Graz) und ÖBB-Züge in allen 7 Regionen.', badge: 'Wiener Linien + Graz', href: '/de/austria/' },
        { code: 'CH', name: 'Schweiz', subtitle: 'Offizielle Schweizer Live-Prognosen in allen 26 Kantonen, VBZ/ZVV-Linienfarben und Extra-Tafeln in Zürich sowie durchgehende SBB-Züge.', badge: 'Alle 26 Kantone Live', href: '/de/switzerland/' },
        { code: 'LI', name: 'Liechtenstein', subtitle: 'Alle 11 Gemeinden, LIEmobil-Busse und grenzüberschreitende Züge nach Buchs & Feldkirch mit offiziellen Live-Prognosen.', badge: 'LIEmobil + Echtzeit', href: '/de/liechtenstein/' },
        { code: 'NL', name: 'Niederlande', subtitle: 'Landesweites OVapi Live-GPS, Verspätungen und Meldungen für Amsterdam (GVB), Rotterdam (RET), Den Haag, Utrecht und NS-Züge.', badge: 'Live-GPS + Meldungen', href: '/de/netherlands/' },
        { code: 'CZ', name: 'Tschechien', subtitle: 'Live-GPS für Straßenbahnen, Busse, Fähren und S-Bahnen (PID / Golemio) in Prag & Mittelböhmen samt Verspätungen und Meldungen.', badge: 'PID Live-GPS + Meldungen', href: '/de/czech-republic/' },
        { code: 'UK', name: 'Vereinigtes Königreich', subtitle: 'Live-Busse (BODS) in Großbritannien, National-Rail-Tafeln mit Gleisen und volle TfL-Echtzeitabdeckung für Tube & Busse in London.', badge: 'TfL + Busse + Bahn', href: '/de/united-kingdom/' },
        { code: 'PT', name: 'Portugal', subtitle: 'Live-GPS für Carris-Trams (28E, 15E) und Carris Metropolitana in Lissabon, Live-Meldungen, Metro de Lisboa und CP-Züge.', badge: 'Carris + Metro + CP', href: '/de/portugal/' },
        { code: 'RO', name: 'Rumänien', subtitle: 'Live-GPS, Verspätungen und TPBI-Meldungen für STB-Busse, Trams und O-Busse in Bukarest & Ilfov plus Metrorex (M1–M5).', badge: 'STB Live + Meldungen', href: '/de/romania/' },
        { code: 'HR', name: 'Kroatien', subtitle: 'Live-GPS und Verspätungen für ZET-Straßenbahnen und Busse in Zagreb, kombiniert mit HŽPP-Vorort- und Fernzügen.', badge: 'ZET Live + HŽPP Bahn', href: '/de/croatia/' },
        { code: 'CY', name: 'Zypern', subtitle: 'Landesweites Bus-GPS und Verspätungen aus allen 7 offiziellen Busnetzen von Nikosia und Limassol bis Larnaka und Paphos.', badge: 'Landesweit Live', href: '/de/cyprus/' },
        { code: 'BG', name: 'Bulgarien', subtitle: 'Live-GPS in Sofia, Stara Sagora & Blagoewgrad, Live-Verspätungen in Plewen & Jambol, Sofia-Meldungen und Metro.', badge: 'Live-GPS + Meldungen', href: '/de/bulgaria/' },
        { code: 'NO', name: 'Norwegen', subtitle: 'Landesweite Entur-Live-Positionen und Verspätungen für Oslo (Ruter), Vy-Züge, Trondheim (AtB), Bergen (Skyss) und Fähren.', badge: 'Landesweit Live', href: '/de/norway/' },
        { code: 'FI', name: 'Finnland', subtitle: 'Live-GPS und Verspätungen für Helsinki (HSL Metro, Tram, Bus), VR-Fernzüge landesweit sowie Turku (Föli).', badge: 'HSL · VR · Föli Live', href: '/de/finland/' },
        { code: 'LT', name: 'Litauen', subtitle: 'Live-GPS-Busse und O-Busse, Verspätungen und Meldungen in Vilnius, Kaunas und Klaipėda samt LTG-Link-Zügen.', badge: 'Live-GPS + Meldungen', href: '/de/lithuania/' },
    ],
};

export const DE_COUNTRIES = {
    ...DE_OTHER_COUNTRIES,
    germany: {
        name: 'Deutschland',
        countLabel: '16 Bundesländer',
        title: 'ÖPNV-App Deutschland — Alle 16 Bundesländer, VBB, KVV & DELFI Echtzeit | SPT',
        description: 'Offline-Fahrpläne, Routenplaner und Live-Verspätungen für alle 16 Bundesländer in Deutschland: VBB in Berlin & Brandenburg, KVV in Baden-Württemberg und DELFI bundesweit.',
        h1: 'ÖPNV in Deutschland — alle 16 Bundesländer in einer App',
        lead: 'Wählen Sie Ihr Bundesland für schnelle Offline-Fahrpläne von U-Bahn, S-Bahn, Straßenbahn, Bus und Regionalbahn — ergänzt durch Live-Verspätungen von DELFI, VBB und KVV sowie echte Streckenverläufe.',
        badges: ['DELFI Live-Verspätungen', 'VBB Berlin & Brandenburg', 'KVV Echtzeit', 'OSM & NVBW Strecken'],
        summary: 'Alle 16 Bundesländer einzeln wählbar, jeweils mit vollständigen durchgehenden Fahrten. Live-Prognosen von DELFI sowie VBB (Berlin/Brandenburg) und KVV (Raum Karlsruhe) aktualisieren Abfahrten und Karte.',
        dataSourcesSummary: 'Nationaler DELFI-Fahrplan über mobi.nrw (CC BY 4.0), DELFI-Echtzeitprognosen über MOTIS Germany (CC BY-SA), VBB-Echtzeitdaten, KVV-Echtzeitdaten (CC BY 4.0) sowie Streckenverläufe von NVBW und OpenStreetMap (ODbL).',
        editorial: [
            '<strong>Ganz Deutschland nach Bundesland — schlank, schnell und offline nutzbar.</strong> Jedes Bundesland-Paket enthält sämtliche Busse, Trams, U-Bahnen, S-Bahnen, Fähren und Regionalzüge mit Halt im jeweiligen Land — inklusive kompletter durchgehender Zugläufe über Landesgrenzen hinweg.',
            'Da die bundesweiten DELFI-Daten Haltestellen nur mit Luftlinien verbinden, ergänzt SPT die Karte durch reale Straßen- und Gleisverläufe aus <strong>OpenStreetMap</strong> und <strong>NVBW</strong>. Live-Verspätungen stammen bundesweit von <strong>DELFI</strong> sowie zusätzlich direkt vom <strong>VBB</strong> (Berlin & Brandenburg) und <strong>KVV</strong> (Baden-Württemberg).',
        ],
        faqs: [
            {
                q: 'Welche Regionen in Deutschland haben Live-Verspätungen in SPT?',
                a: 'Alle 16 Bundesländer erhalten bundesweite DELFI-Verspätungsprognosen, sofern verfügbar. Berlin und Brandenburg nutzen zusätzlich die direkten VBB-Echtzeitdaten, und der Raum Karlsruhe in Baden-Württemberg die KVV-Echtzeitdaten.',
            },
            {
                q: 'Funktioniert die Fahrplanauskunft auch ohne Internet?',
                a: 'Ja. Nach dem Herunterladen Ihres Bundeslands funktionieren Haltestellensuche, Fahrpläne und Umsteigeverbindungen komplett offline — ohne Werbung und ohne Benutzerkonto.',
            },
        ],
    },
    austria: {
        name: 'Österreich',
        countLabel: '7 Regionen',
        title: 'Öffis & ÖPNV Österreich — Wien Echtzeit, Graz & alle 7 Regionen | SPT',
        description: 'Fahrpläne, Offline-Routenplaner und Live-Abfahrten für ganz Österreich: Wiener Linien Echtzeit in Wien, Verbund Linie Verspätungen in der Steiermark (Graz) plus ÖBB-Züge in allen 7 Regionen.',
        h1: 'Öffentlicher Verkehr in Österreich — Wien, Steiermark & alle 7 Regionen',
        lead: 'Alle sieben österreichischen Verkehrsverbünde inklusive ÖBB-Züge: Wiener Linien Live-Abfahrten in Wien, aktuelle Verspätungen in der Steiermark und schnelle Offline-Fahrpläne für ganz Österreich.',
        badges: ['Wiener Linien Live-Tafeln', 'Steiermark Live-Verspätungen', 'ÖBB-Züge österreichweit'],
        summary: 'Sieben regionale Verkehrsverbund-Pakete für ganz Österreich inklusive ÖBB-Züge. Wien bietet Live-Abfahrten der Wiener Linien (U-Bahn, Bim, Bus), die Steiermark Live-Verspätungen von Verbund Linie; die übrigen Regionen folgen dem offiziellen Fahrplan.',
        dataSourcesSummary: 'Offizielle regionale und Bahn-Fahrpläne der Mobilitätsverbünde Österreich OG (data.mobilitaetsverbuende.at), Wiener Linien Open Data (CC BY 4.0) und Verbund Linie Echtzeitdaten.',
        editorial: [
            '<strong>Jeder österreichische Verkehrsverbund inklusive ÖBB-Anschluss.</strong> Ob VOR (Wien, Niederösterreich, Burgenland), Verbund Linie (Steiermark), VVT (Tirol), OÖVV (Oberösterreich), Salzburg Verkehr, Kärntner Linien oder VMOBIL (Vorarlberg) — jede Region enthält auch alle dort haltenden ÖBB-Züge.',
            'In <strong>Wien</strong> zeigt SPT beim Öffnen einer Haltestelle die Live-Abfahrten der Wiener Linien für U-Bahn, Straßenbahn und Bus. In der <strong>Steiermark</strong> passen Echtzeit-Verspätungen von Verbund Linie die Abfahrten und die Karte in Graz und im gesamten Bundesland an.',
        ],
        faqs: [
            {
                q: 'Wo gibt es in Österreich Live-Daten in SPT?',
                a: 'In Wien laden Haltestellen die Echtzeit-Abfahrten der Wiener Linien (U-Bahn, Tram, Bus), und in der Steiermark (inkl. Graz) aktualisieren Live-Verspätungen von Verbund Linie die Abfahrten und Karte. Tirol, Salzburg, Oberösterreich, Kärnten und Vorarlberg nutzen den offiziellen Fahrplan.',
            },
            {
                q: 'Sind ÖBB-Züge (S-Bahn, REX, Railjet) enthalten?',
                a: 'Ja. Alle Züge, die in der gewählten Region halten, sind direkt im regionalen Fahrplan enthalten.',
            },
        ],
    },
    switzerland: {
        name: 'Schweiz',
        countLabel: '26 Kantone',
        title: 'ÖV-App Schweiz — Alle 26 Kantone, Zürich ZVV & SBB Live-Prognosen | SPT',
        description: 'Offizielle Schweizer Live-Prognosen (opentransportdata.swiss), Offline-Fahrpläne und Routenplaner für alle 26 Kantone: SBB, S-Bahn, PostAuto, Tram, Bus und Schiffe — ohne Werbung.',
        h1: 'Öffentlicher Verkehr in der Schweiz — alle 26 Kantone mit Live-Prognosen',
        lead: 'Laden Sie jeden der 26 Schweizer Kantone einzeln inklusive durchgehender SBB-Züge, S-Bahn, PostAuto, Tram, Bus und Schiffe — mit offiziellen Live-Prognosen von opentransportdata.swiss.',
        badges: ['Live-Prognosen alle 26 Kantone', 'SBB · PostAuto · Tram · Schiff', 'Zürich ZVV Farben & Tafeln'],
        summary: 'Alle 26 Kantone einzeln wählbar, inklusive durchgehender Fahrten über die Kantonsgrenzen hinaus. Offizielle Schweizer Live-Prognosen aktualisieren Abfahrten, Routenplanung und Karte schweizweit.',
        dataSourcesSummary: 'Offizieller Schweizer Nationalfahrplan (GTFS) und Echtzeitprognosen von opentransportdata.swiss, in Zürich ergänzt durch VBZ/ZVV-Farben & Strecken, SBB-Gleisgeometrie und transport.opendata.ch.',
        editorial: [
            '<strong>Für den Schweizer Taktfahrplan gebaut.</strong> Jeder Kanton umfasst alle Züge, PostAutos, Trams, Busse und Schiffe mit Halt im Kanton — samt dem gesamten weiteren Fahrtverlauf durch die Schweiz.',
            'Offizielle Echtzeitprognosen von <strong>opentransportdata.swiss</strong> decken alle 26 Kantone ab und aktualisieren Abfahrtstafeln, Umsteigeverbindungen und geschätzte Fahrzeugpositionen. Auch der jährliche Fahrplanwechsel im Dezember wird nahtlos unterstützt.',
        ],
        faqs: [
            {
                q: 'Haben alle 26 Schweizer Kantone Live-Verspätungen?',
                a: 'Ja. Alle 26 Kantone erhalten die offiziellen GTFS-RT-Prognosen von opentransportdata.swiss für Abfahrten, Ausfälle, Routenplanung und Karte.',
            },
            {
                q: 'Funktionieren SBB- und PostAuto-Fahrpläne auch offline?',
                a: 'Ja. Der Fahrplan des gewählten Kantons ist lokal gespeichert, sodass Haltestellen, Fahrpläne und Verbindungen auch ohne Netz funktionieren.',
            },
        ],
    },
    liechtenstein: {
        name: 'Liechtenstein',
        countLabel: 'Landesweit',
        title: 'ÖV Liechtenstein — LIEmobil Busse, Züge & Live-Prognosen | SPT',
        description: 'LIEmobil-Fahrpläne, grenzüberschreitende Züge nach Buchs & Feldkirch, Schweizer Live-Prognosen und Offline-Routenplaner für alle 11 Gemeinden in Liechtenstein.',
        h1: 'Öffentlicher Verkehr in Liechtenstein — LIEmobil & Bahn',
        lead: 'Alle 11 Gemeinden Liechtensteins in einem kompakten Paket: LIEmobil-Busse, grenzüberschreitende Züge nach Buchs SG, Sargans und Feldkirch sowie offizielle Live-Prognosen.',
        badges: ['Live-Prognosen (CH/LI)', 'LIEmobil Busse', 'Grenzüberschreitende Züge'],
        modes: 'LIEmobil-Busse in allen 11 Gemeinden sowie grenzüberschreitende Bus- und Bahnverbindungen in die Schweiz und nach Österreich',
        operators: 'LIEmobil (Verkehrsbetrieb LIECHTENSTEINmobil), ÖBB (Strecke Feldkirch–Buchs), PostAuto',
        cities: ['Vaduz', 'Schaan', 'Balzers', 'Triesen', 'Triesenberg', 'Eschen', 'Mauren', 'Anschlüsse Buchs & Feldkirch'],
        liveSummary: 'Offizielle Echtzeitprognosen von opentransportdata.swiss aktualisieren Abfahrten, Verspätungen und geschätzte Positionen für LIEmobil-Busse und Züge.',
        dataSourcesSummary: 'Abgeleitet aus dem offiziellen Schweizer Nationalfahrplan und den Echtzeitdaten von opentransportdata.swiss.',
        editorial: [
            '<strong>Jede Haltestelle in Liechtenstein samt vollständigen grenzüberschreitenden Linien.</strong> SPT behält komplette Fahrten über die Grenze nach Buchs SG, Sargans und Feldkirch bei, damit Pendelverbindungen nahtlos planbar bleiben.',
        ],
        faqs: [
            {
                q: 'Sind Verbindungen von Liechtenstein nach Buchs, Sargans und Feldkirch enthalten?',
                a: 'Ja. Alle LIEmobil-Busse und Züge mit Halt in Liechtenstein bleiben mit ihrem gesamten Linienverlauf über die Grenze enthalten.',
            },
        ],
    },
};

export const DE_AREA_NAMES = {
    ...DE_OTHER_AREA_NAMES,
    germany: {
        'baden-wuerttemberg': 'Baden-Württemberg',
        bavaria: 'Bayern',
        berlin: 'Berlin',
        brandenburg: 'Brandenburg',
        bremen: 'Bremen',
        hamburg: 'Hamburg',
        hesse: 'Hessen',
        'lower-saxony': 'Niedersachsen',
        'mecklenburg-western-pomerania': 'Mecklenburg-Vorpommern',
        'north-rhine-westphalia': 'Nordrhein-Westfalen',
        'rhineland-palatinate': 'Rheinland-Pfalz',
        saarland: 'Saarland',
        saxony: 'Sachsen',
        'saxony-anhalt': 'Sachsen-Anhalt',
        'schleswig-holstein': 'Schleswig-Holstein',
        thuringia: 'Thüringen',
    },
    austria: {
        vienna: 'Wien & Region VOR',
        styria: 'Steiermark',
        tyrol: 'Tirol',
        'upper-austria': 'Oberösterreich',
        salzburg: 'Salzburg',
        carinthia: 'Kärnten',
        vorarlberg: 'Vorarlberg',
    },
    switzerland: {
        zurich: 'Zürich',
        bern: 'Bern',
        geneva: 'Genf',
        'basel-stadt': 'Basel-Stadt',
        vaud: 'Waadt',
        lucerne: 'Luzern',
        aargau: 'Aargau',
        'appenzell-ausserrhoden': 'Appenzell Ausserrhoden',
        'appenzell-innerrhoden': 'Appenzell Innerrhoden',
        'basel-landschaft': 'Basel-Landschaft',
        fribourg: 'Freiburg (Fribourg)',
        glarus: 'Glarus',
        graubuenden: 'Graubünden',
        jura: 'Jura',
        neuchatel: 'Neuenburg (Neuchâtel)',
        nidwalden: 'Nidwalden',
        obwalden: 'Obwalden',
        schaffhausen: 'Schaffhausen',
        schwyz: 'Schwyz',
        solothurn: 'Solothurn',
        'st-gallen': 'St. Gallen',
        thurgau: 'Thurgau',
        ticino: 'Tessin (Ticino)',
        uri: 'Uri',
        valais: 'Wallis (Valais)',
        zug: 'Zug',
    },
};

export const DE_AREA_CUSTOM = {
    ...DE_OTHER_AREA_CUSTOM,
    'germany/berlin': {
        title: 'ÖPNV Berlin — VBB Live-Verspätungen, U-Bahn, S-Bahn, Tram & Bus | SPT',
        description: 'Echtzeit-Verspätungen und Ausfälle vom VBB für Berliner U-Bahn, S-Bahn, Tram und Bus, Haltestellen in der Nähe und Offline-Routenplaner — kostenlos & ohne Werbung.',
        h1: 'ÖPNV Berlin — VBB Echtzeit, U-Bahn, S-Bahn & Tram',
        lead: 'Live-Verspätungen und Ausfälle vom VBB für BVG U-Bahn, Straßenbahn, Bus und S-Bahn Berlin — kombiniert mit schnellen Offline-Fahrplänen und straßengenauer Karte.',
        editorial: [
            '<strong>Berliner Nahverkehr klar, schnell und werbefrei.</strong> SPT verbindet den Berliner Fahrplan mit direkten VBB-Echtzeitdaten, sodass U-Bahn, S-Bahn, MetroTram, MetroBus und Regionalzüge (inkl. FEX zum Flughafen BER) aktuelle Verspätungen und Ausfälle anzeigen.',
            'Alle Haltestellen und Fahrpläne liegen lokal auf dem Gerät — ideal für schnelle Routenplanung auch in der U-Bahn ohne Empfang.',
        ],
    },
    'germany/brandenburg': {
        title: 'ÖPNV Brandenburg — VBB Echtzeit, Potsdam, Cottbus & Regionalbahn | SPT',
        description: 'VBB-Live-Verspätungen und Offline-Fahrpläne für Brandenburg: Potsdam, Cottbus, BER, Berliner S-Bahn-Außenäste, Regionalzüge und Busse in SPT.',
        h1: 'ÖPNV in Brandenburg — VBB Echtzeit & Regionalverkehr',
        lead: 'Live-Verspätungen und Ausfälle vom VBB für Regionalzüge, S-Bahn, Potsdamer & Cottbuser Straßenbahnen sowie Busse in ganz Brandenburg.',
    },
    'germany/baden-wuerttemberg': {
        title: 'ÖPNV Baden-Württemberg — KVV Echtzeit, Stuttgart VVS, Freiburg & NVBW | SPT',
        description: 'Fahrpläne, Live-Verspätungen (KVV & DELFI) und echte NVBW-Streckenverläufe für Stuttgart, Karlsruhe, Mannheim, Freiburg, Heidelberg und ganz Baden-Württemberg.',
        h1: 'ÖPNV in Baden-Württemberg — KVV Echtzeit, VVS & bwegt',
        lead: 'Stadtbahn, S-Bahn, Tram, Bus und Regionalbahn in ganz Baden-Württemberg mit KVV-Echtzeitdaten, offiziellen NVBW-Streckenverläufen und DELFI-Prognosen.',
    },
    'germany/bavaria': {
        title: 'ÖPNV Bayern & München — MVV, VGN Nürnberg, Fahrpläne & DELFI | SPT',
        description: 'Offline-Fahrpläne, Routenplaner und DELFI-Verspätungen für München (MVV/MVG), Nürnberg (VGN), Augsburg, Regensburg, Würzburg und ganz Bayern — ohne Werbung.',
        h1: 'ÖPNV in Bayern — München, Nürnberg & Regionalverkehr',
        lead: 'U-Bahn, S-Bahn, Tram, Bus und Regionalzüge in München, Nürnberg, Augsburg und ganz Bayern mit DELFI-Prognosen und schneller Offline-Routenplanung.',
    },
    'germany/hesse': {
        title: 'ÖPNV Hessen & Frankfurt — RMV, NVV, S-Bahn & DELFI Echtzeit | SPT',
        description: 'U-Bahn, S-Bahn Rhein-Main, Tram, Bus und Regionalbahn für Frankfurt, Wiesbaden, Kassel, Darmstadt und ganz Hessen mit DELFI-Live-Prognosen.',
        h1: 'ÖPNV in Hessen — Frankfurt, RMV, NVV & DELFI',
        lead: 'Abfahrten, DELFI-Verspätungsprognosen und Offline-Fahrpläne für Frankfurt am Main, Flughafen Frankfurt, Wiesbaden, Kassel und ganz Hessen.',
    },
    'germany/hamburg': {
        title: 'ÖPNV Hamburg (HVV) — U-Bahn, S-Bahn, Bus, Fähren & DELFI | SPT',
        description: 'Fahrpläne, Routenplaner und DELFI-Verspätungen für Hamburg: HVV U-Bahn, S-Bahn, MetroBus, HADAG-Elbfähren und Regionalzüge ohne Werbung.',
        h1: 'ÖPNV in Hamburg — HVV U-Bahn, S-Bahn, Bus & Fähren',
        lead: 'Alle Hamburger U-Bahnen, S-Bahnen, MetroBusse, HADAG-Fähren und Regionalzüge mit DELFI-Prognosen und Offline-Routenplaner.',
    },
    'germany/north-rhine-westphalia': {
        title: 'ÖPNV Nordrhein-Westfalen (NRW) — VRR, VRS, Köln, Düsseldorf & Ruhrgebiet | SPT',
        description: 'Offline-Fahrpläne und DELFI-Verspätungen für Köln, Düsseldorf, Dortmund, Essen, Bonn, Münster und ganz NRW (VRR, VRS, AVV, WestfalenTarif).',
        h1: 'ÖPNV in Nordrhein-Westfalen — VRR, VRS & Regionalverkehr',
        lead: 'Stadtbahn, S-Bahn Rhein-Ruhr, Straßenbahn, Schwebebahn, Bus und RE/RB in ganz NRW mit DELFI-Prognosen und Offline-Fahrplänen.',
    },
    'austria/vienna': {
        title: 'Öffis Wien — Wiener Linien Live-Abfahrten, U-Bahn, Bim, Bus & VOR | SPT',
        description: 'Wiener Linien Echtzeit-Abfahrten für U-Bahn (U1–U6), Straßenbahn und Bus in Wien sowie VOR- und ÖBB-Fahrpläne für Niederösterreich und das Burgenland — ohne Werbung.',
        h1: 'Öffis in Wien & Region VOR — Wiener Linien Live-Abfahrten',
        lead: 'Echtzeit-Abfahrtstafeln der Wiener Linien für U-Bahn, Bim und Bus direkt beim Öffnen einer Haltestelle — plus komplette VOR- und ÖBB-Fahrpläne für Wien, Niederösterreich und Burgenland.',
        editorial: [
            '<strong>Wiener Öffis auf einen Blick.</strong> Tippen Sie auf eine Haltestelle wie Stephansplatz oder Karlsplatz, um sofort die Echtzeit-Abfahrten der Wiener Linien (U1–U6, Straßenbahnen und Stadtbusse) zu sehen.',
            'Zusätzlich umfasst das VOR-Regionalpaket ganz Niederösterreich, das Burgenland, die Badner Bahn sowie S-Bahn und ÖBB-Züge — jederzeit auch offline in der U-Bahn verfügbar.',
        ],
    },
    'austria/styria': {
        title: 'Öffis Steiermark & Graz — Verbund Linie Live-Verspätungen & Fahrplan | SPT',
        description: 'Aktuelle Verspätungen von Verbund Linie, Fahrpläne und Offline-Routenplaner für Graz Linien (Tram & Bus), RegioBus Steiermark und ÖBB-Züge.',
        h1: 'Öffentlicher Verkehr Steiermark & Graz — Verbund Linie Echtzeit',
        lead: 'Grazer Straßenbahnen und Busse, RegioBus Steiermark, S-Bahn Steiermark und ÖBB-Züge mit Live-Verspätungen von Verbund Linie.',
    },
    'austria/tyrol': {
        title: 'Öffis Tirol & Innsbruck — VVT, IVB, Zillertalbahn & ÖBB Fahrplan | SPT',
        description: 'Offline-Fahrpläne und Routenplaner für ganz Tirol: IVB Innsbruck (Tram & Bus), Stubaitalbahn, Zillertalbahn, VVT-Regiobusse und ÖBB S-Bahn Tirol.',
        h1: 'Öffentlicher Verkehr in Tirol — Innsbruck, Zillertal & VVT',
        lead: 'IVB-Straßenbahnen und Busse in Innsbruck, Zillertalbahn, VVT-Regionalbusse und ÖBB-Züge in ganz Tirol in einem kompakten Offline-Fahrplan.',
    },
    'switzerland/zurich': {
        title: 'ÖV Zürich — ZVV, VBZ Tram & Bus, S-Bahn & SBB Live-Prognosen | SPT',
        description: 'Zürcher Trams, Busse, S-Bahn Zürich, SBB-Züge und ZSG-Schiffe mit offiziellen VBZ/ZVV-Farben, Live-Prognosen (opentransportdata.swiss) und Offline-Routenplaner.',
        h1: 'ÖV in Zürich — ZVV, VBZ, S-Bahn & SBB mit Live-Prognosen',
        lead: 'Zürich HB, VBZ-Trams und Busse, S-Bahn Zürich, SBB-Züge und Zürichsee-Schiffe mit offiziellen ZVV-Linienfarben, Live-Prognosen und zusätzlichen Echtzeit-Abfahrtstafeln.',
        editorial: [
            '<strong>Zürich mit offiziellen VBZ/ZVV-Farben und Schweizer Live-Prognosen.</strong> SPT kombiniert den offiziellen Schweizer Nationalfahrplan (SBB, S-Bahn, PostAuto, ZSG) mit den Linienfarben und Strecken der Stadt Zürich (VBZ/ZVV) sowie SBB-Gleisgeometrie.',
            'Offizielle Prognosen von <strong>opentransportdata.swiss</strong> aktualisieren Verspätungen, Ausfälle und Karte; beim Öffnen einer Zürcher Haltestelle werden zusätzlich Live-Abfahrten über <strong>transport.opendata.ch</strong> geladen.',
        ],
    },
};

export function buildGermanAreaCopy(country, area) {
    const key = `${country.slug}/${area.slug}`;
    const deName = DE_AREA_NAMES[country.slug]?.[area.slug] || area.name.en;
    const deCountry = DE_COUNTRIES[country.slug]?.name || country.name.en;
    const custom = DE_AREA_CUSTOM[key] || {};
    const topCities = area.cities.en.slice(0, 3).join(', ');
    const hasLive = area.liveCapabilities.delays || area.liveCapabilities.boards || area.liveCapabilities.positions;

    const liveLabel = country.slug === 'switzerland'
        ? 'Live-Prognosen (opentransportdata.swiss)'
        : country.slug === 'germany'
            ? (area.slug === 'berlin' || area.slug === 'brandenburg' ? 'VBB & DELFI Echtzeit' : area.slug === 'baden-wuerttemberg' ? 'KVV & DELFI Echtzeit' : 'DELFI Live-Verspätungen')
            : country.slug === 'bulgaria'
                ? (area.liveCapabilities.positions ? 'Live-GPS-Karte' : 'Live-Verspätungen')
                : country.slug === 'united-kingdom'
                    ? (area.slug === 'london' ? 'TfL, BODS & National Rail Live' : area.slug === 'northern-ireland' ? 'Translink Fahrplan' : 'BODS Live-Busse & National Rail')
                    : area.slug === 'vienna'
                        ? 'Wiener Linien Live-Abfahrten'
                        : area.slug === 'styria'
                            ? 'Verbund Linie Live-Verspätungen'
                            : 'Offline-Fahrplan & ÖBB-Züge';

    const liveSummary = custom.liveSummary || (country.slug === 'switzerland'
        ? `Offizielle Schweizer Echtzeitprognosen (opentransportdata.swiss) aktualisieren Abfahrten, Ausfälle, Routenplanung und geschätzte Positionen im gesamten Kanton ${deName}. Durchgehende Züge und Busse über die Kantonsgrenzen hinaus sind vollständig enthalten.`
        : country.slug === 'germany'
            ? `Aktuelle DELFI-Verspätungsprognosen${area.slug === 'berlin' || area.slug === 'brandenburg' ? ' sowie direkte VBB-Echtzeitdaten' : area.slug === 'baden-wuerttemberg' ? ' sowie direkte KVV-Echtzeitdaten' : ''} aktualisieren Abfahrtstafeln und geschätzte Fahrzeugpositionen in ${deName}. Strecken folgen echten Straßen- und Gleisverläufen aus OpenStreetMap${area.slug === 'baden-wuerttemberg' ? ' und NVBW' : ''}.`
            : country.slug === 'bulgaria'
                ? (area.slug === 'sofia'
                    ? 'Live-GPS-Positionen für Busse, Straßenbahnen und O-Busse, Echtzeit-Verspätungen und offizielle Meldungen von Sofia Traffic. Die Metro folgt dem offiziellen Fahrplan.'
                    : area.liveCapabilities.positions
                        ? `Live-GPS-Fahrzeugpositionen auf der Karte und aktuelle Abfahrten in ${deName} über Bulgariens National Access Point (sipbg.gov.bg).`
                        : `Aktuelle Live-Verspätungen aktualisieren Abfahrten und geschätzte Positionen in ${deName}.`)
                : country.slug === 'united-kingdom'
                    ? (area.slug === 'london'
                        ? 'Live-Buspositionen (BODS) mit OpenStreetMap-Routen, TfL-Live-Tafeln für Tube, DLR, Overground, Elizabeth line, Trams und Busse, Tube-Verspätungen, National-Rail-Gleisnummern und TfL-Linienmeldungen.'
                        : area.slug === 'northern-ireland'
                            ? 'Offizielle Translink-Fahrpläne für Busse, Glider und NI Railways in Nordirland — komplett offline verfügbar.'
                            : `Live-Buspositionen (BODS) auf der Karte sowie Live-Abfahrtstafeln mit Gleisnummern an allen National-Rail-Bahnhöfen in ${deName}.`)
                    : area.slug === 'vienna'
                        ? 'Beim Öffnen einer Wiener Haltestelle lädt SPT Live-Abfahrten der Wiener Linien (U-Bahn, Straßenbahn, Bus). Niederösterreich, Burgenland, ÖBB-Züge und die Karte nutzen den offiziellen VOR-Fahrplan.'
                        : area.slug === 'styria'
                            ? 'Live-Verspätungen von Verbund Linie aktualisieren Abfahrten und geschätzte Fahrzeugpositionen in Graz und der gesamten Steiermark.'
                            : `Abfahrten, Offline-Routenplanung und geschätzte Positionen auf der Karte basieren auf dem offiziellen regionalen Fahrplan der Mobilitätsverbünde Österreich inklusive ÖBB-Züge für ${deName}.`);

    const title = custom.title || `ÖPNV ${deName} (${deCountry}) — ${hasLive ? 'Live-Abfahrten & Fahrpläne' : 'Offline-Fahrpläne & Routen'} | SPT`;
    const description = custom.description || `Öffentlicher Verkehr in ${deName}, ${deCountry} (${topCities}): ${liveLabel}, Haltestellen in der Nähe und Offline-Routenplaner in SPT ohne Werbung.`;
    const h1 = custom.h1 || `Öffentlicher Verkehr in ${deName} — ${liveLabel}`;
    const lead = custom.lead || `Bus, Bahn, Tram und Regionalverkehr in ${deName} (${topCities}) mit offiziellen Fahrplänen von ${area.operators.en} — schnell, privat und werbefrei.`;
    const editorial = custom.editorial || [
        `<strong>Kompletter Nahverkehr für ${deName} (${deCountry}) in einem Download.</strong> Wählen Sie in SPT einfach ${deCountry} → ${deName}, um alle Haltestellen, Linien und Umsteigeverbindungen für ${area.cities.en.join(', ')} lokal und offline verfügbar zu haben.`,
        liveSummary,
    ];

    const faqs = [
        {
            q: `Welche Verkehrsmittel sind in ${deName} abgedeckt?`,
            a: `SPT deckt Busse, Bahnen und Nahverkehr in ${area.cities.en.join(', ')} auf Basis der offiziellen Fahrpläne von ${area.operators.en} ab.`,
        },
        {
            q: `Gibt es Live-Daten für ${deName}?`,
            a: liveSummary,
        },
        {
            q: `Funktioniert SPT in ${deName} auch offline?`,
            a: `Ja. Sobald der Fahrplan für ${deName} heruntergeladen ist, funktionieren Haltestellensuche, Fahrpläne und Routenplanung auch ohne Internetverbindung.`,
        },
    ];

    const badges = hasLive
        ? [liveLabel, 'Offline-Routenplaner', 'Ohne Werbung']
        : ['Offline-Fahrpläne', 'ÖBB-Züge enthalten', 'Ohne Werbung'];

    return {
        deName,
        deCountry,
        title,
        description,
        h1,
        lead,
        liveSummary,
        badges,
        editorial,
        faqs,
    };
}
