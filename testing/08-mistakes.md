# 08 — Mistakes We Made (so you don't repeat them)

> Every item below happened while building our first Expo+Android app.
> Generalized — no app names, no app-specific features. Each = mistake → cost → rule.
> If you hit a new one, add it per `SKILL.md` (this folder is a living skill).

## A. Setup / scaffold mistakes

1. **Trusted scaffold LICENSE.** `create-expo-app` ships MIT (copyright Expo). For proprietary apps that's wrong. Cost: shipped wrong license. Rule: replace LICENSE + `"license":"UNLICENSED"` on day 0. Deps stay MIT/Apache — that's fine, they're libraries.
2. **`.gitignore` too narrow.** `modules/*/android/build/` artifacts got staged (root `/android` rule didn't cover module dirs). `metro.log` + `testing/` got committed. Cost: noise + huge diffs. Rule: ignore `metro.log`, `testing/`, `*/build/`, module android build dirs from minute one.
3. **`android/` is generated — don't trust it.** Prebuild `--clean` wipes `android/local.properties` (SDK path) → next build "SDK not found". Cost: failed rebuild. Rule: back up `local.properties` before prebuild, restore after. Treat `android/` as untracked.
4. **Prebuild locked by Gradle daemons.** `--clean` failed EBUSY (3 java.exe holding files). Cost: stuck scaffold. Rule: `gradlew --stop` / ensure no daemons before clean prebuild.
5. **Assumed icons are .png.** Newer Expo generates .webp mipmaps. Cost: looked for missing files. Rule: check what generator actually emits; verify launcher icon on device, not in folder.
6. **SDK env missing.** `ANDROID_HOME` unset, adb not on PATH → "SDK location not found" in user's shell. Cost: first build failed. Rule: set env once; keep `local.properties` as fallback; document SDK path.
7. **Agent tried to run the build.** Timed out at 600s, left Metro holding port. Cost: stuck port + confused state. Rule: agent NEVER runs `run:android`. User builds in own shell; agent preps + verifies.

## B. Metro / tunnel / white-screen mistakes

8. **Debugged white screen as app bug.** It was Metro dead / tunnel missing / LAN URL. Cost: hours. Rule: white screen = bridge problem first. Run launcher (phone check → Metro → reverse → relaunch at localhost).
9. **Launched with LAN IP.** Build auto-launches with `192.168.x.x:8081` (firewall-blocked) → white screen every rebuild by design. Cost: "build broke app" panic. Rule: rebuild ritual — expect white → leave Metro running → run launcher.
10. **Hand-started Metro.** `npx expo start --localhost` binds IPv6 `::1:8081` only; `adb reverse` targets IPv4 → `unexpected end of stream` while PC shows 200. Cost: half-session lost. Rule: never hand-start Metro. Kill rogue tree, confirm 8081 free, run launcher (it uses `--dev-client --port 8081`, both loopbacks).
11. **Set `CI=1` on Metro.** Disables watch mode → stale bundles (edits never appear). Cost: "code doesn't change app" saga. Rule: never set CI=1 for dev Metro. Kit script fixed — don't re-add it.
12. **Used `Invoke-WebRequest` for health check.** Routed localhost via system proxy → false "Metro dead" → spawned second Metro forever. Cost: wedged ports. Rule: health check via `curl.exe` + raw TCP fallback, proxy-proof.
13. **Forgot deep-link case.** Android matches scheme case-sensitively; Expo registers lowercase. Slug `MyApp` → `exp+myapp://`. Cost: relaunch silently lands nowhere. Rule: always lowercase slug in deep link.
14. **Feared Metro cache error.** `Error while reading cache, falling back to full crawl` after dep change is harmless. Cost: false alarm. Rule: ignore it; bundle still succeeds.
15. **Didn't poll Metro before relaunch.** Relaunched while Metro still booting → `unexpected end of stream` misread as app bug. Cost: wrong fix path. Rule: poll `:8081/status` until 200 before relaunch.

## C. Version / native mistakes

16. **Hand-pinned `expo-*` versions.** Pinned pre-SDK version → `NoClassDefFoundError: AnyTypeProvider` at open. Cost: crash + rebuild. Rule: never hand-edit `expo-*` versions. `npx expo install <pkg>` + `npx expo install --check` before every rebuild.
17. **Missed runtime API moves.** Function existed in types but threw at runtime (package moved path in new SDK, e.g. root → `/legacy`). Cost: "works in TS, crashes on phone". Rule: on runtime-throw, read installed `.d.ts`/changelog for new import path.
18. **Guessed Kotlin API names.** 18 compile errors on first native build. Cost: failed rebuild. Rule: verify every new native constant/method vs `android.jar` (`javap`) before handing build to user. Partial build caches — retry is fast.
19. **Shipped unchecked manifests.** `--` inside XML comment (SAX fail) + components directly under `<manifest>` instead of `<application>` (AAPT fail). Cost: two failed user rebuilds. Rule: parse-check new manifests (XML parse + application-wrapper check) before user builds.
20. **Used dead deep-link mechanism.** `intent:#Intent;...;end` via `Linking.openURL` no longer parsed on new RN → `ACTION_VIEW dat=intent:` → abort `-91`, no JS exception, silent no-op on 3 buttons. Cost: "buttons dead, no error". Rule: on silent no-op, check logcat activity-manager lines; use supported API (`presentCreateForm`-style), delete dead helper. Never reuse `intent:`-URI-via-Linking.
21. **Probed wrong system intent.** Used action that resolves on no-probe → silent fallback to App-info. Cost: wrong screen, no error. Rule: probe ROM (`resolve-activity` + `dumpsys package`), pick resolving action, log branch taken.
22. **Assumed permission dialog always appears.** With special role held, permission auto-granted (`GRANTED_BY_ROLE`) → `request()` never resolves → eternal loading. Cost: frozen screen. Rule: check-first permission flow (check → request only if needed) + `useEffect` load on mount.
23. **Forgot `load()` on mount.** Screen sat on "Loading…" forever (missing `useEffect`). Cost: DOA screen mistaken for data bug. Rule: every list screen calls load on mount; test cold open.
24. **Trusted legacy batch API on all ROMs.** Legacy update threw `OperationApplicationException` on Samsung (2/2) with rollback. Cost: dead feature. Rule: on ROM-specific failure, switch to class/direct API, keep optimistic-rollback + alert, log-proven both ways.
25. **Tried to read another app's role holder.** `getRoleHolders()` is `@SystemApi` (only `isRoleHeld()` public); system setting `null` on some ROMs. Cost: unfixable pin. Rule: document impossibility in code, rely on system resolver, verify outcome not mechanism.
26. **Rendered edge-to-edge with no inset.** Titles under translucent status bar (y=39 under 65px bar). Cost: hidden headers on every screen. Rule: apply `StatusBar.currentHeight` top inset to every root; verify title Y > bar height on device.
27. **Left `Modal visible={false}` state.** Children stay mounted → typed text/focus accumulated while hidden, reappeared on reopen. Cost: ghost state bug. Rule: reset state on close or expect carry-over.
28. **Used emoji as icons.** Broke design system, unverifiable names. Cost: full swap pass. Rule: NO emoji ever. Use vector-icon set with glyphmap-verified names, type-checked by tsc.

## D. Testing / evidence mistakes

29. **Tested on silent failure.** Kept running checklist after fail → buried root cause. Cost: wasted session. Rule: failed step stops everything; freeze + capture + classify (A/B/C/D).
30. **Saved a PNG per step.** Hundreds of near-identical PNGs in a week. Cost: repo bloat, no signal. Rule: logs primary, dumps per step, screenshots only launch-proof / FAIL / final (≤5 keepers). Rolling `current.png` overwritten; prune at close. RESULT.md + session.log are the record.
31. **Started logcat late.** 6 verified rows had no surviving proof (capture started mid-test). Cost: trusted-but-unproven work, full re-test. Rule: start capture at session START, before first action.
32. **Assumed tap landed.** Injected taps silently ignored (Samsung once, overlay badge, dead-zone strip) with zero logs. Cost: false PASS. Rule: VERIFY-DID-IT-CHANGE — every tap needs expected log line AND screen change. Probe tap before critical batch.
33. **Tapped remembered coords.** Surface changed → stray taps opened wrong app/dialog. Cost: near-miss on real user data (screenshot deleted instantly). Rule: never tap from memory — fresh dump per tap. Before real-call taps: screenshot shows exact dialed string = safe number.
34. **Tapped small targets by eyeballed math.** Full-width pills hit, header gears missed (padding box). Cost: "dead buttons" that were just missed coords. Rule: small/header targets = dump bounds-center; scale-math only for generous targets.
35. **Tapped while overlay held focus.** BACK swallowed by system overlay/shade; Tools badge ate top-right taps silently. Cost: dead inputs, no error. Rule: `statusbar collapse` before BACK; toggle off dev floating badges; verify focus = app package before taps.
36. **Trusted PNG over dump+logs.** Screencap served minutes-old buffers while screen ON; image reads returned wrong image for path (bytes hash-proven unchanged). Cost: false "files shifted" diagnosis. Rule: dumps+logs = truth during stale episodes; cross-check bytes/hash; manifest = intent source. Diagnose by tapping tree coords (right screen opens → tree is reality).
37. **Judged screens by file size.** Mostly-black modal 627KB vs real screens 90–230KB. Cost: wrong verdict. Rule: always read PNG, never judge by bytes. Tiny (<30KB) usually means black/off/lock — but verify visually.
38. **Captured via `exec-out >` in PowerShell.** Corrupted PNG bytes (unreadable). Cost: lost evidence. Rule: device-side `screencap /sdcard` + `pull` only.
39. **Captured while user held phone.** Modals closed, app backgrounded, wrong profile opened mid-sequence. Cost: invalid evidence. Rule: check focus + probe capture; if user is on device, pause captures, do code/docs.
40. **Used live `adb shell logcat | grep`.** Intermittently empty though lines existed. Cost: missed assertions. Rule: grep on-disk capture file; kill capture at close.
41. **Misread platform noise as crash.** `app died, no saved state` on force-stop/relaunch (normal), `dumpsys telecom Broken pipe` (harmless), other apps' sweep lines (noise). Cost: false FAILs. Rule: judge crashes only by `FATAL EXCEPTION`/`AndroidRuntime` on app pid.
42. **Git-Bash mangled paths/coords.** `/sdcard` rewritten to Windows path; `tr -d '[]'` merged coord pairs into garbage taps. Cost: failed dumps + wrong taps. Rule: `MSYS_NO_PATHCONV=1` or `exec-out cat`; split coords via sed, or reuse fixed coords from same-screen dump.
43. **Discovered coords during time-box.** 30s ring expired while reading PNGs; 2 calls lost. Cost: lost test windows. Rule: dump coords beforehand; during window capture first, run poll-watcher tap on state, read images after.
44. **Let phone sleep mid-test.** Taps hit dead screen/launcher between analysis pauses. Cost: flaky taps. Rule: `svc power stayon true` first command every session; verify focus before every tap.
45. **Tried to see lock screen via dump.** Dump shows only app window behind keyguard (zero systemui nodes). Cost: blind asserts. Rule: locked-state via screenshots + focus + logcat, never dumps. `showWhenLocked` activity DOES take focus + receives taps — verify via log line.
46. **Tested audio co-located.** Same-room speaker echo sounded like extra voices. Cost: false audio bug. Rule: separate phones for audio tests.
47. **Didn't restore state.** Airplane/wifi/permissions/kill-switches left toggled; denied-path permission left revoked. Cost: next session starts broken. Rule: restore every toggle right after its assert; checklist ends with restore check.
48. **Committed but didn't push.** "Saved" on one disk; PC death = loss. Cost: backup illusion. Rule: session ends only when `origin/main..main` = 0 in BOTH code + docs repos. Docs-only sessions still push docs.

## E. Process mistakes

49. **Built before testing.** Days 2–5 coded while Day 1 untested → 18-error native backlog + manifest bugs hit at once. Cost: big-bang debug. Rule: freeze new builds until current scope is device-tested; decisions after results.
50. **Built many screens per batch.** Multi-shot batches hid which change broke what. Cost: slow triage. Rule: ONE unit at a time (view → code → tsc → verify → log). Batch only for trivial proven siblings.
51. **Created trackers upfront.** Empty docs rotted. Cost: stale process. Rule: per-topic tracker (UI/backend/tests) created when topic first matters, not upfront.
52. **Reclassified silently.** "A" assumed, fix didn't change symptom, still called "A". Cost: looped fixes. Rule: if fix didn't change symptom → "D" until proven.
53. **Skipped immediate screenshot reads.** Wrong-screen + spinner shots discovered late. Cost: wasted captures. Rule: read every capture immediately; fail fast.
54. **Copied reference code.** GPL reference → would force open-source; assets/layouts also protected; AI-laundering = same derivative problem. Cost: legal risk. Rule: clean-room — concepts only, own words notes, close repo, write from notes + official docs. Permissive deps only (MIT/Apache/BSD).
55. **Skipped versioned docs.** Unversioned Expo docs described moved APIs as current. Cost: runtime crashes. Rule: read `docs.expo.dev/versions/vX.Y.Z/` matching SDK before any code.
56. **Launcher deep link unresolvable on plain builds.** `exp+slug://` VIEW intent aborted (build registers only the app scheme, e.g. plain run APK) — launcher exited "app not started" two cold sessions in a row. Cost: dead launcher + hand-launch workaround. Rule: launcher falls back to `am start -n <pkg>/.MainActivity` when pidof is empty after the deep link; client reopens its last project.
57. **Context function identity in effect deps re-ran the effect mid-pipeline.** `consume()` updated provider state, minting a new `consume`/`canConvert` identity → long-running effect re-ran → cleanup cancelled → success navigation swallowed (UI stuck on spinner, logs proved completion). Cost: dead-end screen after a successful convert. Rule: snapshot quota gates at mount (state initializer), keep async-pipeline effect deps to stable values only.

## H. Release / Play Store mistakes

58. **Play re-signs the AAB (first Play-installed build).** Native Google Sign-In returned **error 10 (DEVELOPER_ERROR)** on the Play build while the local release APK signed in fine. Cost: launch-critical rejection risk found late. Rule: register **all** Play app-signing SHA-1s (3 keys under quantum-ready hybrid signing) in OAuth (one Android client per fingerprint — the form takes one SHA-1 each), Firebase SHA1 tab, and the API-key Android restriction; the only proof is signing in on the Play-installed build.
59. **Copied fingerprints from the wrong card.** The "Copy all fingerprints" button sat inside **Previous app signing keys**, not the current App signing key. Cost: wrong key registered. Rule: read the current **"App signing key"** card (In use) or download the certs and read SHA-1 with `keytool -printcert`.
60. **Expected one OAuth client to hold several SHA-1s.** The Android client form accepts one fingerprint per client. Cost: blocked. Rule: **one new Android client per signing cert**, same package; keep the upload-key client for local release builds; never touch the Web client.
61. **Assumed Play Integrity / Cloud-project links fix sign-in.** Play Integrity API is inert without your own backend; linking Cloud projects does not register a SHA-1. Rule: sign-in fingerprints belong to the **Android OAuth clients** only (§7 of publish/11).
62. **OAuth consent screen left in Testing.** Sign-in limited to added test users (100 cap) + "unverified app" warning. Cost: users/reviewer blocked. Rule: publish branding + app before launch; the logo must uniquely identify the brand (wordmark + mark, not a generic launcher tile); verify the domain in Search Console.
63. **Crashlytics Gradle plugin applied after `android { }`.** AAB build failed `Could not find method firebaseCrashlytics()`. Cause: the RNFB Expo plugin appends `apply plugin` at the end of `app/build.gradle`, but the extension exists only once the plugin is applied. Rule: config plugin strips every copy and puts **one** `apply plugin` line at the top, before `android {`; replace stale blocks; idempotent.
64. **Presence check lied about plugin wiring.** Build script looked only for `nativeSymbolUploadEnabled` and skipped prebuild while the apply line was in the wrong place → same failure. Rule: check the **actual shape/order**; a stale native project gets a non-clean prebuild repair.
65. **R8 minify obfuscated crash stacks.** Rule: upload R8 mapping + native symbols (`firebaseCrashlytics { nativeSymbolUploadEnabled true }`) + Hermes JS source map (Gradle plugin does NOT upload the JS map — upload with the Firebase CLI); a symbol upload must never fail the build.
66. **Looked for `mobilesdk_app_id` at the top level of `google-services.json`.** The JS-map upload silently had no app id. Rule: it lives at `client[0].client_info.mobilesdk_app_id`; match the client by package first.
67. **Empty Crashlytics on Play builds.** Rule: an empty dashboard is almost always a missing signing SHA-1 or an API-key restriction — add the package + every SHA-1 to the API key's Android-apps restriction.
68. **`prebuild --clean` wiped the release keystore.** The build fell back to the debug key and didn't fail. Rule: keystore + signing properties **outside `android/`** (`signing/`), a setup script re-applies them before every build, verify the signer on every artifact (`apksigner verify --print-certs` / `jarsigner -verify`), back it up offline + cloud.
69. **"Free forever" promise vs pricing decision.** Copy promised a future that the "free download, paid later" plan contradicts. Rule: never promise the future in listing, app strings, onboarding, website or README; say only what is true today.
70. **Deal words in short description / feature graphic.** "Free", "No ads", "#1", "Best" are banned in promo fields; the graphic also repeated the short description verbatim. Rule: factual feature statements only; every asset adds a new fact.
71. **Technical detail in public listing copy.** Package name, version codes, API/scope names leaked into user-facing text. Rule: none — user's problem first, scannable CAPS-heading bullets, real limits stated.
72. **Placeholder screenshots in other language folders.** English captures were copied into the other locales' folders. Rule: never upload them; publish the English listing only until real localized assets exist.
73. **Worked from memory on Play rules.** Rules change without notice. Rule: run the live policy checker before any Play decision (fingerprint official pages, exit 1 on change); read the changed page, update the docs/copy, then `--update`.
74. **"Unreviewed" test build looked broken.** `<package> (unreviewed)` + generic icon on test tracks is normal before listing review. Rule: expected — do not chase it.
75. **Version code reused across tracks.** Upload to the second track rejected. Rule: **promote** the release from the track that already has it; every upload needs a higher versionCode.
76. **One Google account in two test tracks.** An internal-tester account is not eligible for the closed test. Rule: separate accounts per track; never add the internal account to the closed test.
77. **Invited testers before the closed release was approved.** Tester links are dead until the batch is reviewed (`Publishing overview → Submission activity → Published`). Rule: check the status first.
78. **Advertising ID declaration blocked submit even after answering "No".** `AD_ID` was merged from an Analytics SDK. Rule: answer **Yes → Analytics** or block the permission in `app.json` and ship a new versionCode; update privacy policy + Data safety the same day any SDK is added.
79. **Data safety row had the wrong purpose.** "App interactions" showed App functionality instead of Optional + Analytics for an opt-in SDK. Rule: verify the submitted form against SDK reality.
80. **Copy drifted across surfaces.** Site/listing/app/README told different versions of the promise. Rule: one source of truth for listing copy; grep every surface (all locales, site, README, GitHub description) when a promise changes; re-verify old docs claims with real commands.

## I. Tester community (closed test / Google Group) mistakes

81. **Non-member got "Content unavailable" on the group link.** "Who can view conversations" was members-only → no group page, no Join button. Rule: set **Who can view conversations = Anyone on the web** (and Who can join = Anyone on the web); can be tightened later.
82. **Welcome message was treated as a post.** The group showed "No conversations yet". Rule: Welcome message is just top-of-page text — create a **New conversation** too and **pin** it (tick the checkbox → Pin; Google Groups does have pinning).
83. **Told testers to open the store link first.** A non-opted-in account sees **"Item not found"**. Rule: opt-in page first (`play.google.com/apps/testing/<package>` → "Become a tester"); after opt-in wait ~15 min for the store page; the Play Store app's active account must be the same account that joined the group; the Console's Copy-link may copy the store link (check its tooltip).
84. **Members could post in the group.** Rule: **Who can post = Owners** (read-only for testers); support goes to your email; welcome message + pinned post carry the steps.
85. **Counted group members as testers.** Joining the group ≠ opting in. Rule: trust Play Console Dashboard ("N testers currently opted-in"); need **≥12 continuously opted in for 14 days**; recruit 15–20; clock starts with the 12th tester; uninstall/leave removes the tester.

## J. App engineering / device-flow mistakes

86. **Share intent: the text branch swallowed the file.** `expo-share-intent@8.0.1` chose text-vs-file on `intent.type` alone; the URI arrived only in `ClipData`/`EXTRA_STREAM` while type was `text/plain` → empty payload, silent. Rule: a stream/clip URI always wins over the MIME type; patch `handleShareIntent` as a `when(action)` tree; log branch + payload natively; test both `EXTRA_TEXT` + `EXTRA_STREAM` intents.
87. **Navigating before the navigator exists remounted the root tree.** A cold share handler called `router.replace()` while auth was still resolving (no `<Stack>` yet) → expo-router rebuilt the tree → the provider remounted → queued file wiped. Rule: queue/persist the incoming intent first, navigate only when auth resolved/navigator ready; dedupe; re-apply persisted pending share within a short window as defence in depth.
88. **Double splash / spinner flash.** Native splash hid while the session was still restoring and a JS splash overlay showed. Rule: keep the native splash until the cached session resolves (min + max timeout), branded boot view as fallback, no JS splash overlay.
89. **Vector icons imported from the package root.** The root entry bundles every icon font family (several MB). Rule: import from per-family entry points (`@expo/vector-icons/Ionicons`); measure via `npx expo export`.
90. **Expo template sets `allowBackup="true"` in the main manifest.** A release overlay failed the manifest merger. Rule: release-only overlay with `tools:replace="android:allowBackup"`; keep cleartext allowed in debug only (Metro), `usesCleartextTraffic="false"` in release.
91. **Enabled R8 minify without keep rules for native libraries.** Classes looked up by name via JNI got renamed → release crash. Rule: keep rules for every JSI/native module; test a release build on a device after enabling minify.
92. **Shipped a false "no permissions" claim.** The merged manifest declared `READ/WRITE_EXTERNAL_STORAGE` (capped `maxSdkVersion=32`, inert on 13+). Rule: read the merged release manifest before claiming anything about permissions.
93. **Assumed the static site auto-deploys from Git.** The Pages project was CLI-created ("Git Provider: No") → edits never went live. Rule: check the host's git connection; manual deploy command if not connected; verify the live pages after every deploy.
94. **Assumed mail infrastructure had to be built.** The domain already had MX/SPF via another provider. Rule: check live DNS (MX, SPF, DKIM selector, DMARC) first; verify obfuscated emails in live HTML after a contact change.
95. **OAuth logo rejected as not brand-unique.** A generic app-icon tile failed Google's brand verification. Rule: compose wordmark + mark, no Google product marks, legible at badge size.
96. **Misread `npm audit` output.** High advisories came from a transitive web SDK that is not in the shipped Hermes bundle. Rule: compare `npm audit --omit=dev` vs full; prove the vulnerable path is absent from the bundle; document, don't hand-wave "clean".
97. **Stale security-doc claims after multi-day work.** Earlier rounds said "only the launcher activity is exported" / "view-only sharing" while code had moved. Rule: the last round is the current state; re-run real commands each round; mark corrections inline.
98. **Foreground share crash inside a native share module.** `CursorIndexOutOfBoundsException` on `onNewIntent` from unguarded cursor/provider access. Rule: patch/guard every cursor and provider path in the native module; test cold + warm + foreground shares.
99. **Tested shares in one case only.** Cold vs warm and source-app differences hid two independent bugs. Rule: run the full matrix **{source app} × {file type} × {cold, warm}** on the release build and keep the log lines per pass.
100. **Config changes needed a native rebuild but the session assumed hot reload.** Icons/manifest/plugins are baked at prebuild. Rule: `app.json` / plugin / icon / permission changes = prebuild + rebuild + re-verify; never trust stale `android/`.

## K. Device control (scrcpy / adb) mistakes

101. **Treated the scrcpy window as proof.** The agent cannot see that window. Rule: a screen counts as verified only after `device.ps1 -Action shot` captures it into `testing/<date>/` and the PNG is read back; the mirror is for the human.
102. **Tried to inject a share with `am start --eu android.intent.extra.STREAM <content-uri>`.** The shell cannot grant the target app temporary read access → app logs `openInputStream failed … has no access`. Rule: share from a **real share sheet** in a real source app; test `{source} × {type} × {cold, warm}`; sources differ (`EXTRA_STREAM` vs `ClipData` only).
103. **Taps silently ignored on one ROM.** The screen mirrored fine but input injection was off (Samsung: "USB debugging (Security settings)"). Rule: enable it, or ask the user to tap in the scrcpy window; always verify the tap changed the screen.
104. **Hard-coded the Android SDK adb path.** Another machine had only the scrcpy-bundled adb (no SDK). Rule: discover **scrcpy-bundled adb → PATH → SDK platform-tools** (`kit/scripts/device.ps1`, `start-app.ps1` do this).
105. **Waited for JS logs on a release build.** Release strips `console.log`. Rule: release debugging = logcat (`AndroidRuntime`, `FATAL EXCEPTION`, native tags); dev build for JS logs/hot reload. `FATAL EXCEPTION` = instant fail.
106. **Left the phone asleep mid-test.** Taps hit the lock screen / wrong surface. Rule: `adb shell svc power stayon true` as the first command each session; check focus before taps; restore toggles after failure-path tests.
107. **`adb exec-out screencap > file` in PowerShell corrupted the PNG.** Rule: device-side `screencap -p /sdcard/...` + `adb pull` only (the helper's `shot` action does this).

## L. Visual assets / brand / store graphics mistakes

108. **Scaled the untrimmed icon source.** The visible tile ended up tiny inside a big square. Rule: `trim()` the transparent margin first, then scale — legacy icon tile at **70%** (70% square = 99% diagonal → circular mask never cuts corners), adaptive foreground **66%** (only the centre 66% is visible).
109. **sharp `fit: 'contain'` padded with opaque black.** A black line appeared at the art's bottom edge. Rule: pass `background: { r:0, g:0, b:0, alpha:0 }` for transparent padding; read the PNG back.
110. **Used the opaque tile's alpha silhouette as the themed icon.** It was a blank white square. Rule: extract the brand **glyph** with a colour-threshold mask, crop to bounds, centre at ~56% of the canvas.
111. **Uploaded the Play app icon as 24-bit RGB.** Play's spec: **512×512, 32-bit RGBA PNG** (opaque alpha), full square (Play masks corners), no shadow, ≤1 MB. Rule: `ensureAlpha()` + assert `channels===4`; script the icon build from committed source art.
112. **Splash background hex did not match the app/theme.** Launch showed a colour seam/flash. Rule: one shared hex in `app.json` and the theme token; native splash only (no JS overlay) held until session restore resolves (min/max timeout); icon/splash changes require prebuild.
113. **Screenshot generator left old files in the output folder.** Rule: wipe the output dir at the start, assert every output's size/channels/no-alpha, write `alt-text.txt`, and read the rendered PNGs back visually.
114. **Headline collided with the phone frame / chip ran off-canvas.** Rule: scale headline by line count, keep phone below the text band, estimate chip width and clamp x inside the canvas.
115. **OAuth consent logo rejected as not brand-unique.** The launcher artwork (generic tile) failed. Rule: brand's own mark + wordmark, colour sampled from the artwork pixels, no third-party iconography; verify legible at 120×120 and 4× zoom.
116. **Feature graphic repeated the short description and used deal words.** Rule: one promise headline + 3–4 **new factual** bullets + real captures as floating cards (no device frame), no "Free/#1/No Ads", alt text, 1024×500 24-bit PNG no alpha.
117. **English screenshots copied into other locale folders.** Rule: never upload placeholder locale assets; publish the English listing until real localized assets exist.
118. **Store screenshots looked like raw UI dumps.** Rule: screenshots are ads — one idea per slide, top-third headline with one accent word, deliberate gradient background + glow + edge decoration, phone frame with soft shadow (+ slight rotation), real capture clipped inside, optional floating chip with one real fact; same brand fonts across slides; verify at thumbnail scale.
