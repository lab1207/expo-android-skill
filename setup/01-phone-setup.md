# 01 — Phone + PC Setup (one time per PC)

## 1. What you need

- Android phone + USB cable that carries **data** (charge-only cables fail silently).
- PC with Android SDK platform-tools (`adb.exe` at `%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe`).
- Node + Expo dev-build workflow (no Expo Go for apps with native modules).

## 2. Phone: enable USB debugging (once)

1. Settings → About phone → tap Build number 7× → Developer options on.
2. Developer options → USB debugging ON.
3. Plug in via USB, unlock screen.
4. Accept `Allow USB debugging?` popup → tick **Always allow from this computer**. Then it never appears again.
5. Leave Developer options ON. Turning it off daily re-triggers popups.

Verify: `adb devices` must say `<serial>  device`. `unauthorized` = popup not accepted. Empty = charge-only cable / locked phone.

> **Samsung extra:** Developer options → **USB debugging (Security settings)**
> must also be ON for adb/scrcpy tap & keyboard injection. Without it the
> screen mirrors fine but `input tap` / scrcpy clicks are silently ignored.

## 2b. scrcpy — see and control the phone on the PC (once)

scrcpy mirrors the phone screen into a PC window over USB (mouse = touch,
keyboard types). It is the human side of the device loop; the agent still
proves screens with adb screenshots (`../dev-loop/16-scrcpy-and-device-control.md`).

```powershell
# Windows — either:
winget install --id Genymobile.scrcpy
# or download a release zip from https://github.com/Genymobile/scrcpy/releases
# and unzip to e.g. %USERPROFILE%\Downloads\scrcpy-win64-v5.0.1\
```

- The zip bundles its own `adb.exe` — **no Android SDK needed** for the device
  loop. The kit scripts auto-detect adb: scrcpy bundle → PATH → SDK
  platform-tools.
- macOS: `brew install scrcpy` · Linux: `apt install scrcpy` or snap.
- `start-app.ps1` opens the scrcpy window automatically when found
  (`-NoMirror` skips it); `scripts\device.ps1 -Action mirror` opens it on
  demand.

## 3. PC: firewall (once, optional but recommended)

Windows Firewall blocks Node inbound on LAN. USB (`adb reverse`) does not need it, but LAN fallback does. In **Administrator** PowerShell once:

```powershell
netsh advfirewall firewall add rule name="Node Metro 8081" dir=in action=allow protocol=TCP localport=8081
```

## 4. Mental model (why white screen happens)

```
[ PHONE ]                     [ YOUR PC ]
  APK installed         ←USB→  adb tunnel  ←→  Metro JS server :8081
  on phone                    bridge              serves app code
```

White screen = APK opened but can't get JS. 95% causes: Metro dead, tunnel missing (`adb reverse` needed after every unplug), wrong URL (LAN IP instead of `localhost`). The launcher script fixes all three in order.
