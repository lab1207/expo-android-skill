# 02 — Daily Loop (this is ALL you do)

1. **Plug phone in** (data cable, unlock screen).
2. **Double-click `start-<app>.bat`** in app root. Wait for `OK: ... is starting — watch the phone`.
3. **Double-click `watch-<app>.bat`** → live log window. **Keep it visible while testing.**
4. Test. Every tap prints `[AppName] ...`. Edit code → save → hot-reloads (or press `r` in Metro window).
5. Done → unplug.

You never need to: run `expo run:android` daily, run adb manually, type deep links, toggle Developer options.

## Who runs what

| Command | Who | When |
|---|---|---|
| Double-click `start-*.bat` | You | Every session |
| Double-click `watch-*.bat` | You | Every session, keep open |
| `npx expo run:android` | You (own PowerShell, app folder) | Only after native changes (see 03) |
| `npx expo start --dev-client` | The `.bat` (automatic) | Never manually — hand-started Metro binds IPv6 `::1:8081` only, `adb reverse` targets IPv4 → `unexpected end of stream` |
| `adb reverse tcp:8081 tcp:8081` | The `.bat` (automatic) | Never manually |
| Deep-link launch | The `.bat` (automatic) | Never manually |

Builds are yours; everything repetitive is the launcher's job. Build fails with Gradle/Java errors → stop, show AI the output (that's code/config, not testing).
