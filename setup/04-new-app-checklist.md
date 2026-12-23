# 04 — New App Checklist (~15–20 min)

Kit in `../kit/`: launcher + log watcher + `.bat` files + `logger.ts`. Scripts are generic — they read `app.json` for package + slug, nothing app-specific inside.

| Kit file | Job |
|---|---|
| `../kit/scripts/start-app.ps1` | Phone check → Metro → tunnel → relaunch → verify → opens scrcpy mirror (if installed; `-NoMirror` skips) |
| `../kit/scripts/watch-logs.ps1` | Live logs: all app-process logs by pid; `-Filtered` = quiet 3-tag view |
| `../kit/scripts/device.ps1` | Agent/user device helper: status, shot, dump, tap, swipe, log, clear-log, mirror, launch, install, uninstall (reads app.json; screenshots → `testing/<date>/`) |
| `../kit/start-app.bat` / `../kit/watch-logs.bat` | Double-click entry points (rename per app) |
| `../kit/logger.ts` | `[AppName]` log()/logError() |
| `../kit/docs/*.template.md` | START-HERE, Snapshot, QUESTION-ANSWER-LOG, RESULT, YOU-TODO skeletons — copy into the app's docs on day 0 |

Steps:

1. **Scaffold** (e.g. `npx create-expo-app MyApp`) in workspace.
2. **Identity in `app.json`**: `expo.slug`, `expo.android.package` (e.g. `com.myapp.app`). Launcher reads these — no script edits.
3. **Copy kit in**: `../kit/scripts/` → `MyApp/scripts/` (start-app, watch-logs, **device.ps1**), rename `.bat` files (e.g. `start-myapp.bat`), add `src/logger.ts` with new prefix (e.g. `[MyApp]`). Install **scrcpy** (`winget install Genymobile.scrcpy` — see `01-phone-setup.md` §2b) so the launcher opens the phone mirror.
4. **Set `$NativeTag`** top of `watch-logs.ps1` to native module TAG. No native module yet? Leave it — JS logs still work.
5. **`.gitignore`**: add `metro.log`, `testing/`, `benchmarks/`, `signing/`, `*.keystore`, `*.jks`, `release-signing.properties`, `google-services.json` (raw captures + secrets stay local).
6. **Wire logging from minute one** (see 05): every screen/action/state via `log()`/`logError()`.
7. **Lock the one-way doors early** (see `../publish/11`):
   - package name (`app.json` → `expo.android.package`) — **locked forever** after the first Play upload;
   - create the release keystore in `<repo>/signing/` OUTSIDE `android/` (prebuild `--clean` wipes `android/`) + a setup script that re-applies credentials before every build; back it up;
   - plan the Google OAuth clients (debug / upload / Play app-signing — one Android client per SHA-1) and the Firebase project (if using Crashlytics);
   - plan the privacy-policy HTTPS URL + support inbox on a domain you own (website + DNS).
7. **Benchmark (mandatory for ANY app — see `build/10`)**. Trigger: user saying *"I want to build [X]"* starts here automatically:  
   - Install 3–4 free apps from the same Play Store category; walk them 1-by-1 into `benchmarks/<app-name>/` folders (never guess or design from a blank canvas).  
   - Synthesize the best-of-3 flow into features + design. Visual system is developer-owned.
8. **First build** (you, own PowerShell): `npx expo install --check` → `npx expo run:android` → rebuild ritual (expect white screen → run start `.bat`).
9. **Daily loop**: plug → start `.bat` + watch `.bat` → tap with logs visible.
10. **Store assets (before any release):** adaptive launcher icon (Expo config, verify on device — never assume file type), feature graphic, short + full listing description in your own words, screenshots (reuse Build-Done proof keepers), privacy-policy URL, category + content rating. No competitor assets, images, or text reused — clean-room applies to the listing too. Full rules + specs: `../publish/12-play-store-publishing.md`.
11. **When the app is "done" → publish** (`../publish/`): release build + signing + AAB (`11`), Play Console listing/declarations/tracks (`12`), live policy check + privacy/website (`13`), security audit (`14`), closed test 12/14 gate + tester invite (`15`).
12. **Start the memory system on day 0:** copy `../kit/docs/*.template.md` into `docs/` (START-HERE, Snapshot, QUESTION-ANSWER-LOG, YOU-TODO, RESULT) and write the first entries. Follow `../method/00-how-we-work.md` — docs are the memory between sessions.

Requires: Expo app (`app.json` with slug + android package), dev build APK installed (`run:android` at least once). Expo Go won't work for native modules — dev build only.
