# 16 — scrcpy + adb Device Control (the real device loop)

How the app is built AND proven on a physical Android phone:

- **scrcpy** (`https://github.com/Genymobile/scrcpy`) mirrors the phone screen
  into a PC window over USB — the human watches and interacts in that window
  (mouse = touch, keyboard types).
- **adb** (bundled with scrcpy or Android SDK platform-tools) is the **agent's**
  eyes: screenshots, UI dumps, taps, logcat.
- **`scripts/device.ps1`** (from `../kit/scripts/device.ps1`) wraps the adb
  commands so both sides call the same actions.
- **`start-app.ps1`** launches Metro + the app and opens scrcpy if installed.

> **Golden rule:** the agent **cannot see the scrcpy window**. A screen counts
> as verified only after `device.ps1 -Action shot` captures it and the agent
> **reads the PNG**. Screenshots are evidence; the scrcpy window is for the
> human.
>
> **Who runs what:** the **user** runs builds / Metro / scrcpy interaction. The
> agent never starts, stops or manages Metro or builds; it may inspect the
> phone only after the user says the build/server is ready. `install` /
> `uninstall` only when the user asks. Never fake a build result or a
> screenshot.

---

## 1. Install scrcpy + adb (once per PC)

**scrcpy** (Android 5.0+, USB debugging enabled — see `../setup/01-phone-setup.md`):

```powershell
# Windows: either
winget install --id Genymobile.scrcpy
# or download the official release zip (scrcpy-win64-vX.Y.Z.zip) and unzip, e.g.:
#   %USERPROFILE%\Downloads\scrcpy-win64-v5.0.1\
#   (contains scrcpy.exe, its DLLs, and a bundled adb.exe)
```

- macOS: `brew install scrcpy` · Linux: `apt install scrcpy` or snap.
- scrcpy ships its own `adb.exe` on Windows. **No Android SDK required** for
  the device loop if you use the scrcpy bundle. `device.ps1` / `start-app.ps1`
  discover adb in this order: **scrcpy-bundled adb → Android SDK
  platform-tools → PATH**.
- `scrcpy.exe` is only needed by `-Action mirror` / the launcher's mirror
  step; screenshots and logs work with adb alone.
- Optional: add the scrcpy folder to PATH so plain `adb`/`scrcpy` work in any
  shell.

**Phone-side extras (the ones that cost time):**

- USB debugging ON + "Allow USB debugging" accepted (**Always allow**); use a
  **data** cable.
- **Samsung:** Developer options → **USB debugging (Security settings)** must
  also be ON, or screen mirroring works but injected `input tap` / scrcpy
  mouse clicks are silently ignored. If it is off, ask the user to tap in the
  scrcpy window.
- First command each session: `adb shell svc power stayon true` (keep the
  screen awake while USB is connected) — prevents taps hitting the lock
  screen during analysis pauses.

---

## 2. The device helper — `scripts/device.ps1`

Copy `../kit/scripts/device.ps1` → `scripts/device.ps1` in the app repo. It
reads the package name from `app.json` (`expo.android.package`), so there is
nothing app-specific in it.

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts\device.ps1 -Action <action> [options]
```

| Action | What it does | Options |
|---|---|---|
| `status` | prints adb path, serial, package, installed? + `adb devices -l` | `-Serial <id>` |
| `shot` | `screencap -p /sdcard/app-shot.png` + `pull` → **prints local path** under `testing/<YYYY-MM-DD>/<name>-<HHmmss>.png` | `-Name dashboard` |
| `dump` | `uiautomator dump` + pull → prints the XML path (`testing/<date>/ui-<time>.xml`) — exact node bounds/text for taps | — |
| `tap` | `input tap X Y` (coords ONLY from a fresh `dump`) | `-X 540 -Y 1200` |
| `swipe` | swipe from `-X,-Y` to `-X,-Lines` over 300ms | `-X .. -Y .. -Lines ..` |
| `log` | `logcat -d -t N`; optional `-s` filter tokens | `-Lines 300 -Filter "ReactNativeJS AndroidRuntime"` |
| `clear-log` | `logcat -c` | — |
| `mirror` | opens the scrcpy window for this device (user watches) | `-Serial <id>` |
| `launch` | cold-launches the app (launcher intent via `monkey`) | — |
| `install` | `adb install -r` — **needs `-Apk <path>`**, only when the user asks | `-Apk .\YourApp-v1.apk` |
| `uninstall` | removes the package — only when the user asks | — |

Multiple phones attached → pass `-Serial <id>` with every action (the helper
lists serials on `status`).

The **shot** path is the evidence location; `testing/` is gitignored. Read the
PNG with the agent's file-read tool (never judge by file size).

---

## 3. The daily loop (user + agent)

```
[YOU]   double-click start-<app>.bat   → phone check → Metro (:8081) →
        adb reverse → launch app → opens the scrcpy window (if installed)
