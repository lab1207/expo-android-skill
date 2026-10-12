---
name: expo-android-skill
description: Reusable process skill for building and hardware-testing any Expo Android app over USB — phone setup, daily launch loop, rebuild rules, logging, agent testing playbook, troubleshooting, 55+ generalized lessons, and rules to make UI look expensive/professional without paid tools. Use when starting a new app, debugging white-screen/stale-bundle/tap issues, fixing AI-looking UI, or after any mistake worth keeping.
---

# SKILL.md — This folder IS a skill (living)

> Use this when: starting a new app, testing on hardware, debugging white-screen/stale-bundle/tap issues, making UI look expensive/professional, or after any mistake worth keeping.
> This skill improves every app you build. When you learn something, put it back here.

## How to use

1. New app → follow `AI_PROMPT.md` (reads 01→09 in order, equips via 04 checklist).
2. Stuck → jump to `07-troubleshooting.md` (symptom→fix), then `08-mistakes.md` (did we hit this before?).
3. UI looks cheap or AI-generated → follow `09-ui-expensive.md` (theme tokens + core components + strict prompt rules).
4. After fix → add/extend a lesson here (below). Don't leave learning in chat.

## How to add a lesson (2 min)

Add to `08-mistakes.md` in the right section (A setup / B Metro / C version-native / D testing / E process / F UI):

```
N. **Title (when).** What happened, generalized (no app names).
   Cost: what it wasted. Rule: the check that prevents it next time.
```

Then:

- If it's symptom→fix, also add one row to `07-troubleshooting.md`.
- If it changes daily flow or UI rules, update `02`/`03`/`04`/`09` (keep guides current — lessons live in 08, rules live in their guide).
- Keep each lesson 3 lines max. Generalize: mechanism + rule, not app story.

## When to add

- Any silent failure (no error but nothing happened) → always.
- Any "works on PC, fails on phone" → always.
- Any ROM/OEM-specific behavior → always (note device + Android version).
- Any failed user rebuild → always (what check would have caught it before handoff?).
- Flaky/hardware quirks → only after 2nd sighting (mark 1st as note).
- Any screen that still looks AI-generated or cheap → always (add to 09 or 08-F).

## Review (per app, 5 min)

- After each app ships: re-read 08 + 09, delete dupes, promote repeated pain into 02/03/06/09 rules.
- Never delete a lesson because "fixed in SDK" — mark `retired (SDK X)` with date instead. Old phones exist.
- Version: bump `CHANGELOG.md` (Unreleased → add line). Keep skill generic — app stories stay in that app's PROGRESS.md.

## What NOT to put here

- App features, screens, product decisions (those live in that app's docs).
- **HARD RULE — no names, no promotion.** No project/app names or what-it-does descriptions — in files AND commit messages. Write "the app", never the real name. This skill is a tool, not a showcase: no credits, no origin stories naming projects. Users' projects are private; history leaks forever. Violations get reverted on sight.
- Secrets, keystores, phone numbers, device serials.
- Raw logs/screenshots (those stay gitignored in that app's `testing/`).
