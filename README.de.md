# @pellebot/homebridge-fritz-platform-hb2

<p align="center">
  <img src="branding/Icon.png" alt="Plugin Logo" width="160">
</p>

<p align="center"><sub>Ein Projekt der <a href="https://www.we-success.de">WE SUCCESS Consulting GmbH</a></sub></p>

<p align="center"><a href="README.md">English</a> · <b>Deutsch</b></p>

> Homebridge 2.0 plugin für AVM FRITZ!DECT Geräte und FRITZ!Box Router-Switches. Fokus: produktiver Betrieb auf Homebridge 2.0 mit Node 22 / 24 / 26.

[![verified-by-homebridge](https://img.shields.io/badge/homebridge-verified-blueviolet?color=%23491F59&style=flat-square)](https://github.com/homebridge/homebridge/wiki/Verified-Plugins)
[![npm version](https://img.shields.io/npm/v/@pellebot/homebridge-fritz-platform-hb2.svg?style=flat-square)](https://www.npmjs.com/package/@pellebot/homebridge-fritz-platform-hb2)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![Homebridge](https://img.shields.io/badge/homebridge-2.0%20%7C%201.8%2B-purple?style=flat-square)](https://github.com/homebridge/homebridge)
[![Node](https://img.shields.io/badge/node-22%20%7C%2024%20%7C%2026-green?style=flat-square)](https://nodejs.org/)

## Status

Production: läuft produktiv beim Maintainer mit 12 DECT-Thermostaten, 1 DECT-Lampe, 2 Temperatursensoren, einem FRITZ!Smart Energy 250 OBIS-Reader an einem ISKRA-Stromzähler, sowie aktiven Router-Switches für Gast-WLAN und WPS — alles auf Homebridge 2.0.2 + Node 24 + FRITZ!OS 8.x.

**Seit v1.1.0:** Setup-Wizard in der Homebridge-Oberfläche — beim ersten Plugin-Settings-Aufruf führt ein 5-Schritt-Assistent durch FritzBox-Verbindung, Geräte-Auswahl, Smart Energy 250, Router-Switches und Speichern. Auto-Discovery aller DECT-Geräte mit accType-Vorschlag pro Gerät.

## Unterstützte Geräte

| Gerätetyp | accType | Was wird in HomeKit angezeigt |
|---|---|---|
| FRITZ!DECT 301 / Comet DECT (Heizkörper-Thermostat) | `thermostat` | Soll-/Ist-Temperatur, Batterie, Fenster-offen-Erkennung |
| FRITZ!Smart Light 500 / FRITZ!DECT 500 (DECT-Lampe) | `lightbulb` | An/Aus, Helligkeit, Farbe |
| FRITZ!Smart Control 440 (Temperatursensor) | `temperature` | Temperatur, Batterie |
| FRITZ!DECT 200 / 210 (schaltbare Steckdose) | `switch` | An/Aus + optional Energiemessung |
| FRITZ!Smart Energy 250 (OBIS-Reader, an ISKRA o.ä.) | `energy-temperature` oder `energy-light` | Aktuelle Leistung in W, kumulierte Energie in kWh — entweder als TemperatureSensor (°C-Tile, prominent im Raum) oder LightSensor (lx-Tile, passive Sensor-Anzeige, per Favorit ins Home-Tab holbar) |
| FRITZ!Box Router (Master) | (via `options`) | Gast-WLAN-Switch, WPS-Switch, optional weitere Toggles |
| Handy/Tablet im WLAN (optional, seit v1.3.0) | `presence[]` mit `occupancy` oder `motion` | Anwesenheit: Belegungs- oder Bewegungssensor je Gerät, optional „Anyone“ und „Guest“ |
| FRITZ!Box-Vorlagen und -Szenarien (optional, seit v1.4.0) | `templates` | Taster je Vorlage/Szenario, optional Modus-Schalter (z. B. Urlaub/Zuhause) |

## Architektur

Das Plugin nutzt zwei AVM-Schnittstellen:

- **TR-064** initialisiert die FritzBox-Verbindung (für AHA-API-Authentifizierung und Router-Steuerung). Konfiguration über `devices[]` mit `master: true`.
- **AHA-HTTP-API** liest und steuert DECT-Geräte. Konfiguration über `smarthome[]` mit jeweils einer AIN pro Gerät.

Das **Router-Accessory** (Master FritzBox) wird per default mit `hide: true` ausgeblendet. Wer Gast-WLAN und WPS als HomeKit-Tile haben will, konfiguriert das über das `options`-Objekt des Master-Devices (`wifi_guest: 'switch'`, `wps: 'switch'`).

## Scope-Grenzen

Aus dem ursprünglichen Code-Baum entfernt oder nicht migriert — wer eine dieser Funktionen braucht, ist hier nicht richtig:

- **Callmonitor** (Anrufüberwachung)
- **Network-Watcher**
- **Wake-on-LAN**
- **Child Lock** (Internet-Sperren)
- **Extras-Subsysteme** (DNS-Switch, Fallback-Internet, Phonebook, Telegram-Notifications) — die WiFi/WPS-Switches der Extras-Datei sind ausgenommen und voll funktional
- **`fakegato-history`** (Eve-App History-Graphen — als No-Op gestubbt weil HAP-v2-inkompatibel)

**Presence** (WLAN-Anwesenheit) war bis v1.2.0 ausgeschlossen und ist seit **v1.3.0 als optionale Funktion** zurück — standardmäßig aus, siehe [Anwesenheit per WLAN](#anwesenheit-per-wlan-optional-seit-v130). Telegram-Meldungen und die Ping-Prüfung des Original-Plugins gehören nicht dazu.

## Voraussetzungen

- **Homebridge** ≥ 1.8.5 oder ≥ 2.0.0
- **Node.js** 22 (ab 22.12.0), 24 oder 26
- **FRITZ!Box** mit aktiviertem **TR-064-Zugriff** + dediziertem User mit "Smart Home"-Berechtigung (FRITZ!OS 7.x oder neuer)
- Optional: **homebridge-config-ui-x** für die Web-UI-Konfiguration

## Installation

Plugin über die Homebridge-Oberfläche installieren (Suche nach „FRITZ!Box Platform (HB2)“) oder auf der Kommandozeile:

```bash
npm install -g @pellebot/homebridge-fritz-platform-hb2
```

Direkt aus dem Git-Repo:

```bash
git clone https://github.com/PelleBot/homebridge-fritz-platform-ng.git
cd homebridge-fritz-platform-ng
npm pack
sudo npm install -g ./pellebot-homebridge-fritz-platform-hb2-*.tgz
```

Anschließend Homebridge neu starten (z. B. mit dem Knopf „Neu starten“ in der Homebridge-Oberfläche oder `sudo hb-service restart`).

## Konfiguration

Minimal-Config (`~/.homebridge/config.json`):

```json
{
  "platforms": [
    {
      "platform": "FritzPlatform",
      "name": "FritzBox",
      "devices": [
        {
          "active": true,
          "name": "FritzBox",
          "host": "192.168.178.1",
          "username": "homebridge-user",
          "password": "DEIN_TR064_PASSWORT",
          "ssl": true,
          "tr064": true,
          "master": true,
          "hide": true,
          "options": {
            "wifi_guest": "switch",
            "wps": "switch"
          }
        }
      ],
      "smarthome": [
        {
          "active": true,
          "name": "Bad-Thermostat",
          "ain": "099950870710",
          "accType": "thermostat",
          "temperature": true,
          "window": true,
          "battery": true
        }
      ],
      "options": {
        "polling": {
          "timer": 30
        }
      }
    }
  ]
}
```

Alle Optionen lassen sich auch grafisch in der **Homebridge-Oberfläche** (Config UI X) einstellen.

### Router-Switches (Gast-WLAN + WPS)

Im Master-Device-Block die `options` ergänzen:

```json
{
  "options": {
    "wifi_guest": "switch",
    "wps": "switch"
  }
}
```

Damit erscheinen zwei zusätzliche Tiles in HomeKit. Empfehlung: in der Home-App umbenennen ("Gast-WLAN", "WPS") für klarere Beschriftung als der vom Plugin generierte Default `<Master-Name> Wifi guest` / `<Master-Name> Wps`.

### FRITZ!Smart Energy 250 (OBIS-Reader)

Die Smart Energy 250 ist ein HAN-FUN-Gateway, der einen externen Stromzähler (ISKRA o.ä.) per OBIS-Reader anbindet. AVM stellt zwei Sub-AINs bereit:

- `<base-AIN>-1` → OBIS 1.8 (Verbrauch / Bezug)
- `<base-AIN>-2` → OBIS 2.8 (Einspeisung)

Für ein typisches PV-Setup mit Bezug + Einspeisung legst du **vier `smarthome[]`-Einträge** an — je AIN ein aktueller Watt-Wert und ein kumulierter kWh-Wert:

```json
{
  "smarthome": [
    {
      "active": true,
      "name": "Aktueller Verbrauch",
      "ain": "152820924403-1",
      "accType": "energy-temperature",
      "obisChannel": "current_power"
    },
    {
      "active": true,
      "name": "Gesamt Verbrauch",
      "ain": "152820924403-1",
      "accType": "energy-temperature",
      "obisChannel": "total_energy"
    },
    {
      "active": true,
      "name": "Aktuelle Einspeisung",
      "ain": "152820924403-2",
      "accType": "energy-temperature",
      "obisChannel": "current_power"
    },
    {
      "active": true,
      "name": "Gesamt Einspeisung",
      "ain": "152820924403-2",
      "accType": "energy-temperature",
      "obisChannel": "total_energy"
    }
  ]
}
```

**Wieso TemperatureSensor (oder LightSensor)?** HomeKit hat keinen nativen Service für Leistung oder Energie. Es wird einer der beiden Sensor-Typen als Anzeige-Vehikel "missbraucht":

- **`energy-temperature`** (Standard) — TemperatureSensor mit `°C`-Einheit. Apple Home zeigt's prominent als eigenes Tile im Raum-View.
- **`energy-light`** — LightSensor mit `lx`-Einheit. Apple Home zeigt's als passiven Sensor (Status-Zeile oben). Per Long-Press → "Im Zuhause anzeigen" als Favorit-Tile aktivierbar. Die `lx`-Einheit ist semantisch genauso falsch wie `°C` — viele empfinden sie aber als weniger irreführend, weil seltener im Alltag verwendet.

Beide werden seit v1.1.1 unterstützt. Standard ist `energy-temperature`. Empfehlung: probier beide aus, behalte was dir besser gefällt. In der Home-App das Tile umbenennen ("Aktueller Verbrauch (W)", "Gesamt Einspeisung (kWh)") macht den Werte-Kontext eindeutig.

**Richtungs-Trennung:** AVM spiegelt den NET-Power-Wert auf beiden Sub-AINs (gleiche Zahl mit Vorzeichen). Das Plugin trennt das anhand des AIN-Suffixes — `-1` zeigt den Wert nur wenn `power > 0` (Bezug), `-2` zeigt `|power|` nur wenn `power < 0` (Einspeisung). Im Ruhe-/Inverse-Zustand zeigt die jeweils andere Kachel `0`.

### Anwesenheit per WLAN (optional, seit v1.3.0)

Zeigt in HomeKit, ob ein Gerät (typisch: iPhone) im Netz der FRITZ!Box ist — als **Belegungssensor** (`occupancy`, Standard) oder **Bewegungssensor** (`motion`). Damit lassen sich Automationen wie „Letzte Person geht → Heizung runter“ bauen, ohne Standortfreigabe in der Home-App.

Die Funktion ist **Opt-in**: Ohne `presence`-Einträge mit `active: true` passiert nichts. Einrichtung entweder im Setup-Wizard (Schritt 4, Abschnitt „Anwesenheit per WLAN“) oder in der `config.json`:

```json
{
  "presence": [
    {
      "active": true,
      "name": "iPhone Anna",
      "address": "AA:BB:CC:DD:EE:FF",
      "accType": "occupancy",
      "offDelay": 300
    }
  ],
  "options": {
    "presence": { "anyone": true, "guest": false, "accType": "occupancy" }
  }
}
```

| Feld | Bedeutung |
|---|---|
| `address` | IPv4- oder MAC-Adresse wie in der FRITZ!Box unter *Heimnetz → Netzwerk* angezeigt (Groß-/Kleinschreibung egal) |
| `accType` | `occupancy` (Belegung) oder `motion` (Bewegung) |
| `onDelay` | Sekunden, die das Gerät verbunden sein muss, bevor der Sensor „erkannt“ meldet (Standard 0) |
| `offDelay` | Sekunden, die das Gerät weg sein muss, bevor der Sensor „nicht erkannt“ meldet (**Standard 300**) |
| `options.presence.anyone` | zusätzlicher Sensor „Anyone“: erkannt, solange mindestens ein Gerät erkannt ist |
| `options.presence.guest` | zusätzlicher Sensor „Guest“: erkannt, solange ein Gerät im Gast-WLAN ist |

**Wichtig für iPhone/iPad — private WLAN-Adresse:** iOS nutzt je WLAN eine eigene „private WLAN-Adresse“, die sich je nach Einstellung (*Rotierend*) regelmäßig ändert. Damit die Zuordnung hält:

1. Auf dem iPhone *Einstellungen → WLAN → (i) neben dem Heim-WLAN → Private WLAN-Adresse* auf **Fest** stellen (oder ausschalten). Die neue Adresse gilt erst nach dem nächsten Verbinden: WLAN einmal aus- und wieder einschalten.
2. In der FRITZ!Box das Gerät öffnen (*Heimnetz → Netzwerk → Gerät → Heimnetz*) und die **MAC-Adresse von dort** übernehmen, **nicht** die am iPhone angezeigte. Beide können abweichen, im Test mit FRITZ!Repeatern im Mesh war das der Fall.
3. **Besser:** dort **„IPv4-Adresse dauerhaft zuweisen“** aktivieren und diese IP als `address` eintragen. Das ist die robusteste Zuordnung.

Bleibt ein Sensor dauerhaft auf „nicht erkannt“, obwohl das Gerät im WLAN ist: in der FRITZ!Box nachsehen, unter welcher MAC/IP es gerade geführt wird, und die Config anpassen.

**Warum die Abmeldeverzögerung:** Schlafende iPhones trennen sich zum Stromsparen immer wieder kurz vom WLAN. Ohne Verzögerung springt der Sensor ständig zwischen „zu Hause“ und „weg“. `offDelay` unter 60 s erzeugt deshalb eine Warnung im Log; 300 s (5 min) ist ein guter Startwert, bei Fehlalarmen auf 600–900 s erhöhen. Die Erkennung ist so schnell wie das Polling (`options.polling.timer`, Standard 15 s) plus Verzögerung.

**Grenzen:** Die FRITZ!Box meldet nur, ob das Gerät verbunden ist — nicht, ob es wirklich jemand bei sich trägt. Jeder Abfragezyklus fragt die Host-Liste der FRITZ!Box ab (zusätzliche Last bei vielen Geräten oder kurzem Polling-Intervall). Meldet das Log beim Abruf der Host-Liste einen Berechtigungsfehler, dem FRITZ!Box-Benutzer zusätzlich *FRITZ!Box-Einstellungen* geben (wie bei den Router-Switches). Beim Bewegungssensor zeigt die Eve-App keine Verlaufsgrafik (fakegato ist gestubbt).

### Vorlagen und Szenarien (optional, seit v1.4.0)

Macht Vorlagen und Szenarien aus der FRITZ!Box (*Smart Home → Automatisierung*) als Schalter in HomeKit verfügbar. Damit lassen sie sich per Knopfdruck, Siri oder HomeKit-Automation auslösen, z. B. „Urlaub“ (alle Heizkörper-Gruppen auf 16 °C) und „Zuhause“ (normale Zeitpläne wieder herstellen).

Die Funktion ist **Opt-in**: Ohne `templates`-Block oder mit `"enabled": false` verhält sich das Plugin wie bisher.

**Einrichtung im Setup-Wizard (seit v1.4.1):** Plugin-Einstellungen öffnen, bis **Schritt 4** gehen und den Abschnitt **„Vorlagen und Szenarien (optional)“** aufklappen. Der Wizard liest die Vorlagen aus der FRITZ!Box (nur lesend, er wendet nichts an); dort die gewünschten anhaken und optional den Modus-Schalter einrichten. Gespeichert wird in Schritt 5 über **Save**. Ein von Hand eingetragener `templates`-Block bleibt beim erneuten Durchlaufen des Wizards erhalten.

**Oder in der `config.json`** (Homebridge-Oberfläche → *JSON Config*), im Block mit `"platform": "FritzPlatform"`:

```json
{
  "templates": {
    "enabled": true,
    "include": ["Urlaub", "Zuhause"],
    "exposeAll": false,
    "names": [{ "template": "Urlaub", "name": "Heizung Urlaub" }],
    "modeSwitch": {
      "enabled": true,
      "name": "Urlaubsmodus",
      "onTemplate": "Urlaub",
      "offTemplate": "Zuhause"
    },
    "refreshMinutes": 60
  }
}
```

| Feld | Bedeutung |
|---|---|
| `enabled` | schaltet die Funktion ein (Standard `false`) |
| `include` | Vorlagen/Szenarien als **Taster**, je Eintrag Name oder Identifier (z. B. `tmp…`). Leer = keine |
| `exposeAll` | alle Vorlagen und Szenarien als Taster (ohne die automatisch erzeugten Vorlagen der vordefinierten Szenarien) |
| `names` | optional anderer Name in HomeKit je Vorlage |
| `modeSwitch` | optionaler **Modus-Schalter** mit Zustand: Ein = `onTemplate`, Aus = `offTemplate` |
| `refreshMinutes` | Vorlagenliste alle n Minuten neu lesen (Standard 60, mindestens 5; `0` = nur beim Start) |

**Taster:** Einschalten wendet die Vorlage an (`applytemplate`), nach etwa einer Sekunde springt der Schalter von selbst auf Aus. Der Schalter hängt am Identifier der Vorlage: Wird die Vorlage in der FRITZ!Box umbenannt, bleiben Raum, Name und Automationen in HomeKit erhalten.

**Modus-Schalter:** Ein wendet `onTemplate` an, Aus wendet `offTemplate` an. Schlägt das fehl, bleibt der Schalter im vorherigen Zustand und HomeKit meldet einen Fehler. Beim Start von Homebridge wird nichts angewendet.

**Warum der Modus-Schalter seinen Zustand nur lokal kennt:** Die FRITZ!Box meldet nicht, welche Vorlage zuletzt angewendet wurde. Das Plugin merkt sich deshalb selbst, ob der Schalter Ein oder Aus steht (Datei `homebridge-fritz-platform-hb2.templates.json` im `persist`-Ordner von Homebridge), und stellt den Zustand nach einem Neustart wieder her. Wird eine Vorlage in der FRITZ!Box, der FRITZ!App oder per Taster angewendet, weiß der Modus-Schalter davon nichts und kann dann falsch stehen. Ein erneutes Umschalten wendet die Vorlage wieder an.

**Szenarien:** Laut AVM-Dokumentation ist ein Szenario eine Vorlage mit Untervorlagen (`applymask` `<sub_templates/>`). Das Plugin löst es mit `applytemplate` auf den Identifier des Szenarios aus; mit FRITZ!OS 8 (FRITZ!Box 6690 Cable) ist das geprüft. Lehnt eine FRITZ!Box das ab (HTTP 400 oder `inval`), wendet das Plugin die Untervorlagen des Szenarios nacheinander an und schreibt das als Warnung ins Log.

**Voraussetzungen:** FRITZ!OS ab 7.39 (Szenarien und Untervorlagen in der Schnittstelle). Der FRITZ!Box-Benutzer braucht die Berechtigung **Smart Home**. Fehlt sie, meldet das Log „access denied (403) after a fresh login“.

**Hinweis:** Eine Vorlage überschreibt auch Solltemperaturen, die an einzelnen Reglern von Hand gesetzt wurden.

**Fehlerfälle:** Einträge, die es in der FRITZ!Box nicht gibt, erzeugen eine Warnung im Log und werden übersprungen. Wird eine Vorlage in der FRITZ!Box gelöscht oder aus `include` entfernt, entfernt das Plugin den Schalter beim nächsten Abgleich. Ist die FRITZ!Box beim Abgleich nicht erreichbar, bleiben die Schalter bestehen.

## Migration vom Original-Plugin

Wenn du bisher das unmaintained Original `homebridge-fritz-platform@6.0.19` eingesetzt hast:

> **Wichtig: Original-Plugin und dieses Plugin dürfen nie gleichzeitig installiert sein.** Sind beide installiert, startet Homebridge keines von beiden, und auf der Hauptbridge werden die gespeicherten Accessories entfernt (Räume, Namen und Automationen in HomeKit gehen verloren). Deshalb die Schritte 3 und 4 direkt nacheinander ausführen und **Homebridge dazwischen nicht neu starten**.

1. **Backup** dein `~/.homebridge/` Verzeichnis: `cp -R ~/.homebridge ~/.homebridge.backup`
2. **Update Homebridge auf 2.x**: `sudo npm install -g homebridge@latest`
3. **Original-Plugin entfernen**: `sudo npm uninstall -g homebridge-fritz-platform`
4. **Dieses Plugin installieren**: `sudo npm install -g @pellebot/homebridge-fritz-platform-hb2`
5. **Config anpassen**: nicht-mehr-unterstützte Subsysteme aus der Config entfernen (`callmonitor`, `wol`, `childLock`, `network`, `extras`, `telegram` — werden eh ignoriert, aber sauberer wenn weg). Bestehende `presence`-Einträge werden seit v1.3.0 wieder ausgewertet; `offDelay` prüfen (Standard jetzt 300 s), `ping`/`threshold`/`blockTelegram` werden nicht unterstützt.
6. **Homebridge neu starten**

Accessory-UUIDs basieren auf AIN + Name. Wer Device-Namen unverändert lässt, behält das HomeKit-Pairing bei und muss nichts in der Home-App neu zuordnen.

## Troubleshooting

Siehe [`DEBUG.md`](./DEBUG.md) für:
- Plugin-Debug-Mode aktivieren
- VS Code Debugger Setup
- Häufige Fehlerbilder + Lösungen
- Log-Pfade auf macOS / Linux

## Issues melden

Bevor du ein Issue öffnest, bitte zusammenstellen:

- Homebridge-Version (`homebridge --version`)
- Node-Version (`node --version`)
- Plugin-Version (`npm ls -g @pellebot/homebridge-fritz-platform-hb2`)
- FritzBox-Modell + FRITZ!OS-Version
- Relevante Log-Auszüge (idealerweise mit `"debug": true` in der Plugin-Config)
- Config-Auszug (ohne Passwort!)

Issue-Template im Repo führt durch alle Punkte.

## Maintenance-Modell

Dieser Plugin wird **LLM-unterstützt** gepflegt (siehe [`CONCEPT.md`](./CONCEPT.md)):

- PelleBot ist menschlicher Maintainer, Repo-Owner, Final-Reviewer
- Code-Patches, Doc-Updates und Issue-Antworten werden mit Hilfe eines LLM (Claude) entworfen
- Jede Änderung wird vom menschlichen Maintainer geprüft, bevor sie committed wird
- Es gibt **keine automatischen Bot-Antworten** auf Issues — Reaktionszeit kann daher etwas länger sein, dafür ist Qualität konsistent

Pull Requests willkommen. Issues mit Label `discussion` für offene Architektur-Themen.

## Lineage

Dieses Plugin baut auf der Code-Basis des [`homebridge-fritz-platform`](https://github.com/SeydX/homebridge-fritz-platform) Projekts von Seyit Bayraktar (SeydX) auf. Ohne seine jahrelange Vorarbeit (2020-2022) wäre die HB-2.0-Migration nicht in dieser Zeit machbar gewesen.

Lizenz: MIT — siehe [`LICENSE`](./LICENSE), Copyright-Halter sind dort beide aufgeführt.

## Herausgeber

Ein Projekt der [WE SUCCESS Consulting GmbH](https://www.we-success.de), Stuttgart.

## Disclaimer

Alle Produkt- und Firmennamen (FRITZ!Box®, AVM®, HomeKit™, etc.) sind Marken ihrer jeweiligen Eigentümer. Die Verwendung impliziert keine Affiliation oder Empfehlung. Dieses Plugin ist **kein offizielles AVM- oder Apple-Produkt**.
