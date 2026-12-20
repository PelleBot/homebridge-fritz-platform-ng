# Changelog

> **Hinweis zum Format:** Releases ab `v1.0.0` werden unter dem npm-Paket `@pellebot/homebridge-fritz-platform-hb2` veröffentlicht. Die `6.1.0-hb2patch.x` Pre-Releases sind Vorstufen unter dem alten Paketnamen `@pellebot/homebridge-fritz-platform` (deprecated). Bis v1.4.2 registrierte sich das Plugin mit der Kennung `homebridge-fritz-platform`; seit v1.4.3 mit dem echten Paketnamen. Der Plattformname `FritzPlatform` bleibt durchgängig gleich, darüber findet Homebridge die gespeicherten Accessories — kein Re-Pairing nötig.

# v1.4.6 — unveröffentlicht

## Dokumentation

- **README (de/en):** Node-Abzeichen und Voraussetzungen nennen jetzt Node 22, 24 und 26 (Node 26 ist seit v1.3.2 getestet).
- **README.de.md:** Installationsabschnitt an die englische Fassung angeglichen (Installation über die Homebridge-Oberfläche, veraltete Zeile „Vor der Veröffentlichung auf npm“ und fester Dateiname `…-1.0.0.tgz` entfernt); „Config UI X“ durch „Homebridge-Oberfläche“ ersetzt.

# v1.4.5 — 2026-12-19 (GitHub-Stern-Link im Assistenten)

## Neu

- **Einrichtungsassistent, Schritt 5:** Dezenter Hinweis mit Link „⭐ Stern auf GitHub“ (englisch: „Star on GitHub“). Der Link öffnet die Repo-Seite in einem neuen Tab; vergeben wird der Stern dort von Hand. Der Assistent sendet nichts an GitHub.

# v1.4.4 — 2026-12-19 (englische Fassung)

## Neu

- **README auf Englisch:** `README.md` ist jetzt englisch (Hinweis aus der Homebridge-Verifizierung). Die deutsche Fassung steht unverändert in `README.de.md`, beide verlinken aufeinander.
- **Einrichtungsassistent zweisprachig:** Der Assistent erscheint auf Deutsch, wenn die Homebridge-Oberfläche auf Deutsch eingestellt ist, sonst auf Englisch. Dazu gehören auch die Meldungen des Verbindungstests, die Gerätebeschreibungen und die Fehlermeldungen beim Lesen der Vorlagen. Die Vorgabenamen der Energie-Kacheln und des Modus-Schalters folgen ebenfalls der Sprache; bestehende Namen in der Konfiguration bleiben unverändert.
- **Herausgeber:** Neues Plugin-Icon, Hinweis „Ein Projekt der WE SUCCESS Consulting GmbH“ im Assistenten und in der README.

## Geprüft

- Assistent mit nachgebauter Homebridge-Schnittstelle in beiden Sprachen durch alle fünf Schritte geklickt, ohne Skriptfehler; die deutschen Texte entsprechen der bisherigen Fassung.
- Mocktests (Vorlagen, neu mit englischen Fehlermeldungen; Anwesenheit) und Lint grün.

# v1.4.3 — 2026-12-19 (Hinweise aus der Homebridge-Verifizierung)

