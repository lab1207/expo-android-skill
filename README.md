<div align="center">

<img src="assets/skill-icon.svg" width="120" alt="expo-android-skill icon" />

# expo-android-skill — Reusable Expo Android & UI/UX Process Kit

### Plug the phone in. Say what you want to build. Get a better app than the competition — with proof at every step.

**Hardware USB loop • World-Class UI/UX Engine • Benchmark & Beat • Mandatory REA lane • Build-Done Loop**

[![skill](https://img.shields.io/badge/skill-expo--android-5c4ee5?style=flat-square)](#just-say-this)
[![universal](https://img.shields.io/badge/architecture-universal--apps-success?style=flat-square)](#world-class-uiux-engine-09)
[![platform](https://img.shields.io/badge/platform-Expo%20%7C%20React%20Native-000000?style=flat-square)](#what-is-this)
[![rea](https://img.shields.io/badge/REA-full--potential%20lane-orange?style=flat-square)](#clean-room-competitive-deconstruction-rea-pattern)
[![loop](https://img.shields.io/badge/loop-capture--to--app--done-blue?style=flat-square)](#the-build-done-loop)

[Just Say This](#just-say-this) • [The Loop](#the-build-done-loop) • [Example Session](#example-session) • [Quick Start](#quick-start) • [UI/UX Engine](#world-class-uiux-engine-09) • [REA Lane](#clean-room-competitive-deconstruction-rea-pattern) • [Requirements](#requirements) • [File Map](#file-map)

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

Saying "I want to build [X]" auto-runs Benchmark & Beat: the agent installs 3–4 same-category apps, walks them 1-by-1 into `benchmarks/` folders (REA full lane: device + APK + resources), synthesizes the best flow, then builds features + design with 100% own code.

The agent reads `SKILL.md` / `AI_PROMPT.md` and **auto-routes** by need:
- New idea / "I want to build [X]" / improve one flow → `10-mvp-speed-and-feel.md` (Benchmark & Beat + Build-Done Loop)
- How something works under the hood → `10-mvp-speed-and-feel.md` (§5 REA lane)
- Designing screens / UI layout / colors → `09-ui-expensive.md`
- USB connection, logs, hardware testing → `02-daily-loop.md` / `05-logging-rule.md` / `06-agent-testing.md`
- Crashes, stale bundles, white screens → `07-troubleshooting.md` / `08-mistakes.md`
- Brand new app bootstrap → `04-new-app-checklist.md`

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
│ 100% own code. Theme tokens + 8 primitives. │
│ One CTA ≥56px. Ink-checked light + dark.    │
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

## Example Session

```text
You:   I want to build an app that converts photos to PDF.

Agent: Benchmarking 4 scanner apps into benchmarks/…
       Best onboarding: App 1. Fastest capture: App 2. Best receipt: App 3.
       Synthesized flow locked. Theme + 8 primitives scaffolded.
       Flow 1 (capture) built → proven on your phone → PASS.
       Flow 2 (convert) built → proven on your phone → PASS.
       Flow 3 (receipt) built → proven on your phone → PASS.
       "app done." — RESULT.md written, evidence in testing/.
```

---

## Quick Start

1. **Attach** this repository (or link via `~/.agents/skills/`) to any AI agent session.
2. **Plug the phone in**, run the start `.bat` + watch `.bat` from the equipped app (user's own shell).
3. **Say** `Follow expo-android-skill` — or just `I want to build [X]`.

> **Attach this repository (or link via `~/.agents/skills/`) to any AI agent session when starting or continuing an Expo Android app.**
> Simply say: `Follow expo-android-skill`.

---

## What is this?

A battle-tested production process kit and automation suite for building Expo Android apps on real hardware over USB. It solves the three bottlenecks mobile developers face:
1. **The Hardware Dev Loop:** Fast iteration over USB, automatic log filtering, clean rebuild rules, and hardware crash diagnosis.
2. **The Frontend Design Problem:** Eliminating decision fatigue so backend-minded developers can build clean, tactile, world-class mobile UIs for **any app on the planet** without paying for design subscriptions or guessing where features belong.
3. **The Blank-Canvas Problem:** Never guessing what to build — deconstruct 3–4 real competitors (REA full lane), synthesize the best flow, rebuild it better with your own code.

---

## World-Class UI/UX Engine (09)

When building frontends, developers struggle with: *"Where does this button go? What layout works? How do I make this look expensive instead of generic AI?"*

`09-ui-expensive.md` solves this with a zero-guesswork, universal system:

### 1. The Autonomous UI Protocol (Zero Design Overhead for Developers)
The developer provides backend logic and data models. The AI agent assumes **100% ownership of visual design**:
- Never asks the developer to choose colors, padding, or button placement.
- Automatically maps arrays to grouped `<Card>` list rows, async calls to progress spinners, and errors to friendly inline cards.
- Guarantees top 1% visual quality by default.

### 2. The Zero-Guesswork 3-Step Reference Workflow
Never design from a blank canvas or concept art. Use real production references:
- **Refero.design:** High-resolution production screens searchable by pattern (*Paywall*, *History*, *Empty State*, *Onboarding*).
- **Screenlane / Appshot:** Free mobile app flows categorized by real user tasks.
- **Play Store / App Store (Direct & Free):** Study top 2 category leaders directly on real hardware.

### 3. The 4-Box Mobile Screen Anatomy
Every screen in every app decomposes into 4 predictable zones:
```text
+------------------------------------------------------------+
| 1. HEADER (Top Bar)        -> Title, Back nav, Profile     |
+------------------------------------------------------------+
| 2. CORE CARD (Above Fold)  -> Live status, primary value   |
+------------------------------------------------------------+
| 3. CONTENT BODY (Scroll)   -> Grouped Card & ListItem rows |
+------------------------------------------------------------+
| 4. STICKY FOOTER (Bottom)  -> EXACTLY ONE primary button   |
+------------------------------------------------------------+
```

### 4. The Essential 8 UI Primitives
Never write ad-hoc styled Views. Every screen composes from these 8 primitives in `src/components/ui/`:
- `Card` (surface, sunken, primary, danger, amber, success tones)
- `ListItem` (touch height ≥ 48px, title, subtitle, icon, chevron)
- `SectionHeader` (title + optional "See all" or count pill)
- `ScreenHeader` (navigation back bar, title, right action)
- `Pill` / `Badge` (status indicator with semantic tones)
- `Divider` (1px hairline separator)
- `EmptyState` (welcoming icon circle, title, description, primary CTA)
- `IconCircle` (soft-tinted circular icon container)

### 5. Dual-Theme Parity & The Ink Contrast Rule
- **Dual-Theme Parity:** Identical token keys for both `light` and `dark` modes in `src/constants/theme.ts`.
- **The Ink Rule:** On dynamic theme surfaces, use dynamic text (`theme.text`). On fixed-color containers (e.g. permanent white cards or dark toasts), **never** use dynamic theme text; use fixed-contrast ink (`#0F172A` on light, `#FFFFFF` on dark).
- **60-30-10 Color Rule:** 60% Canvas, 30% Surfaces, 10% Brand Accent paired with matching soft tints (`primarySoft`, `successSoft`).
- **Android vs iOS Native Ergonomics:** Edge-to-edge navigation insets, Android back gestures, and iOS safe areas / haptics (`expo-haptics`).

---

## Clean-Room Competitive Deconstruction (REA Pattern)

When the developer says "I want to build [X]", the agent installs 3–4 free apps from the same category, walks them 1-by-1 capturing entry → core action → processing → success (REA device lane), deconstructs how they work (REA APK + resources lanes), then synthesizes the best moments into a better app. When analyzing competitor features (or reference APKs / dumps):
1. **Analyze User Journeys & State Machines:** Identify the exact step-by-step state machine (Pick → Validate → Progress → Receipt).
2. **Strict Clean-Room Rule:** Same design direction is fine — copying is not. Never copy decompiled code, layouts, assets, images, or text (prevents legal and copyright liability). Implementation is 100% original.
3. **Re-implement Cleanly & Better:** Take plain-English notes of the user journey, then rebuild 100% cleanly in React Native / Expo using your own theme tokens and the Essential 8 Primitives — faster core loop, cleaner layout, your own brand and words. Never ship the same app; ship a better one.

REA lane setup (one-time per machine) lives in `10-mvp-speed-and-feel.md` §5: `npx rea-agents setup`, or manual `opencode.json` registration when the picker won't tick.

---

## Requirements

- **Node.js** 22.19+ / 24.11+ and npm
- **adb** (Android platform tools) + one physical device over USB
- **An Expo app** (`app.json` with slug + android package), dev build installed (`run:android` at least once)
- **REA** (`npx rea-agents setup`) for the mandatory §5 lane; headless JADX + full JDK only for APK decompile (device + resources lanes need nothing extra)

---

## File Map

| File | Job |
|---|---|
| `SKILL.md` | Skill entry point, triggers, and auto-routing table |
| `AI_PROMPT.md` | Full bootstrap instructions for a new AI session (Autonomous UI Mode) |
| `01-phone-setup.md` | USB debugging, developer options, and device prep |
| `02-daily-loop.md` | Daily 30-second plug-and-test loop |
| `03-rebuild-rules.md` | When you must rebuild vs when JS hot-reloads |
| `04-new-app-checklist.md` | 15–20 min bootstrap for ANY brand new app |
| `05-logging-rule.md` | Zero blind testing — strict `[AppName]` logging contract |
| `06-agent-testing.md` | How AI agents test and verify on physical Android hardware |
| `07-troubleshooting.md` | Quick symptom → fix matrix |
| `08-mistakes.md` | Living archive of real production mistakes & rules |
| `09-ui-expensive.md` | **World-Class UI/UX Engine**: Autonomous UI Protocol, tokens, 8 primitives, 4-box layout |
| `10-mvp-speed-and-feel.md` | Idea-to-V1 speed, Benchmark & Beat, REA full lane, Build-Done Loop ("app done"), motion, onboarding |
| `CHANGELOG.md` | Version history and evolution log |
| `kit/` | Reusable scripts: launcher, live log watcher, logger templates |

---

## Non-Negotiable Rules

1. **Versioned Expo docs only:** Always read exact version docs (`https://docs.expo.dev/versions/vX.Y.Z/`) matching the project's SDK.
2. **Agent never runs native rebuilds:** User runs `npx expo run:android` in their own shell; agent handles JS, config, and script logic.
3. **Never hand-start Metro:** Always launch via kit scripts (`kit/scripts/start-app.ps1` or `.bat`).
4. **Never hand-pin `expo-*` versions:** Use `npx expo install` to keep SDK compatibility intact.
5. **If it isn't logged `[AppName]`, you're testing blind:** Log all user actions, state transitions, and API errors.
6. **Never continue on silent failure:** Fail fast with visible user feedback.
7. **UI = theme tokens + 8 core primitives:** Zero hardcoded colors, spacing, or ad-hoc boxes outside `src/constants/theme.ts`.
8. **One dominant CTA per screen:** Keep visual hierarchy unmistakable; primary CTA buttons ≥ 56px height.
9. **Universal across apps:** Keep process generic. App-specific stories stay in that app's `Snapshot.md` / `PROGRESS.md`.
