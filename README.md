# @pellebot/homebridge-fritz-platform-hb2

<p align="center">
  <img src="branding/Icon.png" alt="Plugin Logo" width="160">
</p>

<p align="center"><sub>A project by <a href="https://www.we-success.de">WE SUCCESS Consulting GmbH</a></sub></p>

<p align="center"><b>English</b> · <a href="README.de.md">Deutsch</a></p>

> Homebridge 2.0 plugin for AVM FRITZ!DECT devices and FRITZ!Box router switches. Focus: reliable everyday operation on Homebridge 2.0 with Node 22 / 24 / 26.

[![verified-by-homebridge](https://img.shields.io/badge/homebridge-verified-blueviolet?color=%23491F59&style=flat-square)](https://github.com/homebridge/homebridge/wiki/Verified-Plugins)
[![npm version](https://img.shields.io/npm/v/@pellebot/homebridge-fritz-platform-hb2.svg?style=flat-square)](https://www.npmjs.com/package/@pellebot/homebridge-fritz-platform-hb2)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![Homebridge](https://img.shields.io/badge/homebridge-2.0%20%7C%201.8%2B-purple?style=flat-square)](https://github.com/homebridge/homebridge)
[![Node](https://img.shields.io/badge/node-22%20%7C%2024%20%7C%2026-green?style=flat-square)](https://nodejs.org/)

## Status

In production at the maintainer's home with 12 DECT thermostats, 1 DECT light bulb, 2 temperature sensors, a FRITZ!Smart Energy 250 OBIS reader on an ISKRA electricity meter, and active router switches for guest Wi-Fi and WPS — all on Homebridge 2.0.2 + Node 24 + FRITZ!OS 8.x.

**Since v1.1.0:** setup wizard in the Homebridge UI. When you open the plugin settings for the first time, a five-step wizard guides you through the FRITZ!Box connection, device selection, Smart Energy 250, router switches and saving. All DECT devices are discovered automatically, with a suggested accessory type for each device.

## Supported devices

| Device type | accType | What HomeKit shows |
|---|---|---|
| FRITZ!DECT 301 / Comet DECT (radiator thermostat) | `thermostat` | Target/current temperature, battery, open-window detection |
| FRITZ!Smart Light 500 / FRITZ!DECT 500 (DECT light bulb) | `lightbulb` | On/off, brightness, colour |
| FRITZ!Smart Control 440 (temperature sensor) | `temperature` | Temperature, battery |
| FRITZ!DECT 200 / 210 (smart plug) | `switch` | On/off + optional energy metering |
| FRITZ!Smart Energy 250 (OBIS reader, on ISKRA or similar meters) | `energy-temperature` or `energy-light` | Current power in W, cumulative energy in kWh — either as a TemperatureSensor (°C tile, prominent in the room view) or a LightSensor (lx tile, passive sensor display, can be added to the Home tab as a favourite) |
| FRITZ!Box router (master) | (via `options`) | Guest Wi-Fi switch, WPS switch, optional further toggles |
| Phone/tablet on Wi-Fi (optional, since v1.3.0) | `presence[]` with `occupancy` or `motion` | Presence: occupancy or motion sensor per device, optional "Anyone" and "Guest" |
| FRITZ!Box templates and scenarios (optional, since v1.4.0) | `templates` | Push button per template/scenario, optional mode switch (e.g. Holiday/Home) |

## Architecture

The plugin uses two AVM interfaces:

- **TR-064** initialises the FRITZ!Box connection (for AHA API authentication and router control). Configured via `devices[]` with `master: true`.
- **AHA HTTP API** reads and controls DECT devices. Configured via `smarthome[]` with one AIN per device.

The **router accessory** (master FRITZ!Box) is hidden by default with `hide: true`. If you want guest Wi-Fi and WPS as HomeKit tiles, configure them in the `options` object of the master device (`wifi_guest: 'switch'`, `wps: 'switch'`).

## Out of scope

Removed from the original code base or not migrated — if you need one of these features, this plugin is not for you:

- **Call monitor**
- **Network watcher**
- **Wake-on-LAN**
- **Child lock** (internet blocking)
- **Extras subsystems** (DNS switch, fallback internet, phone book, Telegram notifications) — the Wi-Fi/WPS switches from the extras file are the exception and fully functional
- **`fakegato-history`** (Eve app history graphs — stubbed as a no-op because it is incompatible with HAP v2)

**Presence** (Wi-Fi presence) was excluded up to v1.2.0 and is back **as an optional feature since v1.3.0** — off by default, see [Presence via Wi-Fi](#presence-via-wi-fi-optional-since-v130). Telegram messages and the ping check of the original plugin are not included.

## Requirements

- **Homebridge** ≥ 1.8.5 or ≥ 2.0.0
- **Node.js** 22 (from 22.12.0), 24 or 26
- **FRITZ!Box** with **TR-064 access** enabled + a dedicated user with the "Smart Home" permission (FRITZ!OS 7.x or later)
- Optional: **homebridge-config-ui-x** for configuration in the web UI

## Installation

Install the plugin from the Homebridge UI (search for "FRITZ!Box Platform (HB2)") or on the command line:

```bash
npm install -g @pellebot/homebridge-fritz-platform-hb2
```

Directly from the Git repository:

```bash
git clone https://github.com/PelleBot/homebridge-fritz-platform-ng.git
cd homebridge-fritz-platform-ng
npm pack
sudo npm install -g ./pellebot-homebridge-fritz-platform-hb2-*.tgz
```

Then restart Homebridge (e.g. with the "Restart" button in the Homebridge UI or `sudo hb-service restart`).

## Configuration

Minimal config (`~/.homebridge/config.json`):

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
          "password": "YOUR_TR064_PASSWORD",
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
          "name": "Bathroom thermostat",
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

All options can also be set graphically in the **Homebridge UI** (Config UI X).

### Router switches (guest Wi-Fi + WPS)

Add `options` to the master device block:

```json
{
  "options": {
    "wifi_guest": "switch",
    "wps": "switch"
  }
}
```

Two additional tiles then appear in HomeKit. Tip: rename them in the Home app ("Guest Wi-Fi", "WPS") for clearer labels than the plugin's defaults `<master name> Wifi guest` / `<master name> Wps`.

### FRITZ!Smart Energy 250 (OBIS reader)

The Smart Energy 250 is a HAN-FUN gateway that connects an external electricity meter (ISKRA or similar) via an OBIS reader. AVM provides two sub-AINs:

- `<base AIN>-1` → OBIS 1.8 (consumption / import)
- `<base AIN>-2` → OBIS 2.8 (feed-in / export)

For a typical PV setup with import + export, create **four `smarthome[]` entries** — one current watt value and one cumulative kWh value per AIN:

```json
{
  "smarthome": [
    {
      "active": true,
      "name": "Current consumption",
      "ain": "152820924403-1",
      "accType": "energy-temperature",
      "obisChannel": "current_power"
    },
    {
      "active": true,
      "name": "Total consumption",
      "ain": "152820924403-1",
      "accType": "energy-temperature",
      "obisChannel": "total_energy"
    },
    {
      "active": true,
      "name": "Current feed-in",
      "ain": "152820924403-2",
      "accType": "energy-temperature",
      "obisChannel": "current_power"
    },
    {
      "active": true,
      "name": "Total feed-in",
      "ain": "152820924403-2",
      "accType": "energy-temperature",
      "obisChannel": "total_energy"
    }
  ]
}
```

**Why a TemperatureSensor (or LightSensor)?** HomeKit has no native service for power or energy, so one of the two sensor types is used as a display vehicle:

- **`energy-temperature`** (default) — TemperatureSensor with a `°C` unit. Apple Home shows it prominently as a separate tile in the room view.
- **`energy-light`** — LightSensor with an `lx` unit. Apple Home shows it as a passive sensor (status bar at the top). Long-press → "Show in Home View" to add it as a favourite tile. The `lx` unit is just as wrong semantically as `°C` — but many users find it less misleading because it is rarely used in everyday life.

Both are supported since v1.1.1; the default is `energy-temperature`. Tip: try both and keep the one you prefer. Renaming the tile in the Home app ("Current consumption (W)", "Total feed-in (kWh)") makes the values unambiguous.

**Direction split:** AVM mirrors the net power value on both sub-AINs (same number with a sign). The plugin separates them by the AIN suffix — `-1` shows the value only when `power > 0` (import), `-2` shows `|power|` only when `power < 0` (export). In the idle/opposite state the other tile shows `0`.

### Presence via Wi-Fi (optional, since v1.3.0)

Shows in HomeKit whether a device (typically an iPhone) is on the FRITZ!Box network — as an **occupancy sensor** (`occupancy`, default) or a **motion sensor** (`motion`). This lets you build automations such as "last person leaves → turn the heating down" without location sharing in the Home app.

The feature is **opt-in**: without `presence` entries with `active: true`, nothing happens. Set it up either in the setup wizard (step 4, section "Presence via Wi-Fi") or in `config.json`:

```json
{
  "presence": [
    {
      "active": true,
      "name": "Anna's iPhone",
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

| Field | Meaning |
|---|---|
| `address` | IPv4 or MAC address as shown in the FRITZ!Box under *Home Network → Network* (case does not matter) |
| `accType` | `occupancy` or `motion` |
| `onDelay` | Seconds the device must be connected before the sensor reports "detected" (default 0) |
| `offDelay` | Seconds the device must be gone before the sensor reports "not detected" (**default 300**) |
| `options.presence.anyone` | Additional "Anyone" sensor: detected as long as at least one device is detected |
| `options.presence.guest` | Additional "Guest" sensor: detected as long as a device is on the guest Wi-Fi |

**Important for iPhone/iPad — private Wi-Fi address:** iOS uses a separate "private Wi-Fi address" for each network, which changes regularly depending on the setting (*Rotating*). To keep the mapping stable:

1. On the iPhone, set *Settings → Wi-Fi → (i) next to your home network → Private Wi-Fi Address* to **Fixed** (or turn it off). The new address only applies after the next connection: turn Wi-Fi off and on once.
2. Open the device in the FRITZ!Box (*Home Network → Network → device → Home Network*) and copy the **MAC address shown there**, **not** the one shown on the iPhone. They can differ; in our tests with FRITZ!Repeaters in a mesh they did.
3. **Better:** enable **"Always assign this network device the same IPv4 address"** there and use this IP as `address`. This is the most robust mapping.

If a sensor stays "not detected" although the device is on the Wi-Fi, check in the FRITZ!Box which MAC/IP the device is currently listed under and adjust the config.

**Why the off delay:** Sleeping iPhones briefly disconnect from Wi-Fi again and again to save power. Without a delay the sensor keeps switching between "home" and "away". An `offDelay` below 60 s therefore logs a warning; 300 s (5 min) is a good starting value, increase it to 600–900 s if you get false alarms. Detection is as fast as the polling interval (`options.polling.timer`, default 15 s) plus the delay.

**Limits:** The FRITZ!Box only reports whether the device is connected — not whether someone is actually carrying it. Every polling cycle queries the FRITZ!Box host list (extra load with many devices or a short polling interval). If the log reports a permission error when reading the host list, also give the FRITZ!Box user the *FRITZ!Box Settings* permission (as for the router switches). For the motion sensor the Eve app shows no history graph (fakegato is stubbed).

### Templates and scenarios (optional, since v1.4.0)

Makes the templates and scenarios of your FRITZ!Box (*Smart Home → Automation*) available as switches in HomeKit. You can then trigger them with a tap, Siri or a HomeKit automation, e.g. "Holiday" (all radiator groups to 16 °C) and "Home" (restore the normal schedules).

The feature is **opt-in**: without a `templates` block or with `"enabled": false` the plugin behaves as before.

**Setup in the wizard (since v1.4.1):** open the plugin settings, go to **step 4** and expand the section **"Templates and scenarios (optional)"**. The wizard reads the templates from the FRITZ!Box (read-only, it applies nothing); tick the ones you want and optionally set up the mode switch. Save in step 5 with **Save**. A `templates` block you entered by hand is kept when you run the wizard again.

**Or in `config.json`** (Homebridge UI → *JSON Config*), in the block with `"platform": "FritzPlatform"`:

```json
{
  "templates": {
    "enabled": true,
    "include": ["Holiday", "Home"],
    "exposeAll": false,
    "names": [{ "template": "Holiday", "name": "Heating holiday" }],
    "modeSwitch": {
      "enabled": true,
      "name": "Holiday mode",
      "onTemplate": "Holiday",
      "offTemplate": "Home"
    },
    "refreshMinutes": 60
  }
}
```

| Field | Meaning |
|---|---|
| `enabled` | Turns the feature on (default `false`) |
| `include` | Templates/scenarios as **push buttons**, each entry a name or identifier (e.g. `tmp…`). Empty = none |
| `exposeAll` | All templates and scenarios as push buttons (without the templates generated automatically for the predefined scenarios) |
| `names` | Optional different HomeKit name per template |
| `modeSwitch` | Optional **mode switch** with state: on = `onTemplate`, off = `offTemplate` |
| `refreshMinutes` | Re-read the template list every n minutes (default 60, minimum 5; `0` = only at startup) |

**Push buttons:** Turning one on applies the template (`applytemplate`); after about one second the switch turns itself off again. The switch is tied to the template's identifier: if you rename the template in the FRITZ!Box, room, name and automations in HomeKit are kept.

**Mode switch:** On applies `onTemplate`, off applies `offTemplate`. If that fails, the switch stays in its previous state and HomeKit reports an error. Nothing is applied when Homebridge starts.

**Why the mode switch only knows its state locally:** The FRITZ!Box does not report which template was applied last. The plugin therefore remembers itself whether the switch is on or off (file `homebridge-fritz-platform-hb2.templates.json` in Homebridge's `persist` folder) and restores the state after a restart. If a template is applied in the FRITZ!Box, the FRITZ!App or with a push button, the mode switch does not know about it and may then show the wrong state. Toggling it again applies the template again.

**Scenarios:** According to the AVM documentation a scenario is a template with sub-templates (`applymask` `<sub_templates/>`). The plugin triggers it with `applytemplate` on the scenario's identifier; this is tested with FRITZ!OS 8 (FRITZ!Box 6690 Cable). If a FRITZ!Box rejects this (HTTP 400 or `inval`), the plugin applies the scenario's sub-templates one after another and logs a warning.

**Requirements:** FRITZ!OS 7.39 or later (scenarios and sub-templates in the interface). The FRITZ!Box user needs the **Smart Home** permission. Without it the log reports "access denied (403) after a fresh login".

**Note:** A template also overwrites target temperatures set by hand on individual thermostats.

**Error cases:** Entries that do not exist in the FRITZ!Box log a warning and are skipped. If a template is deleted in the FRITZ!Box or removed from `include`, the plugin removes the switch at the next sync. If the FRITZ!Box cannot be reached during a sync, the switches are kept.

## Migrating from the original plugin

If you have been using the unmaintained original `homebridge-fritz-platform@6.0.19`:

> **Important: never install the original plugin and this plugin at the same time.** If both are installed, Homebridge starts neither of them, and the cached accessories on the main bridge are removed (rooms, names and automations in HomeKit are lost). So run steps 3 and 4 directly one after the other and **do not restart Homebridge in between**.

1. **Back up** your `~/.homebridge/` directory: `cp -R ~/.homebridge ~/.homebridge.backup`
2. **Update Homebridge to 2.x**: `sudo npm install -g homebridge@latest`
3. **Remove the original plugin**: `sudo npm uninstall -g homebridge-fritz-platform`
4. **Install this plugin**: `sudo npm install -g @pellebot/homebridge-fritz-platform-hb2`
5. **Adjust the config**: remove subsystems that are no longer supported (`callmonitor`, `wol`, `childLock`, `network`, `extras`, `telegram` — they are ignored anyway, but it is cleaner without them). Existing `presence` entries are evaluated again since v1.3.0; check `offDelay` (default now 300 s); `ping`/`threshold`/`blockTelegram` are not supported.
6. **Restart Homebridge**

Accessory UUIDs are based on AIN + name. If you keep the device names unchanged, the HomeKit pairing is kept and you do not need to reassign anything in the Home app.

## Troubleshooting

See [`DEBUG.md`](./DEBUG.md) (German) for:
- enabling the plugin debug mode
- VS Code debugger setup
- common problems + solutions
- log paths on macOS / Linux

## Reporting issues

Before you open an issue, please collect:

- Homebridge version (`homebridge --version`)
- Node version (`node --version`)
- Plugin version (`npm ls -g @pellebot/homebridge-fritz-platform-hb2`)
- FRITZ!Box model + FRITZ!OS version
- Relevant log excerpts (ideally with `"debug": true` in the plugin config)
- Config excerpt (without password!)

The issue template in the repository guides you through all points. Issues in English or German are welcome.

## Maintenance model

This plugin is maintained **with LLM support** (see [`CONCEPT.md`](./CONCEPT.md)):

- PelleBot is the human maintainer, repository owner and final reviewer
- Code patches, documentation updates and issue replies are drafted with the help of an LLM (Claude)
- Every change is reviewed by the human maintainer before it is committed
- There are **no automatic bot replies** to issues — response times may therefore be a little longer, but quality is consistent

Pull requests are welcome. Use the label `discussion` for open architecture topics.

## Lineage

This plugin is based on the code of the [`homebridge-fritz-platform`](https://github.com/SeydX/homebridge-fritz-platform) project by Seyit Bayraktar (SeydX). Without his years of groundwork (2020–2022) the Homebridge 2.0 migration would not have been possible in this time.

Licence: MIT — see [`LICENSE`](./LICENSE); both copyright holders are listed there.

## Publisher

A project by [WE SUCCESS Consulting GmbH](https://www.we-success.de), Stuttgart, Germany.

## Disclaimer

All product and company names (FRITZ!Box®, AVM®, HomeKit™, etc.) are trademarks of their respective owners. Their use does not imply any affiliation or endorsement. This plugin is **not an official AVM or Apple product**.
