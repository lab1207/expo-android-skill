# 03 — Rebuild Rules (the one rule that saves hours)

| You changed... | Rebuild? | Why |
|---|---|---|
| Screens, styles, logic, any `.tsx`/`.ts` | No | Metro hot-reloads |
| `app.json` permissions, icons, splash, plugins | Yes (`npx expo run:android`) | Baked into APK |
| Added/updated npm package with native code | Yes | New native module must compile |
| Own Kotlin module (`modules/...`) | Yes | Native code |
| Icon/permission "doesn't work" with no code change | Yes | Manifest-level needs rebuild |

Rebuilds are rare — normal sessions are all hot-reload.

## Rebuild ritual (always in this order)

1. `npx expo run:android` finishes (`BUILD SUCCESSFUL`) → auto-launches app → **white screen is EXPECTED, not a bug** (build launches with PC LAN IP, phone can't reach it while firewall blocks Node). Don't touch phone, don't debug.
2. Leave Metro running (don't Ctrl+C) → **double-click start `.bat`**. It reuses Metro, re-sets tunnel, relaunches at `localhost` → loads instantly.

Skipping step 2 is #1 cause of white-screen-after-build.

Harmless Metro line after rebuild — ignore: `Error while reading cache, falling back to a full crawl...`

## Version check — before EVERY rebuild

Native version mismatch crashes (`NoClassDefFoundError ... AnyTypeProvider`) at open. 100% preventable:

**Never hand-type a version for `expo-*`. Never edit package.json versions by hand.** Let tooling pick:

```powershell
npx expo install <package>        # installing/upgrading
npx expo install --check          # BEFORE every rebuild
```

If `--check` says update → `npx expo install <those>` → rebuild.

| Symptom | Cause | Fix |
|---|---|---|
| `NoClassDefFoundError` / `ClassNotFoundException` `expo.modules...` at open | Native lib ≠ SDK | `--check` → fix → rebuild |
| Function exists in types but throws at runtime | API moved (e.g. expo-contacts v57 root throws; use `expo-contacts/legacy`) | Read installed package `.d.ts` / changelog for new path |
