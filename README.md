<div align="center">

<img src="assets/skill-icon.svg" width="120" alt="expo-android-skill icon" />

# expo-android-skill

### Idea → "app done" → **live on Google Play** — on real hardware, with proof at every step.

### Plug the phone in. Say what you want. Ship faster than the competition — with evidence, not guesses.

**Working Method • scrcpy/adb Device Loop • Benchmark & Beat • Build-Done Loop • Play Launch Pipeline**

[![version](https://img.shields.io/badge/version-2.0.0-blue?style=flat-square)](https://github.com/lab1207/expo-android-skill/releases)
[![license](https://img.shields.io/badge/license-MIT-green?style=flat-square)](LICENSE)
[![verify](https://img.shields.io/github/actions/workflow/status/lab1207/expo-android-skill/verify.yml?label=verify&style=flat-square)](https://github.com/lab1207/expo-android-skill/actions)
[![platform](https://img.shields.io/badge/platform-Expo%20%7C%20React%20Native-000000?style=flat-square)](#what-is-this)
[![rea](https://img.shields.io/badge/REA-full--potential%20lane-orange?style=flat-square)](#clean-room-competitive-deconstruction-rea-pattern)
[![PRs](https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square)](CONTRIBUTING.md)

[Just Say This](#just-say-this) • [Starting Point](#find-your-starting-point) • [The Loop](#the-build-done-loop) • [The Method](#the-method--why-this-is-fast) • [Ship to Play](#ship-to-play-store-publish) • [Stay Current](#stay-up-to-date) • [Install](#quick-start) • [File Map](#file-map) • [Contributing](#contributing)

</div>

---

## Just Say This

You do **not** need to memorize or name individual files. Any of these activates the skill and the agent auto-routes (`SKILL.md`):

```text
Follow expo-android-skill
Use expo-android-skill
Skill was updated — use the latest expo-android-skill
I want to build [app idea]
How does [feature] work inside [app]?
Publish to Play   /   Release build   /   Build AAB
Use scrcpy   /   Mirror the phone
App icon   /   Store screenshots   /   Feature graphic
```

Saying "I want to build [X]" auto-runs Benchmark & Beat: the agent installs 3–4 same-category apps, walks them 1-by-1 into `benchmarks/` folders (REA full lane: device + APK + resources), synthesizes the best flow, then builds features + design with 100% own code.

---

## Find Your Starting Point

The skill is **not only for new apps** — it starts from the finish line no
matter where you are (`method/01-existing-app.md`):

| Where you are | Start at |
|---|---|
| **New app / idea only** | `SKILL.md` → `AI_PROMPT.md` → `setup/04-new-app-checklist.md` → `build/10-mvp-speed-and-feel.md` |
| **Already have an app — mid-build, stuck, or shipped** | `method/01-existing-app.md` (find your entry point → read-only audit → safe retrofit) |
| **Code exists, never proven on a phone** | `setup/01-phone-setup.md` → `dev-loop/16-scrcpy-and-device-control.md` → copy kit scripts |
| **Dev loop works, no session memory/docs** | `method/00-how-we-work.md` §2 + `kit/docs/` templates |
| **App works, quality/release unsure** | `build/17-shippable-audit-method.md` (35 UI states + production checks) |
| **Icons / splash / store graphics missing** | `build/18-brand-assets-and-store-graphics.md` |
| **Ready to ship / uploaded / rejected / tester gate** | `publish/` — start at `publish/README.md` |
| **Need tools/framework/policy to stay fresh** | `method/02-staying-up-to-date.md` |
| **Something broke** | `testing/07-troubleshooting.md` → `testing/08-mistakes.md` → `method/00` §6 |

The agent reads `SKILL.md` / `AI_PROMPT.md` and **auto-routes** by need. If you
already have an app, open with `method/01-existing-app.md` — it tells you which
guide to enter, what to audit first, and how to retrofit without rewriting
working code.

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
              ★ "app done" ★  →  publish/ (ship to Play)
```

---

## The Method — why this is fast

We already finished the race once; the skill is the memory of it — so a new
session **starts from the finish line, not from somewhere random**
(`method/00-how-we-work.md`):

- **Read before acting** — router → method → the app's START-HERE + newest
  Snapshot + question log.
- **Decide once, write it down** — docs are the memory; chat is not.
- **One flow at a time, proven on a real phone** — logs + dump + a screenshot
  you read back; the human watches in scrcpy, the agent inspects through the
  device helper (`kit/scripts/device.ps1`).
- **Research live, official, exact-version sources** — never Play rules or SDK
  behavior from memory; snapshot + checker scripts turn rules into a tripwire.
- **Mechanism before fix** — capture, classify, instrument, isolate, read the
  source/jar, smallest fix, re-run the same proof, write a 3-line lesson.
- **Close every session cleanly** — RESULT.md, Snapshot, question log,
  lessons, commit + push.
- **Docs templates included** — `kit/docs/` boots the whole memory system on
  day 0 (START-HERE, Snapshot, QUESTION-ANSWER-LOG, RESULT, YOU-TODO).
- **Mid-race entry** — `method/01-existing-app.md` adopts the skill into an
  app that already exists (audit → retrofit → continue; no rewrite).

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

Assets for the listing are driven by `build/18-brand-assets-and-store-graphics.md`
(script-rendered icon/splash/adaptive+themed layers, 1080×1920 designed
screenshots, 1024×500 feature graphic, OAuth logo, invite card — all verified
by metadata + reading the PNG back).

---

## Stay Up to Date

Everything external changes: Expo SDKs, Android target API deadlines, Play
policies/console paths, scrcpy, Gradle plugins — and better tools appear.
The skill stores **method, not facts from memory**, and is built to stay
fresh (`method/02-staying-up-to-date.md`):

- **Never trust a dated number** — every dated guide names the official source
  to re-check before acting; Play rules are enforced with a live checker
  (`kit/play/check-play-policies.mjs`, exit 1 = a page changed).
- **Versioned docs only** — Expo facts always come from the docs matching the
  app's own SDK (`docs.expo.dev/versions/vX.Y.Z/`); version-blind scripts use
  `npx expo install --check`, adb discovery by bundle→PATH→SDK, and no
  hard-coded version paths.
- **Framework upgrade ritual** — read the official upgrade guide → let tooling
  pick versions → prebuild-aware plugin checks → re-prove core flows on device
  → update docs/skill if a rule changed (never upgrade mid-release-freeze).
- **Tool replacement policy** — tools are replaceable edges behind stable
  interfaces (e.g. `device.ps1` action names, guide paths); evaluate a better
  tool on maintained/portable/scriptable/evidence/lock-in criteria, swap the
  script keeping the interface, record in `CHANGELOG.md`.
- **Dependencies & re-check triggers table** — Expo SDK, Play policy pages,
  target API, Google Sign-In/OAuth, Firebase/Crashlytics, scrcpy, Android
  SDK/JDK, Node, sharp, Play Console, REA (see `method/02` §2).
- **Self-verifying repo** — run `node scripts/verify-skill.mjs` (CI runs it on
  every push/PR): required files, JSON/JS validity, PowerShell ASCII + parse,
  routing paths exist, lesson numbering, no personal identifiers, VERSION ↔
  CHANGELOG.
- **Quarterly/monthly sweep** — update guides, troubleshooting rows, lessons,
  `CHANGELOG.md`, and the "last verified" table.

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
       (Then publish/11 → 15: release build, listing, audit, closed test → live.)
```

---

## Quick Start

**1. Get the skill**

```powershell
git clone https://github.com/lab1207/expo-android-skill
```

**2. Make it available to your agent** (any agent works — it is plain
markdown + scripts; no agent lock-in):

- **OpenCode:** link into the global skills folder so `/skill` lists it:
  - Windows: `mklink /J "%USERPROFILE%\.config\opencode\skills\expo-android-skill" "%USERPROFILE%\expo-android-skill"`
  - macOS/Linux: `ln -s ~/expo-android-skill ~/.config/opencode/skills/expo-android-skill`
- **Other agents (Claude, Codex, …):** add/copy the folder to the agent's
  skills directory (e.g. `~/.agents/skills/`) or attach the folder to the
  session.
- **No skills support?** Just tell the agent: *"Read
  `expo-android-skill/SKILL.md` and follow it."*

**3. Plug in the phone + install scrcpy once** (`winget install --id
Genymobile.scrcpy` — see `setup/01-phone-setup.md` §2b). The launcher opens the
scrcpy mirror window; if scrcpy is missing, screenshots still work via the app's
device helper (`kit/scripts/device.ps1`).

**4. Say:** `Follow expo-android-skill` — or `I want to build [X]`, or (if you
already have an app) `Follow expo-android-skill — my app already exists`.

> **Already have an app?** Open `method/01-existing-app.md` — it gives the
> entry point, a 10-minute read-only audit, a safe retrofit checklist and the
> mid-build/shipped-app rules. Nothing working gets rewritten.

---

## What is this?

A battle-tested production process kit and automation suite for taking Expo
Android apps from idea to live on Google Play — built on real hardware over
USB. It solves the bottlenecks that kill apps:
1. **The Working Method:** session memory docs, live-source research, a
   debugging protocol, decision defaults and a clean close ritual — so nothing
   is re-learned or lost between sessions.
2. **The Hardware Dev Loop:** scrcpy mirror + adb device helper, screenshot/log
   proof, automatic log filtering, clean rebuild rules, hardware crash
   diagnosis.
3. **The Blank-Canvas Problem:** never guess what to build — deconstruct 3–4
   real competitors (REA full lane), synthesize the best flow, rebuild it
   better with your own code.
4. **The Launch Pipeline:** script-rendered brand/store assets, pre-ship UI +
   production audit, release signing/AAB/SHA-1, Play Console declarations,
   security audit, live policy check, and the closed-test → production gate.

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
- **adb** (bundled with scrcpy, or Android platform-tools) + one physical device over USB
- **scrcpy** for the mirror window (`winget install --id Genymobile.scrcpy`) — optional; screenshots work without it
- **An Expo app** (`app.json` with slug + android package), dev build installed (`run:android` at least once)
- **REA** (`npx rea-agents setup`) for the mandatory §5 lane; headless JADX + full JDK only for APK decompile (device + resources lanes need nothing extra)
- **For publishing:** JDK (keytool), a Google Play developer account, and — if the app has sign-in or crash reporting — Google Cloud OAuth clients + a Firebase project

---

## File Map

| File | Job |
|---|---|
| `SKILL.md` | Skill entry point, triggers, and auto-routing table |
| `AI_PROMPT.md` | Full bootstrap instructions for a new AI session |
| `method/` | How we think & work: `00-how-we-work.md` (session loop, memory docs, research playbook, debugging, decision defaults, calendar, anti-patterns), `01-existing-app.md` (already building / mid-build / shipped), `02-staying-up-to-date.md` (freshness, upgrades, tool replacement) |
| `setup/` | First contact: `01-phone-setup.md` (USB + scrcpy), `04-new-app-checklist.md` |
| `dev-loop/` | Daily USB rhythm: `02-daily-loop.md`, `03-rebuild-rules.md`, `05-logging-rule.md`, `16-scrcpy-and-device-control.md` |
| `testing/` | Hardware proof + fixes: `06-agent-testing.md`, `07-troubleshooting.md`, `08-mistakes.md` (lessons 1–118, sections A–E, H–L) |
| `build/` | Idea → "app done": `10-mvp-speed-and-feel.md`, `17-shippable-audit-method.md` (35 states + production checks), `18-brand-assets-and-store-graphics.md` (icon/splash/screenshots/feature graphic/logos) |
| `publish/` | "App done" → live on Play: `11-release-build-and-signing.md`, `12-play-store-publishing.md`, `13-play-policy-and-privacy.md`, `14-release-security-audit.md`, `15-closed-test-tester-playbook.md` |
| `design-inputs.md` | Outside design tools: roles + limits (loop method, audit method, docs diagrams, avatars, mascots, programmatic assets) |
| `CHANGELOG.md` | Version history (Keep-a-Changelog style) |
| `VERSION` | Current semver `X.Y.Z` (matches the newest `CHANGELOG` release) |
| `CONTRIBUTING.md` | Contribution rules, lesson format, verification, release process |
| `LICENSE` | MIT |
| `kit/` | Reusable scripts: launcher (opens scrcpy), live log watcher, logger templates |
| `kit/scripts/` | `start-app.ps1`, `watch-logs.ps1`, `device.ps1` (status/shot/dump/tap/swipe/log/mirror/launch/install) |
| `kit/play/` | Play launch templates: live policy checker (`check-play-policies.mjs`), release-hardening plugin |
| `kit/docs/` | Doc templates: START-HERE, Snapshot, QUESTION-ANSWER-LOG, RESULT, YOU-TODO |
| `scripts/verify-skill.mjs` | Zero-dependency self-check (run locally + in CI) |
| `.github/` | CI verify workflow, issue templates (lesson / outdated guide), PR template |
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
9. **Evidence or it didn't happen:** a screen counts as verified only after a captured screenshot is read back; never fake ticks or build results.
10. **No app names, secrets or personal data in this repo:** generalized lessons only.

---

## Contributing

PRs and issues are welcome — a new mistake lesson is the most valuable
contribution and takes 2 minutes (`CONTRIBUTING.md`):

- **Add a lesson:** 3 lines in `testing/08-mistakes.md` (+ a row in
  `testing/07-troubleshooting.md` if searchable) + a `CHANGELOG.md` line.
  Continue the numbering; never renumber old lessons.
- **Report an outdated guide/tool:** use the issue template — include the new
  official wording/link + date checked. See `method/02-staying-up-to-date.md`.
- **Improve a guide/kit:** keep the interface stable, keep `.ps1` ASCII,
  update the router + changelog.
- **Verify before pushing:** `node scripts/verify-skill.mjs` (also runs in CI
  on every push/PR).

## Versioning & Releases

- Semver in `VERSION` + `CHANGELOG.md`: MAJOR = route/kit-interface change,
  MINOR = new guide/lesson/template/feature, PATCH = wording fixes.
- Every release is tagged `vX.Y.Z` with GitHub Release notes generated from
  the `CHANGELOG.md` section.
- **Current:** `2.0.0` — working method, scrcpy device loop, existing-app
  path, stay-up-to-date system, brand/store asset pipeline, 100 lessons,
  Play launch guides, kit templates, self-check + CI.

## License

MIT — see `LICENSE`.