**Das Plugin ist seit 19.12.2026 von Homebridge verifiziert** (homebridge/plugins#1369) und ersetzt dort das nicht mehr gepflegte `homebridge-fritz-platform`. Diese Version setzt die Hinweise des Prüfers um.

## Fehlerbehebungen

- **Smart Home, Schalter mit Lampengruppe** (`smarthome-switch-lightbulb`): Beim Aktualisieren wurde der Dienst ein zweites Mal über `getService` gesucht, obwohl er schon vorlag. Das schlug fehl, und alle Smart-Home-Geräte, die danach an der Reihe waren, wurden nicht mehr aktualisiert. Behoben.
- **Vorlagen:** Liefert die FRITZ!Box eine leere Vorlagenliste (etwa beim Hochfahren), entfernt das Plugin die Vorlagen-Schalter nicht mehr, sondern behandelt das wie einen fehlgeschlagenen Abruf: Warnung im Log, die Schalter bleiben, neuer Versuch nach 1, 2, 4 … Minuten.

## Änderungen

- **Plugin-Kennung:** Das Plugin registriert sich jetzt mit seinem echten Paketnamen `@pellebot/homebridge-fritz-platform-hb2` statt mit `homebridge-fritz-platform`. Die Log-Meldung „incorrect plugin identifier“ entfällt. Der Plattformname `FritzPlatform` bleibt gleich; Homebridge findet darüber die gespeicherten Accessories und trägt den neuen Pluginnamen selbst nach. Räume, Namen und Automationen bleiben erhalten.
- Lint-Fehler (ungenutzter Parameter im Energiemesser) behoben.
- Abhängigkeit `fakegato-history` entfernt; sie wurde seit der Umstellung auf Homebridge 2 nicht mehr genutzt.
- README: Abzeichen „Verified by Homebridge“ und eine Warnung in der Umstiegsanleitung, dass Original-Plugin und dieses Plugin nie gleichzeitig installiert sein dürfen.

# v1.4.2 — 2026-11-17 (Konfigurationsschema nach JSON-Schema-Standard)

**Das Konfigurationsschema erfüllt die Prüfung für die Homebridge-Verifizierung** (homebridge/plugins#1369).

## Änderungen

- `config.schema.json`: Pflichtfelder stehen jetzt als Liste `"required": [ … ]` am jeweiligen Objekt statt als `"required": true` an einzelnen Feldern (15 Stellen). Der Prüfbot der Verifizierung hatte das als ungültiges JSON Schema gemeldet.
- Pflicht bleiben nur Felder, die immer nötig sind: Name bei Geräten, Smart-Home-Einträgen und Anwesenheit, Adresse bei Anwesenheit, Vorlage und Name bei den Anzeigenamen der Vorlagen.
- Nicht mehr als Pflichtfeld markiert sind Felder, die nur je nach Gerät nötig sind (`host`, `master`, `connection`, `ain`, `accType`, `accTypeGroup`) oder einen Standardwert haben (`ssl`, `tr064`, Polling-Timer). Das Plugin prüft diese Fälle weiterhin selbst beim Start und meldet fehlende Angaben im Log.
- Funktion und Konfiguration unverändert.

## Geprüft

- Schema mit ajv kompiliert, keine `required`-Booleans mehr; die laufende Konfiguration eines produktiven Systems (19 Geräte, Anwesenheit) ist gültig; eine Gruppe ohne `ain`/`accType` ist gültig; ein Gerät ohne Namen ist ungültig.

# v1.4.1 — 2026-11-17 (Wizard: Vorlagen und Szenarien)

**Vorlagen und Szenarien lassen sich jetzt im Setup-Wizard einrichten.** In 1.4.0 ging das nur über die JSON-Konfiguration, weil das Plugin in der Homebridge-Oberfläche nur den Wizard zeigt.

## Wizard

- Schritt 4 hat den neuen Abschnitt **„Vorlagen und Szenarien (optional)“**. Beim Aufklappen liest der Wizard die Vorlagen und Szenarien aus der FRITZ!Box (neuer Server-Endpunkt `/discover-templates`, nur lesend) und zeigt sie als Liste mit Häkchen, Typ (Vorlage/Szenario) und optionalem Namen für HomeKit. Automatisch erzeugte Vorlagen vordefinierter Szenarien sind ausgeblendet.
- Modus-Schalter mit Name und Auswahl der Vorlage für Ein und Aus (Vorschlag „Urlaub“/„Zuhause“, falls vorhanden).
- Schritt 5 zeigt die Vorlagen in der Zusammenfassung und in der Liste der Änderungen.
- Fehlt dem FritzBox-Benutzer die Berechtigung „Smart Home“, nennt der Wizard das ausdrücklich.

## Behoben

- **Der Wizard hat beim Speichern einen von Hand eingetragenen `templates`-Block entfernt**, weil er die Konfiguration komplett neu aufbaut. Der Block wird jetzt übernommen, wenn der Abschnitt im Wizard nicht geöffnet wird.
- **Schritt 2: „Weiter“ war möglich, bevor die Geräteliste geladen war.** Dann baute Schritt 5 eine Konfiguration ohne Smart-Home-Geräte, und **Save** hätte alle Geräte entfernt (die Änderungsliste zeigte das zwar an, verhinderte es aber nicht). Jetzt ist „Weiter“ bis zum Laden gesperrt, und Schritt 5 gibt eine Konfiguration ohne Geräte nicht frei, wenn vorher Geräte konfiguriert waren.
- README: Die Einrichtung über einen Abschnitt „Templates and scenarios“ der Homebridge-Oberfläche war falsch beschrieben (dieses Formular zeigt das Plugin nicht).

## Geprüft

- Mocktest ergänzt (Vorlagenliste für den Wizard, Fehlertexte, kein `applytemplate` beim Lesen); alle Tests bestanden.
- Config UI X 5.30.1 auf dem M4 mit der echten FRITZ!Box: Schritt 1–5 durchlaufen; „Weiter“ in Schritt 2 während des Ladens gesperrt; 7 Vorlagen/Szenarien angezeigt; „Urlaub“, „Zuhause“ und Modus-Schalter gewählt → Schritt 5 zeigt genau eine Änderung („Vorlagen/Szenarien: aus → 2 Taster + Modus-Schalter“), 19 Geräte und 2 Anwesenheitssensoren bleiben. Nicht gespeichert; die installierten Dateien danach zurückgesetzt.

# v1.4.0 — 2026-11-17 (Vorlagen und Szenarien als HomeKit-Schalter)

**FRITZ!Box-Vorlagen und -Szenarien lassen sich in HomeKit per Knopfdruck, Siri oder Automation auslösen.** Opt-in über den neuen Block `templates`; ohne ihn ändert sich nichts.

## Neu

- **Taster je Vorlage oder Szenario** (`templates.include` mit Name oder Identifier, oder `templates.exposeAll`): Einschalten ruft `applytemplate` auf, nach etwa einer Sekunde springt der Schalter zurück auf Aus. Die Accessory-UUID kommt aus dem Identifier der Vorlage; Umbenennen in der FRITZ!Box ändert nichts an der Zuordnung in HomeKit. Anzeigename per `templates.names` überschreibbar.
- **Modus-Schalter** (`templates.modeSwitch`, z. B. „Urlaubsmodus“): Ein = Vorlage „Urlaub“, Aus = Szenario „Zuhause“. Die FRITZ!Box meldet nicht, welche Vorlage zuletzt aktiv war; der Zustand liegt deshalb in `persist/homebridge-fritz-platform-hb2.templates.json` und übersteht Neustarts. Schlägt das Anwenden fehl, bleibt der Schalter im alten Zustand und HomeKit erhält `SERVICE_COMMUNICATION_FAILURE`.
- **Szenarien:** Auslösen mit `applytemplate` auf den Szenario-Identifier (mit FRITZ!OS 8 bestätigt). Lehnt eine FRITZ!Box das ab (HTTP 400 oder `inval`), werden die Untervorlagen nacheinander angewendet (Warnung im Log).
- **Abgleich:** Vorlagenliste beim Start und alle `refreshMinutes` (Standard 60) neu lesen. Nicht vorhandene Einträge → Warnung; gelöschte Vorlagen → Schalter wird entfernt. Ist die FRITZ!Box nicht erreichbar, bleiben die Schalter und der Abgleich wird mit wachsendem Abstand wiederholt.
- **Session-ID:** wiederverwendet; bei HTTP 403 einmal neu anmelden und die Anfrage einmal wiederholen, danach Fehlermeldung mit Hinweis auf die Berechtigung „Smart Home“. Zeitlimit 9 s je Auslösung (unter dem HomeKit-Zeitlimit).

## Sonstiges

- `requestAHA` gibt die Session-ID in Debug-Ausgaben (`DEBUG=fritzbox:*`) nur noch maskiert aus.
- Entfernen eines Accessorys aus der internen Liste per UUID statt per Anzeigename (vorher konnten gleichnamige Accessories mit entfernt werden).
- CI: neuer Mocktest `ci/templates-mock-test.cjs`.

## Geprüft

- Mocktest (gemockte AHA-Antworten): XML mit Vorlage, Szenario mit `sub_templates`, leere Liste; SID-Wiederholung genau einmal, keine Schleife bei dauerhaftem 403; Szenario-Fallback; Taster setzt sich zurück; Modus-Schalter speichert, stellt nach Neustart wieder her und setzt bei Fehler zurück; fehlende Vorlage; verwaiste Schalter; keine Session-ID im Log.
- Lesend gegen eine FRITZ!Box 6690 Cable (FRITZ!OS 8): `gettemplatelistinfos` mit 7 Einträgen (1 Szenario mit 5 Untervorlagen) korrekt gelesen und zugeordnet; Wiederholung nach ungültiger Session-ID funktioniert.
- Live am 17.11.2026 (Freigabe Andreas) über den Client des Plugins: Vorlage „Urlaub“ → nach 8 s alle 4 Gruppen und 12 Regler auf 16 °C; Szenario „Zuhause“ direkt mit `applytemplate` ausgelöst (kein Fallback nötig) → Zeitpläne wieder wie vorher. Antwort der FRITZ!Box bei Erfolg: die interne ID der Vorlage bzw. des Szenarios (z. B. `60100`), je ca. 130 ms.
- Beobachtet: Eine Vorlage überschreibt auch von Hand gesetzte Solltemperaturen einzelner Regler.

# v1.3.4 — 2026-11-16 (Wizard: Speichern über Homebridge, Neustart-Angebot)

**Nach dem Speichern bietet Homebridge selbst den Neustart der FritzBox-Child-Bridge an.**

## Änderungen

- Schritt 5 übergibt die neue Konfiguration nur noch an die Homebridge-Oberfläche und aktiviert deren Knopf **Save** (deutsch: **Speichern**). Der eigene Knopf „Konfiguration speichern“ entfällt.
- **Save** speichert, schließt das Fenster und öffnet den Dialog „Restart Required“ mit genau der betroffenen Child-Bridge. Ein Plugin-Fenster kann selbst keinen Neustart auslösen; bisher fehlte dieser Dialog, weil der Wizard selbst speicherte.
- Der bisherige Hinweis „Neustart oben rechts“ war falsch (dort gibt es kein Neustart-Symbol) und entfällt.
- In den Schritten 1–4 bleibt **Save** ausgegraut; nach „Zurück“ aus Schritt 5 ebenfalls, damit nur die geprüfte Konfiguration gespeichert wird.

## Geprüft

- Config UI X 5.30.1 auf dem M4: Wizard bis Schritt 5, Save in Schritt 1–4 gesperrt und in Schritt 5 aktiv, nach Save Dialog „Restart Required“ mit der FritzBox-Child-Bridge; gespeicherte Konfiguration inhaltlich unverändert.

# v1.3.3 — 2026-11-16 (Wizard-Verbindungstest #1, Sicherheit, Homebridge-Verifizierung)

**Der Verbindungstest im Setup-Wizard hängt nicht mehr, und das Plugin hat keine bekannten Sicherheitslücken in seinen Abhängigkeiten mehr.**

## Wizard-Verbindungstest (#1)

- Antwortete die FritzBox nicht, wartete „Verbindung testen“ bisher endlos. Der Test bricht jetzt nach 15 Sekunden ab, die Geräteerkennung nach 30 Sekunden.
- Nach einem Abbruch prüft der Wizard die beteiligten Ports (TR-064, bei SSL zusätzlich 49443, Smart-Home-Schnittstelle Port 80) und nennt die wahrscheinliche Ursache, z. B. „SSL ausschalten“ oder „Zugriff für Anwendungen zulassen“.

## Sicherheit: FritzBox-Bibliothek übernommen

- `@seydx/fritzbox` (seit 2022 ungepflegt) ist jetzt Teil des Plugins (`src/lib/fritzbox/`, MIT-Lizenz beibehalten). `npm audit` meldete über diese Bibliothek 3 kritische, 1 hohe und 3 mittlere Schwachstellen (`crypto-js`, `class-validator`, `validator`, `class-transformer`, `xml2js` < 0.5). Jetzt: 0.
- Digest-Anmeldung an TR-064 neu mit Node-eigenem `crypto` (ersetzt `@mreal/digest-auth`), `xml2js` auf 0.6.2.
- Das FritzBox-Passwort wird nicht mehr zusätzlich als Basic-Anmeldung gesendet. Bisher ging es so bei jeder TR-064-Anfrage lesbar ins Heimnetz, auch bei eingeschaltetem SSL (die erste Anfrage läuft über HTTP).
- Jede Anfrage an die FritzBox hat ein Zeitlimit von 20 Sekunden; vorher konnte eine nicht antwortende FritzBox eine Abfrage unbegrenzt blockieren.
- Bei falschen Zugangsdaten wird die Digest-Anmeldung genau einmal versucht.

## Homebridge-Verifizierung

- `package.json`: Schlüsselwort `supports-hap`; `files`-Liste, damit nur Plugin-Dateien im npm-Paket landen.
- `config.schema.json`: Schema als `{ "type": "object", "properties": { … } }` (vorher ohne `type`, Felder direkt unter `schema`). Inhalt unverändert.

## Geprüft

- Alte und neue Bibliothek gegen eine FRITZ!Box mit 17 Smart-Home-Geräten, mit und ohne SSL: gleiche Gerätestruktur, gleiche Antworten der TR-064-Aktionen, AHA-Abfrage unverändert.
- Plugin 75 Sekunden in einer getrennten Test-Homebridge: 48 Geräte angelegt, Temperaturen, Batteriestände und Anwesenheit abgefragt, keine Fehler.
- Mock-FritzBox: falsches Passwort → genau eine Digest-Wiederholung, dann Fehlermeldung; keine Antwort → Wizard meldet nach 15 Sekunden mit Portdiagnose.
- Digest gegen das Beispiel aus RFC 2617; Syntax-, Lade- und Presence-Mocktest der CI.

# v1.3.2 — 2026-11-15 (Node 26)

**Node.js 26 wird offiziell unterstützt.** Homebridge 2.5 läuft auf Node 22, 24 und 26; das Plugin deklariert jetzt dieselben Versionen.

## Änderungen

- `engines.node`: `^22.12.0 || ^24.0.0 || ^26.0.0` (vorher ohne 26).
- CI testet Syntax, CJS-/ESM-Ladetest und den Presence-Mock-Test zusätzlich auf Node 26.
- Lokal geprüft mit Node 26.13.1: Syntax, Ladetests und Mock-Test grün.

## Breaking Changes

Keine.

---

# v1.3.1 — 2026-11-15 (Wizard: weniger Knöpfe)

**Schritt 5 des Setup-Wizards ist aufgeräumt.** Rückmeldung aus dem Betrieb: zu viele Knöpfe für eine Aufgabe.

## Änderungen

- Es gibt nur noch einen Speichern-Knopf: Der „Save“-Knopf von Config UI X wird im Wizard ausgegraut (`homebridge.disableSaveButton()`, bei älteren Versionen ohne diese Funktion bleibt er unverändert).
- Der Knopf „Homebridge jetzt neu starten“ entfällt. Er konnte aus dem Wizard heraus nicht neu starten (die Plugin-UI-Schnittstelle bietet das nicht an) und zeigte danach einen zweiten Hinweiskasten mit `sudo hb-service restart`. Nach dem Speichern erscheint jetzt ein einziger Hinweis: Neustart über das Symbol oben rechts in Config UI X.
- Einleitungstext von Schritt 5 gekürzt.

## Breaking Changes

Keine. Config-Format unverändert.

---

# v1.3.0 — 2026-11-15 (Presence als Opt-in)

**WLAN-Anwesenheit („Presence“) ist als optionale Funktion zurück.** Auf Anfrage aus der Community (Haushalt nur mit Apple-Geräten) zeigt das Plugin wieder an, ob ein Gerät — typisch ein iPhone — im Netz der FRITZ!Box ist. Standardmäßig ist die Funktion aus; sie wirkt nur für `presence`-Einträge mit `active: true`.

## Neuerungen

- **Presence-Sensor je Gerät**: Zuordnung über IPv4- oder MAC-Adresse (Groß-/Kleinschreibung egal), Accessory-Typ `occupancy` (Belegungssensor, Standard) oder `motion` (Bewegungssensor). Grundlage ist der vorhandene Code des Original-Plugins in `src/accessories/presence/`, nach dem Minimal-Patch-Prinzip wieder eingebunden.
- **Abmeldeverzögerung `offDelay`** (Standard **300 s**): Der Sensor meldet „weg“ erst, wenn das Gerät so lange nicht mehr verbunden war. Verhindert das Springen, wenn ein schlafendes iPhone kurz aus dem WLAN geht. Unter 60 s warnt das Log. `onDelay` (Standard 0 s) für die Anmeldung.
- **Optional „Anyone“** (jemand ist zu Hause) und **„Guest“** (Gerät im Gast-WLAN) über `options.presence`.
- **`config.schema.json`**: neuer Abschnitt „Presence (WLAN, optional)“ und `options.presence`.
- **Setup-Wizard**: Schritt 4 hat einen aufklappbaren Abschnitt „Anwesenheit per WLAN“ (Geräte anlegen, Anyone/Guest). Bestehende `presence`-Einträge werden beim erneuten Speichern übernommen und nicht mehr verworfen.
- **CI**: Mock-Test `ci/presence-mock-test.cjs` (Opt-in, Verzögerung, MAC-Abgleich, Anyone/Guest) auf Node 22 und 24.

## Korrekturen am übernommenen Code

- MAC-Adressen in Kleinbuchstaben wurden bisher verworfen bzw. nicht gefunden; jetzt werden sie normalisiert und ohne Beachtung der Schreibweise abgeglichen.
- Fehlt `offDelay`, gilt jetzt 300 s statt 0 s (vorher sprang der Sensor bei jeder kurzen WLAN-Abmeldung). Ein ausdrücklich gesetzter Wert, auch 0, bleibt erhalten.
- Aufruf von `historyService.getInitialTime()` im Motion-Pfad wird defensiv geprüft (siehe Issue #2).
- `src/accessories/presence/` ist nicht mehr in `.npmignore` ausgeschlossen (sonst fehlte der Code im npm-Paket).

## Nicht übernommen

Ping-Prüfung (`ping`, `threshold`) und Telegram-Meldungen (`blockTelegram`) des Original-Plugins.

## Breaking Changes

Keine. Ohne `presence`-Konfiguration verhält sich das Plugin wie v1.2.x. Wer aus dem Original-Plugin noch `presence`-Einträge mit `active: true` in der Config hat, bekommt diese Sensoren jetzt wieder angezeigt.

## Getestet

Mock-Test in der CI (Node 22/24) und Hardwaretest am 15.11.2026: Homebridge 2.4.0, FRITZ!Box mit drei FRITZ!Repeatern im Mesh, iPhone mit fester privater WLAN-Adresse. Anmeldung erkannt, 25 min gesperrtes iPhone ohne Fehlwechsel, Abmeldung nach 309 s (300 s Verzögerung + Polling), erneute Anmeldung erkannt. Nicht getestet: Dauerlauf über Nacht, Motion-Typ, Gast-WLAN.

## Bekannte Limitationen

- iPhones mit „private WLAN-Adresse: Rotierend“ wechseln die MAC; für das Heim-WLAN auf „Fest“ stellen (README).
- Die am iPhone angezeigte WLAN-Adresse kann von der abweichen, die die FRITZ!Box führt (beobachtet mit FRITZ!Repeatern im Mesh). MAC-Adresse aus der FRITZ!Box-Oberfläche nehmen oder besser die IPv4-Adresse dort dauerhaft zuweisen und die IP eintragen.
- Je Sensor nur eine Adresse.
- Die FRITZ!Box meldet nur „verbunden“, nicht „Person anwesend“. Erkennung frühestens nach einem Polling-Zyklus (`options.polling.timer`) plus Verzögerung.
- Jeder Zyklus fragt die Host-Liste der FRITZ!Box ab (zusätzliche Last).
- Der Bewegungssensor zeigt in der Eve-App keinen Verlauf (fakegato gestubbt).
- Die Charakteristik „Last Activation“ des Bewegungssensors zählt ab Start der Bridge (fakegato-Stub mit `getInitialTime()` aus v1.2.1).

---

# v1.2.1 — 2026-11-14 (Bugfix: Absturz bei offenem Fenster)

**Behebt #2.** Sobald ein Thermostat ein offenes Fenster meldete (`windowOpen: 1`) oder ein Kontakt-/Fenstersensor öffnete, stürzte die Child-Bridge mit `TypeError: historyService.getInitialTime is not a function` ab. Nach fünf Abstürzen stoppte Homebridge die Child-Bridge, und das ganze Plugin fiel aus, solange das Fenster offen war.

## Ursache

Der NoOp-Ersatz für fakegato-history in `src/platform.js` bildete nur `addEntry`, `cleanPersist`, `setExtraPersistedData` und `getExtraPersistedData` nach. Die Handler für `smarthome-contact` und `smarthome-window` rufen zusätzlich `getInitialTime()` auf, um die Eve-Werte `LastActivation` und `ClosedDuration` zu berechnen.

## Änderung

- Der Stub merkt sich beim Erzeugen den Zeitpunkt (Unix-Sekunden) und gibt ihn über `getInitialTime()` zurück. Die Eve-Dauerwerte zählen damit ab Start der Bridge.
- Abgleich aller `historyService.*`-Aufrufe in den aktiven Pfaden (`smarthome/`, `router/`, `extras/`): verwendet werden nur `addEntry` und `getInitialTime` – beide sind jetzt im Stub vorhanden.

## Breaking Changes

Keine.

---

# v1.2.0 — 2026-05-14 (Wizard Edit-Mode / Phase G)

**Setup-Wizard erhält Aktualisierungs-Routine.** Beim erneuten Aufruf des Wizards (z.B. um ein weiteres Gerät hinzuzufügen) werden die in `config.json` gespeicherten Einstellungen jetzt vorgeladen statt überschrieben. Damit ist der Hauptschmerz aus v1.1.x adressiert: manuell vergebene Tile-Namen, gewählter `accType` (z.B. `energy-light` statt `energy-temperature`) und Router-Switch-Zustände überleben einen Wizard-Re-Run unverändert.

## Hintergrund

Der Wizard in v1.1.x baute den `smarthome[]`-Array beim Speichern (Schritt 5) **immer aus dem In-Memory-State neu auf**. Dieser State wurde aber nur teilweise (Schritt 4 / Router-Switches) aus der bestehenden Config hydratisiert — Schritte 1–3 fielen jedes Mal auf Auto-Detection-Defaults zurück. Die sichtbare Folge: nach einem Wizard-Re-Run zeigte Apple Home wieder °C statt lx, und Tile-Namen wie „PV Einspeisung Hausanschluss" wurden auf „Aktuelle Einspeisung" zurückgesetzt.

## Neuerungen

- **`loadExistingConfig()`** — zentrale Lade-Funktion, die beim Wizard-Start einmal `homebridge.getPluginConfig()` aufruft und Master-Device + `smarthome[]` in `wizardState.existingConfig` ablegt. Single source of truth für alle Step-Hydrations.
- **Schritt 1 (Verbindung):** Connection-Felder wie bisher vorausgefüllt, jetzt aber über `loadExistingConfig()` statt eines lokalen IIFE — konsistenter Pattern.
- **Schritt 2 (Geräte):** Für jedes durch Discovery gefundene AIN wird geprüft, ob bereits ein `smarthome[]`-Eintrag existiert. Wenn ja: User-`accType` und Custom-Name übernehmen statt Auto-Detection-Default. `energy-light`-Einträge werden auf Wizard-State-Ebene zu `energy-temperature` normalisiert, damit Schritt 3 die AINs weiterhin erkennt (die °C/lx-Wahl lebt nun in `energyAccType`).
- **Schritt 3 (Energy 250 / OBIS-Tiles):** Tile-Namen aus existierender Config gruppiert nach Sub-AIN übernehmen — fehlende Channels (`current_power`, `total_energy`) werden mit Defaults aufgefüllt. Der `energyAccType`-Radio (°C vs lx) wird global aus der Existing-Config vorausgewählt: wenn irgendein OBIS-Tile `energy-light` nutzt, ist der Light-Radio vorausgewählt.
- **Schritt 4 (Router-Switches):** unverändert, war schon korrekt — fungierte als Pattern-Vorlage.
- **Schritt 5 (Speichern):** Neue **Diff-Vorschau** zwischen alter und neuer Config: zeigt Tile-Umbenennungen, accType-Wechsel, neue/entfernte Geräte und geänderte Router-Switches als Liste. Wenn nichts sich ändert: „Keine Änderungen"-Hinweis. Macht klar was passieren wird, bevor man auf Speichern klickt.
- **Bonus:** Summary-Counter in Schritt 5 zählen jetzt `energy-temperature` UND `energy-light` als „Energy-Tiles" (vorher wurde `energy-light` als „normales Gerät" gezählt).

## Breaking Changes

Keine. Bestehende Configs werden ohne Migration übernommen. First-Run-Verhalten (keine FritzPlatform-Sektion in `config.json`) ist unverändert: alle Defaults wie in v1.1.x.

## Bekannte Limitationen

- **Globaler vs. per-Tile-`energyAccType`:** Die Wizard-UI behandelt °C/lx als globale Einstellung für alle OBIS-Tiles. Wenn jemand manuell in der `config.json` gemischte Tiles erstellt hat (einige `energy-temperature`, einige `energy-light`), zeigt der Wizard nur den Wert „energy-light" an (sobald ein Tile light ist, gilt global light). Beim Speichern werden dann alle Tiles auf `energy-light` vereinheitlicht. Workaround für Mix-Setups: nicht den Wizard zum Speichern benutzen, sondern `config.json` direkt bearbeiten.
- **Diff zeigt nur das was sich gegenüber der gespeicherten Config unterscheidet** — nicht das was sich gegenüber dem letzten Wizard-Lauf unterscheidet. Das ist by design, aber bedeutet: wenn man den Wizard mehrmals öffnet und schließt, ohne zu speichern, sieht man trotzdem nur den Diff zur letzten gespeicherten Version.

---

# v1.1.1 — 2026-05-14 (LightSensor variant for energy tiles)

**Neuer accType `energy-light` als Alternative zu `energy-temperature`.** Beide nutzen dieselbe OBIS-Datenflow-Logik (Fritz!Smart Energy 250 sub-AINs), aber `energy-light` rendert die Werte als **LightSensor** (Einheit `lx`) statt **TemperatureSensor** (Einheit `°C`).

## Hintergrund

Apple Home rendert die zwei Sensor-Typen unterschiedlich:
- **TemperatureSensor:** prominentes Tile im Raum-View, °C-Einheit
- **LightSensor:** "passive sensor" im Status-Bereich oben, lx-Einheit — per Long-Press als Favorit ins Home-Tab holbar

Beide Einheiten (°C, lx) sind semantisch falsch für Energie-Werte. Manche Nutzer empfinden `lx` als abstrakter und weniger irreführend als `°C` (das auf Temperaturmessung schließen lässt). Außerdem kollidiert LightSensor weniger mit echten Temperatur-Sensoren wenn man viele davon hat (Thermostate etc.).

## Neuerungen

- **Neuer accType `energy-light`** (siehe `src/accessories/smarthome/energy-light/energy-light.accessory.js`). Eigenständiger Service, parallel zu `energy-temperature`. Beide bleiben dauerhaft verfügbar.
- **`config.schema.json`** mit neuer Option in der accType-Auswahl: "Energy Light (LightSensor, lx unit)".
- **Wizard Schritt 3** ergänzt um **Display-Auswahl** (Radio-Buttons): "Temperatur-Sensor (°C)" oder "Licht-Sensor (lx)". Pro Tile gilt die Auswahl beim Save.
- **Auto-Migration:** wenn ein Accessory den accType von `energy-temperature` zu `energy-light` wechselt (z.B. via Wizard-Re-Run), entfernt das Plugin den alten TemperatureSensor-Service sauber vor dem Anlegen des LightSensors.

## Breaking Changes

Keine. Bestehende `energy-temperature`-Configs laufen unverändert weiter. Wer auf LightSensor wechseln möchte: pro Smart-Home-Eintrag den `accType`-String von `"energy-temperature"` auf `"energy-light"` ändern, HB neu starten.

## Bekannte Limitationen

- **HAP minValue für AmbientLightLevel:** 0.0001 (nicht 0 möglich). Bei aktuellem Wert = 0 W (keine Last oder keine Einspeisung) zeigt das Tile `0.0001 lx` statt `0 lx`. Funktional kein Unterschied, kosmetisch leicht verwirrend für die Sekunde wo nix fließt.
- **LightSensor in Apple Home Status-Bereich:** standardmäßig wird das Tile nicht direkt im Raum angezeigt sondern in der Status-Zeile oben. Per Long-Press → "Im Zuhause anzeigen" als Favorit setzbar (siehe README).

---

# v1.1.0 — 2026-05-13 (Setup-Wizard Release)

**Neue Custom-UI mit Setup-Wizard.** Config UI X öffnet beim Klick auf das Plugin-Settings-Icon ab dieser Version unseren geführten 5-Schritt-Wizard statt des bisherigen JSON-Schema-Formulars. Das macht das Erstsetup deutlich freundlicher — kein Raten mehr bei Feldern wie `accType`, `obisChannel` oder AIN-Format.

## Neuerungen

- **`homebridge-ui/server.js` + `homebridge-ui/public/index.html`** — neuer Custom-UI-Server-Prozess der bei Plugin-Settings-Aufruf gestartet wird. Kommuniziert per IPC mit dem Config UI X Frontend.
- **5-Schritt-Wizard:**
  - **Schritt 1 — FritzBox-Verbindung:** Form mit Host/Port/SSL/TR-064/User/Passwort + "Verbindung testen"-Button. Backend ruft TR-064 + AHA-API live an, gibt actionable Hints bei Fehlern (ECONNREFUSED → "TR-064 aktivieren", 401 → "Smart Home Berechtigung fehlt", etc.).
  - **Schritt 2 — Geräte-Auswahl:** Auto-Discovery aller DECT-Geräte. Pro Gerät wird der `accType` anhand der von `@seydx/fritzbox` normalisierten Feldern (`.thermostat`, `.light`, `.switch`, `.powermeter`, `.temperature`, `.button`, `.blind`, `.alert`) automatisch vorgeschlagen. Nutzer kann pro Gerät einzeln overriden.
  - **Schritt 3 — Smart Energy 250 OBIS-Reader:** OBIS-Sub-AINs aus Schritt 2 werden nach Base-AIN gruppiert. Pro Reader werden 4 HomeKit-Tiles auto-vorgeschlagen (Aktueller Verbrauch + Gesamt Verbrauch + Aktuelle Einspeisung + Gesamt Einspeisung mit anpassbaren Namen).
  - **Schritt 4 — Router-Switches:** Checkboxen für Gast-WLAN, WPS, WLAN 2.4/5 GHz, DECT-Basis, AB, Rufumleitung, Reconnect. Vorausgewählt aus bestehender Config wenn vorhanden.
  - **Schritt 5 — Speichern + Apply:** Zusammenfassung, JSON-Vorschau mit maskiertem Passwort, Save via `homebridge.updatePluginConfig` + `homebridge.savePluginConfig`, Restart-Homebridge-Button.
- **Auto-Pre-fill aus bestehender Config:** Verbindungs-Schritt und Router-Switches lesen die aktuelle Config beim Öffnen und füllen Formularfelder/Checkboxen vor. Make-it-easy bei Migration und beim Editieren.
- **AIN-Suffix-Detection:** OBIS-Sub-AIN-Erkennung (`-1`/`-2`) korrekt priorisiert nach physischen Features — DECT 500 Lampen werden nicht mehr fälschlich als OBIS-Reader interpretiert (HAN-FUN-Sub-Unit mit `-1`-Suffix aber `.light`-Objekt).

## Breaking Changes

Keine. Bestehende Configs werden unverändert übernommen, das alte JSON-Schema-Form ist über den "Save"-Button (bottom-right) im Config UI X immer noch als Fallback erreichbar.

## Bekannte Limitationen

- **Standalone Config UI X:** `homebridge.savePluginConfig()` kann in Standalone-Modus die WebSocket-ACK nicht empfangen → wir racen den Save mit einem 3-Sek-Timeout. Datei wird trotzdem korrekt geschrieben.
- **Custom-UI-Icon:** wird im Config UI X Plugin-Tile erst nach Homebridge-Verified-Plugin-Approval angezeigt (Repo `homebridge/plugins`-Icons-Liste). Bis dahin Default-Lila-Homebridge-Icon.

---

# v1.0.0 — 2026-05-13 (First Production Release)

**Erstes stabiles Release** des `@pellebot/homebridge-fritz-platform-hb2`. Setzt die Code-Linie der `6.1.0-hb2patch.x` Pre-Releases fort, jetzt mit unabhängiger Versionierung und neuem npm-Paketnamen.

## Breaking Changes ggü. v6.1.0-hb2patch.1

- **npm-Paket umbenannt**: `@pellebot/homebridge-fritz-platform` → `@pellebot/homebridge-fritz-platform-hb2`. Der `-hb2`-Suffix macht explizit, dass dies die Homebridge-2.0-Linie ist. Migration:
  ```
  sudo npm uninstall -g @pellebot/homebridge-fritz-platform
  sudo npm install -g @pellebot/homebridge-fritz-platform-hb2
  ```
  Die `registerPlatform`-Kennung (`homebridge-fritz-platform`) ändert sich **nicht** — bestehende cached Accessories werden weiter gematched, kein iPhone-Re-Pairing.
- **Versionierung zurückgesetzt** auf `1.0.0`. Damit endet die Mitführung der Upstream-Version `6.x` aus dem Original. Eigene SemVer-Linie ab jetzt.

## Bug Fixes

- **Router-Companion-Switches (Wifi-Toggles, WPS, DECT, AB, Reconnect) reagierten nicht auf Tippen.** Root Cause: `case 'extra'` war beim Phase-1-Cleanup fälschlich als "out-of-scope" eingestuft und aus dem `platform.js`-Dispatch entfernt worden. Dadurch wurde `ExtrasAccessory` nie instanziiert, der `onSet`-Handler für die standardmäßige `On`-Charakteristik der Switch-Services nie registriert. HomeKit-Taps liefen ins Leere, die Tiles flipten zurück. Fix: `case 'extra'` wieder eingefügt, `ExtrasAccessory` wired den Switch-Service korrekt an `RouterHandler.set/get/change`.
- **WPS-State wurde falsch interpretiert.** `GetWPSInfo` liefert nach abgebrochenen WPS-Sessions häufig `WPSStatus: 'err_common'`. Die alte Logik `state = status !== 'off'` matchte das als "WPS ist an", obwohl der WPS-Modus in Wahrheit gestoppt war. Fix: Auf `WPSMode`-basierte Erkennung umgestellt — Tile ist nur ON wenn der Mode aktiv läuft (`pbc` / `pin`).

## Neuerungen

- **Neuer accType `energy-temperature`** für FRITZ!Smart Energy 250 OBIS-Reader (und ähnliche HAN-FUN-Stromzähler-Gateways). Exponiert die Powermeter-Werte als `TemperatureSensor`-Service, damit Apple Home den Zahlenwert nativ als Tile anzeigt und Verlaufsgraphen plottet — ohne Eve-App-Abhängigkeit. Config-Feld `obisChannel: 'current_power' | 'total_energy'` wählt zwischen aktueller Leistung (W) und kumulierter Energie (kWh). Trennung von Bezug/Einspeisung erfolgt automatisch über den AIN-Suffix: `-1` (OBIS 1.x) zeigt nur positive Power-Werte (Bezug), `-2` (OBIS 2.x) zeigt `|negative|` Power-Werte (Einspeisung). Trade-off: HomeKit zeigt die Einheit als `°C` an — semantisch falsch, aber funktional korrekt; Tile in der Home-App umbenennen für klare Lesart.
- **Energy-meter accType weiterhin verfügbar** als Alternative für Nutzer die lieber das Outlet-Tile mit Eve-App-Charakteristiken haben. Beide accTypes können parallel konfiguriert sein.

## Doku-Update

- `README.md` neu strukturiert: Production-Status, Geräte-Tabelle, Architektur-Erklärung, Migration-Guide für Energy 250. Lineage-Sektion (SeydX-Credit) in den Footer verschoben.
- `CHANGELOG.md`: Versionierungs-Hinweis aktualisiert auf `-hb2`-Paket.
- `DEBUG.md`, `CONTRIBUTING.md`: Paketnamen-Referenzen auf `-hb2`.

## Bekannte Limitationen (unverändert)

- **Apple Home Energy-Display nicht nativ**: Apple HomeKit hat keine "Power Meter"-Service-Klasse. Workaround über `energy-temperature` (TemperatureSensor-Missbrauch) ist der best-möglich Stand.
- **fakegato-history Stub**: keine historischen Eve-App-Graphen. Live-Werte funktionieren, Apple Home plottet Verlaufsgraphen für `energy-temperature`-Tiles nativ.

---

# v6.1.0-hb2patch.1 — 2026-05-11 (Polish-Release, beta)

**Folge-Release** zum Initial-Fork-Release vom gleichen Tag. Bringt vollwertige Router-Toggle-Unterstützung, ein deutlich schlankeres Config-UI-X-Schema und korrigiert den npm-Scope-Namen.

## Neuerungen

- **`custom.types.js` auf ES6-Klassen portiert** (Phase 1.2 der Roadmap). Die 21 Custom-Characteristics für WiFi-Toggles, WPS, DECT-Basis, Reconnect, AB, Rufumleitung, DNS, Phonebook, Caller/Called, Download/Upload/Ping sind wieder registriert. **Ergebnis: Router-Accessory mit `hide: false` funktioniert jetzt vollständig**, die entsprechenden Switches/Sensoren erscheinen in HomeKit. Service-Switch-Override aus dem Original wurde nicht portiert (HAP-v2-Risiko, nicht nötig — Charakteristiken werden dynamisch via `service.addCharacteristic()` zugewiesen).
- **`config.schema.json` von 73 KB auf 32 KB entschlackt** (Phase 2.1 der Roadmap). Out-of-Scope-Sektionen (presence, wol, network, childLock, callmonitor, extras, telegram) sowie unbenutzte Sub-Felder (options.presence, options.reboot) entfernt. Config UI X zeigt jetzt nur noch die Sektionen die tatsächlich vom Plugin gelesen werden: Name, Log, Devices, Smart Home, Options.

## Breaking Changes ggü. v6.1.0-hb2patch.0

- **npm-Scope-Namensänderung**: das Paket heißt jetzt `@pellebot/homebridge-fritz-platform`. Der zwischenzeitliche `@pellini`-Scope war ein Tippfehler. Falls du das alte Paket lokal installiert hast: `npm uninstall -g @pellini/homebridge-fritz-platform` und mit dem neuen Scope reinstallieren. Die `registerPlatform`-Kennung bleibt `homebridge-fritz-platform` (cached Accessories werden weiter gematched, kein iPhone-Re-Pairing).
- **`hide` Empfehlung gedreht**: in hb2patch.0 stand "`hide: true` ist Pflicht weil Router-Toggles crashen". Das ist mit diesem Release nicht mehr nötig. Default-Empfehlung jetzt `hide: false` (Router-Toggles sichtbar). Wer das nicht will, kann auf `hide: true` setzen.

## Bekannte Limitationen (unverändert ggü. hb2patch.0)

- **Apple Home Energy-Display fehlt**: Apple HomeKit hat keine native "Power Meter"-Service-Klasse. Energy-Meter-Werte nur in Eve App sichtbar.
- **fakegato-history Stub**: keine historischen Eve-App-Graphen. Live-Werte funktionieren.

---

# v6.1.0-hb2patch.0 — 2026-05-11 (Fork-Initial-Release, beta)

**Erste Version des Wartungs-Forks.** Migrationspatch für Homebridge 2.0 + Node 22/24, basierend auf `SeydX/homebridge-fritz-platform@6.0.19` (letzte gepublishte Upstream-Version).

## Breaking Changes ggü. v6.0.19

- **Subsysteme entfernt** (siehe README für Begründung): callmonitor, presence, network, wol, childlock, extras (DNS, alarm, wakeup, ringlock, phoneBook, fallbackInternet). Config-Einträge für diese Subsysteme werden ignoriert.
- **`fakegato-history` als No-Op gestubbt** — Eve-App-History-Graphen funktionieren nicht (kein HAP-v2-kompatibler Fork verfügbar). Live-Werte unverändert sichtbar.
- **Router-Accessory standardmäßig versteckt empfohlen** (`hide: true`). Die Custom-Charakteristiken für WiFi/DECT/WPS-Toggles sind in dieser Version nicht ES6-portiert; bei `hide: false` und konfigurierten Router-Options crasht der Child-Bridge-Start. → ✅ **Behoben in v6.1.0-hb2patch.1** (ES6-Port abgeschlossen, `hide: false` empfohlen).
- **Node-Mindestversion auf ≥22.12** angehoben. Node 14/16/18/20 nicht mehr supportet.
- **Homebridge ≥1.6 oder ≥2.0** als Engines-Range. HB 1.6/1.7 noch akzeptiert, getestet ist primär HB 1.8.5+ und HB 2.0.x.

## Neuerungen

- **HAP-NodeJS v2 Migration**: `BatteryService` → `Battery` Service (43 Stellen in 9 DECT-Files), `eve.types.js` von ES5-Function-Inheritance auf ES6-Klassen portiert mit String-Literal-basierten Format-/Perm-/Unit-Werten (HAP-Spec-konform, version-stabil).
- **ESM-Entrypoint** (`index.mjs`) via `createRequire`, internes `src/`-CommonJS-Tree unverändert (Minimal-Patch-Prinzip). `src/package.json` mit `type: commonjs` für korrektes Module-Scoping.
- **Neuer `accType: "energy-meter"`** (experimentell) für AVM Fritz!Smart Energy 250 im OBIS-Reader-Modus. Liest Sub-AINs `<base>-1` (OBIS 1.8 Bezug) und `<base>-2` (OBIS 2.8 Einspeisung), exponiert `CurrentConsumption` (W) und `TotalConsumption` (kWh) als Eve-Charakteristiken auf einem read-only Outlet-Service. Apple Home stock zeigt nur Plug-Tile; Werte in Eve App sichtbar.

## Bekannte Limitationen (in dieser Version — neuere siehe v6.1.0-hb2patch.1)

- **Router-Toggles deaktiviert**: WiFi 2.4/5GHz/Guest, WPS, DECT, AW, Reconnect, Download/Upload/Ping-Charakteristiken nicht funktional. Workaround: `hide: true` auf Router-Config. → **Behoben in v6.1.0-hb2patch.1**.
- **Apple Home Energy-Display fehlt**: Apple HomeKit hat keine native "Power Meter"-Service-Klasse. Energy-Meter-Werte nur in Eve App sichtbar.
- **fakegato-history Stub**: keine historischen Eve-App-Graphen. Live-Werte funktionieren.

## Migration-Hinweise

Wenn du von Upstream `homebridge-fritz-platform@6.0.19` upgradest (besser direkt auf v6.1.0-hb2patch.1 gehen — siehe oben):

1. Backup deines `~/.homebridge/` Verzeichnisses
2. `npm uninstall -g homebridge-fritz-platform`
3. `npm install -g @pellebot/homebridge-fritz-platform@beta` (oder via lokalem .tgz)
4. Config: ggf. veraltete Subsystem-Einträge entfernen (presence, callmonitor etc.)
5. Homebridge auf 1.8.5+ oder 2.0+ upgraden, Node 22/24 sicherstellen
6. Restart

Bei Beibehaltung der Device-Namen bleiben Accessory-UUIDs identisch — kein iPhone-Re-Pairing nötig.

---

# Historischer Changelog (Original-Plugin von SeydX)

Die folgenden Einträge stammen aus dem Upstream-Repo `SeydX/homebridge-fritz-platform`, eingestellt nach v6.0.19. Aus Transparenz und Nachvollziehbarkeit unverändert hier erhalten.

# v6.0.18 - 2021-10-06

## Bugfixes
- Minor Bugfixes

# v6.0.17 - 2021-10-06

## Other Changes
- Updated dependencies

## Bugfixes
- Fixed an issue where smarthome thermostat groups did not display the average current temperature
- Fixed an issue where starting wps failed and showed wrong state
- Fixed an issue where setting thermostat to max temperature (via FritzBox) displayed wrong state/temperature in HomeKit
- Fixed an issue where scenes/automations do not work properly with Smarthome thermostats
- Minor Bugfixes

# v6.0.16 - 2021-09-21

## Notable Changes
- **Presence**
  - Guest Wifi Presence: Occupancy/Motion sensor which will be triggered if someone is connected to the guest wifi (master device)

## Bugfixes
- Fixed an issue where number lookup didnt work properly (callmonitor)
- Fixed an issue where turning on the deflection affected only the first deflection in the list
- Minor Bugfixes

# v6.0.15 - 2021-09-19

## Other Changes
- Updated dependencies

## Bugfixes
- Fixed an issue where smarthome thermostat groups did not display the average current temperature
- Fixed an issue where smarthome buttons did not work properly
- Fixed an issue where router led state did not work properly
- Minor bug fixes

# v6.0.14 - 2021-07-08

## Bugfixes
- Fixed an issue where thermostats did not display the temperature value of the external temperature when `externTemperatureSensor` is enabled

# v6.0.13 - 2021-07-08

## Bugfixes
- Fixed an issue where changing color of smarthome lightbulbs showed wrong color/saturation

# v6.0.12 - 2021-07-08

## Notable Changes
- **Smarthome**
  - Changed "Humidity Sensor" from built-in sensor to a separate humidity sensor accessory
  - Added new `externTemperatureSensor` option for thermostat accessories to use the temperature value from the external temperature sensor setted up in the FritzBox GUI

## Other Changes
- Reduced minimum polling timer to `1`

## Bugfixes
- Fixed an issue where enabling temperature or humidity doesnt work for several smarthome accessories
- Fixed an issue where receiving an error during sending a telegram message caused homebridge to crash
- Fixed an issue where thermostat `open window switch` caused a warning on startup
- Minor bug fixes

# v6.0.11 - 2021-07-04

## Other Changes
- Updated dependencies
  
## Bugfixes
- Fixed an issue where buttons with 4 channels didnt work properly

# v6.0.10 - 2021-06-28

## Bugfixes
- Fixed an issue where authentication with a complex password didnt work

# v6.0.9 - 2021-06-28

## Bugfixes
- Fixed an issue where changing lightbulb color didnt work

# v6.0.8 - 2021-06-27

## Bugfixes
- Fixed an issue where restarting a router failed
- Minor bug fixes

# v6.0.7 - 2021-06-27

## Bugfixes
- Fixed an issue where presence user throw an erorr if it could not be found manually or in the hosts list
- Minor bug fixes
  
# v6.0.6 - 2021-06-27

## Other Changes
- Updated dependencies

## Bugfixes
- Fixed an issue where restarting a router failed
- Minor bug fixes

# v6.0.5 - 2021-06-23

## Other Changes
- Improved logging

## Bugfixes
- Fixed an issue where callmonitor (outgoing) not triggered correctly
  
# v6.0.4 - 2021-06-22

## Bugfixes
- Minor bug fixes
  
# v6.0.3 - 2021-06-22

## Notable Changes
- **Log**: 
  - Added multiple logging functions to config to allow adjusting the logging output.
- **Smarthome**:
  - **Buttons**: Added support for Telekom Wandtaster
- **Config**:
  - **Buttons**: Added `longPress` option to smarthome buttons

## Other Changes
- Updated dependencies

## Bugfixes
- Fixed an issue where presence devices with an ip address in the config could not be exposed to HomeKit.
- Minor bug fixes

# v6.0.2 - 2021-06-22

## Other Changes
- Better error handling in the backend

## Bugfixes
- Fixed an issue where extra characteristics was not polling
- Fixed an issue with Telegram where also the subtypes of an accessory was shown in the message
- Minor bug fixes

# v6.0.1 - 2021-06-21

## Bugfixes
- Minor bug fixes
- Cleaned up config.schema.json

# v6.0.0 - 2021-06-21
This update is by far the biggest update for `homebridge-fritz-platform`. To make adding new devices also easier for developers, the complete plugin has been rewritten and made modular. This should give all developers the possibility to read the code more easily and add new devices via PR themselves.

## Breaking Changes
- **Homebridge**
  - Dropped support for homebridge below v1.3.0
- **Devices**: 
  - Added `active` key to `devices` to enable/disable the device without removing it from config. Warning: Default value for `active` is false, this means, that if you DON'T adjust your config.json and add `"active": true` to the device, the device will be removed from HomeKit!
- **Smarthome**: 
  - Added `active` key to `smarthome` to enable/disable the device without removing it from config. Warning: Default value for `active` is false, this means, that if you DON'T adjust your config.json and add `"active": true` to the device, the device will be removed from HomeKit!
- **WOL**: 
  - Added `active` key to `wol` to enable/disable the device without removing it from config. Warning: Default value for `active` is false, this means, that if you DON'T adjust your config.json and add `"active": true` to the device, the device will be removed from HomeKit!
- **Network Monitoring**: 
  - Added `active` key to `network` to enable/disable the device without removing it from config. Warning: Default value for `active` is false, this means, that if you DON'T adjust your config.json and add `"active": true` to the device, the plugin will not notify you if the device is online/offline!

## Notable Changes
- **Child Lock**:
  - Added new `childLock` array into config to expose child lock switches for given device. Child Lock switches grants/denies acces to the internet for the given ip addresses.
- **Devices**: 
  - Added a new option `wifiUnits` to devices to manually set the available wifi units (support for multiple units like 1x 2.4Ghz and 2x 5Ghz)
  - Added a new option `reconnect` to device options to expose a Reconnect characteristic/switch which interrupt the internet access and reconnect (for changing external ip)
- **Smarthome**:
  - Blinds: Added `blind` as a new accessory (`accType`) type
  - Buttons: Added `button` as a new accessory (`accType`) type with 1/4 button support with oen polling timer (`timerSmarthomeButtons`) configurable under `options.polling.timerSmarthomeButtons`
  - Thermostat:
    - Added new `openWindow` option to expose an switch to manually trigger open/close window
  - Outlet:
    - Added new `startValue` option which is used for notification via telegram when device started (current power consumption above this value) or ended (current power consumption below this value)
- **Extras**:
  - Added new `dnsServer` option to `extras` config to expose a switch which toggles the dns server from fritzbox to "internet provider" or "own dns server"
  - Added new `fallbackInternet` option to `extras` config to expose a switch which toggles the fallback internet option from fritzbox
- **Presence**: 
  - Moved `onDelay` and `offDelay` from options.presence to presence user to allow separate values for each user
- **Callmonitor**:
  - Added `incomingFrom` array into callmonitor options to allow trigger callmonitor only for speicifc numbers
- **Telegram**:
  - Added `outlet.started` and `outlet.finished` as a new option to notify via Telegram if device is started/finished
- **Options**: 
  - Removed `onDelay` and `offDelay` from options.presence
  - Added `timerSmarthomeButtons` to options.polling
- **Polling**: 
  - Refactored `exclude` list. Now, only following type of accessories/characteristics can be excluded from polling: `dsl` (accessory name), `cable` (accessory name), `repeater` (accessory name), `wifi_2ghz`, `wifi_5ghz`, `wifi_guest`, `wps`, `led`, `lock`, `aw`, `dect`, `deflection`, `ringlock`
  - Minimum/Default polling timer (seconds) increased to 15 seconds

## Other Changes
- The code has been refactored (again)
- Adjusted config.schema.json to reflect the changes mentioned above
- Updated dependencies

## Bugfixes
- Minor bug fixes

# v5.1.2 - 2021-05-30
- Fix CreateUrlSID for DECT

# v5.1.1 - 2021-05-30
- Bump dependencies

# v5.1.0 - 2021-05-20
- Refactored backend module `@seydx/fritzbox`
- Some minor improvements and bugfixes
- Bump dependencies

# v5.0.33 - 2021-05-19
- Fixed an issue where changing temperature from thermostat was not possible with Siri
- Bump dependencies
- Minor bugfixes and improvements

# v5.0.32 - 2021-03-22
- Bugfix

# v5.0.31 - 2021-03-16
- Added "cooling" state to HeaterCooler

# v5.0.30 - 2021-03-16
- Changed Smarthome Thermostat Service to HeaterCooler Service

**WARNING**

This change will break your automations with your smarthome thermostats because they will be removed from HomeKit and re added again as a new type of thermostats!

# v5.0.26 - 2021-03-14
- Fixed characteristic warnings from eve characteristics (fakegato)
- Bump dependencies

# v5.0.25 - 2021-02-28
- Fix [#157](https://github.com/SeydX/homebridge-fritz-platform/issues/157)
- Fix [#139](https://github.com/SeydX/homebridge-fritz-platform/issues/139)

# v5.0.24 - 2021-02-28
- Fixed broadband

**INFO: ** If you have "Broadband" active you have to deactivate it after the update, restart HB and reactivate "Broadband" !

# v5.0.23 - 2021-02-28
- Refactored broadband again

# v5.0.22 - 2021-02-27
- Refactored broadband

# v5.0.21 - 2021-02-24
- Bugfixes

# v5.0.20 - 2020-12-05
- Fix smarthome humidity

# v5.0.19 - 2020-12-05
- Fixed answering machine
- Improved debug for smarthome devices/groups

# v5.0.18 - 2020-12-04
- Updated config.schema.json to support humidity sensor

# v5.0.17 - 2020-12-04
- Added humidity sensor for supported smarthome devices (currently available only with Fritz!OS 7.24)

# v5.0.16 - 2020-11-27
- Bugfixes

# v5.0.15 - 2020-11-27
- Added new option to expose grouped smarthome devices.
- Adaptive Lighting
- Bugfixes

### Grouped Smarthome Devices
Grouped Smarthome Devices can be exposed as Lightbulbs, Switches/Outlets or a combination of both. If the group has a lightbulb AND a switch, the accessory will get both services and additionally (if enabled and supported by the device) a temperature sensor. The grouped switches/outlets and switch-lightbulbs comes also with FakeGato support and "ReadOnly" possibility. Lightbulbs and Switch-Lightbulbs also supports adaptive lighting.

# v5.0.14 - 2020-11-22
- Fixed ColorUtils for Smarthome Lightbulbs
- Removed waitFor* timeout for LightBulbs and Thermostats

# v5.0.13 - 2020-11-15
- Added new option: "cityPrefix" for callmonitor for better call detection
- Added new option: "active" for user (presence) to easily switch between enabled/disabled
- Added new option: "blockTelegram" for user (presence) to block sending telegram notification
- Phonebook improvements
- Added custom FakeGato timer for all FakeGato enabled accessories to fix gaps is histories
- Bugfixes

# v5.0.12 - 2020-11-15
- Fixed a bug with smarthome-window battery service
- Added function to remove battery service
- Bugfixes

# v5.0.11 - 2020-11-15
- Added more information to callmonitor telegram (now % will be replaced with your home nr)
- Replaced Telegraf with FormData
- Bugfixes

# v5.0.10 - 2020-11-15
- Added countryPrefix option to Callmonitor tu spport FritzBox devices without VOIP function
- Disabled AdaptiveLighting (not supported with official homebridge release, coming back with homebridge v1.3)
- Changed callmonitor incomingTo/outgoingFrom logic
- Bugfixes
- Bump FakeGato

# v5.0.9 - 2020-11-14
- Support for apple daptive lighting (coming with hb 1.3) for smarthome lightbulbs
- Bugfixes

# v5.0.8 - 2020-11-12
- Added support for color lightbulbs (eg DECT500)
- Bugfixes

# v5.0.7 - 2020-11-11
- Added new smarthome types (window/temperature)
- Fixed smarthom lightbulb
- readOnly for smarthome switch
- Added broadband again to meshMaster as characteristic (API)
- Bump fritzbox dep to fix username/passwords with special chars

# v5.0.6 - 2020-11-10
- Fixed callmonitor caller/called nr

# v5.0.5 - 2020-11-10
- Fixed callmonitor outgoing call

# v5.0.4 - 2020-11-10
- Fixed phonebook fetching numbers
- Updated fritzbox dep to allow special chars
- Fixed config.schema.json copy&paste

# v5.0.3 - 2020-11-10
- Fixed phoneBook readJson function

# v5.0.2 - 2020-11-10
- Fixed wol switch

# v5.0.1 - 2020-11-10
- Support for homebridge v1.3.0

# v5.0.0 - 2020-11-10
- Completely rewritten
- New: Homebridge (latest/beta) Support
- New: Config UI X Integration
- New: Polling with additional functions (exclude accessories)
- New: Possibility to display all 'Extras' like Wifi, Alarm, Led etc etc as Characteristic or as a separate switch in Apple Home
- New: Network Watch
- New: Configurable Callmonitor names
- New: Group Callmonitor sensors
- New: DECT station
- New: Ability to hide devices (router)
- New: Additional ping for presence
- New: Ability to change accessory typ for presence and anyone sensor, with FakeGato support
- New: Smarthome devices with FakeGato Support
- New: Smarthome Outlet Accessory with Fakegato for powermeter
- New: Smarthome Window Accessory with Fakegato for devices with built in windowOpen function
- New: Support for SmartHome Lights (only on/off and brightness)
- Removed: Broadband for compatibility reasons

**BREAKING CHANGES**

The new version is not compatible with version < 5! If you use version < 5 of this plugin, please remove it from Homekit/Homebridge before updating!

# v4.1.0 - 2019-06-16
- "Ping" feature was added as an extra check (if enabled in config.json)
- Phonebook Bugfix

# v4.0.9 - 2019-05-25
- Refactored Broadband measurement

# v4.0.8 - 2019-05-25
- Bugfixes (generating SID)

# v4.0.7 - 2019-05-24
- Bugfixes (callmonitor)
- Better debug (smarthome)

# v4.0.6 - 2019-05-22
- Refactored phoneBook
- Added "Blacklists" to Phonebook

# v4.0.4 - 2019-05-20
- Added better state detection for repeater

# v4.0.3 - 2019-05-20
- Bugfixes (SID)

# v4.0.2 - 2019-05-20
- Added option to disable auto search

# v4.0.1 - 2019-05-20
- Bugfixes
- Cleanup code

# v4.0.0 - 2019-05-19
- Refactored code
- Refactored API
- Support async/await
- Add automatically all supported devices in network to config
- Added own debug params (FritzPlatformApi,FritzPlatformTR064,FritzPlatformLUA)
- Auto config generator/validator at start
- Bugfixes


# v3.2.4 - 2019-04-26
- Bugfix


# v3.2.3 - 2019-04-24
- Bugfix (extReboot Telegram)


# v3.2.2 - 2019-04-24
- [NEW] Markdown Support for telegram notifications


# v3.2.1 - 2019-03-22
- Bugfixes
- Code cleanup

# v3.2 - 2019-03-21
- [NEW] Presence: new function 'onDelay'
- [NEW] Smarthome: New accessory (contact sensor) for **window open active** function (thermo)
- Code cleanup

# v3.1.5 - 2019-03-19
- Bump dependencies
- Code cleanup

# v3.1.4 - 2019-03-18
- [NEW] It is now possible to add multiple numbers to "incomingTo" and "outgoingFrom" (Callmonitor)
- Code cleanup
- Bugfixes

# v3.1.3 - 2019-03-18
- Rewrite smarthome (fixed a bug with 404 not found error)

# v3.1.2 - 2019-03-17
- Bugfixes

# v3.1.1 - 2019-03-17
- Bugfixes (Smarthome, presence)

# v3.1.0 - 2019-03-17
- Smarthome: Changed "switch" accessory to "outlet" accessory
- Smarthome: Better "present" detection for smarthome devices
- PhoneBook: Auto refresh phonebook (polling: 1h)

Info: If you have Smarthome devices of type "switch" please REMOVE it first from HomeKit and config.json, restart homebridge and be sure that the accessory is removed from HomeKit! Re-add it again to config.json with the same parameter as before! This time it will expose as "outlet" to HomeKit, otherwise it can break your setup!

# vv3.0.7 - 2019-03-16
- Fixed a bug with smarthome

# v3.0.6 - 2019-03-16
- Fixed a bug with callmonitor (outgoing calls)
- Added "test" file

# v3.0.5 - 2019-03-16
- Fixed a bug with empty config.json
- Fixed several bugs with smarthome
- Added 'present' function to smarthome

# v3.0.4 - 2019-03-03
- Fixed a bug with fetching SIDs for multiple devices

# v3.0.3 - 2019-03-03
- Added new function to callmonitor: Specify numbers for "incoming to" and "outgoing from" calls (usefull if using multiple numbers at home and want to trigger only for specified number in config

# v3.0.2 - 2019-03-02
- Added new function to devices: "Read Only" 

# v3.0.1 - 2019-03-02
- Fixed FakeGato for callmonitor and smarthome devices

# v3.0.0 - 2019-03-02

**Breaking changes, remove v2.x first before continue! Check also the new [example-config.json](https://github.com/SeydX/homebridge-fritz-platform/blob/master/example/example-config.json) !**

- **[NEW]** Callmonitor with extended FakeGato support
- **[NEW]** Callmonitor PhoneBook with auto prefix functionality
- **[NEW]** Callmonitor PhoneBook ultra fast storing
- **[NEW]** Support of BETA FritzBox firmware
- **[NEW]** Support of MESH functionality to decrease request amounts
- **[NEW]** Ring Lock
- **[NEW]** Fallback if no connection
- **[NEW]** Better debug logger (-D)
- **[NEW]** SmartHome Devices (plugs, contact sensors and thermostats)
- **[NEW]** SmartHome Switch accessory with external temp sensor accessory
- **[NEW]** FakeGato for smarthome devices
- **[FIX]** Better presence detection
- **[FIX]** Bugfixes and Speed improvements
- **[BETTER]** Rewritten dynamic platform
- **[BETTER]** Resource efficient
- **[REMOVE]** Presence as motion sensor
- **[REMOVE]** FakeGato for presence sensor

# v2.8.0 - 2018-02-11
- Fix TR064 Api

# v2.7.1 - 2018-06-20
- Bugfixes
- Note: "smarthome" were changed in config.json! Please check before update. ([example-config.json](https://github.com/SeydX/homebridge-fritz-platform/blob/master/example/example-config.json#L98))
- Note: 'thermo' & 'contact' currently not supported (smarthome)

# v2.7.0 - 2018-06-19
- Added [Smarthome devices](https://github.com/SeydX/homebridge-fritz-platform/blob/master/docs/config/Smarthome.md) 
- Code cleanup
- Better error handling
- Bugfixes
- Added own reboot functionality to repeater. [example-config.json](https://github.com/SeydX/homebridge-fritz-platform/blob/master/example/example-config.json#L110)
- Removed repeater reboot from main device

# v2.6.4 - 2018-06-18
- Bugfixes
- Code cleanup
- Better error handling

# v2.6.2 - 2018-06-18
- Code clean up
- Bugfixes
- Added "[refresh wifi canal](https://github.com/SeydX/homebridge-fritz-platform/blob/cbe48c0a2b9b86bf9706711c19e4eb4f684f01f5/example/example-config.json#L23)"

# v2.6.0 - 2018-06-17
- Bugfixes
- Remote Login possibility [see docs](https://github.com/SeydX/homebridge-fritz-platform/blob/master/docs/config/FritzBox.md)
- Updated dependencies
- Better interaction with the TR064 module

# v2.5.1 - 2018-06-15
- Bugfixes
- Code cleanup

# v2.5.0 - 2018-06-15
- Bugfixes
- Integrated tr064 api
- Speed up
- Code cleanup

# v2.4.4 - 2018-06-14
- Fixed callmonitor telegram notification
- Fixed Repeater state

# v2.4.3 - 2018-06-13
- Bugfixes
- Clean up code

# v2.4.2 - 2018-06-13
- Bugfixes
- Added called nr to callmonitor and telegram (% in config.messages.incoming as dynamic input)
- Added more flags to LogUtil
- Increased min timeout limit from 5s to 10s
- Better error handling
- Reboot function to repeater main switch > if switch off > reboot

# v2.4.1 - 2018-06-12
- Updated dependencies
- Fixed a bug in TR064 module that caused "Auth. Failed" by multiple requests

# v2.4.0 - 2018-06-11
- Fixed telegram notification for callmonitor

# v2.3.8 - 2018-06-11
- Changed presence polling
- Added possibility to remove/add "Anyone" sensor from config.json (see [example-config.json](https://github.com/SeydX/homebridge-fritz-platform/blob/master/example/example-config.json))

# v2.3.7 - 2018-06-11
- Better presence detection
- Changed telegram notification for presence (see [example-config.json](https://github.com/SeydX/homebridge-fritz-platform/blob/master/example/example-config.json))
- Changed telegram function (possibility to choose which message should pushed as notification, if any message field = "" or not exist, you will not receive any notification for only this function without affecting other functions)
- Polling limit reduced from 10s to 5s
- Bugfixes
- New [Debug tool](https://github.com/SeydX/fritzplatform-util)

# v2.3.6 - 2018-06-08
- Fixed Auth. failure (presence)
- Fixed Telegram push notification (presence)

# v2.3.4 - 2018-06-08
- Fixed Auth. failure (presence)

# v2.3.3 - 2018-06-08
- Changed presence structure (see [example-config.json](https://github.com/SeydX/homebridge-fritz-platform/blob/master/example/example-config.json))
- An error has been fixed that caused the presence sensors not to switch correctly (if no presence detected)
- Improved presence adresse detection
- Possiblitiy to add ip adress to presence

# v2.3.2 - 2018-06-08
- Added "type" option to presence sensors (motion/occupancy)
- Fixed a bug with presence delay
- Update dependencies
- Clean up code

# v2.3.1 - 2018-06-07
- Added type to config.json to support cable router _("type":"cable" , Default: "type":"dsl")_

# v2.3.0 - 2018-06-07
- Added "delay" option to presence
- Bugfixes (callmonitor)
- Fixed a bug with initializing config.json

# v2.2.7 - 2018-06-07
- Added ip information for Reboot and Reconnect
- Clean up code

# v2.2.5 - 2018-06-06
- Created initial basic accessory and initial work
