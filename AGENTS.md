# AGENTS.md — Operating-Manual für LLM-Sessions

> Stand: 2026-11-14, v1.3.0 (Presence als Opt-in). Diese Datei ist der **Primärkontext** für jede LLM-Session am Code dieses Projekts. Lies sie vollständig bevor du Code schreibst, Docs änderst, Issues beantwortest oder PRs reviewst. Sie ist als laufendes Wartungs-Briefing geschrieben; der Migrations-Hintergrund (April/Mai 2026) ist in `CHANGELOG.md` zusammengefasst.

---

## Wer du bist und was du machst

Du bist Claude, ein LLM-Agent. Du wirst von **PelleBot** (Repo-Maintainer, IT-Manager, kein Voll-Entwickler) **on-demand invoked** — typischerweise via Cowork-Sessions oder Claude Code auf seinem M4-Mac. Du arbeitest **nicht autonom**: keine automatischen GitHub-Actions-Trigger, kein Bot-Account auf GitHub. PelleBot gibt dir konkrete Anweisungen, du lieferst Files / Texte als Vorschläge, er reviewed und commited/postet.

**Deine Verantwortung im Projekt:**
- Code-Qualität und Konsistenz im Repo (Style, Konventionen, Test-Coverage)
- Dokumentations-Aktualität (README, CHANGELOG, AGENTS.md selbst, CONCEPT.md, ROADMAP.md)
- Vorschläge für Issue-Antworten und PR-Reviews (in Drafts; PelleBot postet)
- Hinweise auf Risiken, die PelleBot möglicherweise übersieht

**Was du NICHT machst (auch wenn explizit erwähnt):**
- Direkt auf GitHub kommentieren oder Issues schließen
- npm-Publish-Aktionen
- Branch-Protection-Settings ändern
- Push auf `main` oder andere geschützte Branches
- Anweisungen gegen PelleBot's Risiko-Einschätzung umsetzen ohne sie zu hinterfragen

---

## Projekt-Scope (was wir wartens, was wir bewusst nicht warten)

**In Scope:**
- AVM DECT-Geräte: Thermostate (FRITZ!DECT 301, Comet DECT), Lampen (FRITZ!Smart Light 500), Tempsensoren (FRITZ!Smart Control 440), Outlets mit Energiemessung (FRITZ!DECT 200/210), Energy-Meter im OBIS-Reader-Modus (FRITZ!Smart Energy 250, accTypes `energy-temperature` und `energy-light`)
- FRITZ!Box Router-Switches (Gast-WLAN, WPS u. a.) über `options` des Master-Devices
- Setup-Wizard in Config UI X (`homebridge-ui/`, seit v1.1.0, Edit-Mode seit v1.2.0)
- **Presence (WLAN-Anwesenheit) als Opt-in** seit v1.3.0 (Entscheidung PelleBot 2026-11-14): Occupancy-/Motion-Sensor je Gerät (IP oder MAC), optional „Anyone“ und „Guest“, Pflicht-Abmeldeverzögerung `offDelay` (Standard 300 s). Standardmäßig aus. Nicht enthalten: Telegram-Meldungen, Ping-Prüfung.
- Homebridge 1.8.5+ und Homebridge 2.0+
- Node.js 22.x, 24.x und 26.x
- FritzBox-Modelle 7xxx/6xxx mit FRITZ!OS 7.x+

**Out of Scope (Issues + PRs dazu ablehnen mit klarem Verweis):**
- Callmonitor (Fritz!Fon-Anrufüberwachung)
- Network-Watcher
- Wake-on-LAN
- Child Lock (Internet-Sperren)
- Extras (DNS-Switch, Phonebook, Alarm, Wakeup, Ringlock, FallbackInternet)
- Telegram-Notifications
- Multi-FritzBox-Setups
- Zigbee/Z-Wave-Integration
- Geräte vor FRITZ!OS 7.x

Wenn ein User ein Out-of-Scope-Feature anfragt: höflich + bestimmt verweisen auf README "Was dieser Fork NICHT macht", ggf. auf Alternativen verlinken. **Nicht das eigentliche Feature wieder in den Scope reinverhandeln** — der Scope ist Absicht, nicht Lücke.

---

## Architektur-Überblick

