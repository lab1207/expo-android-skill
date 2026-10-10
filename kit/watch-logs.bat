@echo off
REM ============================================================
REM  <App> live log window - run alongside start-*.bat
REM  Default: EVERY log from app process. -Filtered: quiet view.
REM  Rename to watch-<app>.bat
REM ============================================================
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\watch-logs.ps1" %*