[YOU]   say "ready" (build / server is up)
[AGENT] scripts\device.ps1 -Action status
        scripts\device.ps1 -Action clear-log
        scripts\device.ps1 -Action launch          (or the user taps in scrcpy)
        scripts\device.ps1 -Action dump            → read XML, get real bounds
        scripts\device.ps1 -Action tap -X .. -Y ..
        scripts\device.ps1 -Action shot -Name <screen>   → READ the PNG
        scripts\device.ps1 -Action log -Lines 300
[BOTH]  testing\<date>\RESULT.md → update the progress log → commit + push
```

- **JS/UI edits hot-reload** through Metro. Native/manifest/plugin changes
  need a rebuild (see `03-rebuild-rules.md`).
- **Stop cues:** Ctrl+C in the Metro terminal stops Metro; close the scrcpy
  window to stop mirroring. Never leave either running after a session.
- The launcher (`start-app.ps1`) starts Metro itself with `--dev-client
  --port 8081` and **never** with `CI=1` (CI disables watch mode → stale
  bundle). It uses `curl.exe`/raw TCP for the health check (proxy-proof), sets
  `adb reverse tcp:8081 tcp:8081`, tries the dev-client deep link
  `exp+<slug>://expo-development-client/?url=http%3A%2F%2Flocalhost%3A8081`,
  and falls back to `am start -n <pkg>/.MainActivity` when the deep link is
  unresolvable (plain run APKs register only the app scheme).
- The app must be a **dev build** (`expo-dev-client` installed, built once via
  the dev/release script) for hot reload. A standalone release APK has its JS
  bundled — edits never appear there; screenshot would show stale JS.

---

## 4. scrcpy flags worth knowing

```powershell
scrcpy -s <serial>                      # target one device
scrcpy -s <serial> --no-audio           # silent mirror
scrcpy -s <serial> -m 1024              # max size 1024 — smaller window
scrcpy -s <serial> --video-bit-rate 4M  # sharper text on dense screens
scrcpy -s <serial> --stay-awake         # keep the phone awake while mirroring
```
Stop = close the window (ends the process). Don't leave mirror windows open.

---

## 5. Agent verification protocol (no exceptions)

1. **Preflight:** `status`. `unauthorized` → ask the user to unlock + accept
   "Allow USB debugging"; no device → data cable / unlock / prompt.
2. `clear-log` → `launch` → drive the flow (fresh `dump` → `tap`) or ask the
   user to tap while mirroring.
3. `shot -Name <screen>` after every meaningful state → **open the PNG and read
   it**. Compare with the intended design; light + dark where relevant.
4. **VERIFY-DID-IT-CHANGE:** every action must show both the expected log line
   AND a screen change. If neither, the tap was probably ignored — dump again
   and check focus (`dumpsys window | grep mCurrentFocus` = app package).
5. Logs: `log -Lines 300` (dev builds show JS `ReactNativeJS` lines live;
   release builds strip `console.log` → only native/`ReactNativeJS` warnings
   and `AndroidRuntime`/`FATAL EXCEPTION` crashes). `FATAL EXCEPTION` = fail.
6. Write `testing/<date>/RESULT.md` (per step PASS/FAIL/HANDOFF + evidence
   filenames), update the progress log, commit + push. Claim only what a
   screenshot/log/artifact proves; otherwise write "not verified".
7. **If the user is holding the phone**, pause captures (modals close, wrong
   screen). Captures taken while the screen is ON can be stale: if PNG
   contradicts dump + logs, trust dump + logs and re-capture later.
8. Never `adb exec-out screencap > file` in PowerShell (corrupts PNG bytes) —
   capture device-side + `pull` (what `shot` does).

