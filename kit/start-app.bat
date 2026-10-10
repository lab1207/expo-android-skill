@echo off
REM ============================================================
REM  <App> one-click dev launcher
REM  Double-click at start of every session.
REM  Rename to start-<app>.bat, edit target ps1 name if renamed.
REM ============================================================
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\start-app.ps1"
