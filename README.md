<div align="center">

# expo-android-skill — Reusable Expo+Android Process Kit

### Plug the phone in. Run two scripts. Ship V1 without getting stuck on UI.

**Covers hardware testing, expensive-looking UI, onboarding, motion, and idea→V1 speed.**

[![skill](https://img.shields.io/badge/skill-expo--android-5c4ee5?style=flat-square)](#use-as-an-agent-skill)
[![private](https://img.shields.io/badge/access-private-lightgrey?style=flat-square)](#maintained-in-its-own-repo)

[Quick start](#quick-start) · [Just say this](#just-say-this) · [Files](#files)

</div>

---

## Just say this

You do **not** need to name every file. Any of these is enough when the skill is attached/installed:

```text
Follow expo-android-skill
```

```text
Use expo-android-skill
```

```text
Skill was updated — use the latest expo-android-skill
```

The agent should read `SKILL.md` / `AI_PROMPT.md` and **auto-route** to the right guide (UI → 09, V1 scope → 10, phone/logs → 02/06/07, etc.).

## Quick start

> Share this whole folder with any AI when starting or continuing an Expo Android app.
> Prefer: attach folder → say `Follow expo-android-skill`.

## Use as an agent skill

`SKILL.md` has `name` + `description` frontmatter so agents can discover and self-activate. Routing table lives in `SKILL.md`. Full bootstrap lives in `AI_PROMPT.md`.

## What is this?

Process + scripts to build/test any Expo Android app on real hardware over USB, keep UI consistent for free, and finish V1 without drowning in screens/animations. Quality rules stay useful after V1.

## Files

| File | Job |
|---|---|
| `AI_PROMPT.md` | Full bootstrap for a new AI session |
| `01`–`08` | Phone, daily loop, rebuilds, checklist, logging, testing, troubleshooting, mistakes |
| `09-ui-expensive.md` | Theme, components, presets, good vs risky changes |
| `10-mvp-speed-and-feel.md` | Idea→V1, onboarding, motion, screenshots, After V1 |
| `SKILL.md` | Triggers, auto-routing, evolution protocol |
| `CHANGELOG.md` | What changed (use when skill was updated) |
| `kit/` | Launcher, log watcher, logger templates |

## Maintained in its own repo

Private `lab1207/expo-android-skill`. Apps consume the skill; they do not fork it.

## Rules (non-negotiable)

1. Versioned Expo docs only.
2. Agent never runs `npx expo run:android` — user does.
3. Never hand-start Metro.
4. Never hand-pin `expo-*` versions.
5. If it isn’t logged `[AppName]`, you’re testing blind.
6. Never continue on silent failure.
7. UI = theme tokens + core components (`09`).
8. V1 = core loop first (`10`); after V1 keep `09` + testing.
