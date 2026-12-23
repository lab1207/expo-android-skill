# ============================================================
#  Universal Expo Android dev launcher
#  Works for ANY Expo app - no edits needed.
#  Reads app.json for package name + slug.
#  Run via start-*.bat in app root.
#  1. Phone plugged+authorized? 2. Metro? 3. adb reverse 4. Relaunch at localhost
#  Safe to run any number of times.
#  DO NOT set CI=1 when starting Metro - it disables watch mode (stale bundle).
# ============================================================

param(
  [switch]$Auto,
  [switch]$NoMirror,
  [string]$ProjectRoot = ''
)

$ErrorActionPreference = 'Stop'
$ProgressPreference    = 'SilentlyContinue'

if ($ProjectRoot -eq '') {
  $ProjectRoot = Split-Path -Parent $PSScriptRoot
}

# Tool discovery: scrcpy-bundled adb -> PATH -> Android SDK platform-tools.
# scrcpy.exe is optional (only needed to open the mirror window).
function Find-InDirs([string[]]$Dirs, [string]$FileName) {
  foreach ($d in $Dirs) {
    if (-not $d) { continue }
    $p = Join-Path $d $FileName
    if (Test-Path -LiteralPath $p) { return $p }
  }
  return $null
}
$scrcpyDirs = @()
$dl = Join-Path $env:USERPROFILE 'Downloads'
if (Test-Path -LiteralPath $dl) {
  $scrcpyDirs += @(Get-ChildItem -LiteralPath $dl -Directory -Filter 'scrcpy-win64*' -ErrorAction SilentlyContinue |
    Sort-Object LastWriteTime -Descending | ForEach-Object { $_.FullName })
}
$wingetRoot = Join-Path $env:LOCALAPPDATA 'Microsoft\WinGet\Packages'
if (Test-Path -LiteralPath $wingetRoot) {
  foreach ($pkg in @(Get-ChildItem -LiteralPath $wingetRoot -Directory -Filter '*scrcpy*' -ErrorAction SilentlyContinue)) {
    $scrcpyDirs += @(Get-ChildItem -LiteralPath $pkg.FullName -Directory -ErrorAction SilentlyContinue | ForEach-Object { $_.FullName })
    $scrcpyDirs += $pkg.FullName
  }
}
$adb    = Find-InDirs $scrcpyDirs 'adb.exe'
$scrcpy = Find-InDirs $scrcpyDirs 'scrcpy.exe'
if (-not $adb) {
  $cmd = Get-Command adb -ErrorAction SilentlyContinue
  if ($cmd -and $cmd.Source) { $adb = $cmd.Source }
}
if (-not $adb -and $env:ANDROID_HOME) {
  $p = Join-Path $env:ANDROID_HOME 'platform-tools\adb.exe'
  if (Test-Path -LiteralPath $p) { $adb = $p }
}
if (-not $adb) {
  $p = Join-Path $env:LOCALAPPDATA 'Android\Sdk\platform-tools\adb.exe'
  if (Test-Path -LiteralPath $p) { $adb = $p }
}
if (-not $scrcpy) {
  $cmd = Get-Command scrcpy -ErrorAction SilentlyContinue
  if ($cmd -and $cmd.Source) { $scrcpy = $cmd.Source }
}

function Write-Step($msg) { Write-Host "`n==> $msg" -ForegroundColor Cyan }
function Write-Ok($msg)   { Write-Host "    OK: $msg" -ForegroundColor Green }
function Write-Bad($msg)  { Write-Host "    PROBLEM: $msg" -ForegroundColor Red }
function End-Script {
  if (-not $Auto) { Read-Host 'Press Enter to close' | Out-Null }
  exit
}

Write-Step 'Reading app identity from app.json'
$appJsonPath = Join-Path $ProjectRoot 'app.json'
if (-not (Test-Path $appJsonPath)) {
  Write-Bad "app.json not found at $appJsonPath - run from Expo app folder."
  End-Script
}
try {
  $expo       = (Get-Content $appJsonPath -Raw | ConvertFrom-Json).expo
  $appPackage = $expo.android.package
  $appSlug    = $expo.slug
} catch {
  Write-Bad "Could not parse app.json: $_"
  End-Script
}
if (-not $appPackage -or -not $appSlug) {
  Write-Bad 'app.json missing expo.android.package or expo.slug.'
  End-Script
}
$deepLink = "exp+$($appSlug.ToLower())`://expo-development-client/?url=http%3A%2F%2Flocalhost%3A8081"
Write-Ok "App: $($expo.name) (package: $appPackage)"