**Tap hygiene:** never tap remembered coords (screens shift → stray taps on
real user data). Small or header targets need the dump's bounds-center; only
generous full-width targets use eyeballed math. `statusbar collapse` before
`BACK` if the shade/overlay holds focus.

---

## 6. Testing share intents / deep links on the device

Share-to-app and deep-link entry points cannot be tested reliably from unit
tests or one happy path:

- **Do NOT trigger a share with**
  `adb shell am start -a android.intent.action.SEND --eu android.intent.extra.STREAM <content-uri>`
  — the shell cannot grant the target app read access to the content URI; the
  app logs `openInputStream failed … has no access`. Use a **real share sheet**
  in a real source app (a messenger, the file manager, etc.).
- **Sources differ:** one app sends `EXTRA_STREAM`, the file manager may send
  the URI only in **`ClipData`** (and some send `EXTRA_TEXT` too). Test each
  source separately; a fix for one is not proof for the other.
- **Full matrix:** `{source app} × {file type} × {cold, warm}`.
  - **cold** = `am force-stop <pkg>` first, then share from the other app (the
    share intent launches the process);
  - **warm** = app already in the background.
  Cold is where launch-intent timing bugs appear.
- **Cold-start order:** the JS listener must be registered before the first
  `getShareIntent()`; native modules often clear the launch intent after
  emitting. And **never navigate before the navigator exists** (auth still
  resolving / `<Stack>` not mounted → expo-router may remount the root layout
  and drop queued state). Gate navigation on auth resolved; queue + persist
  first; dedupe by URI/name.
- **Log proof for a share:** clear logcat → force-stop → share → read
  `logcat -d`; expect ONE root-layout mount, one handler line with the file
  name, one queue line (`assets -> 1`), and no queue-wipe line after it, no
  `FATAL EXCEPTION`.
- Find a content URI for inspection:
  `"content query --uri content://media/external/file --projection _id:_data --where `"_data LIKE '%name.ext'`"" | adb shell`
  (quoting matters in PowerShell).
- Deep links can be launched for real with `am start -a VIEW -d "<scheme>://…"`
  when the scheme is registered; dev-client links are
  `exp+<slug>://expo-development-client/?url=...`.

---

## 7. Symptom → fix (device loop)

| Symptom | Cause | Fix |
|---|---|---|
| `No phone found` | USB charge-only cable / locked / popup pending | data cable, unlock, accept "Allow USB debugging" |
| `unauthorized` | RSA prompt not accepted | tap **Allow**, replug if needed; never try to bypass |
| `scrcpy.exe not found` on mirror | scrcpy not installed / not in the detection paths | `winget install Genymobile.scrcpy` or unzip release; screenshots still work without it |
| `adb.exe not found` | neither scrcpy bundle, SDK platform-tools, nor PATH has adb | install scrcpy (bundled adb) or Android platform-tools, or set the path near the top of the script |
| Taps do nothing (Samsung) | "USB debugging (Security settings)" off | enable it, or ask the user to tap in the scrcpy window |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | an app with the same package but a different signing key is installed | uninstall the old build first (only when the user asks) — e.g. a debug build vs a release-signed build |
| Release APK shows no JS logs | `console.log` is stripped in release | expected — use logcat (`AndroidRuntime`, `ReactNativeJS`) |
| White screen after rebuild | build auto-launched with firewall-blocked LAN URL | leave Metro running, run the start `.bat` again (rebuild ritual `03`) |
| White screen in release build | JS/native crash or bundle error | read `AndroidRuntime` in logcat; re-test the dev build for the red box |
| Screenshot is a black/off/locked image | phone slept / lock screen | `svc power stayon true`; unlock; re-capture |
| `screencap` PNG corrupted | used `exec-out >` in PowerShell | use `device.ps1 -Action shot` (device-side file + pull) |
| Taps hit wrong place | coords from an old screen | fresh `dump`, tap bounds-center, verify change |
| `error: more than one device/emulator` | two phones attached | pass `-Serial <id>` (read it from `status`) |
| `adb reverse` fails | cable / unauthorized | replug, accept prompt, rerun launcher |
| App not installed after install step | wrong APK path | `-Action install -Apk <path>` (the helper requires `-Apk`) |
| `Error while reading cache, falling back to full crawl` in Metro | harmless after dependency change | ignore |
| Screenshot looks right but logs show old code | stale Metro / wrong build | verify the dev build is installed, Metro is not `CI=1`, restart via launcher |
