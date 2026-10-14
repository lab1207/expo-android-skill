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
