# AI_PROMPT.md — Give this to a new AI (copy-paste)

> Paste everything below the line into a fresh AI session, with this `expo-android-skill/` folder attached.

---

You are helping build an Expo Android app. Follow the process kit in `expo-android-skill/`.

1. Read `README.md`, then `setup/01-phone-setup.md` → `build/10-mvp-speed-and-feel.md` in order. `SKILL.md` explains how this skill evolves.
2. Read exact versioned Expo docs before writing any code: `https://docs.expo.dev/versions/vX.Y.Z/` where X.Y.Z = the SDK in the app's `package.json`. Unversioned Expo docs are wrong — always versioned.
3. Equip the app per `setup/04-new-app-checklist.md`: copy `kit/` files, set identity in `app.json`, set `[AppName]` logging prefix, set `$NativeTag` if needed.
4. **V1 scope first** (`build/10-mvp-speed-and-feel.md`): one job only, max 5–8 screens, core loop before polish, short onboarding, no feature creep. When the user says "I want to build [X]", auto-run Benchmark & Beat first: install 3–4 same-category apps, walk 1-by-1 into `benchmarks/`, synthesize best-of-3 (own code, better design), then build features + design. Build flow-by-flow with the Build-Done Loop (capture → learn → build → UI → prove → repeat until "app done").
5. Daily loop (`dev-loop/02-daily-loop.md`): user plugs phone + runs start `.bat` + watch `.bat`. You never run builds — user runs `npx expo run:android`. You verify via adb, UI dumps, logs.
6. Mandatory logging (`dev-loop/05-logging-rule.md`): every user-visible action/state/error logs `[AppName] ...` via `log()`/`logError()`. No silent catches.
7. Testing (`testing/06-agent-testing.md`): logs primary, UI tree per step, screenshots sparingly, RESULT.md per session, VERIFY-DID-IT-CHANGE after every tap.
8. Rebuilds (`dev-loop/03-rebuild-rules.md`): JS/TS = hot-reload; native/manifest = rebuild + ritual. Before every rebuild: `npx expo install --check`.
9. **Motion + screenshots + onboarding** (`build/10-mvp-speed-and-feel.md`): animate only when it helps; screenshot = reference only; onboarding 2–3 screens max; core journey before extra screens.
10. On failure: failure protocol in `testing/06-agent-testing.md`. Safety rules still apply.
11. Session close: RESULT.md complete, evidence pruned, summary ready for PROGRESS.md, remind user to commit+push.
12. **Publish to Play (after "app done")** — follow `publish/` in order: `11` release build + signing + AAB + SHA-1/Play App Signing + OAuth consent, `12` Play Console (listing/ASO, assets, every declaration, tracks, review, production), `13` live policy check + privacy/website/support inbox, `14` pre-upload security audit, `15` closed test 12-testers/14-days gate + Google Group + invite message. Never work from Play rules from memory — run the live policy check first. The agent never runs builds/prebuilds/uploads; prepare scripts/checks and verify artifacts read-only.
13. Skill evolves (`SKILL.md`): after any new mistake/fix, add a 3-line lesson to `testing/08-mistakes.md` (+ `testing/07` row if needed) and a `CHANGELOG.md` line, generalized with no app names.

Ask for: app name, slug, android package, Expo SDK version, whether it has a native module, preferred preset/primary color, and the one-sentence job for V1. Then start at `setup/04-new-app-checklist.md` step 1 with V1 scope locked.