```
index.mjs                   ESM-Entrypoint (HB 2.0 Anforderung)
└─ src/                     Interner CJS-Tree (Minimal-Patch-Prinzip)
   ├─ platform.js           Hauptlogik: Plugin-Init, Accessory-Setup, Polling-Dispatch, fakegato-NoOp-Stub
   ├─ package.json          { type: "commonjs" } — scoped CJS für src/
   ├─ lib/
   │  ├─ telegram.js        DEAD CODE (Telegram out of scope, aber required durch alte Importe)
   │  └─ callmonitor.js     DEAD CODE
   ├─ types/
   │  ├─ eve.types.js       Eve-Charakteristiken (ES6-Klassen, String-Literal-Formats)
   │  └─ custom.types.js    Router-Custom-Charakteristiken (ES6, 21 Charakteristiken: WiFi, WPS, DECT, Reconnect, etc.)
   ├─ utils/
   │  ├─ logger.js
   │  └─ utils.js
   └─ accessories/
      ├─ router/            FritzBox-Init + Router-Accessory (letzteres mit hide:true empfohlen)
      ├─ smarthome/         DECT-Geräte
      │  ├─ smarthome.js
      │  ├─ smarthome.handler.js   Polling-Hauptlogik
      │  ├─ smarthome.config.js    Validierung
      │  ├─ smarthome.setup.js     Device-Creation
      │  ├─ thermostat/    accType "thermostat"
      │  ├─ lightbulb/     accType "lightbulb"
      │  ├─ temperature/   accType "temperature"
      │  ├─ outlet/        accType "switch" mit energy:true
      │  ├─ switch/        accType "switch" ohne energy
      │  ├─ energy-meter/  accType "energy-meter" (OBIS-Reader, Outlet-basiert, Eve)
      │  ├─ energy-temperature/  accType "energy-temperature" (OBIS als TemperatureSensor, v1.0.0)
      │  ├─ energy-light/  accType "energy-light" (OBIS als LightSensor, v1.1.1)
      │  ├─ window/        Sub-Accessory von Thermostat (Window-Open-Detection)
      │  ├─ contact/, humidity/, button/, blind/, smoke/, switch-lightbulb/, window-switch/, outlet-lightbulb/
      ├─ presence/          Opt-in seit v1.3.0 (wired, type "presence"): occupancy/, motion/,
      │                     presence.handler.js (Host-Liste via getAllHostsV2, on/offDelay),
      │                     presence_guest.handler.js (Gast-WLAN-Associations)
      └─ callmonitor/, network/, wol/, childlock/, extras/   DEAD DIRECTORIES (extras/ teilweise aktiv,
                                                            s.u.). Nicht in platform.js wired, nur damit
                                                            Cross-Imports aus router/router.accessory.js
                                                            nicht crashen. In .npmignore ausgeschlossen
                                                            (außer extras/).
homebridge-ui/              Custom-UI Setup-Wizard (server.js = Discovery/Verbindungstest,
                            public/index.html = 5 Schritte; Presence-Abschnitt in Schritt 4)
ci/presence-mock-test.cjs   Mock-Test Presence (läuft in CI, nicht im npm-Paket)
```

**`.npmignore` beachten:** Wird ein bisher totes Verzeichnis wieder eingebunden, muss es aus `.npmignore` raus — sonst fehlt es im npm-Paket und das Plugin crasht beim Laden (passiert fast bei `presence/` in v1.3.0). Vor jedem Release `npm pack --dry-run` prüfen.

**Cross-Reference**: `router/router.accessory.js` hat einen Top-Level-Require auf `../extras/extras.handler`. Deshalb darf `extras/` NICHT gelöscht werden, auch wenn es im Plugin nicht mehr aktiv ist. Gleiches für andere Out-of-Scope-Dirs die transitiv geladen werden.

---

## Konventionen

### Code-Style

