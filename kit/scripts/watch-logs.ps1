# ============================================================
#  Live log window (ANY Expo app)
#  DEFAULT: EVERY log from app pid (JS + native + Expo + crashes, nothing else).
#  -Filtered: quiet 3-tag view (JS + $NativeTag + crashes).
#  Run via watch-*.bat. Reads phone over adb, follows restarts.
# ============================================================

param(
  [switch]$Auto,
  [switch]$Filtered
)

$ErrorActionPreference = 'Stop'
$adb       = Join-Path $env:LOCALAPPDATA 'Android\Sdk\platform-tools\adb.exe'
$NativeTag = 'MyAppNative'   # TODO: set to native module TAG, or leave - JS logs still work

function End-Script {
  if (-not $Auto) { Read-Host 'Press Enter to close' | Out-Null }
  exit
}

if (-not (Test-Path $adb)) { Write-Host "PROBLEM: adb not found at $adb" -ForegroundColor Red; End-Script }

$projectRoot = Split-Path -Parent $PSScriptRoot
$appJsonPath = Join-Path $projectRoot 'app.json'
if (-not (Test-Path $appJsonPath)) { Write-Host "PROBLEM: app.json not found." -ForegroundColor Red; End-Script }
try {
  $appPackage = ((Get-Content $appJsonPath -Raw | ConvertFrom-Json).expo).android.package
} catch { Write-Host "PROBLEM: bad app.json: $_" -ForegroundColor Red; End-Script }

$devices = (& $adb devices) | Where-Object { $_ -match '\tdevice\s*$' }
if (-not $devices) { Write-Host 'PROBLEM: No phone. Plug data cable, unlock, accept popup.' -ForegroundColor Red; End-Script }

if ($Filtered) {
  Write-Host ''
  Write-Host '=== Live logs (FILTERED: JS + native tag + crashes) ===' -ForegroundColor Cyan
  Write-Host ''
  & $adb logcat -c
  & $adb logcat -v time ReactNativeJS:V "$($NativeTag):V" AndroidRuntime:E "*:S"
  End-Script
}

Write-Host ''
Write-Host "=== ALL logs from '$appPackage' ===" -ForegroundColor Cyan
Write-Host '    Follows restarts. Ctrl+C to stop.' -ForegroundColor DarkGray
Write-Host ''

& $adb logcat -c

function Get-AppPid {
  $out = (& $adb shell pidof $appPackage)
  if (-not $out) { return $null }
  ($out -split '\s+' | Where-Object { $_ } | Select-Object -First 1)
}

$job = $null; $watchedPid = $null
try {
  if (-not (Get-AppPid)) {
    Write-Host '    App not running - waiting... (run start-*.bat)' -ForegroundColor Yellow
  }
  while ($true) {
    $appPid = Get-AppPid
    if ($appPid -and $appPid -ne $watchedPid) {
      if ($job) { Stop-Job $job -ErrorAction SilentlyContinue; Remove-Job $job -Force -ErrorAction SilentlyContinue }
      Write-Host "    [watching pid $appPid]" -ForegroundColor DarkGray
      $job = Start-Job -ArgumentList $adb, $appPid -ScriptBlock {
        param($adbPath, $procId)
        & $adbPath logcat -v time --pid=$procId
      }
      $watchedPid = $appPid
    }
    if ($job) { Receive-Job $job }
    Start-Sleep -Milliseconds 500
  }
}
finally {
  if ($job) { Stop-Job $job -ErrorAction SilentlyContinue; Remove-Job $job -Force -ErrorAction SilentlyContinue }
}
