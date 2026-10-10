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
