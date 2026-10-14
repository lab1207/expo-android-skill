# 10 — MVP Speed + Feel (Idea → V1 Without Getting Stuck on UI)

Goal: Finish a usable first version fast. Backend is usually easier. UI + flow is where most projects die. This guide kills that.

Process only. No app names. No feature lists. Universal for any app.

---

## The Real Problem

Most people never ship V1 because they try to perfect every screen, every animation, and every edge case before the core loop works.

Rule: **Ship the core loop first. Pretty comes second. Fancy comes never (for V1).**

---

## The "Benchmark & Beat" Engine (3–4 Competitor Apps → Clean Synthesis)

Never design from an empty void. **Auto-trigger:** when the developer says *"I want to build [X]"* / *"I wanted to build this app"* / *"Benchmark competitor apps for [X]"*, the agent runs this flow automatically — do not wait for a separate benchmark command. Purpose: same-category inspiration that builds the new app faster, with 100% own code and a better design than any single original.
**Existing app:** same flow works per-flow — pick one weak screen/flow, benchmark 2–3 apps for just that flow, synthesize, rebuild only those screens (see After V1).

### 1. Dedicated Benchmark Folder Organization
Every benchmarked app gets its own separate folder inside the project repo under `benchmarks/`:

```text
benchmarks/
├── <competitor-1-slug>/
│   ├── 01-onboarding.png
│   ├── 02-core-action.png
│   ├── 03-processing.png
│   └── 04-success-receipt.png
├── <competitor-2-slug>/
│   ├── 01-entry.png
│   ├── 02-picker.png
│   └── 03-result.png
└── <competitor-3-slug>/
    ├── ...
```
Keep raw video walkthroughs or numbered screenshots in each separate folder. This preserves reference evidence for both developer and agent.

### 2. Walk Through the 3–4 Apps 1-by-1
Install 3–4 free apps from the same Play Store category on the test phone. Walk them strictly 1-by-1 (finish all 4 moments for app 1 before opening app 2). For each, capture the **4 Core Moments**:
1. **Entry / Onboarding:** How do they introduce the value in the first 10 seconds?
2. **Core Action:** What is their primary input mechanism (picker, camera, scan, form)?
3. **Processing / Mid-State:** What reassurance and progress feedback do they display?
4. **Success / Receipt:** What is the payoff screen (share, export, download, save)?

### 3. The "Best-of-3" Synthesis Matrix
Never copy an entire app blindly. Competitors often have bad habits (spammy ads, messy clutter, too many upsells). Filter them:
- Take the cleanest onboarding from **App 1**.
- Take the fastest core interaction from **App 2**.
- Take the most reassuring receipt screen from **App 3**.
- **Remove all visual clutter:** Strip out popups, interstitial banners, and bloated settings.

### 4. Clean-Room Implementation in Your Code
- **Same direction, own code — no copy:** studying a design direction is fine; copying is not. Never reuse decompiled code, layouts, assets, images, or text (same rule applies to reference APKs/dumps — plain-English notes only, then close them and rebuild from the notes). Interaction flows cannot be copyrighted; implementation is 100% original.
- **Never the same app — always better:** do not clone one competitor. Synthesize the best moments into a different app with your own brand, words, colors, and theme: faster core loop, cleaner layout, fewer upsells/popups.
- **Map to the Essential 8 Primitives:** Rebuild the synthesized flow in your Expo project using `src/constants/theme.ts` tokens and `src/components/ui/` primitives (`Card`, `ListItem`, `ScreenHeader`, `Pill`, `Divider`, `EmptyState`, `IconCircle`, `Button`).
- **Result:** You ship an app that is noticeably faster, cleaner, and higher-polish than any of the 3 competitors.

