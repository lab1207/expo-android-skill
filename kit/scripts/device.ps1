# scrcpy / adb helper for the device loop (generic - reads app.json).
#
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\device.ps1 -Action status
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\device.ps1 -Action shot -Name dashboard
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\device.ps1 -Action dump
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\device.ps1 -Action log -Lines 300
#   powershell -NoProfile -ExecutionPolicy Bypass -File scripts\device.ps1 -Action mirror
#
# The AGENT may run this only after the user says the build/server is ready.
# install / uninstall only when the user asks.
#
# Tool discovery (no hard-coded paths needed):
#   adb    : scrcpy-bundled adb -> PATH -> Android SDK platform-tools (ANDROID_HOME / LOCALAPPDATA)
#   scrcpy : PATH -> Downloads\scrcpy-win64* -> winget package folders   (only -Action mirror needs it)
#
# Multiple phones attached: pass -Serial <id> (status shows serials).

[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)]
    [ValidateSet('status', 'shot', 'dump', 'tap', 'swipe', 'log', 'mirror', 'launch', 'install', 'uninstall', 'clear-log')]
    [string]$Action,

    [string]$Serial = '',
    [string]$Apk = '',
    [string]$Name = 'screen',
    [int]$Lines = 250,
    [string]$Filter = '',
    [int]$X = 0,
    [int]$Y = 0
)

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot

function Find-InDirs([string[]]$Dirs, [string]$FileName) {
    foreach ($d in $Dirs) {
        if (-not $d) { continue }
        $p = Join-Path $d $FileName
        if (Test-Path -LiteralPath $p) { return $p }
    }
    return $null
}

# --- discover tools -----------------------------------------------------------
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

$adb = Find-InDirs $scrcpyDirs 'adb.exe'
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
if (-not $adb) {
    throw 'adb.exe not found. Install scrcpy (bundled adb) or Android platform-tools, or add adb to PATH.'
}

if (-not $scrcpy) {
    $cmd = Get-Command scrcpy -ErrorAction SilentlyContinue
    if ($cmd -and $cmd.Source) { $scrcpy = $cmd.Source }
}
if ($Action -eq 'mirror' -and -not $scrcpy) {
    throw 'scrcpy.exe not found. Install it: winget install --id Genymobile.scrcpy (or unzip a release under Downloads).'
}

# --- app identity (from app.json) ---------------------------------------------
$appJson = Join-Path $root 'app.json'
if (-not (Test-Path -LiteralPath $appJson)) {
    throw "app.json not found at $appJson - run from the Expo app repo."
}
$expo = (Get-Content -LiteralPath $appJson -Raw | ConvertFrom-Json).expo
$pkg = $expo.android.package
if (-not $pkg) { throw 'app.json is missing expo.android.package.' }

# --- device selection ----------------------------------------------------------
function Get-Phone {
    if ($Serial) { return $Serial }
    $raw = @(& $adb devices)
    $ready = @($raw | Where-Object { $_ -match '\tdevice\s*$' } | ForEach-Object { ($_ -split '\s+')[0] })
    if ($ready.Count -eq 0) {
        $unauth = @($raw | Where-Object { $_ -match '\tunauthorized' })
        if ($unauth.Count -gt 0) {
            throw 'Phone is UNAUTHORIZED. Unlock it, accept "Allow USB debugging" on the device, then re-run.'
        }
        throw 'No phone found. Plug in USB (data cable), unlock, and accept "Allow USB debugging".'
    }
    if ($ready.Count -gt 1) {
        throw "More than one device attached ($($ready -join ', ')). Pass -Serial <id>."
    }
    return $ready[0]
}

function Run-Adb([string[]]$AdbArgs) {
    & $adb @AdbArgs
    if ($LASTEXITCODE -ne 0) { throw "adb failed (exit $LASTEXITCODE): adb $($AdbArgs -join ' ')" }
}

$s = Get-Phone

switch ($Action) {
    'status' {
        Write-Host "adb: $adb"
        Write-Host "scrcpy: $(if ($scrcpy) { $scrcpy } else { '(not found - mirror unavailable)' })"
        Write-Host "serial: $s"
        Write-Host "package: $pkg"
        $paths = @(& $adb -s $s shell pm path $pkg)
        if ($paths.Count -gt 0) { Write-Host "installed: yes ($($paths -join ' '))" }
        else { Write-Host 'installed: NO' }
        & $adb devices -l
    }

    'shot' {
        $dir = Join-Path $root "testing\$(Get-Date -Format yyyy-MM-dd)"
        New-Item -ItemType Directory -Force -Path $dir | Out-Null
        $remote = '/sdcard/app-shot.png'
        $local = Join-Path $dir "$Name-$(Get-Date -Format HHmmss).png"
        Run-Adb @('-s', $s, 'shell', 'screencap', '-p', $remote)
        Run-Adb @('-s', $s, 'pull', $remote, $local)
        & $adb -s $s shell rm $remote | Out-Null
        Write-Output $local
    }

    'dump' {
        $dir = Join-Path $root "testing\$(Get-Date -Format yyyy-MM-dd)"
        New-Item -ItemType Directory -Force -Path $dir | Out-Null
        $remote = '/sdcard/app-ui.xml'
        $local = Join-Path $dir "ui-$(Get-Date -Format HHmmss).xml"
        Run-Adb @('-s', $s, 'shell', 'uiautomator', 'dump', $remote)
        Run-Adb @('-s', $s, 'pull', $remote, $local)
        & $adb -s $s shell rm $remote | Out-Null
        Write-Output $local
    }

    'tap' {
        Run-Adb @('-s', $s, 'shell', 'input', 'tap', "$X", "$Y")
        Write-Output "tapped $X,$Y"
    }

    'swipe' {
        # X,Y = start; $Lines = end Y
        Run-Adb @('-s', $s, 'shell', 'input', 'swipe', "$X", "$Y", "$X", "$Lines", '300')
        Write-Output "swiped $X,$Y -> $X,$Lines"
    }

    'log' {
        $args = @('-s', $s, 'logcat', '-d', '-t', "$Lines")
        if ($Filter) {
            $args += '-s'
            $args += ($Filter -split '\s+')
        }
        & $adb @args
    }

    'clear-log' {
        Run-Adb @('-s', $s, 'logcat', '-c')
        Write-Output 'logcat cleared'
    }

    'mirror' {
        Start-Process -FilePath $scrcpy -WorkingDirectory (Split-Path -Parent $scrcpy) -ArgumentList @('-s', $s)
        Write-Output "scrcpy started for $s (close the window to stop mirroring)"
    }

    'launch' {
        Run-Adb @('-s', $s, 'shell', 'monkey', '-p', $pkg, '-c', 'android.intent.category.LAUNCHER', '1')
        Write-Output "launched $pkg"
    }

    'install' {
        if (-not $Apk) { throw 'Pass -Apk <path-to.apk>' }
        if (-not (Test-Path -LiteralPath $Apk)) { throw "APK not found: $Apk" }
        Run-Adb @('-s', $s, 'install', '-r', $Apk)
        Write-Output "installed $Apk"
    }

    'uninstall' {
        Run-Adb @('-s', $s, 'uninstall', $pkg)
        Write-Output "uninstalled $pkg"
    }
}
