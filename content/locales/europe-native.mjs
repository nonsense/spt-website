// Native local-language SEO landing page content for non-DACHL European markets
// (FR: Switzerland & Luxembourg; IT: Ticino; NO: Norway; FI: Finland; ET: Estonia; DA: Denmark; SV: Sweden; NL: Netherlands; LT: Lithuania)

export const NATIVE_COUNTRIES = {
    nl: {
        netherlands: {
            countryName: 'Nederland',
            countLabel: 'Heel Nederland',
            title: 'Openbaar vervoer Nederland — Live kaart voor NS, GVB, RET & HTM | SPT',
            description: 'Volg bussen, trams, metro’s, IJ-veren en NS-treinen live op de kaart in heel Nederland via OVapi: actuele vertrektijden, vertragingen, meldingen en offline reisplanner.',
            h1: 'Openbaar vervoer in Nederland — live kaart, vertrektijden & reisplanner',
            lead: 'Eén download voor heel Nederland: live voertuigposities, actuele vertragingen en reisinformatie via OVapi voor NS, GVB (Amsterdam), RET (Rotterdam), HTM (Den Haag), U-OV (Utrecht) en streekvervoer — zonder reclame.',
            badges: ['Live GPS heel Nederland', 'Actuele vertragingen', 'Storingen & meldingen'],
            modes: 'NS Intercity- en Sprintertreinen, regionale treinen, metro (Amsterdam & Rotterdam), trams (Amsterdam, Rotterdam, Den Haag, Utrecht), stads- & R-net-bussen en veerponten',
            operators: 'OVapi nationale open OV-data — NS, GVB, RET, HTM, U-OV, Arriva, Connexxion, Keolis, Qbuzz, EBS, Transdev en Waterbus',
            cities: ['Amsterdam (GVB)', 'Rotterdam (RET)', 'Den Haag (HTM)', 'Utrecht (U-OV)', 'Eindhoven', 'Groningen', 'Maastricht', 'Schiphol & NS-treinen'],
            liveSummary: 'Landelijke OVapi GTFS-Realtime feeds tonen actuele GPS-posities op de kaart, passen vertrektijden en overstappen aan bij vertragingen of uitval en tonen actuele meldingen in heel Nederland.',
            dataSourcesSummary: 'Nationale Nederlandse GTFS-dienstregeling en live GTFS-Realtime feeds (posities, vertragingen en meldingen) via OVapi (gtfs.ovapi.nl, CC0 1.0).',
            editorial: [
                '<strong>Het hele Nederlandse OV live op één snelle kaart.</strong> Via de landelijke OVapi-dataset combineert één download alle NS-treinen, Amsterdamse GVB-trams, metro’s en IJ-veren, Rotterdamse RET-lijnen, HTM in Den Haag, U-OV in Utrecht en alle streekvervoerders.',
                'Live voertuiglocaties vervangen automatisch de dienstregelingsschatting op de kaart, terwijl actuele vertragingen, uitval en meldingen je vertrektijden en reisadvies direct bijwerken — helemaal zonder reclame of account.',
            ],
            faqs: [
                {
                    q: 'Toont SPT live bussen, trams, metro’s en NS-treinen in heel Nederland?',
                    a: 'Ja. SPT gebruikt de landelijke OVapi GTFS-Realtime feeds voor live GPS-posities, actuele vertragingen en meldingen bij GVB, RET, HTM, U-OV, NS en regionale vervoerders.',
                },
                {
                    q: 'Werkt de dienstregeling en reisplanner ook offline?',
                    a: 'Ja. Na één download van het Nederland-pakket werken haltezoekfunctie, dienstregelingen en reisplanning ook zonder mobiele data.',
                },
                {
                    q: 'In welke taal is de app beschikbaar?',
                    a: 'Alle haltenamen, lijnnummers, bestemmingen en meldingen komen direct in het Nederlands uit OVapi. De app-menu’s zelf zijn in het Engels en Bulgaars.',
                },
            ],
        },
    },
    lt: {
        lithuania: {
            countryName: 'Lietuva',
            countLabel: 'Visa Lietuva',
            title: 'Viešasis transportas Lietuvoje — Vilnius, Kaunas, Klaipėda gyvai | SPT',
            description: 'Sekite Vilniaus, Kauno ir Klaipėdos autobusus bei troleibusus gyvai žemėlapyje, tikrinkite vėlavimus, pranešimus ir planuokite LTG Link traukinių maršrutus be reklamų.',
            h1: 'Viešasis transportas Lietuvoje — gyvas žemėlapis ir tvarkaraščiai',
            lead: 'Vienas atsisiuntimas visai Lietuvai: autobusų ir troleibusų GPS pozicijos gyvai Vilniuje (JUDU), Kaune ir Klaipėdoje, realaus laiko vėlavimai, pranešimai bei LTG Link traukinių ir tarpmiestinių autobusų tvarkaraščiai.',
            badges: ['Transportas gyvai (GPS)', 'Realaus laiko vėlavimai', 'Pranešimai apie pokyčius'],
            modes: 'Vilniaus ir Kauno troleibusai, greitieji autobusai (1G–6G), miesto ir tarpmiestiniai autobusai, LTG Link keleiviniai traukiniai bei Klaipėdos keltai',
            operators: 'VisiMaršrutai.lt (LTSA) — JUDU / Vilniaus viešasis transportas, Kauno autobusai, Klaipėdos keleivinis transportas, LTG Link, Šiaulių, Panevėžio ir regioniniai vežėjai',
            cities: ['Vilnius (JUDU / VVT)', 'Kaunas', 'Klaipėda', 'Šiauliai', 'Panevėžys', 'Alytus', 'Trakai', 'LTG Link traukiniai'],
            liveSummary: 'Nacionaliniai VisiMaršrutai.lt GTFS-Realtime srautai rodo gyvas transporto priemonių GPS pozicijas žemėlapyje, realaus laiko vėlavimus stotelėse ir pranešimus apie eismo pokyčius.',
            dataSourcesSummary: 'Oficialūs Lietuvos nacionaliniai GTFS tvarkaraščiai ir GTFS-Realtime duomenys gyvai iš VisiMaršrutai.lt (Lietuvos transporto saugos administracija).',
            editorial: [
                '<strong>Visos Lietuvos viešasis transportas vienoje greitoje programėlėje be reklamų.</strong> Naudodama oficialius VisiMaršrutai.lt duomenis, SPT sujungia Vilniaus greituosius autobusus (1G–6G), troleibusus ir miesto maršrutus su Kaunu, Klaipėda, Šiauliais, Panevėžiu, tarpmiestiniais autobusais ir LTG Link traukiniais.',
                'Gyvos GPS pozicijos, vėlavimai ir pranešimai atnaujina žemėlapį bei stotelių švieslentes realiu laiku, o atsisiųsti tvarkaraščiai ir maršrutų planavimas veikia net ir be mobiliojo interneto.',
            ],
            faqs: [
                {
                    q: 'Ar SPT rodo Vilniaus, Kauno ir Klaipėdos transportą gyvai žemėlapyje?',
                    a: 'Taip. SPT naudoja nacionalinius VisiMaršrutai.lt GTFS-Realtime duomenis, todėl žemėlapyje matysite gyvas autobusų ir troleibusų GPS pozicijas, vėlavimus ir eismo pranešimus.',
                },
                {
                    q: 'Ar įtraukti LTG Link traukiniai ir maršrutai į Vilniaus oro uostą?',
                    a: 'Taip. Į Lietuvos paketą įtraukti LTG Link traukiniai (Vilnius–Kaunas, Vilnius–Klaipėda, Vilnius–Trakai ir kt.) bei autobusų maršrutai į Vilniaus oro uostą.',
                },
                {
                    q: 'Kokia kalba veikia programėlė?',
                    a: 'Visi stotelių pavadinimai, maršrutai ir pranešimai rodomi lietuvių kalba iš oficialių VisiMaršrutai.lt duomenų. Programėlės meniu yra anglų ir bulgarų kalbomis.',
                },
            ],
        },
    },
    no: {
        norway: {
            countryName: 'Norge',
            countLabel: 'Hele landet',
            title: 'Kollektivtransport Norge — Sanntidskart for Oslo, Vy, AtB og Entur | SPT',
            description: 'Følg buss, T-bane, trikk, tog og ferge i sanntid over hele Norge med Entur-data: Oslo (Ruter), Vy-tog, Trondheim (AtB), Bergen (Skyss) og Stavanger. Reklamefri app.',
            h1: 'Kollektivtransport i Norge — sanntidskart, avganger og reiseplanlegger',
            lead: 'Én nedlasting for hele Norge: sanntidsposisjoner og forsinkelsesprognoser fra Entur for Oslo (Ruter), Vy-tog, Trondheim (AtB), Bergen (Skyss), Stavanger (Kolumbus) og ferger — helt uten reklame.',
            badges: ['Sanntidsposisjoner (Entur)', 'Forsinkelser i hele Norge', 'Buss · T-bane · Tog · Ferge'],
            modes: 'Buss, T-bane i Oslo, trikk og bybane (Oslo, Bergen, Trondheim), Vy- og regiontog samt kyst- og fjordferger',
            operators: 'Entur nasjonalt rutetilbud og sanntid — Ruter, Vy, Flytoget, AtB, Skyss, Kolumbus, Brakar, Troms fylkestrafikk m.fl.',
            cities: ['Oslo (Ruter)', 'Bergen (Skyss)', 'Trondheim (AtB)', 'Stavanger (Kolumbus)', 'Tromsø', 'Kristiansand', 'Drammen', 'Vy og SJ Nord'],
            liveSummary: 'Sanntidsposisjoner og forsinkelsesprognoser fra Entur Realtime (NLOD 2.0) oppdaterer både kartet, avgangstavlene og reiseplanleggeren over hele Norge der operatørene sender sanntidsdata.',
            dataSourcesSummary: 'Offisielle nasjonale rutedata og sanntidsstrømmer fra Entur (NLOD 2.0, developer.entur.no).',
            editorial: [
                '<strong>Norge har noe av den beste sanntidsdekningen i SPT.</strong> Med én landsdekkende nedlasting fra Entur får du full oversikt over Ruter i Oslo og Akershus, Vy- og Flytoget-avganger, AtB i Trøndelag, Skyss i Vestland, Kolumbus i Rogaland og hurtigbåter og ferger langs kysten.',
                'Når et kjøretøy sender sanntidsposisjon, erstatter det ruteplan-estimatet direkte på kartet. Samtidig justerer Entur-prognosene avgangstider og innstillinger på holdeplasser og i reiseplanleggeren.',
            ],
            faqs: [
                {
                    q: 'Viser SPT sanntid for Oslo (Ruter), Trondheim (AtB) og Bergen (Skyss)?',
                    a: 'Ja. SPT mottar sanntidsposisjoner og forsinkelsesprognoser fra Entur for alle norske operatører som publiserer sanntid — inkludert Ruter, Vy, AtB, Skyss og Kolumbus.',
                },
                {
                    q: 'Fungerer ruteplanleggeren i Norge uten mobildata?',
                    a: 'Ja. Hele den nasjonale ruteplanen lagres lokalt på mobilen slik at holdeplassøk, rutetabeller og reiseplanlegging fungerer også offline.',
                },
                {
                    q: 'Hvilket språk er appen på?',
                    a: 'Alle holdeplassnavn, linjenumre og destinasjoner vises på norsk fra Entur. App-menyene er foreløpig på engelsk og bulgarsk.',
                },
            ],
        },
    },
    fi: {
        finland: {
            countryName: 'Suomi',
            countLabel: 'Koko maa',
            title: 'Julkinen liikenne Suomi — Helsinki HSL, VR-junat ja Föli kartalla | SPT',
            description: 'Seuraa Helsingin HSL-liikennettä, VR-junia ja Turun Föli-busseja livenä kartalla. Reaaliaikaiset lähdöt, aikataulut ja reittiopas koko Suomeen ilman mainoksia.',
            h1: 'Julkinen liikenne Suomessa — HSL, VR-junat ja Föli livenä kartalla',
            lead: 'Yksi lataus koko Suomeen: reaaliaikainen sijainti ja viive-ennusteet Helsingin seudulle (HSL), VR:n kauko- ja lähijunille sekä Turun Föli-busseille — nopeasti ja ilman mainoksia.',
            badges: ['Helsinki HSL live-sijainti & viiveet', 'VR-junat livenä kartalla', 'Turku Föli live-bussit'],
            modes: 'Helsingin metro, raitiovaunut, bussit, lähijunat ja Suomenlinnan lautta, VR:n junat sekä alueelliset bussit',
            operators: 'HSL, VR / Fintraffic Digitraffic, Föli (Turku) sekä Fintrafficin kansalliset liikennöitsijät',
            cities: ['Helsinki, Espoo ja Vantaa (HSL)', 'Turku (Föli)', 'Tampere', 'Oulu', 'Jyväskylä', 'Kuopio', 'Lahti', 'VR-junaverkko'],
            liveSummary: 'Reaaliaikainen ajoneuvoseuranta näkyy kartalla Helsingissä (HSL), VR:n junissa koko Suomessa ja Turussa (Föli). HSL:n ja VR:n reaaliaikaiset myöhästymiset ja peruutukset päivittävät pysäkkiaikataulut ja reittihaun.',
            dataSourcesSummary: 'Fintrafficin kansallinen GTFS-aikataulu (CC BY 4.0) yhdistettynä VR / Digitraffic -juna-aikatauluihin ja reaaliaikaiseen dataan (CC BY 4.0), HSL:n live-syötteisiin ja Turun Fölin SIRI-tietoihin.',
            editorial: [
                '<strong>Helsingin HSL ja VR-junat yhdessä nopeassa kartassa.</strong> SPT yhdistää Fintrafficin valtakunnallisen joukkoliikennedatan ja VR / Digitrafficin rautatiedatan, joten voit suunnitella matkan vaivattomasti raitiovaunusta tai metrosta suoraan kaukojunaan Turkuun, Tampereelle tai Ouluun.',
                'Kartalla näet HSL:n, VR:n ja Fölin ajoneuvojen todellisen sijainnin, ja koko Suomen aikataulut toimivat offline-tilassa ilman mainoksia tai kirjautumista.',
            ],
            faqs: [
                {
                    q: 'Mitkä liikennevälineet näkyvät Suomessa livenä kartalla?',
                    a: 'Helsingin seudun HSL-bussit, raitiovaunut, metro ja lähijunat, VR:n matkustajajunat koko maassa sekä Turun Föli-bussit näkyvät reaaliaikaisina kartalla.',
                },
                {
                    q: 'Näkyvätkö HSL:n ja VR:n myöhästymiset ja peruutukset?',
                    a: 'Kyllä. Sekä HSL:n että VR Digitrafficin reaaliaikaiset poikkeamat päivittävät pysäkkien lähtöajat ja reittioppaan.',
                },
                {
                    q: 'Millä kielellä sovellus toimii?',
                    a: 'Pysäkkien nimet, linjat ja aikataulut tulevat suoraan suomalaisista virallisista lähteistä. Sovelluksen valikot ovat englanniksi ja bulgariaksi.',
                },
            ],
        },
    },
    et: {
        estonia: {
            countryName: 'Eesti',
            countLabel: 'Üle Eesti',
            title: 'Ühistransport Eesti — Tallinna reaalajas kaart ja Elron rongid | SPT',
            description: 'Jälgi Tallinna busse, tramme ja trolle ning Elroni ronge reaalajas kaardil. Tallinna peatuste live-väljumised, Tartu bussid, maakonnaliinid ja praamid ühes äpis.',
            h1: 'Ühistransport Eestis — Tallinna reaalajas kaart ja Elroni rongid',
            lead: 'Tallinna ühistransport ja Elroni rongid reaalajas kaardil, live-väljumistablood Tallinna peatustes ning Tartu, maakonnaliinide ja praamide sõiduplaanid ilma reklaamideta.',
            badges: ['Tallinn reaalajas kaart', 'Tallinna peatuste live-tablood', 'Elroni rongid reaalajas'],
            modes: 'Tallinna bussid, trammid ja trollid, Elroni reisirongid, Tartu ja maakonnaliinide bussid ning saarte praamid',
            operators: 'Tallinna Linnatransport (TLT), Elron, Tartu linnaliinid, maakonnaliinid ja parvlaevad (Ühistranspordiregister)',
            cities: ['Tallinn', 'Tartu', 'Pärnu', 'Narva', 'Viljandi', 'Rakvere', 'Saaremaa ja Hiiumaa praamid'],
            liveSummary: 'Tallinna busside, trammide ja trollide ning Elroni rongide reaalajas asukohad kuvatakse otse kaardil. Tallinna peatuse avamisel laaditakse reaalajas saabumisajad; ülejäänud Eesti liinid järgivad ametlikku sõiduplaani.',
            dataSourcesSummary: 'Ühtne Eesti Ühistranspordiregistri sõiduplaan, Tallinna ühistranspordi reaalajas asukohad ja väljumistablood ning Elroni rongide live-positsioonid.',
            editorial: [
                '<strong>Kogu Eesti ühistransport ühes kiires ja reklaamivabas rakenduses.</strong> Tallinnas näed kõiki busse, tramme ja trolle reaalajas kaardil ning iga peatuse (nt Vabaduse väljak) juures ilmuvad reaalajas saabumisajad.',
                'Väljaspool pealinna näitab SPT <strong>Elroni reisirongide</strong> reaalajas asukohta üle kogu Eesti ning sisaldab Tartu linnaliine, maakonnaliine ja saarte praame ka võrguühenduseta kasutamiseks.',
            ],
            faqs: [
                {
                    q: 'Kas SPT näitab Tallinna ühistransporti ja Elroni ronge reaalajas?',
                    a: 'Jah. Nii Tallinna bussid, trammid ja trollid kui ka Elroni rongid ilmuvad kaardil oma reaalajas asukohas ning Tallinna peatustes kuvatakse live-väljumised.',
                },
                {
                    q: 'Kas Tartu bussid ja praamid on samuti sees?',
                    a: 'Jah. Tartu linnaliinid, maakonnaliinid ja praamiühendused on osa Eesti ühtsest sõiduplaanipaketist.',
                },
            ],
        },
    },
    da: {
        denmark: {
            countryName: 'Danmark',
            countLabel: 'Hele landet',
            title: 'Offentlig transport Danmark — Rejseplanen, Københavns Metro og DSB | SPT',
            description: 'Offline køreplaner og rejseplanlægger for hele Danmark baseret på Rejseplanen: Københavns Metro, S-tog, DSB-tog, busser, letbane og færger uden reklamer.',
            h1: 'Offentlig transport i Danmark — Rejseplanen køreplaner og ruter',
            lead: 'Planlæg rejser med bus, tog, Københavns Metro, S-tog, letbane og færger i hele Danmark med officielle Rejseplanen-køreplaner gemt lokalt på din telefon.',
            badges: ['Rejseplanen hele Danmark', 'Metro · S-tog · DSB · Bus · Færge', 'Offline rejseplanlægning'],
            modes: 'Københavns Metro, S-tog, DSB- og regionaltog, Aarhus og Odense Letbane, by- og regionalbusser samt færger',
            operators: 'Rejseplanen / Rejsekort & Rejseplan A/S — DSB, Metroselskabet, Movia, Midttrafik, FynBus, NT, Sydtrafik',
            cities: ['København', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg', 'Roskilde', 'Københavns Lufthavn (CPH)'],
            liveSummary: 'Afgangstider, rejseplanlægning og estimerede positioner på kortet følger den officielle køreplan fra Rejseplanen (CC BY 4.0) og fungerer hurtigt offline.',
            dataSourcesSummary: 'Officiel national GTFS-køreplan fra Rejseplanen / Rejsekort & Rejseplan A/S (CC BY 4.0).',
            editorial: [
                '<strong>Én samlet offline køreplan for hele Danmark.</strong> SPT henter de officielle køreplaner fra Rejseplanen, så du kan finde nærmeste stoppested, tjekke afgange og planlægge skift mellem metro, S-tog, regionaltog, bus og færge uden reklamer eller sporing.',
            ],
            faqs: [
                {
                    q: 'Dækker SPT Københavns Metro, S-tog og DSB?',
                    a: 'Ja. Københavns Metro, S-tog, DSB-tog, Movia, Midttrafik, FynBus, letbaner og færger er inkluderet i én samlet Danmark-pakke fra Rejseplanen.',
                },
            ],
        },
    },
    sv: {
        sweden: {
            countryName: 'Sverige',
            countLabel: 'Hela landet',
            title: 'Kollektivtrafik Sverige — Stockholm SL, Västtrafik, Skånetrafiken & SJ | SPT',
            description: 'Offline tidtabeller och reseplanerare för hela Sverige från Samtrafiken: Stockholms tunnelbana och SL, Göteborg Västtrafik, Malmö Skånetrafiken, SJ-tåg och färjor.',
            h1: 'Kollektivtrafik i Sverige — tidtabeller och reseplanerare för hela landet',
            lead: 'En nedladdning för hela Sverige: Stockholms tunnelbana, pendeltåg, spårvagnar i Göteborg, Skånetrafiken, SJ-tåg, bussar och skärgårdsbåtar — snabbt, privat och helt reklamfritt.',
            badges: ['Samtrafiken hela Sverige', 'Tunnelbana · Tåg · Buss · Båt', 'Offline reseplanering'],
            modes: 'Stockholms tunnelbana, pendeltåg, spårvagnar (Stockholm, Göteborg, Norrköping, Lund), SJ- och regionaltåg, bussar och färjor',
            operators: 'Samtrafiken / Trafiklab (GTFS Sverige 2) — SL, Västtrafik, Skånetrafiken, UL, SJ och regionala trafikbolag',
            cities: ['Stockholm (SL)', 'Göteborg (Västtrafik)', 'Malmö (Skånetrafiken)', 'Uppsala', 'Linköping', 'Umeå'],
            liveSummary: 'Avgångar, reseplanering och beräknade fordonspositioner på kartan baseras på den officiella rikstäckande tidtabellen från Samtrafiken / Trafiklab (CC0 1.0).',
            dataSourcesSummary: 'Officiell nationell tidtabell (GTFS Sverige 2) från Samtrafiken / Trafiklab (CC0 1.0).',
            editorial: [
                '<strong>Hela Sveriges kollektivtrafik i en offline-tidtabell.</strong> Med data från Samtrafiken kan du söka hållplatser, se avgångar och planera resor genom Stockholm, Göteborg, Malmö och övriga landet utan reklam eller konto.',
            ],
            faqs: [
                {
                    q: 'Ingår SL i Stockholm, Västtrafik och Skånetrafiken?',
                    a: 'Ja. Alla trafikbolag och tåglinjer som ingår i Samtrafikens GTFS Sverige 2-databas finns med i Sverige-paketet.',
                },
            ],
        },
    },
    fr: {
        luxembourg: {
            countryName: 'Luxembourg',
            countLabel: 'Tout le pays',
            title: 'Transports publics Luxembourg — Horaires Luxtram, CFL, AVL & RGTR | SPT',
            description: 'Horaires hors ligne et itinéraires pour tous les transports publics gratuits au Luxembourg : Luxtram, trains CFL, bus AVL et RGTR. Application gratuite sans publicité.',
            h1: 'Transports publics au Luxembourg — horaires et itinéraires',
            lead: 'Un seul téléchargement pour tout le Luxembourg : tramway Luxtram, trains CFL, bus de la Ville de Luxembourg (AVL) et réseau RGTR — rapide, privé et utilisable hors ligne.',
            badges: ['Horaires hors ligne', 'Luxtram · CFL · AVL · RGTR', 'Itinéraires multimodaux'],
            modes: 'Tramway Luxtram, trains régionaux et transfrontaliers CFL, bus urbains AVL et bus régionaux RGTR/TICE',
            operators: 'Mobiliteit.lu, Luxtram, CFL, AVL, RGTR, TICE (données ouvertes data.public.lu)',
            cities: ['Luxembourg-Ville', 'Kirchberg', 'Esch-sur-Alzette', 'Differdange', 'Ettelbruck', 'Aéroport de Luxembourg (Findel)'],
            liveSummary: 'Les départs, la planification d’itinéraires et les positions estimées sur la carte reposent sur les horaires officiels nationaux publiés sur data.public.lu (CC0).',
            dataSourcesSummary: 'Jeu de données GTFS officiel publié sur le Portail Open Data du Luxembourg (data.public.lu, CC0).',
            editorial: [
                '<strong>Tous les transports publics gratuits du Luxembourg dans votre poche.</strong> Un téléchargement léger rassemble le tramway Luxtram, les trains CFL et tous les bus AVL, RGTR et TICE pour consulter les arrêts proches et planifier vos trajets même sans connexion.',
            ],
            faqs: [
                {
                    q: 'Luxtram et les trains CFL sont-ils inclus ?',
                    a: 'Oui. Le tramway Luxtram, les trains CFL, les bus AVL, RGTR et TICE sont tous inclus dans un seul pack national.',
                },
            ],
        },
        switzerland: {
            countryName: 'Suisse',
            countLabel: '26 cantons',
            title: 'Transports publics Suisse — Horaires CFF, TPG, tl & prévisions temps réel | SPT',
            description: 'Prévisions en temps réel officielles (opentransportdata.swiss), horaires hors ligne et itinéraires pour les 26 cantons suisses : trains CFF, trams, bus CarPostal et bateaux.',
            h1: 'Transports publics en Suisse — les 26 cantons en temps réel',
            lead: 'Téléchargez le canton de votre choix (Genève, Vaud, Fribourg, Valais, Neuchâtel, Jura, Berne, Zurich…) avec les trajets complets CFF, trams, bus et bateaux et les prévisions officielles en temps réel.',
            badges: ['Prévisions temps réel (26 cantons)', 'CFF · TPG · tl · CarPostal', 'Horaires hors ligne'],
            liveSummary: 'Les prévisions officielles de retards et suppressions d’opentransportdata.swiss actualisent les tableaux de départ, la recherche d’itinéraires et la position estimée des véhicules dans les 26 cantons.',
            dataSourcesSummary: 'Horaire national suisse GTFS et flux temps réel officiels d’opentransportdata.swiss.',
            editorial: [
                '<strong>Conçu pour l’horaire cadencé suisse.</strong> Chaque pack cantonal conserve les trajets complets des trains CFF, bus CarPostal, trams, métros et bateaux qui s’arrêtent dans le canton — y compris au-delà des frontières cantonales.',
                'Les prévisions temps réel d’<strong>opentransportdata.swiss</strong> couvrent tous les cantons suisses, sans publicité ni suivi.',
            ],
            faqs: [
                {
                    q: 'Les 26 cantons suisses disposent-ils des retards en temps réel ?',
                    a: 'Oui. SPT utilise les prévisions officielles d’opentransportdata.swiss pour mettre à jour les départs, les itinéraires et la carte dans chaque canton.',
                },
                {
                    q: 'Puis-je planifier mes trajets hors ligne en Suisse ?',
                    a: 'Oui. Une fois votre canton téléchargé, les arrêts, horaires et correspondances fonctionnent hors ligne.',
                },
            ],
        },
    },
};

export const NATIVE_AREAS = {
    fr: {
        switzerland: {
            geneva: {
                name: 'Genève',
                title: 'Transports publics Genève (TPG, Léman Express, CFF) — Horaires temps réel | SPT',
                description: 'Trams et bus TPG à Genève, Léman Express, trains CFF et Mouettes Genevoises avec prévisions suisses en temps réel et horaires hors ligne dans SPT.',
                h1: 'Transports publics à Genève — TPG, Léman Express et CFF',
                lead: 'Consultez les départs et retards en temps réel des trams et bus TPG, du Léman Express, des trains CFF et des Mouettes Genevoises dans une application rapide et sans publicité.',
                cities: ['Genève', 'Aéroport de Genève', 'Carouge', 'Vernier', 'Meyrin', 'Liaisons Annemasse'],
                operators: 'TPG (Transports publics genevois), Léman Express, CFF/SBB, Mouettes Genevoises',
                modes: 'Trams, trolleybus et bus TPG, RER Léman Express, trains CFF et navettes lacustres',
                liveSummary: 'Les prévisions officielles d’opentransportdata.swiss actualisent en temps réel les départs, retards et suppressions pour Genève, les trains CFF et le Léman Express.',
            },
            vaud: {
                name: 'Vaud',
                title: 'Transports publics Vaud & Lausanne (tl, Métro M1/M2, CFF) | SPT',
                description: 'Métro M1/M2 et bus tl à Lausanne, RER Vaud, trains CFF et bateaux CGN sur le Léman avec prévisions suisses en temps réel et horaires hors ligne.',
                h1: 'Transports publics dans le canton de Vaud — Lausanne, tl et CFF',
                lead: 'Métro M1 et M2 de Lausanne, bus tl, RER Vaud, trains CFF et bateaux CGN avec prévisions de retards en temps réel et planification hors ligne.',
                cities: ['Lausanne', 'Montreux', 'Vevey', 'Yverdon-les-Bains', 'Nyon', 'Morges'],
                operators: 'tl (Transports publics lausannois), Mobilis, LEB, MBC, CFF/SBB, CGN',
                modes: 'Métro de Lausanne (M1 & M2), trolleybus, bus, RER Vaud, trains CFF et bateaux du Léman',
                liveSummary: 'Les prévisions officielles d’opentransportdata.swiss mettent à jour les départs, retards et la carte pour tout le canton de Vaud.',
            },
            fribourg: {
                name: 'Fribourg',
                title: 'Transports publics Fribourg (TPF, Frimobil, CFF) — Horaires temps réel | SPT',
                description: 'Trolleybus et bus TPF, RER Fribourg, trains CFF et BLS dans le canton de Fribourg avec prévisions suisses en temps réel et horaires hors ligne.',
                h1: 'Transports publics à Fribourg — TPF, Frimobil et CFF',
                lead: 'Horaires hors ligne et prévisions temps réel pour les bus TPF, le RER Fribourg et les trains CFF/BLS à Fribourg, Bulle et Morat.',
                cities: ['Fribourg', 'Bulle', 'Morat', 'Villars-sur-Glâne', 'Romont'],
                operators: 'TPF (Transports publics fribourgeois), Frimobil, CFF/SBB, BLS',
                modes: 'Trolleybus, bus régionaux TPF, RER Fribourg et trains CFF/BLS',
                liveSummary: 'Les prévisions officielles d’opentransportdata.swiss actualisent les retards et départs dans tout le canton de Fribourg.',
            },
            neuchatel: {
                name: 'Neuchâtel',
                title: 'Transports publics Neuchâtel (transN, Onde Verte, CFF) | SPT',
                description: 'Trolleybus transN, tram Littorail, funiculaires et trains CFF dans le canton de Neuchâtel avec prévisions temps réel et horaires hors ligne.',
                h1: 'Transports publics à Neuchâtel — transN, Littorail et CFF',
                lead: 'Consultez les horaires et retards en temps réel de transN, du Littorail et des trains CFF à Neuchâtel, La Chaux-de-Fonds et Le Locle.',
                cities: ['Neuchâtel', 'La Chaux-de-Fonds', 'Le Locle', 'Boudry'],
                operators: 'transN, Onde Verte, CFF/SBB, BLS, bateaux LNM',
                modes: 'Trolleybus, tramway Littorail, funiculaires, bus et trains CFF/transN',
                liveSummary: 'Les prévisions temps réel d’opentransportdata.swiss actualisent les départs et retards dans le canton de Neuchâtel.',
            },
            valais: {
                name: 'Valais',
                title: 'Transports publics Valais (RegionAlps, CFF, CarPostal, MGB) | SPT',
                description: 'Trains RegionAlps, CFF et Matterhorn Gotthard Bahn (Zermatt), CarPostal et bus urbains en Valais avec prévisions temps réel et horaires hors ligne.',
                h1: 'Transports publics en Valais — Sion, Brig, Zermatt et CarPostal',
                lead: 'Trains de la vallée du Rhône, lignes alpines vers Zermatt, bus CarPostal et réseaux urbains du Valais avec prévisions suisses en temps réel.',
                cities: ['Sion', 'Brig', 'Viège (Visp)', 'Zermatt', 'Martigny', 'Sierre', 'Monthey'],
                operators: 'RegionAlps, MGB (Matterhorn Gotthard Bahn), TMR, CFF/SBB, BLS, CarPostal',
                modes: 'Trains RegionAlps et CFF, chemins de fer de montagne et bus CarPostal',
                liveSummary: 'Les prévisions officielles d’opentransportdata.swiss actualisent les horaires de départ et retards dans tout le Valais.',
            },
            jura: {
                name: 'Jura',
                title: 'Transports publics Jura (CJ, Vagabond, CFF, CarPostal) | SPT',
                description: 'Chemins de fer du Jura (CJ), trains CFF et bus CarPostal à Delémont, Porrentruy et Saignelégier avec prévisions temps réel et horaires hors ligne.',
                h1: 'Transports publics dans le Jura — CJ, CFF et CarPostal',
                lead: 'Horaires hors ligne et prévisions de retards en temps réel pour les Chemins de fer du Jura, les trains CFF et CarPostal.',
                cities: ['Delémont', 'Porrentruy', 'Saignelégier', 'Bassecourt'],
                operators: 'Chemins de fer du Jura (CJ), Vagabond, CFF/SBB, CarPostal',
                modes: 'Trains CJ et CFF et lignes régionales CarPostal',
                liveSummary: 'Les prévisions suisses d’opentransportdata.swiss actualisent les retards et départs dans le canton du Jura.',
            },
            bern: {
                name: 'Berne',
                title: 'Transports publics Berne (BERNMOBIL, BLS, CFF) — Horaires temps réel | SPT',
                description: 'Trams et bus BERNMOBIL, S-Bahn Berne, trains BLS et CFF à Berne, Bienne, Thoune et Interlaken avec prévisions temps réel et horaires hors ligne.',
                h1: 'Transports publics dans le canton de Berne — BERNMOBIL, BLS et CFF',
                lead: 'Trams, bus, S-Bahn, trains BLS/CFF et bateaux à Berne, Bienne, Thoune et dans l’Oberland bernois avec prévisions officielles en temps réel.',
                cities: ['Berne', 'Bienne (Biel/Bienne)', 'Thoune', 'Interlaken', 'Köniz'],
                operators: 'BERNMOBIL, Libero, BLS, RBS, CFF/SBB, CarPostal',
                modes: 'Trams et bus à Berne, S-Bahn, trains BLS et CFF, lignes de montagne et bateaux',
                liveSummary: 'Les prévisions officielles d’opentransportdata.swiss actualisent les départs et retards dans tout le canton de Berne.',
            },
        },
    },
    it: {
        switzerland: {
            ticino: {
                name: 'Ticino',
                title: 'Trasporto pubblico Ticino — Orari Lugano, TILO, FFS & Arcobaleno | SPT',
                description: 'Orari offline, percorsi e previsioni in tempo reale per il Canton Ticino: treni TILO e FFS, bus TPL Lugano, AutoPostale e battelli. Senza pubblicità.',
                h1: 'Trasporto pubblico in Ticino — TILO, FFS, Lugano e AutoPostale',
                lead: 'Consulta orari e ritardi in tempo reale per treni TILO e FFS, autobus TPL a Lugano, AutoPostale e battelli in tutto il Canton Ticino.',
                cities: ['Lugano', 'Bellinzona', 'Locarno', 'Mendrisio', 'Chiasso', 'Ascona'],
                operators: 'Arcobaleno, TPL Lugano, FART, FLP, TILO, FFS/SBB, AutoPostale',
                modes: 'Treni regionali TILO, treni FFS del Gottardo, autobus urbani e regionali, funicolari e battelli',
                liveSummary: 'Le previsioni ufficiali svizzere di opentransportdata.swiss aggiornano in tempo reale partenze, ritardi e cancellazioni in tutto il Canton Ticino.',
            },
        },
    },
};
