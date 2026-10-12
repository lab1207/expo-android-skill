<div align="center">

# expo-android-skill — Reusable Expo+Android Process Kit

### Plug the phone in. Run two scripts. Ship V1 without getting stuck on UI.

**Covers hardware testing, expensive-looking UI, onboarding, motion, and idea→V1 speed.**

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

`SKILL.md` (with `name` + `description` frontmatter) is registry-readable. Clone next to the new app and point the AI at `AI_PROMPT.md` — it equips the app via the 04 checklist, locks V1 scope, then runs the daily loop.

## What is this?

Process + scripts to build/test ANY Expo Android app on real hardware over USB, keep UI consistent and expensive-looking for free, and finish V1 without drowning in screens/animations.

App-specific features are deliberately excluded — process only, no product surfaces.

## Files

| File | Job |
|---|---|
| `AI_PROMPT.md` | Copy-paste prompt for a new AI |
| `01-phone-setup.md` | One-time PC + phone setup |
| `02-daily-loop.md` | Daily plug → start → watch → test |
| `03-rebuild-rules.md` | Rebuild vs hot-reload |
| `04-new-app-checklist.md` | Equip a new app (kit + theme + components) |
| `05-logging-rule.md` | Mandatory `[AppName]` logging |
| `06-agent-testing.md` | Hardware testing playbook |
| `07-troubleshooting.md` | Symptom → fix |
| `08-mistakes.md` | Generalized lessons |
| `09-ui-expensive.md` | Theme, components, presets, good vs risky changes |
| `10-mvp-speed-and-feel.md` | **Idea→V1 speed**, onboarding, motion, screenshot safety, core journey |
| `SKILL.md` | Living skill protocol |
| `CHANGELOG.md` | Version history |
| `kit/` | Launcher, log watcher, logger templates |

## Maintained in its own repo

Private `lab1207/expo-android-skill`. Skill matures with every app; apps consume it, they do not fork it.

## Rules carried over (non-negotiable)

1. Versioned Expo docs only.
2. Agent never runs `npx expo run:android` — user does.
3. Never hand-start Metro.
4. Never hand-pin `expo-*` versions.
5. If it isn’t logged `[AppName]`, you’re testing blind.
6. Never continue on silent failure.
7. UI = theme tokens + core components only (`09`).
8. V1 = core loop first, max ~5–8 screens (`10`).
