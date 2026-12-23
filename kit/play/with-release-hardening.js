/**
 * Release-build hardening config plugin (template).
 *
 * Copy to plugins/with-release-hardening.js in the app and register in app.json:
 *   "plugins": [ ["./plugins/with-release-hardening", { "keepRules": ["com.yourlib.**"] } ] ]
 *
 * Why a plugin: `npx expo prebuild --clean` deletes android/, so manual edits
 * there never survive. Config plugins re-apply on every prebuild.
 *
 * What it writes:
 * 1. android/app/src/release/AndroidManifest.xml — RELEASE-ONLY overlay:
 *      android:allowBackup="false"
 *      android:usesCleartextTraffic="false"
 *    Debug builds keep cleartext so Metro on http://localhost:8081 keeps working.
 *    The Expo template sets allowBackup="true" in src/main, so the release
 *    overlay MUST use tools:replace="android:allowBackup" or manifest merger fails.
 * 2. android/app/proguard-rules.pro — keep rules for classes that native code
 *    resolves BY NAME (JNI FindClass). R8 minification (enabled by a release
 *    signing plugin) would otherwise rename them → release crash on first call.
 *    List YOUR native modules' class prefixes in `keepRules` (e.g. nitro
 *    modules, native PDF/engine bridges). React Native core ships its own rules;
 *    third-party JSI/native modules usually do not.
 *
 * Rules:
 * - idempotent: marker-based, running twice is byte-identical;
 * - pure functions exported for unit tests (no build needed): test with a
 *   fake android root, assert output + run twice.
 */
const fs = require('fs');
const path = require('path');
const { withDangerousMod } = require('@expo/config-plugins');

const RELEASE_MANIFEST = `<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools">
  <!-- Release-only hardening, written by plugins/with-release-hardening.js.
       Lives in src/release (not src/main) so DEBUG builds keep cleartext for
       Metro on http://localhost:8081. tools:replace is required because the
       Expo template declares allowBackup="true" in src/main. -->
  <application
    android:allowBackup="false"
    android:usesCleartextTraffic="false"
    tools:replace="android:allowBackup" />
</manifest>
`;

const PROGUARD_MARKER = '// app-jni-keep-rules (plugins/with-release-hardening.js)';

const DEFAULT_KEEP_RULES = [
  // Always safe / commonly needed:
  'com.facebook.hermes.**',
  'com.facebook.jni.**',
  'com.facebook.react.turbomodule.**',
  // Add your native modules here (or pass keepRules via plugin options):
  // 'com.margelo.nitro.**',
  // 'com.swmansion.reanimated.**',
];

function buildProguardBlock(keepRules) {
  const rules = keepRules && keepRules.length ? keepRules : DEFAULT_KEEP_RULES;
  return (
    `\n# ${PROGUARD_MARKER}\n` +
    '# Native libs resolve these classes BY NAME via JNI FindClass — R8 must not rename/strip them.\n' +
    rules.map((r) => `-keep class ${r} { *; }`).join('\n') +
    '\n'
  );
}

async function ensureReleaseManifest(platformProjectRoot) {
  const file = path.join(platformProjectRoot, 'app', 'src', 'release', 'AndroidManifest.xml');
  await fs.promises.mkdir(path.dirname(file), { recursive: true });
  await fs.promises.writeFile(file, RELEASE_MANIFEST, 'utf8');
}

async function ensureProguardKeeps(platformProjectRoot, keepRules) {
  const file = path.join(platformProjectRoot, 'app', 'proguard-rules.pro');
  let existing = '';
  try {
    existing = await fs.promises.readFile(file, 'utf8');
  } catch {
    existing = '# Add project specific ProGuard rules here.\n';
  }
  // Strip any previous copy of our block so the plugin is idempotent and
  // picks up rule-list changes on the next prebuild.
  const startMarker = `# ${PROGUARD_MARKER}`;
  const idx = existing.indexOf(startMarker);
  if (idx >= 0) existing = existing.slice(0, idx).replace(/\s*$/, '\n');
  await fs.promises.writeFile(file, existing.replace(/\s*$/, '\n') + buildProguardBlock(keepRules), 'utf8');
}

/** Writes both hardening files under an android/ project root. */
async function applyHardening(platformProjectRoot, keepRules) {
  await ensureReleaseManifest(platformProjectRoot);
  await ensureProguardKeeps(platformProjectRoot, keepRules);
}

module.exports = function withReleaseHardening(config, props = {}) {
  return withDangerousMod(config, [
    'android',
    async (cfg) => {
      await applyHardening(cfg.modRequest.platformProjectRoot, props.keepRules);
      return cfg;
    },
  ]);
};

// Test hook (not used by Expo): lets scripts verify the writes directly.
module.exports.applyHardening = applyHardening;
