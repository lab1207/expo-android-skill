<div align="center">

# expo-android-skill — Reusable Expo Android & UI/UX Process Kit

### Plug the phone in. Run two scripts. Ship world-class V1 apps without getting stuck on UI.

**Hardware USB loop • World-Class UI/UX Engine • Zero-Guesswork Design • Clean-Room REA Deconstruction**

[![skill](https://img.shields.io/badge/skill-expo--android-5c4ee5?style=flat-square)](#use-as-an-agent-skill)
[![universal](https://img.shields.io/badge/architecture-universal--apps-success?style=flat-square)](#universal-design-system-for-any-app)
[![platform](https://img.shields.io/badge/platform-Expo%20%7C%20React%20Native-000000?style=flat-square)](#what-is-this)

[Quick Start](#quick-start) • [Just Say This](#just-say-this) • [UI/UX Engine](#world-class-uiux-engine-09) • [Clean-Room REA Pattern](#clean-room-competitive-deconstruction-rea-pattern) • [File Map](#file-map)

</div>

---

## Just Say This

You do **not** need to memorize or name individual files. Any of these commands activates the skill and auto-routes the AI agent:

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

Saying "I want to build [X]" auto-runs Benchmark & Beat: the agent installs 3–4 same-category apps, walks them 1-by-1 into `benchmarks/` folders, synthesizes the best flow, then builds features + design with 100% own code.

The agent will read `SKILL.md` / `AI_PROMPT.md` and **auto-route** to the right guide based on your immediate need:
- Designing screens / UI layout / colors → `09-ui-expensive.md`
- Scope, onboarding, motion, competitor deconstruction → `10-mvp-speed-and-feel.md`
- USB connection, logs, hardware testing → `02-daily-loop.md` / `05-logging-rule.md` / `06-agent-testing.md`
- Crashes, stale bundles, white screens → `07-troubleshooting.md` / `08-mistakes.md`
- Brand new app bootstrap → `04-new-app-checklist.md`

---

## Quick Start

> **Attach this repository (or link via `~/.agents/skills/`) to any AI agent session when starting or continuing an Expo Android app.**
> Simply say: `Follow expo-android-skill`.

---

## What is this?

A battle-tested production process kit and automation suite for building Expo Android apps on real hardware over USB. It solves the two biggest bottlenecks mobile developers face:
1. **The Hardware Dev Loop:** Fast iteration over USB, automatic log filtering, clean rebuild rules, and hardware crash diagnosis.
2. **The Frontend Design Problem:** Eliminating decision fatigue so backend-minded developers can build clean, tactile, world-class mobile UIs for **any app on the planet** without paying for design subscriptions or guessing where features belong.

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

When the developer says "I want to build [X]", the agent installs 3–4 free apps from the same category, walks them 1-by-1 capturing entry → core action → processing → success, then synthesizes the best moments into a better app. When analyzing competitor features (or reference APKs / dumps):
1. **Analyze User Journeys & State Machines:** Identify the exact step-by-step state machine (Pick → Validate → Progress → Receipt).
2. **Strict Clean-Room Rule:** Same design direction is fine — copying is not. Never copy decompiled code, layouts, assets, images, or text (prevents legal and copyright liability). Implementation is 100% original.
3. **Re-implement Cleanly & Better:** Take plain-English notes of the user journey, then rebuild 100% cleanly in React Native / Expo using your own theme tokens and the Essential 8 Primitives — faster core loop, cleaner layout, your own brand and words. Never ship the same app; ship a better one.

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
| `10-mvp-speed-and-feel.md` | Idea-to-V1 speed, motion, onboarding, and Benchmark & Beat (install 3–4 apps, 1-by-1, clean-room synthesis) |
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