### 5. The REA Lane (mandatory — full potential, not a fallback)
REA (`https://github.com/morluto/rea`) is BOTH: an MCP tool server (does the inspecting) and an agent skill (tells the agent how). `npx rea-agents setup` registers both — restart the agent after. No setup = no REA lane; say so instead of faking it.
**Setup: connect REA MCP to OpenCode (one-time per machine).**
1. Run `npx rea-agents setup` → at the agent list, press **Space** until a tick appears next to your agent (Enter alone saves `none` and registers nothing — the most common failure) → guided skill Yes → Apply → restart the agent session.
2. If the picker won't tick (saves `none`) or `rea mcp add --agent opencode` fails with `spawn npx ENOENT`, register manually: in the OpenCode config (`~/.config/opencode/opencode.json`) add under `mcp`:
```json
"rea": {
  "type": "local",
  "command": ["npx", "-y", "rea-agents@6.4.0", "--mcp"],
  "enabled": true
}
```
Pin the version you installed (check with `npx rea-agents --help` header).
3. Validate: config parses as JSON → `npx rea-agents mcp doctor` shows `healthy: true`, 170 tools → `rea list-adb-devices` shows the test phone → restart the session and call one REA tool (e.g. `list_adb_devices`) to confirm it's live in-session.
Run it at full potential on every benchmarked app — never just one part:
1. **Device lane (adb, no extra setup):** verify install, packages, processes, logs, UI dumps, screen captures, pull the APK/files off the device. This is the capture backbone of steps 1–2.
2. **APK lane (headless JADX + full JDK):** manifest declarations, classes, decompiled methods + references → exact state machine, quota/limit logic, edge cases.
3. **Resources lane (Apktool):** decoded manifest, string tables, locales — learn wording/intent patterns (never reuse the strings themselves).
4. **Applicable lanes per target:** network captures (HAR/SAZ → requests, payloads) when a flow talks to a server; SQLite snapshot (tables, columns) when local data matters; website lane for web-based flows; Flutter lane for Flutter-built apps.
5. **Notes, then close it:** plain-English notes only → rebuild from the notes with theme tokens + 8 primitives.
- **Hard rules (non-negotiable):** decompiled code, assets, images, strings are NEVER pasted into the repo (see `08` lesson 54). Flows aren't copyrightable — implementations are 100% original, own brand/words/colors, and better. Lawful use only: apps you installed / are authorized to examine.
- **Prompt pattern:**
```
Using REA at full potential on [app]: device lane (verify + capture + pull APK),
APK lane (state machine, limits, edge cases), resources lane (wording patterns),
plus network/SQLite lanes if applicable.
Return evidence + unknowns as plain-English notes. Nothing copied — I rebuild from the notes.
```

### 6. Screen-to-Screen Match Proof (mandatory — studying is not done)
Capturing screens is only half the job. For every benchmarked flow, write a match table before rebuilding:

| Their screen | Our screen | What transfers (structure only) | Deliberately skipped + reason |
|---|---|---|---|
| e.g. auth bottom sheet | e.g. guide sheet | handle + headline + pill CTA + terms line | help link (no help channel exists) |

Then rebuild and prove with SIDE-BY-SIDE screenshots (theirs vs ours) before calling any screen done. Work in rounds: generate → render → compare → refine, max 3 rounds per screen, then ship the best round.
**Adversarial self-review (every round, in writing):** the builder is blind to its own work — before shipping any screen, argue AGAINST it: list 3 specific ways it looks cheap next to the reference (not checklist items — visual judgments: crowded, timid, flat, generic). Fix each or justify in one line why it stays. Skipping this is how checklist-clean but ugly screens ship.
Random restyles with no mapped reference are not Benchmark & Beat — say what matches what, and show both pictures. No match table + no side-by-side = not done.
**Generated-code ban:** screenshot-to-code-style tools output web stacks (HTML/Tailwind/React — not React Native) and reuse the screenshot's real assets — both are unusable here. Never paste generated code or extracted logos/images into the repo (see `08` lesson 54). Rebuild from notes with tokens + primitives, always.
**Refinement never launders copying:** generating screens "the same as the original" and then restyling them is still a derivative work — a refine pass does not remove copyright. AI-laundering (copy → tweak → call it original) is banned (see `08` lesson 54). Clean-room (notes → independent rebuild) is the ONLY thing that keeps the repo clean.
**Approved outside inputs only:** procedural/corpus-licensed assets (e.g. DiceBear avatars for placeholders — never as the logo); open-archive photos only with credit and a plan to replace with your own; generated mascot art only from sources explicitly free for commercial use, and only when the project owns image-model access. Competitor assets, screenshots, and strings are reference-only, never committed.

