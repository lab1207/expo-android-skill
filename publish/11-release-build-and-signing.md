# 11 — Release Build, Signing & Store-Ready Hardening

Everything between "the dev build works on the phone" and "the Play-signed
build works on the phone". Process only — no app names, no secrets.

Who runs what (same rule as the rest of the skill): **the user runs builds and
prebuilds**; the agent writes config plugins, build scripts and scripts' checks,
and verifies artifacts read-only.

---

## 0. Lock these before the first upload (one-way doors)

| Decision | Why it locks | Rule |
|---|---|---|
| **Package name** (`app.json` → `expo.android.package`) | Play treats a different package as a different app — installs/reviews/history don't carry over | Decide it before the first upload. Renaming before upload is fine; after upload it is forever. |
| **Release keystore** | Every future update must be signed with the same upload key (or a Play-reset upload key) | Create once, back it up, never regenerate casually (see §2). |
| **`versionCode`** | Play rejects any upload whose `versionCode` was already used — **even on another track** | Every upload = strictly higher integer. `versionName` (1.0.0) is cosmetic. |
| **Free or Paid** | Play: *"Once you've published, you can't change a free app to paid."* | Free can still sell later via Play Billing (in-app products / subscriptions). Most apps start Free. |
| **App name** | Changeable later, but the Play title is the strongest search signal | Keep it ≤30 chars, keyword-first, no "Google". |

> Package-name rule of thumb: `com.<company>.<app>` — all lowercase, no dashes.
> A rename = edit `app.json`, let prebuild regenerate, re-verify device sign-in.
> If any OAuth clients already exist they are tied to package + signing SHA-1,
> so if you rename early, create fresh clients.

---

## 1. Where the release build lives conceptually

```
dev loop                          release pipeline
────────                          ────────────────
debug build (debug keystore)      release build (upload key)
Metro serves JS                   JS + native baked in
phone verifies features           AAB → Play re-signs with Google's app-signing key
                                  → Play splits per device → user installs
```

- **Debug key** signs `npx expo run:android` builds. Nothing ships with it.
- **Upload key** signs your local release APK and the AAB you upload. Users
  never see it on a Play-installed app.
- **Play app-signing key(s)** sign what Google delivers. Native SDKs that check
  signatures (Google Sign-In) must know these fingerprints (see §7).

---

## 2. Release keystore (make it prebuild-proof)

### 2.1 Why keys disappear

