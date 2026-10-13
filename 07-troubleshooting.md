# 07 — Troubleshooting (symptom → fix)

| Symptom | Cause | Fix |
|---|---|---|
| White screen >15s | Metro dead / tunnel missing / wrong URL | Run start `.bat` again |
| White screen right after `run:android` | Build auto-launched with firewall-blocked LAN URL | Expected — rebuild ritual: leave Metro, run start `.bat` |
| `unexpected end of stream on localhost:8081` | Metro not running | Run start `.bat` |
| Same error but Metro UP (`curl localhost:8081/status` → 200) | Hand-started Metro bound IPv6 `::1` only, reverse targets IPv4 | Kill rogue `expo start`, confirm 8081 free (`Get-NetTCPConnection -LocalPort 8081`), run start `.bat` (it uses `--dev-client --port 8081`, both loopbacks). Never hand-start. Also never set `CI=1` when starting Metro — it disables watch mode → stale bundle. |
| `No phone detected` | Charge-only cable / locked / popup | Data cable, unlock, accept popup |
| `connected but NOT authorized` | Popup pending | Unlock → accept → Always allow |
| `Metro did not start within 80s` | Port stuck | Check `metro.log`, reboot PC, run `.bat` |
| Red error screen with text | JS bug, not setup | Send red text to AI |
| Log window empty while tapping | Action not logged / old bundle | Relaunch via start `.bat`; if still missing, action needs log line |
| `App is not running — waiting` | App closed/crashed | Start `.bat`; if instant-die, open `-Filtered` for crash lines |
| Saved changes don't appear | Needed rebuild (see 03) | `run:android` + ritual |
| Stopped after unplug | Tunnel dropped (normal) | Replug → `.bat` |
| Permission/sensor error | Native permission not granted | Grant in prompt or Settings → Apps → Permissions |
| Build fails `:module:compileDebugKotlin` + `Unresolved reference` | New Kotlin never compiled | Send `e: file:///...` lines to AI; verify vs `android.jar` (`javap`) |
| Stale bundle (edits don't appear, logs show old code) | Metro watch mode off (`CI=1`) or wedged Metro | Kill Metro, restart WITHOUT `CI=1`, verify fresh serve |
| Launcher says app did not start (`unable to resolve Intent ... expo-development-client`) | Build registers only the app scheme (plain run APK), `exp+slug` unresolvable | Launcher falls back to `am start -n <pkg>/.MainActivity`; client reopens last project |

Escape hatch: restart PC → plug → start `.bat`. Clears zombies/ports/daemons.
