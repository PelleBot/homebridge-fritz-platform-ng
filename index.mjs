/**
 * homebridge-fritz-platform — HB 2.0 minimal-patch fork
 *
 * Homebridge 2.0 requires plugins to be loadable as ES Modules
 * ("type": "module"). The internal src/ tree remains CommonJS to keep
 * this a minimal patch — we expose an ESM entrypoint that re-uses the
 * existing CJS platform via createRequire.
 *
 * Upstream: https://github.com/SeydX/homebridge-fritz-platform (v6.0.20, EOL 2022)
 */

import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

export default function (homebridge) {
  const FritzPlatform = require('./src/platform.js')(homebridge);
  // Plugin identifier = real package name (since v1.4.3). The platform name stays 'FritzPlatform', so Homebridge
  // finds the cached accessories of the original plugin and updates their stored plugin name itself.
  const { name: PLUGIN_NAME } = require('./package.json');
  homebridge.registerPlatform(PLUGIN_NAME, 'FritzPlatform', FritzPlatform, true);
}
