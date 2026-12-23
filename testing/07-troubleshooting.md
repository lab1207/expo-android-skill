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
| Google Sign-In **error 10** only on the Play-installed build | Play re-signs the AAB; Play signing SHA-1 not on an Android OAuth client | one new Android OAuth client per Play fingerprint (3 keys under hybrid signing); also Firebase SHA1 + API-key restriction (`publish/11` §7) |
| OAuth client form won't take a second SHA-1 | UI stores one fingerprint per client | create a new Android client per fingerprint, same package |
| Build fails `Could not find method firebaseCrashlytics()` | Crashlytics Gradle plugin applied after the `android { }` block | config plugin moves one `apply plugin` line to the top of `app/build.gradle` |
| Release minified build crashes instantly; debug fine | R8 renamed JNI-looked-up classes | add keep rules for native modules; verify release build on device |
| Crashlytics dashboard empty (esp. Play builds) | missing SHA-1 in Firebase, or API-key Android restriction lacks package/SHA-1 | add all signing SHA-1s in both places |
| Hermes JS stacks obfuscated in Crashlytics | Gradle plugin doesn't upload the Hermes source map | upload `index.android.map` with Firebase CLI (`--app` = `client[0].client_info.mobilesdk_app_id`) |
| `prebuild --clean` broke signing / build fell back to debug key | keystore lived inside `android/` | keep keystore in `signing/` outside `android/`; setup script re-applies before every build; verify with `apksigner`/`jarsigner` |
| Manifest merger fails on `allowBackup` | Expo template sets `allowBackup=true` in main | release overlay uses `tools:replace="android:allowBackup"` |
| Play says `Version code N has already been used` | same versionCode uploaded to another track | Promote release from the track that has it instead of re-uploading |
| Store link shows **"Item not found"** after opt-in | wrong Play Store account, or track not propagated | same Google account that joined the group/opted in; wait ~15 min; open the opt-in page (`play.google.com/apps/testing/<package>`) → Become a tester → download |
| Google Group link shows **"Content unavailable"** for a visitor | group hides conversations from non-members | Group settings → Who can view conversations = Anyone on the web |
| New group members see nothing / "No conversations yet" | welcome message is not a conversation | create a New conversation → tick checkbox → **Pin** |
| Can't find the opt-in link in Play Console | Copy-link may copy the store link | use `https://play.google.com/apps/testing/<package>` (has "Become a tester") or check the button tooltip |
| Submit blocked by Advertising ID declaration even after "No" | `AD_ID` permission merged from an SDK (Analytics) | answer Yes → Analytics, or block the permission in `app.json` + new versionCode |
| Cold share (WhatsApp/My Files) queues nothing; warm works | native share module text-branch picked text when file was in `ClipData`; and/or `router.replace` before navigator mounted remounted root | patch native module so stream/clip URI wins; queue/persist then navigate only when auth resolved; full {source}×{type}×{cold,warm} test |
| App shares open then immediately vanish from queue | root tree remounted after a premature navigation | check logs for two `RootLayout mounted`; gate navigation on auth resolved + persist pending share |
| Splash double-flash | JS splash overlay raced the native splash | keep native splash until cached session resolves; remove JS overlay |
| App bundle megabytes bigger than expected | vector icons imported from `@expo/vector-icons` root | import per-family entry points; measure `npx expo export` |
| OAuth consent logo rejected "does not uniquely identify your brand" | generic launcher tile used as logo | wordmark + mark logo, no Google marks, publish consent branding + app |
| Static site edit not live after push | host project not Git-connected | check Git Provider; manual deploy or connect repo; verify live page |
| `adb devices` shows nothing / `No phone found` | data cable / locked / USB debugging prompt | unlock, data cable, accept "Allow USB debugging"; `scrcpy` bundle adb or SDK platform-tools auto-detected |
| Taps / scrcpy clicks ignored on Samsung | "USB debugging (Security settings)" off | enable it, or ask the user to tap in the scrcpy window |
| `scrcpy.exe not found` when mirroring | scrcpy not installed / not on PATH | `winget install --id Genymobile.scrcpy` or unzip release to Downloads; screenshots still work without mirror |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | same package installed with a different signing key | uninstall old build first (only when the user asks) |
| `more than one device/emulator` | two phones attached | pass `-Serial <id>` (from `device.ps1 -Action status`) |
| Screenshot black / off / lock screen | phone slept | `adb shell svc power stayon true`, unlock, re-capture |
| Icon looks tiny / corners clipped / black line at art edge | untrimmed source / tile too big / sharp `contain` opaque pad | trim first, 70% legacy 66% adaptive, transparent pad (`build/18`) |
| Themed icon blank white square | used opaque tile alpha as silhouette | extract brand glyph mask (`build/18`) |
| Play rejects app icon format | 24-bit RGB file | 512×512 **32-bit RGBA** opaque alpha (`build/18`) |

Escape hatch: restart PC → plug → start `.bat`. Clears zombies/ports/daemons.
