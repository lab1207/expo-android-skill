<div align="center">

<img src="assets/skill-icon.svg" width="120" alt="expo-android-skill icon" />

# expo-android-skill

### Idea → "app done" on real hardware.

### Plug the phone in. Say what you want to build. Get a better app than the competition — with proof at every step.

**Hardware USB loop • Benchmark & Beat • Mandatory REA lane • Build-Done Loop**

[![skill](https://img.shields.io/badge/skill-expo--android-5c4ee5?style=flat-square)](#just-say-this)
[![universal](https://img.shields.io/badge/architecture-universal--apps-success?style=flat-square)](#the-build-done-loop)
[![platform](https://img.shields.io/badge/platform-Expo%20%7C%20React%20Native-000000?style=flat-square)](#what-is-this)
[![rea](https://img.shields.io/badge/REA-full--potential%20lane-orange?style=flat-square)](#clean-room-competitive-deconstruction-rea-pattern)
[![loop](https://img.shields.io/badge/loop-capture--to--app--done-blue?style=flat-square)](#the-build-done-loop)

[Just Say This](#just-say-this) • [The Loop](#the-build-done-loop) • [The Method](#the-method--why-this-is-fast) • [Ship to Play](#ship-to-play-store-publish) • [Example Session](#example-session) • [Quick Start](#quick-start) • [REA Lane](#clean-room-competitive-deconstruction-rea-pattern) • [Requirements](#requirements) • [File Map](#file-map)

</div>

---

## Just Say This

You do **not** need to memorize or name individual files. Any of these activates the skill and the agent auto-routes:

```text
Follow expo-android-skill
```

```text
Use expo-android-skill
```

```text
Skill was updated — use the latest expo-android-skill
```

```text
I want to build [app idea]
```

```text
How does [feature] work inside [app]?
```

```text
Publish to Play  /  Release build  /  Build AAB
```

```text
Use scrcpy  /  Mirror the phone
```

```text
App icon  /  Store screenshots  /  Feature graphic
```

Saying "I want to build [X]" auto-runs Benchmark & Beat: the agent installs 3–4 same-category apps, walks them 1-by-1 into `benchmarks/` folders (REA full lane: device + APK + resources), synthesizes the best flow, then builds features + design with 100% own code.

The agent reads `SKILL.md` / `AI_PROMPT.md` and **auto-routes** by need:
- New idea / "I want to build [X]" / improve one flow → `build/10-mvp-speed-and-feel.md` (Benchmark & Beat + Build-Done Loop)
- How something works under the hood → `build/10-mvp-speed-and-feel.md` (§5 REA lane)
- Designing screens / UI layout / colors → developer-owned (past lessons: `testing/08-mistakes.md` F)
- **How we work** (thinking, research, decisions, debugging, session memory) → `method/00-how-we-work.md`
- USB connection, logs, hardware testing, **scrcpy mirror + device helper** → `dev-loop/02-daily-loop.md` / `dev-loop/16-scrcpy-and-device-control.md` / `dev-loop/05-logging-rule.md` / `testing/06-agent-testing.md`
- Crashes, stale bundles, white screens → `testing/07-troubleshooting.md` / `testing/08-mistakes.md`
- Brand new app bootstrap → `setup/04-new-app-checklist.md` (+ `kit/docs/` templates)
- **Icons, splash, adaptive/themed icon, store screenshots, feature graphic, OAuth logo** → `build/18-brand-assets-and-store-graphics.md`
- **Pre-ship audit: 35 UI states + production checks** → `build/17-shippable-audit-method.md`
- **"App done" → Google Play** → `publish/README.md` (release build + signing → listing + declarations → live policy check → security audit → closed test + production)

---

## The Build-Done Loop

One flow at a time, in a loop, until the agent says **"app done"**:

```text
"I want to build [X]"
        │
        ▼
┌─ CAPTURE ──────────────────────────────────┐
│ Install 3–4 same-category apps. Walk 1-by-1 │
│ into benchmarks/<flow>/ (entry → action →   │
│ processing → success). REA device lane.     │
└───────────────────┬────────────────────────┘
                    ▼
┌─ LEARN ────────────────────────────────────┐
│ Plain-English notes: steps, state machine,  │
│ limits, edge cases. REA full lane (APK +    │
│ resources + captures as applicable).        │
└───────────────────┬────────────────────────┘
                    ▼
┌─ BUILD + UI ───────────────────────────────┐
│  100% own code, developer's visual system.  │
│  One clear primary action per screen.       │
└───────────────────┬────────────────────────┘
                    ▼
┌─ PROVE ────────────────────────────────────┐
│ Hardware test: logs prove it, dump per step,│
│ screenshots of keepers, RESULT.md entry.    │
│ UI mistakes found → fix → re-verify.        │
└───────────────────┬────────────────────────┘
                    ▼
        Next flow… repeat until all pass
                    │
                    ▼
              ★ "app done" ★
```

---

## The Method — why this is fast

We already finished the race once; the skill is the memory of it — so a new
session **starts from the finish line, not from somewhere random**
(`method/00-how-we-work.md`):

- **Read before acting** — the router, the method guide, the app's
  START-HERE + newest Snapshot + question log.
- **Decide once, write it down** — docs are the memory; chat is not.
- **One flow at a time, proven on a real phone** — logs + dump + a screenshot
  you read back; the human watches in scrcpy, the agent inspects through
  `scripts/device.ps1`.
- **Research live, official, exact-version sources** — never Play rules or SDK
  behavior from memory; snapshot + checker scripts turn rules into a tripwire.
- **Mechanism before fix** — capture, classify, instrument, isolate, read the
  source/jar, smallest fix, re-run the same proof, write a 3-line lesson.
- **Close every session cleanly** — RESULT.md, Snapshot, question log, lessons,
  commit + push.

---

## Ship to Play Store (publish/)

The store is a second project. Once the app says "done", `publish/` carries the
launch with the same proof-first discipline:

```text
"app done"
     │
     ▼
┌─ RELEASE ───────────────────────────────────┐
│ publish/11: keystore outside android/,      │
│ config plugins, AAB, R8 keeps, Crashlytics  │
│ symbols, SHA-1 registry (3 Play keys),      │
│ OAuth consent publish                       │
├─ LISTING + DECLARATIONS ────────────────────┤
│ publish/12: listing + ASO, assets/specs,    │
│ data safety, content rating, ads, app       │
│ access (reviewer account), tags, tracks     │
├─ POLICY + PRIVACY + SITE ───────────────────┤
│ publish/13: live policy checker (never      │
│ from memory), pricing, copy promise rules,  │
│ privacy policy, support inbox, website      │
├─ SECURITY AUDIT ────────────────────────────┤
│ publish/14: secrets, signing, manifest,     │
│ deep links/share intents, deps, residual    │
├─ TESTERS ───────────────────────────────────┤
│ publish/15: Google Group + opt-in link +    │
│ invite message → 12 testers × 14 days →     │
│ apply for production → review → 100%        │
└─────────────────────────────────────────────┘
              ★ live on Play Store ★
```

---

## Example Session

```text
You:   I want to build an app that converts photos to PDF.

Agent: Benchmarking 4 scanner apps into benchmarks/…
       Best onboarding: App 1. Fastest capture: App 2. Best receipt: App 3.
       Synthesized flow locked. Visual system ready.
       Flow 1 (capture) built → proven on your phone → PASS.
       Flow 2 (convert) built → proven on your phone → PASS.
       Flow 3 (receipt) built → proven on your phone → PASS.
       "app done." — RESULT.md written, evidence in testing/.
```

---

## Quick Start

1. **Attach** this repository (or link via `~/.agents/skills/`) to any AI agent session.
2. **Plug the phone in**, install **scrcpy** once (`winget install Genymobile.scrcpy`), run the start `.bat` + watch `.bat` from the equipped app (user's own shell). The launcher opens the scrcpy mirror window; if scrcpy is missing, screenshots still work via `scripts\device.ps1`.
3. **Say** `Follow expo-android-skill` — or just `I want to build [X]`.

> **Attach this repository (or link via `~/.agents/skills/`) to any AI agent session when starting or continuing an Expo Android app.**
> Simply say: `Follow expo-android-skill`.

---

## What is this?

A battle-tested production process kit and automation suite for taking Expo Android apps from idea to live on Google Play — built on real hardware over USB. It solves the bottlenecks that kill apps:
1. **The Working Method:** session memory docs, live-source research, a debugging protocol, decision defaults and a clean close ritual — so nothing is re-learned or lost between sessions.
2. **The Hardware Dev Loop:** scrcpy mirror + adb device helper, screenshot/log proof, automatic log filtering, clean rebuild rules, hardware crash diagnosis.
3. **The Blank-Canvas Problem:** never guess what to build — deconstruct 3–4 real competitors (REA full lane), synthesize the best flow, rebuild it better with your own code.
4. **The Launch Pipeline:** script-rendered brand/store assets, pre-ship UI + production audit, release signing/AAB/SHA-1, Play Console declarations, security audit, live policy check, and the closed-test → production gate.

---

## Clean-Room Competitive Deconstruction (REA Pattern)

When the developer says "I want to build [X]", the agent installs 3–4 free apps from the same category, walks them 1-by-1 capturing entry → core action → processing → success (REA device lane), deconstructs how they work (REA APK + resources lanes), then synthesizes the best moments into a better app. When analyzing competitor features (or reference APKs / dumps):
1. **Analyze User Journeys & State Machines:** Identify the exact step-by-step state machine (Pick → Validate → Progress → Receipt).
2. **Strict Clean-Room Rule:** Same design direction is fine — copying is not. Never copy decompiled code, layouts, assets, images, or text (prevents legal and copyright liability). Implementation is 100% original.
3. **Re-implement Cleanly & Better:** Take plain-English notes of the user journey, then rebuild 100% cleanly in React Native / Expo using your own code and brand — faster core loop, cleaner layout, your own words. Never ship the same app; ship a better one.

REA lane setup (one-time per machine) lives in `build/10-mvp-speed-and-feel.md` §5: `npx rea-agents setup`, or manual `opencode.json` registration when the picker won't tick.

---

## Requirements

- **Node.js** 22.19+ / 24.11+ and npm
- **adb** (Android platform tools) + one physical device over USB
- **An Expo app** (`app.json` with slug + android package), dev build installed (`run:android` at least once)
- **REA** (`npx rea-agents setup`) for the mandatory §5 lane; headless JADX + full JDK only for APK decompile (device + resources lanes need nothing extra)
- **For publishing:** JDK (keytool), a Google Play developer account, and — if the app has sign-in or crash reporting — Google Cloud OAuth clients + a Firebase project

---

## File Map

| File | Job |
|---|---|
| `SKILL.md` | Skill entry point, triggers, and auto-routing table |
| `AI_PROMPT.md` | Full bootstrap instructions for a new AI session |
| `method/` | How we think & work: `00-how-we-work.md` (session loop, memory docs, research playbook, debugging, decision defaults, calendar, anti-patterns) |
| `setup/` | First contact: `01-phone-setup.md` (USB + scrcpy), `04-new-app-checklist.md` |
| `dev-loop/` | Daily USB rhythm: `02-daily-loop.md`, `03-rebuild-rules.md`, `05-logging-rule.md`, `16-scrcpy-and-device-control.md` |
| `testing/` | Hardware proof + fixes: `06-agent-testing.md`, `07-troubleshooting.md`, `08-mistakes.md` |
| `build/` | Idea → "app done": `10-mvp-speed-and-feel.md`, `17-shippable-audit-method.md` (35 states + production checks), `18-brand-assets-and-store-graphics.md` (icon/splash/screenshots/feature graphic/logos) |
| `publish/` | "App done" → live on Play: `11-release-build-and-signing.md`, `12-play-store-publishing.md`, `13-play-policy-and-privacy.md`, `14-release-security-audit.md`, `15-closed-test-tester-playbook.md` |
| `design-inputs.md` | Outside design tools: roles + limits (loop method, audit method, docs diagrams, avatars, mascots, programmatic assets) |
| `CHANGELOG.md` | Version history and evolution log |
| `kit/` | Reusable scripts: launcher (opens scrcpy), live log watcher, logger templates |
| `kit/scripts/` | `start-app.ps1`, `watch-logs.ps1`, `device.ps1` (status/shot/dump/tap/swipe/log/mirror/launch/install) |
| `kit/play/` | Play launch templates: live policy checker (`check-play-policies.mjs`), release-hardening plugin |
| `kit/docs/` | Doc templates: START-HERE, Snapshot, QUESTION-ANSWER-LOG, RESULT, YOU-TODO |
| `assets/` | Skill icon + shared images |

---

## Non-Negotiable Rules

1. **Versioned Expo docs only:** Always read exact version docs (`https://docs.expo.dev/versions/vX.Y.Z/`) matching the project's SDK.
2. **Agent never runs native rebuilds:** User runs `npx expo run:android` in their own shell; agent handles JS, config, and script logic.
3. **Never hand-start Metro:** Always launch via kit scripts (`kit/scripts/start-app.ps1` or `.bat`).
4. **Never hand-pin `expo-*` versions:** Use `npx expo install` to keep SDK compatibility intact.
5. **If it isn't logged `[AppName]`, you're testing blind:** Log all user actions, state transitions, and API errors.
6. **Never continue on silent failure:** Fail fast with visible user feedback.
7. **Universal across apps:** Keep process generic. App-specific stories stay in that app's `Snapshot.md` / `PROGRESS.md`.
8. **Before ANY Play decision, check the live rules:** run the live policy checker (`publish/13`, `kit/play/check-play-policies.mjs`) — Google changes its pages without warning; never copy Play rules from memory.