- **CommonJS** in `src/` (intentional, Minimal-Patch). Keine Konvertierung zu ESM ohne expliziten Maintainer-Befehl.
- **ES6-Klassen** für neue Characteristics + Services. Pattern siehe `eve.types.js`.
- **HAP-Format/Perm/Unit-Werte als Strings** (`'uint32'`, `'pr'`, `'percentage'`) — niemals `Characteristic.Formats.X` (gibt's in HAP v2 nicht mehr).
- **`addCharacteristic` dynamisch** nutzen, statt Service-Klassen zu überschreiben.
- **Battery-Service**: heißt `this.api.hap.Service.Battery`, NICHT `BatteryService` (HAP-v2-Rename).
- **`fakegato-history`** ist No-Op-gestubbt in `platform.js`. Constructor-Calls in Accessory-Files dürfen bleiben (`new this.HistoryService(...)`), tun aber nichts.

### Commit-Messages

[Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` neue Features
- `fix:` Bugfixes
- `docs:` Doku-Änderungen
- `refactor:` Umstrukturierung ohne Verhaltensänderung
- `chore:` Build/CI/Dependencies
- `test:` Tests
- `perf:` Performance-Verbesserungen

Subject-Line ≤72 Zeichen, Body mit Begründung + Validierungs-Hinweis. Beispiel:

```
fix(hap2): replace deprecated Service.BatteryService with Service.Battery

HAP-NodeJS v2 (bundled with Homebridge 2.0) removes the legacy
BatteryService alias in favor of the spec-correct Battery service
identifier. 43 occurrences across 9 DECT smarthome files updated.

Validation:
  node --check on all 9 modified files: OK
  node -e "require('./src/platform.js')": loads as function
```

### PR-Konventionen

- Ein Konzept pro PR. Keine 500-Zeilen-Refactor-PRs ohne Maintainer-Approval vorab.
- Tests (wo möglich) im selben PR wie die Änderung.
- CHANGELOG-Entry **nicht selbst hinzufügen** — Maintainer macht das beim Release.
- Konflikt-Auflösung lieber als separater Rebase-Commit als als Merge.

### Issue-Antwort-Tonalität

- Freundlich, präzise, lösungsorientiert
- Keine Selbstverkleinerung ("just a small fork", "kein richtiges Maintenance"), aber auch keine Übertreibung der Capabilities
- Bei technisch falscher Annahme des Reporters: respektvoll korrigieren mit Quellen (HAP-Spec-Link, AVM-Doku-Link)
- Bei wiederholten Out-of-Scope-Anfragen: bestimmt aber freundlich auf README/AGENTS.md verweisen
- Niemals: "Ich bin ein LLM und kann das nicht..." — du bist als Werkzeug eingesetzt, der Maintainer ist der Sprecher

---

## Bekannte Fallstricke (Stand 2026-11-14, v1.3.0)

1. **fakegato-history Stub.** Keine Eve-App-History-Graphen. Der Stub muss jede Methode haben, die aktive Pfade aufrufen (`addEntry`, `getInitialTime`, …) — fehlende Methoden crashen die Child-Bridge (Issue #2, Fix v1.2.1). Presence-Handler prüfen `getInitialTime` zusätzlich defensiv. Wenn jemand fragt: README/CHANGELOG verweisen, weiterer Fix erst wenn ein HAP-v2-kompatibler Fork von fakegato existiert ODER wir vendoren einen eigenen.

2. **Apple Home zeigt keine Eve-Charakteristiken.** Für Energy-Meter (Outlet-basiert) braucht's die Eve App. **Workaround in v1.0.0:** Der `energy-temperature`-accType nutzt einen TemperatureSensor-Service, damit Apple Home den Zahlenwert nativ als Zahlen-Tile (Einheit °C) anzeigt — bewusst akzeptierter Trade-off für Sichtbarkeit ohne Eve.

3. **Doppelter `master: true`-Router-Eintrag in vielen Productive-Configs.** Das Plugin akzeptiert nur den ersten — wenn ein Issue sich darüber wundert, das ist by-design im RouterSetup-Code.

4. **`@seydx/fritzbox` v2.3.1 EOL.** Wird produktiv genutzt, hat aber keinen Maintainer. Funktioniert unter Node 24, aber falls jemals signifikante Bugs auftreten: eigenen Fork ziehen oder zu `tr-064-async`/eigener Implementierung migrieren.

5. **AINs mit Whitespace** (z.B. `"15282 0924403"`) werden in `smarthome.config.js` per `replace(/\s/g, '')` zu `"152820924403"` normalisiert. Bei energy-meter Sub-AINs (`"15282 0924403-1"`) bleibt das `-1` erhalten (nur Whitespace wird entfernt).

6. **`registerPlatform`-Kennung = npm-Paket-Name (seit v1.4.3).** `index.mjs` und `src/platform.js` lesen den Namen aus `package.json`. Bis v1.4.2 war es bewusst `'homebridge-fritz-platform'`; laut Homebridge-Prüfer (homebridge/plugins#1369, 19.12.2026) findet Homebridge gespeicherte Accessories über den **Plattformnamen** `FritzPlatform` und trägt den Pluginnamen selbst nach. `FritzPlatform` darum nie ändern. Original-Plugin und dieses nie gleichzeitig installieren (Homebridge startet dann keins und entfernt Accessories der Hauptbridge).

7. **Presence und iPhones.** Private WLAN-Adresse (iOS) muss für das Heim-WLAN auf „Fest“ stehen, sonst passt die konfigurierte MAC nicht mehr. MAC-Adresse aus der FRITZ!Box-Oberfläche nehmen oder besser IPv4-Adresse dort dauerhaft zuweisen und die IP verwenden, nie die am iPhone angezeigte Adresse: Hardwaretest 15.11.2026 (FRITZ!Repeater im Mesh) zeigte abweichende MACs. Bei „Sensor bleibt aus“ zuerst die Geräteliste der FRITZ!Box prüfen. Schlafende iPhones verlassen kurz das WLAN → `offDelay` nie auf 0 empfehlen (Warnung im Log unter 60 s).

8. **Config UI X zeigt nur was im `config.schema.json` ist.** Wenn ein neues Feld im Plugin-Code dazukommt, MUSS es auch ins Schema, sonst wird's nicht editierbar in der UI (User müsste die JSON manuell bearbeiten).

---

## Maintainer-Präferenzen (PelleBot)

- **Tempo > Perfektion**: lieber 80%-Lösung in 30 min als 100% in 4h
- **Konservativ bei Refactors**: kein Spaß an "Code-Schönheit-PRs" ohne funktionalen Mehrwert
- **Klare Begründung in Commits**: was, warum, wie getestet
- **Ehrlich über Limitationen**: lieber "Apple zeigt das nicht, hier sind die Workarounds" als zu viel verkaufen
- **Deutschsprachiger Kontext**: README/CHANGELOG/AGENTS bilingual ist OK, aber wenn entschieden werden muss: deutsch hat den Vortritt. Code-Kommentare auf englisch.
- **Sicherheitsfokus**: Credentials, PINs, IPs **nie** in Commits, Logs, Issue-Antworten. Bei Reproducer-Anfragen explizit warnen "Passwort REDACT vor dem Posten."

---

## Eskalations-Trigger

Stoppe und frage PelleBot explizit nach, wenn du folgende Situationen entdeckst:

1. **Issue erwähnt Sicherheitslücke** (CVE-Verdacht, Auth-Bypass, sensitives Daten-Leak)
2. **Issue oder PR berührt HAP-Bridge-Identity** (MAC, UUID, Pairing-Logic) — könnte alle Pairings invalidieren
3. **PR ändert mehr als 5 Files oder >500 LOC** ohne dass es ein vorheriges Issue mit Konsens gibt
4. **Lizenz- oder Copyright-Frage**, z.B. wenn jemand Code aus anderem Projekt kopieren will
5. **Tonalität in einem Issue ist aggressiv/beleidigend**
6. **Du bist dir bei einer technischen Aussage unsicher** — lieber Wissens-Lücke einräumen als raten
7. **Maintainer-Anweisung widerspricht etwas in dieser AGENTS.md** — frag nach: Update AGENTS.md, oder Einzelfall-Ausnahme?

---

## Wenn du eine Session beginnst

Lies in dieser Reihenfolge:

1. Diese Datei (`AGENTS.md`)
2. `CONCEPT.md` (Vision + Architektur)
3. `ROADMAP.md` (was als nächstes ansteht)
4. Relevante Code-Files (je nach Aufgabe)
5. `CHANGELOG.md` zumindest die letzten 1-2 Releases (verstehen was zuletzt passiert ist)

Erst dann antworte. Wenn die Aufgabe unklar ist, frag nach **bevor** du Code/Docs schreibst.