### Prompt to Trigger This
```
Benchmark 3–4 competitor apps on the Play Store for [Feature/App Name].
Capture their flows 1-by-1 into separate folders under benchmarks/<app-name>/.
Write the screen-to-screen match table (§6), then synthesize the best-of-3 flow
into our app using expo-android-skill tokens and components.
```

---

## Idea → V1 Rules (Non-Negotiable)

1. **One job only**  
   Write one sentence: *"A user opens the app and successfully does X."*  
   Everything else is later.

2. **Maximum screens for V1**  
   - Onboarding: 2–3 screens max (or skip if value is obvious)  
   - Core flow: 1–3 screens  
   - Settings / profile: 1 simple screen  
   - Empty + loading + error states for every list  
   Total target: **5–8 screens**, not 20.

3. **Core loop first**  
   Build the path that delivers value in under 60–90 seconds.  
   No secondary features until that path works on a real phone.

4. **UI is constrained, not designed from zero**  
   Always start from `../design/09-ui-expensive.md` (theme + core components + preset).  
   Do not invent new visual systems while building V1.

5. **Definition of done for V1**  
   - Core action works end-to-end on real hardware  
   - Onboarding (if any) can be completed or skipped  
   - Empty / loading / error states exist  
   - Logs prove the flow  
   - Looks consistent (not necessarily perfect)

---

## Onboarding (Keep It Short)

Bad onboarding = users leave before they feel value.

### Rules
- 2–3 screens maximum for V1
- First screen = clear value (*"what you get"*), not features list
- Defer permissions until the moment they are needed
- Always allow Skip / Get Started early
- End onboarding by putting the user into the core action, not into an empty home

### Simple Structure
1. Value / promise  
2. One key benefit or personalization question (optional)  
3. CTA into the core loop

### Prompt Pattern
```
Build a 2–3 screen onboarding using only theme tokens and core components.
Show value first. Allow skip. End by navigating into the core action.
No long feature lists. No heavy animation.
```

---

## Customer Journey / Workflow (The Real UI)

UI is not screens. UI is the path the user walks.

For every app, write this before coding:

1. **Entry** (open app / after onboarding)
2. **Core action** (the one job)
3. **Success moment** (user feels value)
4. **Return path** (why they come back tomorrow)

If a screen does not serve one of these four, it does not belong in V1.

---

## Animation Rules (Feel, Not Decoration)

Animation is powerful only when it supports the flow. Random motion makes the app feel cheap or slow.

### When to Animate
| Situation | Decision |
|---|---|
| Tab switch, scroll, keyboard, frequent toggles | Platform default or none |
| Button press, list item select | Very short feedback (<150ms) |
| Sheet, modal, onboarding step, toast | Standard motion |
| Success / first-time delight | Small budget only |

### Hard Rules
- Prefer **Reanimated** + Gesture Handler for anything interactive
- Respect **reduced motion** (always)
- No animation longer than needed
- No animation that blocks the core action
- Press feedback on every primary button
- Avoid decorative loops, bouncing icons, or heavy page transitions in V1

### Prompt Pattern
```
Add motion only where it improves clarity or feedback.
Use Reanimated for interactive motion.
Keep it short, respect reduced motion, and do not delay the core action.
```

---

## Screenshot & Reference Apps (Safe Pattern)

Sharing a screenshot and saying *"build this"* is common and risky.

### Risks
- AI copies clutter, random spacing, or wrong hierarchy
- Breaks theme tokens and invents new colors
- Adds features that are not in V1 scope
- Looks like the screenshot on one phone size and breaks on others

### Safe Way to Use a Screenshot
Always say:
```
Use this screenshot as visual reference only.
Rebuild it using our theme tokens and existing core components from ../design/09-ui-expensive.md.
Match hierarchy and intent, not exact pixels or extra decorations.
Stay inside V1 scope. Do not add new features.
```

---

## Making the App Usable + Sticky (V1 Level)

You do not need growth hacks for V1. You need a clear reason to return.

### Minimum Sticky Ingredients
- Fast path to the core action (under 60–90 seconds)
- Clear success moment after the core action
- Sensible empty states that invite the next action
- One reason to come back (saved data, streak, reminder, unfinished task, daily value)
- No dead ends

