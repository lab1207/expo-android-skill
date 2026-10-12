# 04 — New App Checklist (≈15–20 min)

Kit in `kit/`: launcher + log watcher + `.bat` files + `logger.ts`. Scripts are generic — they read `app.json` for package + slug, nothing app-specific inside.

| Kit file | Job |
|---|---|
| `kit/start-app.ps1` | Phone check → Metro → tunnel → relaunch → verify |
| `kit/watch-logs.ps1` | Live logs: all app-process logs by pid; `-Filtered` = quiet 3-tag view |
| `kit/start-app.bat` / `kit/watch-logs.bat` | Double-click entry points (rename per app) |
| `kit/logger.ts` | `[AppName]` log()/logError() |

Steps:

1. **Scaffold** (e.g. `npx create-expo-app MyApp`) in workspace.
2. **Identity in `app.json`**: `expo.slug`, `expo.android.package` (e.g. `com.myapp.app`). Launcher reads these — no script edits.
3. **Copy kit in**: `kit/scripts/` → `MyApp/scripts/`, rename `.bat` files (e.g. `start-myapp.bat`), add `src/logger.ts` with new prefix (e.g. `[MyApp]`).
4. **Set `$NativeTag`** top of `watch-logs.ps1` to native module TAG. No native module yet? Leave it — JS logs still work.
5. **`.gitignore`**: add `metro.log`, `testing/` (raw evidence never committed).
6. **Wire logging from minute one** (see 05): every screen/action/state via `log()`/`logError()`.
7. **UI foundation (mandatory — see 09-ui-expensive.md)**:  
   - Create `src/theme.ts` with the token template from 09.  
   - Install preferred free stack (NativeWind + gluestack-ui / React Native Reusables / Paper).  
   - Build 6–8 core components (`Screen`, `Text`, `Button`, `Card`, `Input`, `ListItem`…) that use **only** theme tokens.  
   - From this point every screen must compose from these components + tokens. No hardcoded styles.
8. **First build** (you, own PowerShell): `npx expo install --check` → `npx expo run:android` → rebuild ritual (expect white screen → run start `.bat`).
9. **Daily loop**: plug → start `.bat` + watch `.bat` → tap with logs visible.

Requires: Expo app (`app.json` with slug + android package), dev build APK installed (`run:android` at least once). Expo Go won't work for native modules — dev build only.
