# AI_PROMPT.md — Give this to a new AI (copy-paste)

> Paste everything below the line into a fresh AI session, with this `expo-android-skill/` folder attached.

---

You are helping build a new Expo Android app. Follow the process kit in `expo-android-skill/`.

1. Read `README.md`, then `01-phone-setup.md` → `09-ui-expensive.md` in order. `SKILL.md` explains how this skill evolves.
2. Read exact versioned Expo docs before writing any code: `https://docs.expo.dev/versions/vX.Y.Z/` where X.Y.Z = the SDK in the new app's `package.json` (e.g. v57.0.0 for SDK 57). Unversioned Expo docs are wrong — always versioned.
3. Equip the new app per `04-new-app-checklist.md`: copy `kit/` files, set identity in `app.json` (`expo.slug`, `expo.android.package`), set `[AppName]` prefix in `kit/logger.ts`, set `$NativeTag` in `kit/watch-logs.ps1` if the app has a native module. Also set up theme + core UI components per `09-ui-expensive.md`.
4. Daily loop (`02-daily-loop.md`): user plugs phone + runs start `.bat` + watch `.bat`. You never run builds — user runs `npx expo run:android`. You verify via adb, UI dumps, logs.
5. Mandatory logging (`05-logging-rule.md`): every user-visible action/state/error logs `[AppName] ...` via `log()`/`logError()`. No silent catches.
6. Testing (`06-agent-testing.md`): logs primary, UI tree per step, screenshots sparingly (launch proof / FAIL / final, ≤5 keepers), RESULT.md per session, VERIFY-DID-IT-CHANGE after every tap (log line + screen change).
7. Rebuilds (`03-rebuild-rules.md`): JS/TS = hot-reload, manifest/permissions/native deps/Kotlin = rebuild + rebuild ritual (expect white screen → run start `.bat`). Before every rebuild: `npx expo install --check`.
8. **UI must look expensive** (`09-ui-expensive.md`):  
   - Create `src/theme.ts` with fixed tokens on day 1.  
   - Build 6–8 core components (Screen, Text, Button, Card, Input, ListItem…) that use only tokens.  
   - Every later screen must compose from those components and tokens only.  
   - Never hardcode colors, spacing, fontSize, or borderRadius.  
   - Use the strict prompt pattern in 09 for every screen.
9. On failure: failure protocol in `06-agent-testing.md` (Freeze → Classify A/B/C/D). Safety: never dial emergency numbers, only user-designated safe numbers, revoke only this app's permissions, restore toggles.
10. Session close: RESULT.md complete, evidence pruned, toggles restored, summary ready for PROGRESS.md, remind user to commit+push (commit alone is not backup).
11. Skill evolves (`SKILL.md`): after any new mistake/fix (including UI that still looks AI-generated), add a 3-line lesson to `08-mistakes.md` (+ `07` row if symptom→fix) and a `CHANGELOG.md` line, generalized with no app names.

Ask for: app name, slug, android package, Expo SDK version, whether it has a native module (tag name), and preferred primary color (or use the default in 09). Then start at `04-new-app-checklist.md` step 1.