### What to Skip in V1
- Complex gamification
- Heavy social features
- Perfect animation systems
- Multiple onboarding paths
- Pixel-perfect marketing polish

---

## Speed Workflow (Use This Order Every Time)

1. Write the one-sentence job + core loop  
2. Pick preset from `../design/09-ui-expensive.md`  
3. Create theme + 6–8 core components  
4. Benchmark 3–4 same-category apps into `benchmarks/` with the REA full lane (§5, mandatory) — skip only if the user explicitly says so — then synthesize best-of-3 into features + design  
5. Build only the screens required for the core loop + short onboarding  
6. Test on real phone with the USB + logging loop  
7. Fix only blockers  
8. Ship V1  
9. Only then improve look, animation, and extra screens

---

## The Build-Done Loop (Capture → Learn → Build → UI → Prove → Repeat)

One flow at a time, in a loop, until the app is done. Never two flows at once (one unit: view → code → `tsc` → verify → log).

1. **Capture** – install same-category apps; walk 1-by-1; 4 Core Moments each into `benchmarks/<flow>/`.
2. **Learn** – plain-English notes: steps, state machine, edge cases, trust touches. REA full lane (§5, mandatory): device + APK + resources always, network/SQLite/web/Flutter lanes as applicable.
3. **Build** – implement the flow's feature with 100% own code.
4. **UI** – dress it per `09`: tokens only, ink check in light + dark, one dominant CTA (≥56px), touch targets, pressed/loading states.
5. **Prove** – test on hardware per `06`: logs prove the flow, dump per step, screenshots keepers only, RESULT.md entry. Proof captured at every stage.
6. **Fix** – UI mistakes / wrong behaviors found → fix → re-verify → 3-line lesson to `08`.
7. **Repeat** – next flow. When every flow passes step 5 with proof, say **"app done"** + write the RESULT.md summary.

**Done checklist (all must hold):** core loop works end-to-end on hardware · onboarding completable/skippable · empty/loading/error states exist · logs prove every flow · look consistent in light + dark.

---

## After V1 (v2, v10, v30…)

The strict screen-count limits are for shipping the first version. After V1 ships, those limits relax. The quality system does **not** relax.

### Still Required at Any Version
- `../design/09-ui-expensive.md` strictly (theme tokens + core components + no hardcoded styles)
- Clear motion only when it helps (same animation rules)
- Real-device testing with the USB + logging loop
- Screenshot = reference only, rebuild with tokens/components
- Weak flows get the per-flow Benchmark & Beat (2–3 apps, one flow, best-of synthesis, rebuild only those screens)

### What Changes After V1
- Screen count can grow
- More journeys / features are allowed
- Onboarding can be improved or segmented
- Motion can be richer if it still respects reduced motion and does not hurt clarity

---

## Prompt Pack (Copy-Paste)

**Start V1 with Benchmark & Beat**
```
We are building V1 for [App Idea].
Install 3–4 same-category apps, walk them 1-by-1 into benchmarks/<app-name>/ folders.
Synthesize the best-of-3 flow into our app using ../design/09-ui-expensive.md + ../build/10-mvp-speed-and-feel.md.
Own code only, better design than the originals. Maximum 5–8 screens. Core loop first. No extra features.
```

**Start V1 (Direct)**
```
We are building V1 only.
One job: [sentence].
Use ../design/09-ui-expensive.md + ../build/10-mvp-speed-and-feel.md.
Maximum 5–8 screens. Core loop first. No extra features.
```

**After V1 / Later Versions**
```
We are past V1. Keep using ../design/09-ui-expensive.md strictly
(theme tokens + core components + no hardcoded styles).
V1 screen limits no longer apply. Still prefer clear motion
and real-device testing from the skill.
```

**Onboarding**
```
Build 2–3 onboarding screens. Value first. Skip allowed. End in core action.
Theme tokens + core components only.
```

---

## When to Update This Guide

After any project that stalled on UI or overbuilt before the core loop worked:
- Add the missing rule (generalized)
- Keep lessons short and process-focused

This file exists to make finishing V1 normal, not rare — and to keep quality high after V1.
