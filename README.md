<div align="center">

# expo-android-skill — Reusable Expo+Android Process Kit

### Plug the phone in. Run two scripts. Test with full log visibility.

**Covers the dev loop end to end: setup, daily flow, rebuilds, logging, hardware testing, and making UI look expensive.**

[![skill](https://img.shields.io/badge/skill-expo--android-5c4ee5?style=flat-square)](#use-as-an-agent-skill)
[![private](https://img.shields.io/badge/access-private-lightgrey?style=flat-square)](#maintained-in-its-own-repo)

[Quick start](#quick-start) · [Files](#files) · [Rules](#rules-carried-over-non-negotiable)

</div>

---

## Quick start

> General guide distilled from building a private Expo Android app. Nothing app-specific.
> Share this whole folder with any AI when starting a new app.
> The new AI should read `README.md` first, then `AI_PROMPT.md`.

## Use as an agent skill

`SKILL.md` (with `name` + `description` frontmatter) is registry-readable. Clone next to the new app and point the AI at `AI_PROMPT.md` — it equips the app via the 04 checklist, then runs the daily loop.

## What is this?

Process + scripts to build/test ANY Expo Android app on real hardware over USB:
connect phone, daily launch, logs, rebuild rules, logging rule, agent testing playbook, and free rules to make UI look expensive/professional.

App-specific features are deliberately excluded — process only, no product surfaces.

## Files

| File | Job |
|---|---|
| `AI_PROMPT.md` | Copy-paste prompt to give a new AI — tells it how to use this kit |
| `01-phone-setup.md` | One-time PC + phone setup: USB, debugging, adb, firewall |
| `02-daily-loop.md` | Daily flow: plug → start `.bat` → watch `.bat` → test |
| `03-rebuild-rules.md` | When rebuild is needed vs hot-reload + version check + rebuild ritual |
| `04-new-app-checklist.md` | Checklist to equip a new app (includes theme + core UI components) |
| `05-logging-rule.md` | Mandatory `[AppName]` logging rule |
| `06-agent-testing.md` | How the AI deep-tests on hardware: evidence, taps, failure protocol |
| `07-troubleshooting.md` | Symptom → fix table |
| `08-mistakes.md` | Generalized mistakes (setup/Metro/native/testing/process/UI) — read before building |
| `09-ui-expensive.md` | **Make UI look expensive** — theme tokens, core components, strict prompt rules (no paid tools) |
| `SKILL.md` | This folder is a living skill — how to add new lessons + review |
| `CHANGELOG.md` | Skill version history |
| `kit/` | Copyable templates: `start-app.ps1`, `watch-logs.ps1`, `logger.ts`, `.bat` files, snippets |

## Maintained in its own repo

This folder is its own git repo → private `lab1207/expo-android-skill`.
It is gitignored by the parent docs workspace (same as any app folder with its own repo).

Workflow: build app → learn lesson → update skill here (`SKILL.md` protocol) → commit+push skill → next app pulls/clones latest skill first. Skill matures with every app; apps never fork it, they consume it.

## Rules carried over (non-negotiable)

1. Read exact versioned Expo docs before writing code: `https://docs.expo.dev/versions/vX.Y.Z/` matching the app's SDK. Expo changes fast — unversioned docs lie.
2. Agent never runs `npx expo run:android` — user runs builds in own PowerShell. Agent preps + verifies via adb/deep link only.
3. Never hand-start Metro. Only the launcher script starts it.
4. Never hand-pin `expo-*` versions — always `npx expo install <pkg>`.
5. If an action isn't logged `[AppName]`, you're testing blind.
6. Never test on silent failure — failed step stops, gets captured, classified.
7. UI must use theme tokens + core components only (`09-ui-expensive.md`). No hardcoded styles.
