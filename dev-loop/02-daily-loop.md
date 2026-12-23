# 02 — Daily Loop (this is ALL you do)

1. **Plug phone in** (data cable, unlock screen).
2. **Double-click `start-<app>.bat`** in app root. Wait for `OK: ... is starting — watch the phone`. It starts Metro, sets `adb reverse`, launches the app, and **opens the scrcpy window** (phone mirror — if scrcpy is installed; `-NoMirror` skips it).
3. **Double-click `watch-<app>.bat`** → live log window. **Keep it visible while testing.**
4. **Test in the scrcpy window** (mouse = touch, keyboard types). Every tap prints `[AppName] ...`. Edit code → save → hot-reloads (or press `r` in Metro window).
5. Done → **stop cues:** Ctrl+C in the Metro terminal stops Metro; close the scrcpy window stops mirroring. Then unplug.

You never need to: run `expo run:android` daily, run adb manually, type deep links, toggle Developer options.

**Agent side (after you say "ready"):** the agent inspects the phone with `scripts\device.ps1` — `status`, `shot` (screenshot → path under `testing/<date>/`, must be read back to count as proof), `dump` (UI tree bounds), `tap`, `log`, `clear-log`, `launch`, `mirror`. Full guide: `16-scrcpy-and-device-control.md` + `../testing/06-agent-testing.md`.

## Who runs what

| Command | Who | When |
|---|---|---|
| Double-click `start-*.bat` | You | Every session |
| Double-click `watch-*.bat` | You | Every session, keep open |
| scrcpy window interaction | You | Every session (the agent cannot see it; only screenshots count as proof) |
| `scripts\device.ps1 -Action ...` | Agent (only after you say ready) | status / shot / dump / tap / log / clear-log / launch; install/uninstall only when you ask |
| `npx expo run:android` | You (own PowerShell, app folder) | Only after native changes (see 03) |
| `npx expo start --dev-client` | The `.bat` (automatic) | Never manually — hand-started Metro binds IPv6 `::1:8081` only, `adb reverse` targets IPv4 → `unexpected end of stream` |
| `adb reverse tcp:8081 tcp:8081` | The `.bat` (automatic) | Never manually |
| Deep-link launch | The `.bat` (automatic) | Never manually |

Builds are yours; everything repetitive is the launcher's job. Build fails with Gradle/Java errors → stop, show AI the output (that's code/config, not testing).
