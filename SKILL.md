---
name: expo-android-skill
description: Reusable process skill for building and hardware-testing any Expo Android app over USB — phone setup, daily launch loop, rebuild rules, logging, agent testing, troubleshooting, UI that looks expensive, and idea-to-V1 speed (onboarding, motion, core loop, screenshot safety). Use when starting a new app, fixing AI-looking UI, unblocking MVP, or after any mistake worth keeping.
---

# SKILL.md — This folder IS a skill (living)

> Use this when: starting a new app, testing on hardware, debugging white-screen/stale-bundle/tap issues, making UI look expensive, finishing V1 faster, or after any mistake worth keeping.
> This skill improves every app you build. When you learn something, put it back here.

## How to use

1. New app → follow `AI_PROMPT.md` (reads 01→10 in order, equips via 04 checklist).
2. Stuck on hardware/logs → `07-troubleshooting.md` then `08-mistakes.md`.
3. UI looks cheap or AI-generated → `09-ui-expensive.md`.
4. Stuck on idea→V1 / too many screens / onboarding / motion / screenshots → `10-mvp-speed-and-feel.md`.
5. After fix → add/extend a lesson (below). Don't leave learning in chat.

## How to add a lesson (2 min)

Add to `08-mistakes.md` in the right section (A setup / B Metro / C version-native / D testing / E process / F UI / G MVP-scope):

```
N. **Title (when).** What happened, generalized (no app names).
   Cost: what it wasted. Rule: the check that prevents it next time.
```

Then:

- If it's symptom→fix, also add one row to `07-troubleshooting.md`.
- If it changes flow or UI/MVP rules, update `02`/`03`/`04`/`09`/`10`.
- Keep each lesson 3 lines max. Generalize: mechanism + rule, not app story.

## When to add

- Any silent failure → always.
- Any "works on PC, fails on phone" → always.
- Any ROM/OEM-specific behavior → always (note device + Android version).
- Any failed user rebuild → always.
- Flaky/hardware quirks → after 2nd sighting.
- Any screen that still looks AI-generated or cheap → always (09 or 08-F).
- Any time V1 stalled because of extra screens / over-animation / screenshot copy → always (10 or 08-G).

## Review (per app, 5 min)

- After each app ships: re-read 08 + 09 + 10, delete dupes, promote repeated pain into the guides.
- Never delete a lesson because "fixed in SDK" — mark `retired (SDK X)` with date instead.
- Version: bump `CHANGELOG.md`. Keep skill generic — app stories stay in that app's PROGRESS.md.

## What NOT to put here

- App features, screens, product decisions (those live in that app's docs).
- **HARD RULE — no names, no promotion.** No project/app names or what-it-does descriptions — in files AND commit messages. Write "the app", never the real name.
- Secrets, keystores, phone numbers, device serials.
- Raw logs/screenshots (gitignored in that app's `testing/`).
