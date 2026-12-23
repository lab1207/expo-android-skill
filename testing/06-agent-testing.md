# 06 — Agent Testing Playbook (real hardware, universal)

> HOW the AI tests ANY app on real hardware (phone over USB + adb). App-specific WHAT lives in that app's own TEST-PLAN. Golden rule: never test on silent failure.

Read order at boot: the app's START-HERE + newest Snapshot + question log (what/where) → this file (how) → `../dev-loop/02` / `03`.

## 1. Two roles

| Agent (adb, no human) | Human (physical only) |
|---|---|
| Launch/force-stop/relaunch | Plug/unplug USB |
| Tap/swipe/type (`input tap/text/swipe/keyevent`) | Accept first USB popup |
| Screenshot + video + UI tree (`uiautomator dump`) | Hold 2nd phone / real-call actions |
| Stream logs (app pid), grant/revoke (`pm grant/revoke`) | Designate safe test number, say "go" for real calls |
| Toggle airplane/wifi for failure paths | Hardware keys via Handoff Card |

**Device helper:** the commands in §7 are wrapped by `scripts\device.ps1`
(`../kit/scripts/device.ps1`): `status`, `shot` (captures into
`testing/<date>/` and prints the path — **read the PNG**), `dump`, `tap`,
`swipe`, `log`, `clear-log`, `mirror`, `launch`, `install -Apk`, `uninstall`.
The human side uses the **scrcpy window** to watch/interact; the agent cannot
see that window. Details, flags and share-intent testing:
`../dev-loop/16-scrcpy-and-device-control.md`.

Agent exhausts automatable first, bundles physical into fewest Handoff Cards, continues rest while waiting.

## 2. Evidence protocol (logs + tree + sparing screenshots)

Assertion real only if artifacts agree — capture by cost:

1. **Logs — PRIMARY, always.** `adb logcat -c` → `adb logcat -v time > testing/<date>/session.log &`. Assert expected `[AppName]`/native lines; `FATAL EXCEPTION`/`AndroidRuntime` = instant fail.
2. **UI tree — eyes per step.** `adb shell uiautomator dump /sdcard/ui.xml && adb shell cat /sdcard/ui.xml`. Tap center of `bounds`. Never blind coords.
3. **Screenshots — SPARINGLY.** `adb shell screencap -p /sdcard/x.png; adb pull /sdcard/x.png` (never `exec-out >` in PowerShell — corrupts PNG). Only: one launch proof, any FAIL (mandatory), one final shot. NOT before+after every step. Rolling `current.png` overwritten each action; on FAIL copy to `NN-fail-<step>.png` first.
4. **Video** only for motion/timers, max 3 min, delete after judging.
5. **Prune at close:** keep ≤5 PNGs (launch/FAILs/final), delete rest. RESULT.md + session.log are the record.
6. Folder (gitignored): `testing/<date>/session.log, NN-<step>.png, RESULT.md` (one line per step: PASS/FAIL/HANDOFF + note).

## 3. Testing loop (per step)

READ step (action + expected logs) → PREP app running? (`pidof`, focus check) → ACT via dump coords → CAPTURE (current.png + log tail) → ASSERT (log lines? UI text? no crash?) → RECORD.

- **Keep screen alive:** first command every session `adb shell svc power stayon true`. Before EVERY tap verify focus: `dumpsys window | grep mCurrentFocus` = app package, not launcher.
- **VERIFY-DID-IT-CHANGE:** after EVERY action confirm BOTH expected log line AND screen change. Logs alone stale, dumps alone may be wrong surface. Probe tap before critical batch.
- **Permissions:** `pm grant` before flow (don't tap dialogs) unless checklist demands dialog path. Denied path: `pm revoke` → may kill app → relaunch → verify friendly UI → re-grant.
- **Failure paths:** airplane `cmd connectivity airplane-mode enable` → always `disable` after. Restore every toggle.
- **Stale captures happen:** if PNG contradicts dump+logs, trust dump+logs, mark "screenshot stale", re-attempt visual later. Tap tree coords to prove live state.

## 4. Failure protocol (in order)

1. FREEZE & CAPTURE (screenshot, dump, last 200 log lines, video if visual).
2. CLASSIFY:

| Class | Signature | Then |
|---|---|---|
| A — App bug | crash/red screen/wrong log/UI missing | Fix code → right path (JS=hot reload, native/manifest=rebuild) → rerun THIS step |
| B — Environment | Metro dead, tunnel lost, asleep, cable | Fix setup (launcher, `adb reverse`, wake) → rerun |
| C — Needs human | Real call, audio, SIM, trust dialog | Handoff Card, park step, continue rest |
| D — Blocked | 2 fixes failed / input needed | RESULT.md + report with evidence, move on |

3. Never reclassify silently. After session: every FAIL/HANDOFF → PROGRESS one line + artifacts.

## 5. Safety (non-negotiable)

- NEVER dial emergency numbers (911/112), not by typo/Recents/contacts. Before every Call tap: screenshot shows dialed string = safe number.
- Real calls only to user-designated safe number. No number? = Handoff.
- Revoke only app-under-test; re-grant after. Restore toggles. Never uninstall/wipe without asking. Test only app-under-test.

## 6. Handoff Card (only format for human steps)

```
🤚 HANDOFF #<n> — <step>  [needed for: ...]
DO:    <one physical action, exact>
WATCH: <what should happen>
SAY:   what you saw — or nothing if log proves it
```

## 7. Commands (`<pkg>` = app.json android package)

```bash
ADB=$LOCALAPPDATA/Android/Sdk/platform-tools/adb.exe   # or the scrcpy-bundled adb.exe (device.ps1 auto-detects)
$ADB devices; $ADB shell pidof <pkg>; $ADB shell am force-stop <pkg>
$ADB shell am start -a android.intent.action.VIEW -d "<deep-link>"  # dev-client relaunch
$ADB shell screencap -p /sdcard/x.png; $ADB pull /sdcard/x.png
$ADB shell uiautomator dump /sdcard/ui.xml; $ADB shell cat /sdcard/ui.xml
$ADB shell input tap X Y   # coords ONLY from fresh dump
$ADB shell input text "123"; $ADB shell input keyevent 4  # BACK
$ADB shell input swipe x1 y1 x2 y2 ms
$ADB shell pm grant <pkg> android.permission.X; $ADB shell pm revoke <pkg> android.permission.X
$ADB shell cmd connectivity airplane-mode enable  # + disable after
$ADB logcat -c; $ADB logcat -v time > testing/<date>/session.log &
$ADB logcat -v time -d --pid=$($ADB shell pidof <pkg>) | tail -n 200
```

Quirks: Git-Bash rewrites `/sdcard` (set `MSYS_NO_PATHCONV=1` or use `exec-out cat`). `tr -d '[]'` corrupts coords — use sed split. Live `adb shell logcat | grep` can return empty — grep on-disk file instead. BACK swallowed while overlay/shade holds focus → `cmd statusbar collapse` first.

## 8. Session close

RESULT.md complete, evidence pruned ≤5, toggles restored, summary → Snapshot.md / PROGRESS.md + audit checklist ticked, evidence gitignored.
