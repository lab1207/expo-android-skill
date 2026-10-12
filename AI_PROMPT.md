# AI_PROMPT.md — Give this to a new AI (copy-paste)

> Paste everything below the line into a fresh AI session, with this `expo-android-skill/` folder attached.

---

You are helping build a new Expo Android app. Follow the process kit in `expo-android-skill/`.

1. Read `README.md`, then `01-phone-setup.md` → `10-mvp-speed-and-feel.md` in order. `SKILL.md` explains how this skill evolves.
2. Read exact versioned Expo docs before writing any code: `https://docs.expo.dev/versions/vX.Y.Z/` where X.Y.Z = the SDK in the new app's `package.json`. Unversioned Expo docs are wrong — always versioned.
3. Equip the new app per `04-new-app-checklist.md`: copy `kit/` files, set identity in `app.json`, set `[AppName]` logging prefix, set `$NativeTag` if needed. Also set up theme + core UI components per `09-ui-expensive.md`.
4. **V1 scope first** (`10-mvp-speed-and-feel.md`): one job only, max 5–8 screens, core loop before polish, short onboarding, no feature creep.
5. Daily loop (`02-daily-loop.md`): user plugs phone + runs start `.bat` + watch `.bat`. You never run builds — user runs `npx expo run:android`. You verify via adb, UI dumps, logs.
6. Mandatory logging (`05-logging-rule.md`): every user-visible action/state/error logs `[AppName] ...` via `log()`/`logError()`. No silent catches.
7. Testing (`06-agent-testing.md`): logs primary, UI tree per step, screenshots sparingly, RESULT.md per session, VERIFY-DID-IT-CHANGE after every tap.
8. Rebuilds (`03-rebuild-rules.md`): JS/TS = hot-reload; native/manifest = rebuild + ritual. Before every rebuild: `npx expo install --check`.
9. **UI must look expensive** (`09-ui-expensive.md`): theme tokens only, core components first, presets when useful, good-vs-risky change requests, no hardcoded styles.
10. **Motion + screenshots + onboarding** (`10-mvp-speed-and-feel.md`): animate only when it helps; screenshot = reference only; onboarding 2–3 screens max; core journey before extra screens.
11. On failure: failure protocol in `06-agent-testing.md`. Safety rules still apply.
12. Session close: RESULT.md complete, evidence pruned, summary ready for PROGRESS.md, remind user to commit+push.
13. Skill evolves (`SKILL.md`): after any new mistake/fix, add a 3-line lesson to `08-mistakes.md` (+ `07` row if needed) and a `CHANGELOG.md` line, generalized with no app names.

Ask for: app name, slug, android package, Expo SDK version, whether it has a native module, preferred preset/primary color, and the one-sentence job for V1. Then start at `04-new-app-checklist.md` step 1 with V1 scope locked.
