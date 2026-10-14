# 04 — New App Checklist (~15–20 min)

Kit in `../kit/`: launcher + log watcher + `.bat` files + `logger.ts`. Scripts are generic — they read `app.json` for package + slug, nothing app-specific inside.

| Kit file | Job |
|---|---|
| `../kit/scripts/start-app.ps1` | Phone check → Metro → tunnel → relaunch → verify |
| `../kit/scripts/watch-logs.ps1` | Live logs: all app-process logs by pid; `-Filtered` = quiet 3-tag view |
| `../kit/start-app.bat` / `../kit/watch-logs.bat` | Double-click entry points (rename per app) |
| `../kit/logger.ts` | `[AppName]` log()/logError() |

Steps:

1. **Scaffold** (e.g. `npx create-expo-app MyApp`) in workspace.
2. **Identity in `app.json`**: `expo.slug`, `expo.android.package` (e.g. `com.myapp.app`). Launcher reads these — no script edits.
3. **Copy kit in**: `../kit/scripts/` → `MyApp/scripts/`, rename `.bat` files (e.g. `start-myapp.bat`), add `src/logger.ts` with new prefix (e.g. `[MyApp]`).
4. **Set `$NativeTag`** top of `watch-logs.ps1` to native module TAG. No native module yet? Leave it — JS logs still work.
5. **`.gitignore`**: add `metro.log`, `testing/`, `benchmarks/` (raw captures stay local).
6. **Wire logging from minute one** (see 05): every screen/action/state via `log()`/`logError()`.
7. **UI foundation & Benchmark (mandatory for ANY app — see 09 & 10)**. Trigger: user saying *"I want to build [X]"* starts here automatically:  
   - Install 3–4 free apps from the same Play Store category; walk them 1-by-1 into `benchmarks/<app-name>/` folders (never guess or design from a blank canvas).  
   - Create `src/constants/theme.ts` with parallel `light` and `dark` tokens from 09.  
   - Scaffold the Essential 8 Primitives in `src/components/ui/` (`Card`, `ListItem`, `SectionHeader`, `ScreenHeader`, `Pill`, `Divider`, `EmptyState`, `IconCircle`).  
   - Synthesize the best-of-3 flow into features + design using the 4-Box screen anatomy — own code only, better than the originals. Zero hardcoded colors.
8. **First build** (you, own PowerShell): `npx expo install --check` → `npx expo run:android` → rebuild ritual (expect white screen → run start `.bat`).
9. **Daily loop**: plug → start `.bat` + watch `.bat` → tap with logs visible.
10. **Store assets (before any release):** adaptive launcher icon (Expo config, verify on device — never assume file type), feature graphic, short + full listing description in your own words, screenshots (reuse Build-Done proof keepers), privacy-policy URL, category + content rating. No competitor assets, images, or text reused — clean-room applies to the listing too.

Requires: Expo app (`app.json` with slug + android package), dev build APK installed (`run:android` at least once). Expo Go won't work for native modules — dev build only.