`npx expo prebuild --clean` deletes the entire `android/` folder. A keystore or
`gradle.properties` credentials living inside it are silently wiped — and Gradle
then falls back to the **debug key** unless the build script fails hard (it
often doesn't; you just ship a debug-signed release). Treat `android/` as
disposable.

### 2.2 The layout that survives

```
<repo>/signing/                    # gitignored, outside android/
  <app>-release.keystore           # PKCS12, RSA 2048+, 30 years
  release-signing.properties       # storePassword / keyPassword / keyAlias / storeFile
scripts/setup-release-signing.ps1  # re-applies credentials into android/gradle.properties
```

- Keep `signing/` gitignored; `release-signing.properties` is in `signing/`.
- Password generation: **base62 only** — properties files treat `:`, `=`, `\`,
  quotes specially.
- `setup-release-signing.ps1` reads `signing/`, writes the `MYAPP_UPLOAD_*`
  properties into `android/gradle.properties` (re-creating the file /
  replacing existing keys), and is called by every build script.
- Keytool lives in a **JDK** (`javac.exe` proves JDK, not JRE); discover JDK 17
  the same way the build scripts do, or set `JAVA_HOME`.
- Never overwrite/regenerate an existing keystore on re-run. If the keystore is
  missing but credentials exist → stop and ask for the backup (unless the user
  explicitly asks for a brand-new key before anything shipped).
- Also make the script print the SHA-1/SHA-256 (keytool `-list -v`) so the
  fingerprints can be copied into consoles without opening the file.

### 2.3 Verify every artifact, never assume

```powershell
# APK (release sideload):
apksigner verify --print-certs YourApp-release.apk
# AAB:
jarsigner -verify -verbose -certs app-release.aab | Select-String "jar verified"
```

- The signer must be `CN=<your key>` — **not** `CN=Android Debug`.
- Do this once on the APK and once on the AAB before upload. Record the result
  in the session docs.

### 2.4 Keystore backup (do it the day it is created)

- Encrypted zip (with password **not** in the same place) in a private cloud
  folder + an offline copy + the password in a password manager.
- Losing the upload key **after** Play App Signing is enabled is recoverable
  (Play Console → App signing → reset upload key), but losing it before that is
  a dead app; with Play App Signing Google holds the app-signing key, so the
  app keeps updating — still, back it up.

---

## 3. Put every native edit in a config plugin

Anything hand-edited in `android/` is gone on the next clean prebuild. Write a
`plugins/*.js` (Expo config plugin) and register it in `app.json` `plugins[]`.

### 3.1 What plugins are good at (proven set)

| Plugin job | Why |
|---|---|
| **Release-only manifest overlay** `android/app/src/release/AndroidManifest.xml` | `android:allowBackup="false"` + `android:usesCleartextTraffic="false"` only for release; debug keeps cleartext for Metro on `http://localhost:8081`. The Expo template sets `allowBackup=true` in `src/main`, so the release overlay must use `tools:replace="android:allowBackup"` or the manifest merger fails. |
| **R8 keep rules** appended to `app/proguard-rules.pro` | Minify is on for release; classes looked up **by name from JNI** get renamed and crash on first native call. Keep the native libs' classes (e.g. nitro modules, pdfium bridges, hermes/jni, reanimated) — verify a release build actually launches on device. |
| **Release signing wiring** (if not done by the setup script) | `signingConfigs.release` reads the `signing/` properties. |
| **Crashlytics Gradle wiring** | See §5 — includes ordering a plugin `apply` line. |

### 3.2 The prebuild-only trap (this cost a failed AAB build)

Config plugins run **only during prebuild**. If you improve a plugin after the
native project exists, `npx expo prebuild --clean` is not what build scripts do
by default — they skip prebuild when `android/` exists — so the stale native
project ships, or the build fails.

Rules for build scripts:
1. Check the **actual wiring** (e.g. the Crashlytics extension is present *and*
   the plugin apply line is **before** `android {`), not just "a string exists".
   A presence-only check passes the broken file.
2. If wiring is missing/wrong → run a **non-clean** `npx expo prebuild --platform android`
   (keeps local edits but re-runs plugins) and check again.
3. Make every plugin **idempotent**: strip/replace old injected blocks (markers),
   never append a second copy. Running twice must be byte-identical.
4. Make the pure transform exportable (`module.exports.applyHardening = ...`) and
   unit-test it with a small node script — no real build needed:
   - plugin applied before or after another plugin → same correct result,
   - legacy block replaced, exactly one apply line,
   - second run identical.
5. Symbol uploads must **never fail the build** — warn loudly and continue.

### 3.3 Template

`../kit/play/with-release-hardening.js` — release manifest + proguard keep
template (fill the keep list for your native modules).

---

## 4. The AAB (what Play actually accepts)

- Play requires **AAB** for new apps (APK only for some legacy apps). Locally:
  `./gradlew bundleRelease` (or a `scripts/build-play-aab.ps1` wrapper that
  derives JDK/ANDROID_HOME like the dev scripts, ensures `google-services.json`
  is present, runs prebuild when needed, calls `setup-release-signing.ps1`,
  builds, then runs the symbol upload).
- Output: `android/app/build/outputs/bundle/release/app-release.aab` (copy to a
  clear name: `<App>-<versionName>-v<versionCode>.aab`).
- **Upload size ≠ download size.** An AAB carries native debug symbols + the R8
  mapping (never shipped), and all ABIs. Play splits per device/ABI/locale:
  a universal APK is 3–4× bigger than the Play-installed download.
  Measure the JS side with `npx expo export` (Hermes bundle + assets); native
  libraries dominate the rest.
- **Live size rules** (re-check page ids in `13`): base module compressed
  download limit 500 MB; a "large app" mobile-data warning above 200 MB.
- **App-size pass that actually saves space:** import vector icons from
  per-family entry points (`@expo/vector-icons/Ionicons`) — importing from the
  root pulls every font family (several MB). Compare `npx expo export` before/after.

---

## 5. Firebase Crashlytics with R8 (if you ship crash reporting)

Minified release + no symbols = obfuscated stacks. Wire all three:

1. `google-services.json` at the repo root (the Expo plugin copies it into
   `android/app/`). Add `@react-native-firebase/app` + `@react-native-firebase/crashlytics`.
2. **Gradle ordering trap:** the Crashlytics Gradle plugin
   (`com.google.firebase.crashlytics`) registers the `firebaseCrashlytics`
   extension on build types **when it is applied**. The RNFB Expo plugin
   appends `apply plugin: ...` at the **end** of `app/build.gradle` (after
   `android { ... }`), so a config plugin that writes
   `buildTypes { release { firebaseCrashlytics { nativeSymbolUploadEnabled true } } }`
   produces:
   `Could not find method firebaseCrashlytics() for arguments [...] on BuildType`.
   **Fix in the config plugin:** strip every existing `apply plugin:
   'com.google.firebase.crashlytics'` line and put **one** at the top of
   `app/build.gradle`, before `android {`. Replace any stale
   `firebaseCrashlytics { }` block instead of appending a second. Don't
   hard-code `unstrippedNativeLibsDir` (plugin 3.x reads AGP artifacts itself).
3. **Three symbol uploads:**
   - R8 mapping file — uploaded by the Crashlytics Gradle task in the AAB build.
   - native symbols — `nativeSymbolUploadEnabled true` (same task).
   - **Hermes JS source map** — NOT uploaded by the Gradle plugin. Copy
     `android/app/build/outputs/sourcemaps/hermes/release/index.android.map`
     somewhere stable after the build, then:
     `npx --yes firebase-tools@latest crashlytics:symbols:upload --app=<mobilesdk_app_id> --path=<map>`
     (needs `firebase login` — a browser login, so the user does it once).
   - **`mobilesdk_app_id` is not at the top level of `google-services.json`** —
     it lives at `client[0].client_info.mobilesdk_app_id`. Also match the client
     by package name; top-level only has `project_info` numbers.
4. **Verify on a real device:** install the release build, trigger the path, see
   the deobfuscated stack in the console. An **empty Crashlytics dashboard is
   almost always a missing signing SHA-1 or an API-key restriction** (§7), not
   a code bug. Test with the Play-installed build too.
5. **Analytics is a separate decision:** if optional/opt-in, keep auto-collection
   off by default and gate it in-app; adding any Google SDK merges `AD_ID`
   permission → Play asks the Advertising ID declaration (§12). Cookie-cutter
   rule: every SDK you add must be reflected in the privacy policy AND the Data
   safety form on the same day.

---

## 6. Release-only hardening defaults (verify in merged manifest)

After the release build, inspect the merged manifest (`android/app/build/intermediates/merged_manifests/release/.../AndroidManifest.xml` or `aapt dump badging`):

- `android:allowBackup="false"` — if the template forces `true` in main, the
  `tools:replace` overlay is the fix.
- `android:usesCleartextTraffic="false"`.
- No `autoVerify` App Links unless you really publish `assetlinks.json`
  (SHA-256 of the **Play** cert needed).
- Know the exact `exported="true"` components (your launcher activity + any
  library-exported receivers/services, usually signature-permission protected).
- Know the exact permission list; `READ/WRITE_EXTERNAL_STORAGE` with
  `maxSdkVersion="32"` is inert on Android 13+ but is still **declared** —
  never claim "no permissions" unless the merged manifest proves it.
- `targetSdkVersion` must be on a currently-accepted API level (live rule in
  `13`).

---

## 7. SHA-1 / signing certificates — the #1 Play trap

**Play re-signs the AAB with Google's app-signing key.** Your upload key is NOT
what a Play-installed app is signed with. Native Google Sign-In matches the
Android OAuth client by **(package name + signing certificate SHA-1)** — so a
missing Play fingerprint = **error 10 (DEVELOPER_ERROR)** on the Play-installed
build while the local release APK works perfectly.

### 7.1 Where each certificate is used

| Cert | Signs | Register SHA-1 at |
|---|---|---|
| **Debug key** | dev builds (`run:android`) | OAuth Android client (optional, for dev sign-in), Firebase SHA1 (optional). |
| **Upload key** (yours, `signing/`) | local release APK / the AAB you upload | OAuth Android client (to test the local release build), Firebase SHA1, API-key restriction. |
| **Play app-signing keys** (Google's, per app) | every Play-delivered install (internal / closed / production) | **all three places**: OAuth Android client per fingerprint, Firebase SHA1 tab, API-key restriction. |

### 7.2 Three Play keys in 2026 (quantum-ready hybrid signing)

A new Play app is auto-enrolled in quantum-ready hybrid signing → the App
signing key card shows **three distinct certificates**. Register **all of them**:

- **Classical key** (RSA-4096, "deployment") — signs **Android 16 and lower**
  (virtually every phone today + the reviewer's) → the launch-critical one.
- **Hybrid classical** key — Android 17+.
- **Hybrid PQC** key (ML-DSA-65) — Android 17+.

### 7.3 How to get the fingerprints without guessing

Play Console → **Protected with Play** (the old "App integrity" page was
replaced by it; sections are **collapsed by default — scroll down**) → expand
**Play Store protection** → **Manage Play app signing** → scroll to the
**"App signing key"** card (badges *In use*; ignore the separate *"Previous app
signing keys"* card) → download the public certificates → read SHA-1 with
`keytool -printcert -file deployment_cert.der`. Reading the cert files avoids
copying from the wrong card.

### 7.4 Where to register them (do all)

1. **Google Cloud → Google Auth Platform → Clients** (same project as your
   sign-in web client). The Android client form accepts **ONE SHA-1 per
   client** — create **one new Android client per Play fingerprint** with the
   same package name. Keep the existing upload-key client (local release
   builds). **Never touch the Web client** (its ID is the app's `webClientId`).
2. **Firebase → Project settings → Your app → SHA1 tab** — add the Play
   fingerprints next to the upload key (crash reports). SHA-256 is only needed
   for App Links (`assetlinks.json`) — optional if you have none.
3. **Cloud → API key for Firebase (if restricted):** APIs & Services →
   Credentials → API key → Application restrictions → Android apps → add
   package name + **each** SHA-1 (upload + Play) — without it the Play build
   cannot reach Firebase and **Crashlytics stays silent**.

Google's propagation warning: **5 minutes to a few hours**. Wait, reinstall the
Play build, retest.

### 7.5 The only real proof

Install from the Play track (internal or closed) and **sign in**. No error 10 =
all fingerprints right. Do it before inviting testers — the reviewer of a
closed/production release signs in too.

### 7.6 OAuth consent screen: publish it

While the consent screen is in **Testing**, only added test users can sign in
(100-user cap) and users see "Google hasn't verified this app". Publish the app
(publish branding + publish app) once the branding is verified:

- App name shown on the consent page must match the brand; verification via a
  **Search Console domain property** for a domain you own.
- **Logo must uniquely identify the brand** — a generic yellow folder launcher
  tile is rejected ("does not uniquely identify your brand"). Compose a
  wordmark + the hand-drawn mark in the brand colour; no Google product name /
  icon / trademark anywhere; keep it legible at badge size.
- Publishing needs **no app rebuild**.

### 7.7 Things that look like fixes but are not

- **Play Integrity API is inert** unless your own backend verifies its tokens.
  Linking Cloud projects to Play Integrity does **not** register a sign-in
  SHA-1. Leave the default responses; the daily limit is a ceiling, not a bill.
- **Automatic protection** panel ON during app creation is worth keeping (needs
  Play App Signing + AAB + `minSdk ≥ 24`). Do not use the
  `@PlayAutomaticIntegrityProtection` annotation — its page is confidential /
  select-partners-only.
- "Store listing device checks" → leave OFF (hides the listing from rooted /
  emulator devices, shrinks reach).

---

## 8. Release build checklist (agent prepares, user runs)

```
[ ] versionCode bumped (strictly higher than every previous upload)
[ ] signing/ credentials present (setup-release-signing.ps1 run)
[ ] plugins wired & idempotent (unit test passes)
[ ] npx expo install --check clean
[ ] user: scripts\build-play-aab.ps1   → BUILD SUCCESSFUL
[ ] jarsigner -verify ...aab → "jar verified"; signer CN = your key
[ ] merged release manifest checked (allowBackup false, cleartext false, perms)
[ ] symbol upload succeeded (R8 mapping + native; Hermes map uploaded if desired)
[ ] SHA-1 registry (upload + 3 Play keys) in OAuth / Firebase / API-key restriction
[ ] install Play build from internal track → sign in (no error 10) → core flows pass
```

## 9. Symptom → fix

| Symptom | Cause | Fix |
|---|---|---|
| `Could not find method firebaseCrashlytics()` in the AAB build | Crashlytics Gradle plugin applied after the `android { }` block | config plugin moves the `apply plugin` line to the top of `app/build.gradle` (one copy, before `android {`) |
| Google Sign-In **error 10** only on the Play-installed build | Play signing SHA-1 not registered on the Android OAuth client | one Android OAuth client per Play fingerprint (§7) |
| OAuth client form refuses a second SHA-1 | the UI stores **one** fingerprint per client | create a new client per fingerprint, same package |
| Crashlytics dashboard empty on Play builds | SHA-1 missing in Firebase or API-key Android restriction incomplete | add the Play SHA-1s to Firebase + API-key Android apps list (§7.4) |
| Release AAB crashes immediately; debug fine | R8 renamed JNI-resolved classes | add keep rules for native modules, rebuild, verify on device |
| Local release APK fine, Play build fails sign-in | Play re-signs — see above | — |
| `prebuild --clean` wiped signing and build fell back to debug key | keystore lived inside `android/` | keystore in `signing/` outside `android/` + setup script every build (§2) |
| Hermes JS stacks obfuscated in Crashlytics | Gradle plugin does not upload the Hermes map | upload `index.android.map` with Firebase CLI after install of firebase-tools (browser login) |
| Script can't find `mobilesdk_app_id` in `google-services.json` | read top-level instead of `client[0].client_info` | match client by package name, read `client[0].client_info.mobilesdk_app_id` |
| Manifest merger fails on `allowBackup` | Expo template sets `allowBackup=true` in main | release overlay needs `tools:replace="android:allowBackup"` |
| OAuth consent shows "unverified app" / 100-user cap | consent screen still in Testing | publish branding + app (Search Console domain, brand-unique logo) |
| Icon font bloat in bundle | imported vector icons from package root | import from per-family entry points |