function Test-Metro {
  $curl = Join-Path $env:SystemRoot 'System32\curl.exe'
  if (Test-Path $curl) {
    try {
      $out = (& $curl -s -m 3 http://localhost:8081/status) -join ''
      return ($out -like '*packager-status:running*')
    } catch { return $false }
  }
  try {
    $tcp = New-Object Net.Sockets.TcpClient
    $ok  = $tcp.ConnectAsync('localhost', 8081).Wait(2000) -and $tcp.Connected
    $tcp.Close()
    return $ok
  } catch { return $false }
}

Write-Step 'Checking phone connection'
if (-not $adb) { Write-Bad "adb not found (checked scrcpy bundle, PATH, Android SDK). Install scrcpy or platform-tools."; End-Script }
$deviceLines = @((& $adb devices) | Where-Object { $_ -match '\t(device|unauthorized|offline)\s*$' })
if ($deviceLines.Count -eq 0) {
  Write-Bad 'No phone detected.'
  Write-Host '    - Data cable (not charge-only), unlock phone, accept USB debugging popup'
  End-Script
}
if (($deviceLines -join ' ') -match 'unauthorized|offline') {
  Write-Bad 'Phone connected but NOT authorized.'
  Write-Host '    - Unlock + accept popup + tick Always allow'
  End-Script
}
Write-Ok "Phone detected: $($deviceLines[0] -replace '\s+', ' ')"
$serial = ($deviceLines[0] -split '\s+')[0]

Write-Step 'Checking Metro (JS server phone loads code from)'
if (Test-Metro) {
  Write-Ok 'Metro already running - reusing it'
} else {
  Write-Host '    Starting Metro minimized (log: metro.log)...'
  # NOTE: no CI=1 here - CI disables Metro watch mode and serves stale bundles.
  $cmd = "Set-Location -LiteralPath '$ProjectRoot'; npx expo start --dev-client --port 8081 *> metro.log"
  Start-Process powershell -WindowStyle Minimized -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-Command',$cmd
  $up = $false
  for ($i = 0; $i -lt 40; $i++) {
    Start-Sleep -Seconds 2
    if (Test-Metro) { $up = $true; break }
  }
  if (-not $up) {
    Write-Bad 'Metro did not start within 80 seconds. Open metro.log, then retry. (Port held? reboot clears.)'
    End-Script
  }
  Write-Ok 'Metro running on http://localhost:8081'
}

Write-Step 'Setting up USB tunnel (adb reverse)'
& $adb reverse tcp:8081 tcp:8081
if ($LASTEXITCODE -ne 0) {
  Write-Bad 'adb reverse failed - replug USB, unlock, rerun.'
  End-Script
}
Write-Ok 'Phone reaches Metro via localhost over USB'

Write-Step 'Launching app on phone'
& $adb shell am force-stop $appPackage
Start-Sleep -Milliseconds 800
& $adb shell am start -a android.intent.action.VIEW -d $deepLink | Out-Null
Start-Sleep -Seconds 3
$appPid = (& $adb shell pidof $appPackage)
if (-not $appPid) {
  # Deep-link scheme (exp+slug) may not exist on this build - a plain
  # run APK only registers the app scheme. Fall back to a plain launch;
  # the client reopens its last project automatically.
  Write-Host '    Deep link unresolved - falling back to plain launch...' -ForegroundColor Yellow
  & $adb shell am start -n "$appPackage/.MainActivity" | Out-Null
  Start-Sleep -Seconds 5
  $appPid = (& $adb shell pidof $appPackage)
}
if (-not $appPid) {
  Write-Bad 'App process did not start. Was dev-build APK installed? Run: npx expo run:android (once)'
  End-Script
}
Write-Ok "$($expo.name) running (pid $($appPid.Trim())) - watch phone"

if (-not $NoMirror -and $scrcpy) {
  Write-Step 'Opening scrcpy mirror window'
  Start-Process -FilePath $scrcpy -WorkingDirectory (Split-Path -Parent $scrcpy) -ArgumentList @('-s', $serial)
  Write-Ok 'scrcpy opened - close the window when done'
} elseif (-not $NoMirror) {
  Write-Host '    scrcpy.exe not found - mirror skipped (winget install --id Genymobile.scrcpy).' -ForegroundColor Yellow
  Write-Host '    Screenshots still work: scripts\device.ps1 -Action shot' -ForegroundColor Yellow
}
Write-Host 'Stop cues: Ctrl+C in the Metro terminal stops Metro; close the scrcpy window stops mirroring.' -ForegroundColor Yellow
Write-Host ''
Write-Host 'White screen still? 1. Wait ~10s 2. Rerun script 3. See 07-troubleshooting.md' -ForegroundColor Yellow
Write-Host ''
End-Script
