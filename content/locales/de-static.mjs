// Native German (de) HTML bodies for the 4 core static pages:
// /de/android/, /de/data-sources/, /de/support/, /de/privacy/

export const DE_STATIC_PAGES = {
    android: {
        title: 'SPT für Android — Google Play, F-Droid & signierte APK | SPT',
        description: 'Laden Sie SPT (Simple Public Transit) für Android über das Google-Play-Testing, unser F-Droid-Repository oder direkt als signierte FOSS-APK. Ohne Werbung & Tracking.',
        breadcrumb: 'Android',
        html: `
        <div class="android-hero">
            <img src="/icon-256.png" alt="SPT App-Icon" class="android-hero-icon">
            <div>
                <h1>SPT für Android</h1>
                <p class="subtitle">Testen Sie die Google-Play-Version, installieren Sie über unser F-Droid-Repository oder laden Sie die signierte APK direkt herunter.</p>
            </div>
        </div>

        <div class="actions">
            <a href="#google-play-testing-de" class="btn btn-primary">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M3.6 2.4c-.36.38-.6.96-.6 1.72v15.76c0 .76.24 1.34.6 1.72l.09.08 8.83-8.83v-.2L3.69 2.32l-.09.08Zm11.77 12.16-2.94-2.95v-.2l2.94-2.95.07.04 3.49 1.98c1 .56 1 1.49 0 2.06l-3.49 1.98-.07.04Zm-3.68-3.05L4.7 18.5c.38.4 1.02.45 1.74.05l8.86-5.04-3.61-2Zm0-.99 3.61-2L6.44 3.48c-.72-.4-1.36-.35-1.74.05l6.99 6.99Z"/>
                </svg>
                <span>Google Play Testing beitreten</span>
            </a>
            <a href="fdroidrepos://spt.fyi/fdroid/0694756889f09fd97b194d9c6a7036c09ec7b2b088da65ca/repo?fingerprint=E0A4382EE034836937DF7F517DA90E6DD273D56D546E5EE7720EE94EE52556DA" class="btn btn-secondary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7.35 7.2 5.85 4.6M16.65 7.2l1.5-2.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                    <path d="M7 9.25C7 7.46 8.46 6 10.25 6h3.5C15.54 6 17 7.46 17 9.25V16a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9.25Z" fill="currentColor"/>
                    <path d="M5 11v4M19 11v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
                <span>F-Droid-Repository hinzufügen</span>
            </a>
            <a href="https://spt.fyi/fdroid/0694756889f09fd97b194d9c6a7036c09ec7b2b088da65ca/repo/com.nonsense.spt_612241236.apk" class="btn btn-secondary" download>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7 10 12 15 17 10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                <span>Signierte APK laden (1.0.0)</span>
            </a>
        </div>

        <div class="meta-pill-row">
            <span class="meta-pill">Version 1.0.0 (612241236)</span>
            <span class="meta-pill">Android 8.0+ (API 26)</span>
            <span class="meta-pill">Google Maps (Play) &amp; OpenStreetMap (F-Droid)</span>
            <span class="meta-pill">Ohne Werbung &amp; Tracking</span>
        </div>

        <div class="note-box">
            <strong>Helfen Sie beim Start auf Google Play:</strong> SPT befindet sich im frei zugänglichen Closed Testing bei Google Play. Sie können unten in 30 Sekunden beitreten und erhalten automatische Play-Store-Updates (inkl. Google Maps und OpenStreetMap) — oder installieren Sie sofort die 100% freie FOSS-Edition über F-Droid bzw. die signierte APK.
        </div>

        <h2 id="google-play-testing-de">Google Play Closed Testing beitreten</h2>
        <p>Die Google-Play-Version (<code>1.0.0</code>, Build <code>612241236</code>) bietet sowohl <strong>Google Maps</strong> als auch <strong>OpenStreetMap</strong> (in den Einstellungen umschaltbar) sowie automatische Updates:</p>
        <div class="card">
            <ol style="margin-bottom: 18px;">
                <li><strong>Tester-Google-Gruppe beitreten:</strong> Tippen Sie unten auf <em>1. Google-Gruppe</em> und auf <em>Gruppe beitreten</em> (sofortiger Zugang ohne Freigabe).</li>
                <li><strong>Als Tester anmelden:</strong> Öffnen Sie den Google-Play-Testlink und wählen Sie <em>Tester werden</em>.</li>
                <li><strong>Über Google Play installieren:</strong> Laden Sie SPT direkt aus dem Play Store herunter.</li>
            </ol>
            <div class="actions" style="margin: 0 0 12px;">
                <a href="https://groups.google.com/g/spt-android-testers" class="btn btn-primary" target="_blank" rel="noopener">1. Google-Gruppe</a>
                <a href="https://play.google.com/apps/testing/com.nonsense.spt" class="btn btn-secondary" target="_blank" rel="noopener">2. Tester werden</a>
                <a href="https://play.google.com/store/apps/details?id=com.nonsense.spt" class="btn btn-secondary" target="_blank" rel="noopener">3. In Google Play öffnen</a>
            </div>
            <p class="checksum">Verwenden Sie für alle drei Schritte dasselbe Google-Konto. Paketname: <code>com.nonsense.spt</code>.</p>
        </div>

        <h2>Installation über F-Droid</h2>
        <p>F-Droid ist ein freier, quelloffener App-Store für Android. Fügen Sie das SPT-Repository einmal hinzu und erhalten Sie alle FOSS-Updates direkt über F-Droid.</p>
        <ol>
            <li><strong>F-Droid installieren:</strong> Öffnen Sie <a href="https://f-droid.org/" target="_blank" rel="noopener">f-droid.org</a> auf Ihrem Android-Gerät und installieren Sie den F-Droid-Client.</li>
            <li><strong>SPT-Repository hinzufügen:</strong> Tippen Sie oben auf <em>F-Droid-Repository hinzufügen</em> oder scannen Sie den QR-Code unten.</li>
            <li><strong>Fingerabdruck prüfen:</strong> Der SHA-256-Fingerabdruck beginnt mit <code>E0 A4 38 2E</code> und endet auf <code>25 56 DA</code>.</li>
            <li><strong>SPT installieren:</strong> Repositories aktualisieren, nach <strong>Simple Public Transit</strong> suchen und installieren.</li>
        </ol>

        <div class="card repo-card">
            <div class="repo-card-text">
                <h2 style="margin-top: 0;">QR-Code &amp; manuelle Einrichtung</h2>
                <p>Falls der Button F-Droid nicht direkt öffnet, rufen Sie die Repository-Seite auf oder scannen Sie den QR-Code:</p>
                <p><a href="https://spt.fyi/fdroid/0694756889f09fd97b194d9c6a7036c09ec7b2b088da65ca/repo/" target="_blank" rel="noopener">F-Droid-Repository öffnen →</a></p>
                <p class="fingerprint"><strong>SHA-256-Fingerabdruck:</strong><br><code>E0 A4 38 2E E0 34 83 69 37 DF 7F 51 7D A9 0E 6D D2 73 D5 6D 54 6E 5E E7 72 0E E9 4E E5 25 56 DA</code></p>
            </div>
            <a class="repo-qr" href="https://spt.fyi/fdroid/0694756889f09fd97b194d9c6a7036c09ec7b2b088da65ca/repo/index.png" target="_blank" rel="noopener" aria-label="QR-Code für das SPT F-Droid-Repository">
                <img src="https://spt.fyi/fdroid/0694756889f09fd97b194d9c6a7036c09ec7b2b088da65ca/repo/index.png" alt="QR-Code für das SPT F-Droid-Repository" loading="lazy" decoding="async">
            </a>
        </div>

        <h2>Direkte signierte APK (FOSS)</h2>
        <p>Sie können die signierte universelle FOSS-APK auch direkt installieren (Android fragt nach der Berechtigung für Installationen aus dem Browser; spätere Updates werden manuell geladen).</p>
        <div class="card">
            <p style="margin-bottom: 12px;"><strong>Simple Public Transit 1.0.0 — FOSS</strong> (<code>com.nonsense.spt</code>, ca. 57 MB)</p>
            <a href="https://spt.fyi/fdroid/0694756889f09fd97b194d9c6a7036c09ec7b2b088da65ca/repo/com.nonsense.spt_612241236.apk" class="btn btn-primary" download>
                com.nonsense.spt_612241236.apk herunterladen
            </a>
            <p class="checksum">APK SHA-256: <code>833be41139655a6cfa47175c6e71457093077b3a4b3b384bfc7da68695df6d1c</code></p>
            <p class="checksum">Signaturzertifikat SHA-256: <code>DA:98:50:20:29:B9:CC:C7:1E:E5:D8:08:99:71:14:6C:F8:C3:DF:A3:27:37:1C:6A:36:9F:36:F4:7D:E9:59:75</code></p>
        </div>

        <h2>Datenschutz &amp; Unabhängigkeit</h2>
        <ul>
            <li>Die F-Droid- und direkte APK-Version nutzt MapLibre und OpenFreeMap / OpenStreetMap ganz ohne Google Play Services.</li>
            <li>Die Google-Play-Version ergänzt Google Maps neben OpenStreetMap, jederzeit umschaltbar in den Einstellungen.</li>
            <li>Keine Werbung, keine Analyse-SDKs, keine Absturz-Tracker und kein Konto.</li>
            <li>Standortzugriff erfolgt nur bei geöffneter App (kein Hintergrundstandort). <a href="/de/privacy/">Datenschutzerklärung lesen →</a></li>
        </ul>

        <hr>
        <p style="color: var(--secondary); font-size: 13px;">Probleme bei der Installation? Besuchen Sie <a href="/de/support/">Hilfe &amp; FAQ</a> oder schreiben Sie an <a href="mailto:anton.evangelatov@gmail.com">anton.evangelatov@gmail.com</a>.</p>
`,
    },
    'data-sources': {
        title: 'Datenquellen & Live-Informationen (20 Länder) — SPT',
        description: 'Woher SPT Fahrpläne, Streckenverläufe und Echtzeitdaten in allen 20 unterstützten europäischen Ländern bezieht — inklusive Open-Data-Lizenzen.',
        breadcrumb: 'Datenquellen',
        html: `
        <h1>Datenquellen &amp; Live-Informationen</h1>
        <p class="lead">Woher SPT seine Fahrpläne, Streckenverläufe und Live-Updates bezieht und wie die Daten in jedem der 20 unterstützten Länder genutzt werden.</p>

        <nav class="toc" aria-label="Zum Land springen">
            <a href="#de-how-it-works">Wie SPT Daten nutzt</a>
            <a href="#de-matrix">Auf einen Blick</a>
            <a href="#de-de"><span class="code">DE</span> Deutschland</a>
            <a href="#de-at"><span class="code">AT</span> Österreich</a>
            <a href="#de-ch"><span class="code">CH</span> Schweiz</a>
            <a href="#de-li"><span class="code">LI</span> Liechtenstein</a>
            <a href="#de-nl"><span class="code">NL</span> Niederlande</a>
            <a href="#de-cz"><span class="code">CZ</span> Tschechien</a>
            <a href="#de-ro"><span class="code">RO</span> Rumänien</a>
            <a href="#de-hr"><span class="code">HR</span> Kroatien</a>
            <a href="#de-pt"><span class="code">PT</span> Portugal</a>
            <a href="#de-cy"><span class="code">CY</span> Zypern</a>
            <a href="#de-bg"><span class="code">BG</span> Bulgarien</a>
            <a href="#de-uk"><span class="code">UK</span> Vereinigtes Königreich</a>
            <a href="#de-lu"><span class="code">LU</span> Luxemburg</a>
            <a href="#de-dk"><span class="code">DK</span> Dänemark</a>
            <a href="#de-ee"><span class="code">EE</span> Estland</a>
            <a href="#de-lt"><span class="code">LT</span> Litauen</a>
            <a href="#de-fi"><span class="code">FI</span> Finnland</a>
            <a href="#de-ie"><span class="code">IE</span> Irland</a>
            <a href="#de-no"><span class="code">NO</span> Norwegen</a>
            <a href="#de-se"><span class="code">SE</span> Schweden</a>
        </nav>

        <h2 id="de-how-it-works">Wie SPT ÖPNV-Daten verarbeitet</h2>
        <div class="overview-grid">
            <div class="overview-card">
                <h3>1. Fahrpläne lokal auf dem Gerät</h3>
                <p>Bei der Auswahl einer Region lädt SPT den offiziellen Fahrplan lokal auf Ihr Smartphone. Haltestellen, Fahrpläne und Routenplanung funktionieren dadurch auch offline.</p>
            </div>
            <div class="overview-card">
                <h3>2. Echte Straßen- und Gleisverläufe</h3>
                <p>Wo offizielle Fahrpläne keine Streckengeometrie enthalten (wie in Deutschland und Teilen Großbritanniens), ergänzt SPT Routen über OpenStreetMap (ODbL) und regionale Open-Data-Quellen wie NVBW.</p>
            </div>
            <div class="overview-card">
                <h3>3. Live-Positionen, Verspätungen &amp; Tafeln</h3>
                <p>Je nach veröffentlichtem Open-Data-Feed zeigt SPT Live-Fahrzeugpositionen auf der Karte, korrigiert Abfahrten und Routen bei Verspätungen/Ausfällen, lädt Live-Abfahrtstafeln (inkl. Gleisen) und zeigt Störungsmeldungen.</p>
            </div>
            <div class="overview-card">
                <h3>4. Sicherer Rückfall auf den Fahrplan</h3>
                <p>Echtzeitdaten werden stets gegen den Fahrplan des jeweiligen Betriebstags geprüft. Fällt ein Live-Feed aus oder fehlen Positionsdaten, schätzt SPT Positionen nahtlos anhand des Fahrplans.</p>
            </div>
        </div>

        <h2 id="de-matrix">Auf einen Blick</h2>
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>Land</th>
                        <th>Abdeckung</th>
                        <th>Fahrzeuge auf der Karte</th>
                        <th>Abfahrten &amp; Verspätungen</th>
                        <th>Meldungen</th>
                    </tr>
                </thead>
                <tbody>
                    <tr><td><a href="#de-de">Deutschland</a></td><td>16 Bundesländer</td><td>Verspätungskorrigierte Schätzungen (DELFI bundesweit, VBB Berlin/Brandenburg, KVV)</td><td>Live-Verspätungen wo verfügbar (DELFI, VBB, KVV)</td><td>—</td></tr>
                    <tr><td><a href="#de-at">Österreich</a></td><td>7 Regionen</td><td>Verspätungskorrigiert in der Steiermark; sonst Fahrplan</td><td>Wiener Linien Live-Tafeln (Wien); Live-Verspätungen (Steiermark); sonst Fahrplan</td><td>—</td></tr>
                    <tr><td><a href="#de-ch">Schweiz</a></td><td>26 Kantone</td><td>Verspätungskorrigierte Schätzungen schweizweit</td><td>Offizielle Live-Prognosen schweizweit + Extra-Tafeln in Zürich</td><td>—</td></tr>
                    <tr><td><a href="#de-li">Liechtenstein</a></td><td>Landesweit</td><td>Verspätungskorrigierte Schätzungen</td><td>Live-Prognosen</td><td>—</td></tr>
                    <tr><td><a href="#de-nl">Niederlande</a></td><td>Landesweit</td><td>Live-Positionen &amp; verspätungskorrigierte Schätzungen (OVapi)</td><td>Live-Verspätungen &amp; Ausfälle landesweit (OVapi)</td><td>Landesweit (OVapi)</td></tr>
                    <tr><td><a href="#de-cz">Tschechien</a></td><td>Prag &amp; Mittelböhmen</td><td>Live-Positionen &amp; verspätungskorrigierte Schätzungen (PID / Golemio)</td><td>Live-Verspätungen &amp; Ausfälle (PID / Golemio)</td><td>Prag &amp; Mittelböhmen (PID)</td></tr>
                    <tr><td><a href="#de-ro">Rumänien</a></td><td>Bukarest &amp; Ilfov</td><td>Live-Positionen für STB-Busse, Trams &amp; O-Busse (TPBI); Fahrplan für Metrorex</td><td>Live-Verspätungen &amp; Updates (TPBI)</td><td>Bukarest &amp; Ilfov (TPBI)</td></tr>
                    <tr><td><a href="#de-hr">Kroatien</a></td><td>Zagreb &amp; HŽPP-Bahn</td><td>Live-Positionen für ZET-Trams &amp; Busse; Fahrplan für HŽPP-Züge</td><td>Live-Verspätungen für ZET; Fahrplan für HŽPP</td><td>—</td></tr>
                    <tr><td><a href="#de-pt">Portugal</a></td><td>Großraum Lissabon</td><td>Live-Positionen für Carris &amp; Carris Metropolitana; Fahrplan für Metro &amp; CP</td><td>Fahrplan</td><td>Lissabon (Carris Metropolitana)</td></tr>
                    <tr><td><a href="#de-cy">Zypern</a></td><td>Landesweit</td><td>Live-Buspositionen inselweit (Motion Bus Card)</td><td>Live-Verspätungen inselweit (Motion Bus Card)</td><td>—</td></tr>
                    <tr><td><a href="#de-bg">Bulgarien</a></td><td>5 Städte</td><td>Live-Positionen (Sofia Bus/Tram/O-Bus, Stara Sagora, Blagoewgrad); verspätungskorrigiert (Plewen, Jambol); Fahrplan (Sofia Metro)</td><td>Live-Verspätungen in allen 5 Städten</td><td>Sofia</td></tr>
                    <tr><td><a href="#de-uk">Vereinigtes Königreich</a></td><td>12 Regionen</td><td>Live-Busse (BODS) in ganz Großbritannien; Tube verspätungskorrigiert in London; Fahrplan für Bahn &amp; Nordirland</td><td>Live-Tafeln National Rail (mit Gleisen), Live-Tafeln TfL London, Live-Busverspätungen; Fahrplan in Nordirland</td><td>London (TfL)</td></tr>
                    <tr><td><a href="#de-lu">Luxemburg</a></td><td>Landesweit</td><td>Fahrplan-Schätzungen</td><td>Fahrplan</td><td>—</td></tr>
                    <tr><td><a href="#de-dk">Dänemark</a></td><td>Landesweit</td><td>Fahrplan-Schätzungen</td><td>Fahrplan</td><td>—</td></tr>
                    <tr><td><a href="#de-ee">Estland</a></td><td>Landesweit</td><td>Live-Positionen (Tallinn &amp; Elron-Züge); sonst Fahrplan</td><td>Live-Tafeln in Tallinn; sonst Fahrplan</td><td>—</td></tr>
                    <tr><td><a href="#de-lt">Litauen</a></td><td>Landesweit</td><td>Live-Positionen &amp; verspätungskorrigierte Schätzungen (VisiMaršrutai)</td><td>Live-Verspätungen &amp; Updates (VisiMaršrutai)</td><td>Landesweit (VisiMaršrutai)</td></tr>
                    <tr><td><a href="#de-fi">Finnland</a></td><td>Landesweit</td><td>Live-Positionen (Helsinki HSL, Turku Föli, VR-Züge); sonst Fahrplan</td><td>Live-Verspätungen &amp; Ausfälle (HSL &amp; VR); sonst Fahrplan</td><td>—</td></tr>
                    <tr><td><a href="#de-ie">Irland</a></td><td>Republik Irland</td><td>Fahrplan-Schätzungen</td><td>Live-Tafeln für Irish Rail &amp; Dublin Luas; Fahrplan für Busse</td><td>—</td></tr>
                    <tr><td><a href="#de-no">Norwegen</a></td><td>Landesweit</td><td>Live-Positionen &amp; verspätungskorrigierte Schätzungen landesweit</td><td>Live-Prognosen landesweit (Entur)</td><td>—</td></tr>
                    <tr><td><a href="#de-se">Schweden</a></td><td>Landesweit</td><td>Fahrplan-Schätzungen (Luftlinien zwischen Haltestellen)</td><td>Fahrplan</td><td>—</td></tr>
                </tbody>
            </table>
        </div>

        <h2>Datenquellen nach Ländern</h2>

        <section class="country-doc" id="de-de">
            <div class="country-header"><span class="code">DE</span><h3>Deutschland</h3><div class="country-meta"><span class="badge">16 Bundesländer</span><span class="badge live">DELFI · VBB · KVV</span></div></div>
            <p>Nationaler DELFI-Fahrplan über <a href="https://mobi.nrw/">mobi.nrw</a> (CC BY 4.0), ergänzt durch Streckengeometrie von <a href="https://www.nvbw.de/">NVBW</a> und <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> (ODbL). Live-Verspätungsprognosen von DELFI über <a href="https://germany.motis-project.org/LICENSE.txt">MOTIS Germany</a> (CC BY-SA), direkte VBB-Updates für Berlin &amp; Brandenburg sowie KVV-Updates (CC BY 4.0) im Raum Karlsruhe. <a href="/de/germany/">Zur Deutschland-Übersicht →</a></p>
        </section>

        <section class="country-doc" id="de-at">
            <div class="country-header"><span class="code">AT</span><h3>Österreich</h3><div class="country-meta"><span class="badge">7 Regionen</span><span class="badge live">Wien Tafeln · Steiermark Verspätungen</span></div></div>
            <p>Offizielle regionale und Bahn-Fahrpläne von <a href="https://data.mobilitaetsverbuende.at/">Mobilitätsverbünde Österreich OG</a> (<em>Datenquelle: Mobilitätsverbünde Österreich OG – data.mobilitaetsverbuende.at</em>). In Wien laden Haltestellen Live-Abfahrten über <a href="https://www.wienerlinien.at/">Wiener Linien Open Data</a> (CC BY 4.0); in der Steiermark liefern Verbund-Linie-Feeds Live-Verspätungen. <a href="/de/austria/">Zur Österreich-Übersicht →</a></p>
        </section>

        <section class="country-doc" id="de-ch">
            <div class="country-header"><span class="code">CH</span><h3>Schweiz</h3><div class="country-meta"><span class="badge">26 Kantone</span><span class="badge live">Live-Prognosen schweizweit</span></div></div>
            <p>Offizieller <a href="https://opentransportdata.swiss/en/cookbook/timetable-cookbook/gtfs/">Schweizer Nationalfahrplan</a> und Live-Prognosen von <a href="https://opentransportdata.swiss/">opentransportdata.swiss</a>, in Zürich ergänzt durch Farben &amp; Routen von <a href="https://data.stadt-zuerich.ch/dataset/vbz_fahrplandaten_gtfs">Stadt Zürich / ZVV</a>, <a href="https://data.sbb.ch/explore/dataset/linie-mit-polygon/">SBB-Gleisgeometrie</a> und Haltestellentafeln über <a href="https://transport.opendata.ch/">transport.opendata.ch</a>. <a href="/de/switzerland/">Zur Schweiz-Übersicht →</a></p>
        </section>

        <section class="country-doc" id="de-li">
            <div class="country-header"><span class="code">LI</span><h3>Liechtenstein</h3><div class="country-meta"><span class="badge">Landesweit</span><span class="badge live">Live-Prognosen</span></div></div>
            <p>Alle 11 Gemeinden inkl. LIEmobil und grenzüberschreitender Bahnverbindungen (z. B. Feldkirch–Buchs) aus dem offiziellen Schweizer Nationalfahrplan mit Live-Prognosen von <a href="https://opentransportdata.swiss/">opentransportdata.swiss</a>. <a href="/de/liechtenstein/">Zur Liechtenstein-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-nl">
            <div class="country-header"><span class="code">NL</span><h3>Niederlande</h3><div class="country-meta"><span class="badge">Landesweit</span><span class="badge live">OVapi Live · Positionen · Meldungen</span></div></div>
            <p>Offizieller niederländischer Nationalfahrplan und landesweite GTFS-Realtime-Feeds (Live-Fahrzeugpositionen, Verspätungen, Ausfälle und Meldungen) von <a href="https://gtfs.ovapi.nl/nl/">OVapi</a> (CC0 1.0) für NS-Züge, GVB (Amsterdam), RET (Rotterdam), HTM (Den Haag), U-OV, Regionalbusse und Fähren. <a href="/de/netherlands/">Zur Niederlande-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-cz">
            <div class="country-header"><span class="code">CZ</span><h3>Tschechien</h3><div class="country-meta"><span class="badge">Prag &amp; Mittelböhmen</span><span class="badge live">PID / Golemio Live · Positionen · Meldungen</span></div></div>
            <p>Offizieller PID-Fahrplan (<a href="https://data.pid.cz/">data.pid.cz</a>, CC BY 4.0) und GTFS-Realtime-Feeds von <a href="https://golemio.cz/">Golemio</a> (Live-GPS, Verspätungen, Meldungen) für Metro, Straßenbahnen, Busse, Fähren und S-Bahnen in Prag und Mittelböhmen. <a href="/de/czechia/">Zur Tschechien-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-ro">
            <div class="country-header"><span class="code">RO</span><h3>Rumänien</h3><div class="country-meta"><span class="badge">Bukarest &amp; Ilfov</span><span class="badge live">TPBI / STB Live · Positionen · Meldungen</span></div></div>
            <p>Offizieller Fahrplan und GTFS-Realtime-Feeds für Bukarest-Ilfov von <a href="https://gtfs.tpbi.ro/">TPBI</a> (CC0 1.0) mit Live-GPS, Verspätungen und Meldungen für STB-Busse, Trams &amp; O-Busse sowie Metrorex-Fahrplänen (M1–M5). <a href="/de/romania/">Zur Rumänien-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-hr">
            <div class="country-header"><span class="code">HR</span><h3>Kroatien</h3><div class="country-meta"><span class="badge">Zagreb &amp; HŽPP-Bahn</span><span class="badge live">ZET Live · Positionen &amp; Verspätungen</span></div></div>
            <p>Offizieller ZET-Fahrplan und GTFS-Realtime-Feed (<a href="https://www.zet.hr/odredbe/datoteke-u-gtfs-formatu/669">zet.hr</a>) für Trams &amp; Busse in Zagreb, kombiniert mit Zügen von HŽ Putnički prijevoz (<a href="https://www.hzpp.hr/">hzpp.hr</a>, CC0). <a href="/de/croatia/">Zur Kroatien-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-pt">
            <div class="country-header"><span class="code">PT</span><h3>Portugal</h3><div class="country-meta"><span class="badge">Großraum Lissabon</span><span class="badge live">Carris &amp; Carris Met. Live · Meldungen</span></div></div>
            <p>Kombinierte offizielle GTFS-Fahrpläne von <a href="https://www.carrismetropolitana.pt/">Carris Metropolitana</a> (CC BY 4.0), <a href="https://www.carris.pt/">Carris</a> (CC0), <a href="https://www.metrolisboa.pt/">Metro de Lisboa</a> und <a href="https://www.cp.pt/">CP</a> mit Live-GPS für Carris &amp; Carris Metropolitana sowie Live-Meldungen. <a href="/de/portugal/">Zur Portugal-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-cy">
            <div class="country-header"><span class="code">CY</span><h3>Zypern</h3><div class="country-meta"><span class="badge">Landesweit</span><span class="badge live">Motion Bus Card Live · Positionen &amp; Verspätungen</span></div></div>
            <p>Offizieller nationaler GTFS-Fahrplan und GTFS-Realtime-Feeds (Live-Buspositionen &amp; Verspätungen) von <a href="https://www.motionbuscard.org.cy/">Motion Bus Card</a> / <a href="https://www.traffic4cyprus.org.cy/">traffic4cyprus.org.cy</a> (CC BY 4.0) für Nikosia, Limassol, Larnaka, Paphos, Famagusta und Überlandbusse. <a href="/de/cyprus/">Zur Zypern-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-bg">
            <div class="country-header"><span class="code">BG</span><h3>Bulgarien</h3><div class="country-meta"><span class="badge">5 Städte</span><span class="badge live">Live-Positionen · Verspätungen · Meldungen</span></div></div>
            <p>Sofia Traffic (GTFS &amp; GTFS-RT für Bus, Tram, O-Bus, Meldungen sowie Metro-Fahrplan), Bulgariens National Access Point (<a href="https://sipbg.gov.bg/bgnap/portal/en/catalog">sipbg.gov.bg</a>, CC BY 4.0) für Stara Sagora &amp; Blagoewgrad, Mobility Database für Plewen und LiveTransport für Jambol. <a href="/de/bulgaria/">Zur Bulgarien-Übersicht →</a></p>
        </section>

        <section class="country-doc" id="de-uk">
            <div class="country-header"><span class="code">UK</span><h3>Vereinigtes Königreich</h3><div class="country-meta"><span class="badge">12 Regionen</span><span class="badge live">BODS Live-Busse · TfL · National Rail</span></div></div>
            <p><a href="https://data.bus-data.dft.gov.uk/">Bus Open Data Service (BODS)</a> (OGL v3.0), National Rail über <a href="https://github.com/planarnetwork/gb-transit">gb-transit</a> und Rail Data Marketplace (Live-Tafeln mit Gleisnummern), Powered by <a href="https://tfl.gov.uk/info-for/open-data-users/">TfL Open Data</a> in London, OpenStreetMap-Busrouten (ODbL) sowie Translink via NTA (CC BY 4.0) für Nordirland. <a href="/de/united-kingdom/">Zur UK-Übersicht →</a></p>
        </section>

        <section class="country-doc" id="de-lu">
            <div class="country-header"><span class="code">LU</span><h3>Luxemburg</h3><div class="country-meta"><span class="badge">Landesweit</span><span class="badge">Fahrplan</span></div></div>
            <p>Offizieller Nationalfahrplan vom Open-Data-Portal Luxemburg (<a href="https://data.public.lu/fr/datasets/horaires-et-arrets-des-transport-publics-gtfs/">data.public.lu</a>, CC0). <a href="/de/luxembourg/">Zur Luxemburg-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-dk">
            <div class="country-header"><span class="code">DK</span><h3>Dänemark</h3><div class="country-meta"><span class="badge">Landesweit</span><span class="badge">Fahrplan</span></div></div>
            <p>Offizieller Nationalfahrplan von <a href="https://www.rejseplanen.info/">Rejseplanen / Rejsekort &amp; Rejseplan A/S</a> (CC BY 4.0). <a href="/de/denmark/">Zur Dänemark-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-ee">
            <div class="country-header"><span class="code">EE</span><h3>Estland</h3><div class="country-meta"><span class="badge">Landesweit</span><span class="badge live">Tallinn &amp; Elron Live</span></div></div>
            <p>Einheitlicher Nationalfahrplan des Estnischen ÖPNV-Registers, Live-Positionen und Abfahrtstafeln für Tallinn sowie Live-Zugpositionen von Elron. <a href="/de/estonia/">Zur Estland-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-lt">
            <div class="country-header"><span class="code">LT</span><h3>Litauen</h3><div class="country-meta"><span class="badge">Landesweit</span><span class="badge live">VisiMaršrutai Live · Positionen · Meldungen</span></div></div>
            <p>Offizieller litauischer Nationalfahrplan und GTFS-Realtime-Feeds (Live-Fahrzeugpositionen, Verspätungen und Meldungen) von <a href="https://www.visimarsrutai.lt/">VisiMaršrutai.lt</a> (LTSA) für Vilnius, Kaunas, Klaipėda, Šiauliai, Panevėžys, Überlandbusse und LTG-Link-Züge. <a href="/de/lithuania/">Zur Litauen-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-fi">
            <div class="country-header"><span class="code">FI</span><h3>Finnland</h3><div class="country-meta"><span class="badge">Landesweit</span><span class="badge live">HSL · Föli · VR Live</span></div></div>
            <p>Fintraffic Nationalfahrplan (CC BY 4.0) kombiniert mit <a href="https://www.digitraffic.fi/en/railway-traffic/">VR / Digitraffic</a> (CC BY 4.0), HSL Live-Positionen &amp; Verspätungen für Helsinki sowie Föli Live-Positionen für Turku. <a href="/de/finland/">Zur Finnland-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-ie">
            <div class="country-header"><span class="code">IE</span><h3>Irland</h3><div class="country-meta"><span class="badge">Republik Irland</span><span class="badge live">Irish Rail &amp; Luas Tafeln</span></div></div>
            <p>Offizieller Nationalfahrplan der <a href="https://www.transportforireland.ie/transitData/PT_Data.html">National Transport Authority</a> (CC BY 4.0) sowie Live-Abfahrtstafeln direkt von Irish Rail und Luas. <a href="/de/ireland/">Zur Irland-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-no">
            <div class="country-header"><span class="code">NO</span><h3>Norwegen</h3><div class="country-meta"><span class="badge">Landesweit</span><span class="badge live">Entur Live landesweit</span></div></div>
            <p>Nationalfahrplan und <a href="https://developer.entur.no/open-data/realtime">Entur Realtime</a> (NLOD 2.0) für Live-Fahrzeugpositionen und Verspätungen in ganz Norwegen. <a href="/de/norway/">Zur Norwegen-Seite →</a></p>
        </section>

        <section class="country-doc" id="de-se">
            <div class="country-header"><span class="code">SE</span><h3>Schweden</h3><div class="country-meta"><span class="badge">Landesweit</span><span class="badge">Fahrplan</span></div></div>
            <p>Offizieller Nationalfahrplan von <a href="https://www.trafiklab.se/api/gtfs-datasets/gtfs-sverige-2/">Samtrafiken / Trafiklab</a> (CC0 1.0). <a href="/de/sweden/">Zur Schweden-Seite →</a></p>
        </section>

        <hr>
        <p style="color: var(--secondary); font-size: 13px;">SPT ist eine unabhängige App und steht in keiner Verbindung zu den genannten Verkehrsverbünden, Betreibern oder Behörden. Alle offenen Datensätze verbleiben unter ihren jeweiligen Lizenzen bei den Herausgebern.</p>
`,
    },
    support: {
        title: 'Hilfe & Häufige Fragen — SPT Simple Public Transit',
        description: 'Hilfe, häufige Fragen und Kontakt für SPT unter iOS und Android: Regionen wechseln, Offline-Fahrpläne, Live-Daten und Fehler melden.',
        breadcrumb: 'Hilfe',
        html: `
        <h1>SPT Hilfe &amp; Support</h1>
        <p>Antworten auf häufige Fragen zu SPT — Simple Public Transit für iOS und Android.</p>

        <h2>Über die App</h2>
        <p>SPT unterstützt 81 Fahrplanregionen in 20 europäischen Ländern (siehe <a href="/de/#coverage">Länder- und Regionenübersicht</a>) mit Live-Positionen, Echtzeit-Verspätungen oder Live-Abfahrtstafeln in unterstützten Netzen sowie schnellen Offline-Fahrplänen überall sonst. Details zu allen Datenquellen finden Sie unter <a href="/de/data-sources/">Datenquellen</a>.</p>

        <h2>Häufige Fragen</h2>
        <dl class="faq">
            <dt>Wie lade ich ein anderes Land oder eine andere Region herunter?</dt>
            <dd>Öffnen Sie die Einstellungen (Zahnrad auf der Karte). Wählen Sie zuerst das Land und dann Ihre Stadt oder Region. Es wird immer nur die aktuell gewählte Region geladen. Alternativ erkennt „Meinen Standort verwenden“ Ihre Region automatisch.</dd>

            <dt>Gibt es SPT auch für Android?</dt>
            <dd>Ja. SPT für Android ist über das Google-Play-Closed-Testing, unser F-Droid-Repository sowie als direkt signierte FOSS-APK auf der <a href="/de/android/">Android-Seite</a> verfügbar.</dd>

            <dt>Welche Sprachen bietet die App selbst?</dt>
            <dd>Haltestellen, Liniennamen und Fahrpläne werden direkt in der jeweiligen Landessprache aus den offiziellen Open-Data-Feeds angezeigt. Die Benutzeroberfläche der App selbst ist auf Englisch und Bulgarisch verfügbar.</dd>

            <dt>Wie aktualisiere ich die Fahrplandaten?</dt>
            <dd>Öffnen Sie die Einstellungen und starten Sie die Aktualisierung der Fahrplandaten. Fertige Datenbanken werden von <code>data.spt.fyi</code> geladen und automatisch aktualisiert.</dd>

            <dt>Warum zeigen manche Abfahrten „Scheduled“ und andere Echtzeit?</dt>
            <dd>In Netzen mit Live-Feeds — wie Deutschland (DELFI/VBB/KVV), Niederlande (OVapi), Litauen (VisiMaršrutai), Prag (PID), Bukarest (TPBI/STB), Zagreb (ZET), Lissabon (Carris), Zypern (Motion Bus Card), Schweiz, Liechtenstein, Wien, Steiermark, Sofia, Großbritannien (London TfL, National Rail, BODS), Norwegen, Finnland, Tallinn und Irland — erscheinen Echtzeitwerte, sobald Updates vorliegen. „Scheduled“ bedeutet Fahrplanzeit.</dd>

            <dt>Was deckt Tirol (inkl. Mayrhofen &amp; Zillertal) ab?</dt>
            <dd>Ganz Tirol mit Schwerpunkt Innsbruck und Zillertal: IVB-Trams und Busse, Stubaitalbahn, Hungerburgbahn, Zillertalbahn (Jenbach–Mayrhofen), VVT-Regionalbusse (inkl. Mayrhofen–Hintertux und Gerlos) sowie ÖBB-Züge. Bergbahnen und einige reine Orts-Skibusse sind nicht enthalten. Siehe auch unsere <a href="/de/austria/mayrhofen-zillertal/">Mayrhofen- &amp; Zillertal-Seite</a>.</dd>

            <dt>Kann ich SPT ohne Standortfreigabe nutzen?</dt>
            <dd>Ja. Der Standort wird lediglich genutzt, um nahegelegene Haltestellen und Gehzeiten anzuzeigen. Alle anderen Funktionen arbeiten auch ohne Standortzugriff.</dd>
        </dl>

        <h2>Probleme oder Wünsche melden</h2>
        <p>Fehler gefunden oder Feedback? Schreiben Sie an <a href="mailto:anton.evangelatov@gmail.com">anton.evangelatov@gmail.com</a> — am besten mit Region/Stadt, kurzer Beschreibung und gerne einem Screenshot.</p>

        <hr>
        <p style="color: var(--secondary); font-size: 13px;">SPT ist eine unabhängige App und nicht verbunden mit Verkehrsverbünden, Kommunen oder Verkehrsbetrieben.</p>
`,
    },
    privacy: {
        title: 'Datenschutzerklärung — SPT Simple Public Transit',
        description: 'SPT erhebt keine personenbezogenen Daten, nutzt keine Werbung, Analyse- oder Tracking-SDKs und verarbeitet Ihren Standort ausschließlich lokal auf dem Gerät.',
        breadcrumb: 'Datenschutz',
        html: `
        <h1>Datenschutzerklärung</h1>
        <p class="date">Stand: 24. Dezember 2026</p>

        <p>SPT — Simple Public Transit ist eine unabhängige iOS- und Android-App für den öffentlichen Verkehr. Siehe die <a href="/de/#coverage">Länder- und Regionenübersicht</a> für alle unterstützten Gebiete. Diese Erklärung beschreibt, wie die App mit Daten umgeht.</p>

        <h2>Daten, die die App nicht erhebt</h2>
        <p>SPT sammelt keinerlei personenbezogene Daten. Es gibt kein Benutzerkonto, keine Anmeldung und kein Nutzerprofil.</p>
        <p>Die App enthält keine Analyse-, Absturzberichts- oder Werbe-SDKs, und SPT erhält keinerlei Informationen darüber, wie Sie die App verwenden.</p>

        <h2>Standort</h2>
        <p>Während Sie die App nutzen, kann SPT Ihren Standort abfragen, um nahegelegene Haltestellen anzuzeigen, die Karte zu zentrieren und Routen ab Ihrem Standort zu planen. Es gibt keinen Standortzugriff im Hintergrund. SPT verarbeitet Ihren Standort lokal auf dem Gerät und speichert oder überträgt ihn niemals an SPT.</p>
        <p>Einzelne Funktionen senden einen Standort an einen Karten- oder Routingdienst, um eine Antwort zu berechnen:</p>
        <ul>
            <li>Fußweg-Navigation sendet Start- und Zielpunkt an Apple Maps (iOS) bzw. OpenStreetMap-Routing / OSRM (Android).</li>
            <li>Die Ortssuche sendet Ihren ungefähren Standort an Google Places (iOS) bzw. OpenStreetMap Photon / Nominatim (Android), um Vorschläge in Ihrer Nähe zu sortieren. Ohne Standortfreigabe wird stattdessen das Stadtzentrum verwendet.</li>
        </ul>
        <p>Sie können den Standortzugriff ablehnen und dennoch alle übrigen Funktionen nutzen.</p>

        <h2>Netzwerkanfragen</h2>
        <p>Die App verbindet sich mit den folgenden Diensten und sendet dabei keinerlei Konto-, Geräte- oder Werbekennungen. Wie bei jeder Internetverbindung sehen diese Dienste Ihre IP-Adresse:</p>
        <ul>
            <li><strong>SPT</strong> (<code>data.spt.fyi</code>) — vorbereitete Fahrplandatenbanken für die gewählte Region sowie Live-Relays für Schweiz &amp; Liechtenstein, Deutschland (DELFI, VBB, KVV), Österreich (Steiermark), Vereinigtes Königreich (BODS-Busse, National-Rail-Tafeln, London TfL), Niederlande (OVapi), Litauen (VisiMaršrutai), Tschechien (PID/Golemio), Rumänien (TPBI), Kroatien (ZET), Portugal (Carris/Carris Metropolitana), Zypern (Motion Bus Card), Norwegen (Entur), Finnland (HSL, Föli, VR) und Estland (Elron &amp; Tallinn). Anfragen enthalten nur die gewählte Region oder geöffnete Haltestellen-ID, niemals Ihre GPS-Koordinaten.</li>
            <li><strong>Direkte Live-Abfahrts-APIs</strong> — beim Öffnen passender Haltestellen ggf. direkte Abfragen an <code>transport.opendata.ch</code> (Zürich), <code>wienerlinien.at</code> (Wien), <code>api.tfl.gov.uk</code> (London Fallback), <code>api.irishrail.ie</code> / <code>luasforecasts.rpa.ie</code> (Irland) oder <code>transport.tallinn.ee</code> (Tallinn) sowie für Bulgarien <code>gtfs.sofiatraffic.bg</code>, <code>sipbg.gov.bg</code>, <code>external.gtfs.ro</code> und <code>gtfs.livetransport.eu</code>.</li>
            <li><strong>Apple (iOS)</strong> — Basiskarte, Fußweg-Routing und Prüfung auf App-Store-Updates.</li>
            <li><strong>OpenFreeMap &amp; OpenStreetMap (Android)</strong> — Vektorkarten (<code>tiles.openfreemap.org</code>), Fußweg-Routing (<code>routing.openstreetmap.de</code>) und Ortssuche (<code>photon.komoot.io</code>, <code>nominatim.openstreetmap.org</code>).</li>
            <li><strong>Google Maps (Android Google-Play-Edition)</strong> — Kartenkacheln, sofern Google Maps in den Einstellungen gewählt ist. Die F-Droid-/APK-Edition verzichtet vollständig auf Google Maps und Google Play Services.</li>
            <li><strong>Google Places (iOS, optional auf Android)</strong> — Suchvorschläge bei der Ortssuche gemäß der <a href="https://policies.google.com/privacy">Google-Datenschutzerklärung</a>.</li>
        </ul>

        <h2>Lokale Speicherung</h2>
        <p>Heruntergeladene Fahrplandatenbanken, Favoriten, gespeicherte Orte, gewählte Region und Einstellungen werden ausschließlich lokal auf Ihrem Gerät gespeichert. Durch Löschen der App werden alle Daten entfernt.</p>

        <h2>Kontakt</h2>
        <p>Bei Fragen zum Datenschutz schreiben Sie an <a href="mailto:anton.evangelatov@gmail.com">anton.evangelatov@gmail.com</a>.</p>

        <hr>
        <p style="color: var(--secondary); font-size: 13px;">SPT ist eine unabhängige App und nicht mit Verkehrsverbünden, Behörden oder Verkehrsunternehmen verbunden.</p>
`,
    },
};
