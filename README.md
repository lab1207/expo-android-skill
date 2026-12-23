<div align="center">

<img src="assets/logo.png" alt="expo-android-skill logo" width="420">

# expo-android-skill

**Write the app with your coding agent. Prove every flow on a real phone. Ship it to Google Play.**

Tell your coding agent to follow `expo-android-skill`. It benchmarks real
competitor apps, builds one flow at a time, proves each one on a physical
Android phone through scrcpy + adb, renders the icon and store graphics by
script, audits security, and walks the release through signing, Play
declarations and the closed-test gate — carrying the full method from the
first line of code to live on Google Play.

[![GitHub tag](https://img.shields.io/github/v/tag/lab1207/expo-android-skill?style=flat-square&color=5c4ee5&logo=github)](https://github.com/lab1207/expo-android-skill/releases)
[![verify](https://img.shields.io/github/actions/workflow/status/lab1207/expo-android-skill/verify.yml?style=flat-square&label=verify)](https://github.com/lab1207/expo-android-skill/actions)
[![MIT license](https://img.shields.io/badge/license-MIT-f4c430?style=flat-square)](LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/lab1207/expo-android-skill?style=flat-square&logo=github)](https://github.com/lab1207/expo-android-skill/stargazers)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-34D399?style=flat-square)](CONTRIBUTING.md)

<a href="#get-started"><img alt="Get started" src="https://img.shields.io/badge/Get%20started-4493F8?style=for-the-badge" height="40"></a> <a href="#the-method--why-this-is-fast"><img alt="Read the method" src="https://img.shields.io/badge/Read%20the%20method-5C4EE5?style=for-the-badge" height="40"></a> <a href="https://github.com/lab1207/expo-android-skill/releases"><img alt="Latest release" src="https://img.shields.io/badge/Latest%20release-111827?style=for-the-badge" height="40"></a>

<br />

<img src="assets/hero.png" alt="Your coding agent builds a flow, the skill proves it on a real Android phone through scrcpy and device.ps1, and the pipeline moves from method to build, prove and publish to Google Play." width="1000" />

<sub>The agent writes code and proves every flow on the phone — the skill carries the method, the assets and the Play launch path.</sub>

</div>

## What this skill does

Most app projects fail for process reasons, not code reasons: no proof on real
hardware, no memory between sessions, guessed store rules, lost keys, a
release that crashes only when Play signs it. `expo-android-skill` is a
battle-tested process kit + automation suite for Expo Android apps that fixes
all of that — and it is not only for new apps.

- **First-time builders** start with Benchmark & Beat, a locked V1 scope, a
  hardware proof loop, script-rendered assets, and the complete Play launch
  pipeline.
- **Existing / mid-build apps** get an entry-point table, a 10-minute read-only
  audit, a safe retrofit checklist and a gap plan — no rewrite of working code.
- **Anyone hitting a tool/framework/policy change** gets the freshness system:
  live sources, re-check triggers, upgrade rituals and a self-verifying repo.

## Get started

**1. Get the skill**

```bash
git clone https://github.com/lab1207/expo-android-skill
```

**2. Make it available to your agent** (any agent works — the skill is plain
markdown + scripts; no agent lock-in):

- **OpenCode** — link it into the global skills folder so `/skill` lists it:
  - Windows: `mklink /J "%USERPROFILE%\.config\opencode\skills\expo-android-skill" "%USERPROFILE%\expo-android-skill"`
  - macOS/Linux: `ln -s ~/expo-android-skill ~/.config/opencode/skills/expo-android-skill`
- **Other agents (Claude, Codex, …)** — copy/link the folder into the agent's
  skills directory (e.g. `~/.agents/skills/`) or attach the folder to the
  session.
- **No skills support?** Say: *"Read `expo-android-skill/SKILL.md` and follow it."*

**3. Prepare the phone once** — USB debugging on, install scrcpy
(`winget install --id Genymobile.scrcpy`; see `setup/01-phone-setup.md`).

**4. Say one of these:**

```text
Follow expo-android-skill
I want to build [app idea]
Follow expo-android-skill — my app already exists
Publish to Play
```

The skill auto-routes (`SKILL.md`): new app → `setup/04-new-app-checklist.md` +
`build/10-mvp-speed-and-feel.md`; existing/mid-build app →
`method/01-existing-app.md`; device mirror + helper →
`dev-loop/16-scrcpy-and-device-control.md`; Play launch → `publish/README.md`.

## Find your starting point

| Where you are | Start at |
|---|---|
| **New app / idea only** | `setup/04-new-app-checklist.md` → `build/10-mvp-speed-and-feel.md` |
| **Already have an app — mid-build, stuck, or shipped** | `method/01-existing-app.md` (entry point → audit → retrofit, no rewrite) |
| **Code exists, never proven on a phone** | `setup/01-phone-setup.md` → `dev-loop/16-scrcpy-and-device-control.md` → copy kit scripts |
| **Dev loop works, no session memory/docs** | `method/00-how-we-work.md` §2 + `kit/docs/` templates |
| **App works, quality/release unsure** | `build/17-shippable-audit-method.md` (35 UI states + production checks) |
| **Icons / splash / store graphics missing** | `build/18-brand-assets-and-store-graphics.md` |
| **Ready to ship / uploaded / rejected / tester gate** | `publish/README.md` (`publish/11` → `15`) |
| **Tools/framework/policy may be outdated** | `method/02-staying-up-to-date.md` |
| **Something broke** | `testing/07-troubleshooting.md` → `testing/08-mistakes.md` → `method/00` §6 |

## What it covers

| Stage | Guides | What you get |
|---|---|---|
| **Method** | `method/00-how-we-work.md` | Session loop, memory docs, research playbook, debugging protocol, decision defaults, calendar strategy, anti-patterns |
| **Existing app** | `method/01-existing-app.md` | Entry-point table, read-only audit, safe retrofit checklist, mid-build and shipped-app update rules |
| **Freshness** | `method/02-staying-up-to-date.md` | External dependency re-check table, Expo SDK upgrade ritual, tool-replacement policy, update ritual |
| **Device loop** | `dev-loop/02`, `03`, `05`, `16`, `testing/06` | One-click launcher, scrcpy mirror, `device.ps1` (status/shot/dump/tap/swipe/log/mirror/install), rebuild rules, logging contract, agent hardware testing |
| **Build** | `build/10`, `17`, `18` | Benchmark & Beat + REA lane, V1 scope, Build-Done Loop, 35 UI states + production audit, script-rendered icon/splash/screenshots/feature graphic/logos |
| **Publish** | `publish/11`–`15` | Release keystore + AAB + R8 + Crashlytics symbols, SHA-1 / Play App Signing registry, listing/ASO + every declaration, live policy checker, security audit, Google Group + closed-test 12/14-day gate |

## How it works

```text
"I want to build [X]" / "my app already exists"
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

See it live: the skill was extracted from an app built and shipped with this
exact loop — every failure, root cause and fix is in `testing/08-mistakes.md`
(100 lessons) and `testing/07-troubleshooting.md`, generalized and reusable.

## The Method — why this is fast

We already finished the race once; the skill is the memory of it — so a new
session **starts from the finish line, not from somewhere random**
(`method/00-how-we-work.md`):

- **Read before acting** — router → method → the app's START-HERE + newest
  Snapshot + question log.
- **Decide once, write it down** — docs are the memory; chat is not.
- **One flow at a time, proven on a real phone** — logs + dump + a screenshot
  you read back; the human watches in scrcpy, the agent inspects through
  `kit/scripts/device.ps1`.
- **Research live, official, exact-version sources** — never Play rules or SDK
  behavior from memory; snapshot + checker scripts turn rules into a tripwire.
- **Mechanism before fix** — capture, classify, instrument, isolate, read the
  source/jar, smallest fix, re-run the same proof, write a 3-line lesson.
- **Close every session cleanly** — RESULT.md, Snapshot, question log,
  lessons, commit + push.
- **Docs templates included** — `kit/docs/` boots the whole memory system on
  day 0 (START-HERE, Snapshot, QUESTION-ANSWER-LOG, RESULT, YOU-TODO).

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

## Stay up to date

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
- **Self-verifying repo** — `node scripts/verify-skill.mjs` (and CI on every
  push/PR) checks required files, JSON/JS syntax, PowerShell ASCII + parse,
  routing paths exist, lesson numbering, no personal identifiers, VERSION ↔
  CHANGELOG.
- **Dependencies & re-check triggers table** — Expo SDK, Play policy pages,
  target API, Google Sign-In/OAuth, Firebase/Crashlytics, scrcpy, Android
  SDK/JDK, Node, sharp, Play Console, REA (`method/02-staying-up-to-date.md` §2).

## Also in the box

- **Useful tools on the phone.** `kit/scripts/device.ps1` — one wrapper for
  `status`, `shot`, `dump`, `tap`, `swipe`, `log`, `clear-log`, `mirror`,
  `launch`, `install`, `uninstall`; auto-detects adb (scrcpy bundle → PATH →
  SDK) and reads the package from `app.json`. `start-app.ps1` launches Metro +
  app and opens scrcpy; `watch-logs.ps1` follows the app's logs.
- **Memory doc templates.** `kit/docs/` — START-HERE, Snapshot,
  QUESTION-ANSWER-LOG, RESULT, YOU-TODO; copy into `docs/` on day 0.
- **Play policy checker.** `kit/play/check-play-policies.mjs` — fetches the
  official Play policy pages live, fingerprints them in
  `docs/play-policy-snapshot.json`, exits 1 if anything changed.
- **Release hardening template.** `kit/play/with-release-hardening.js` —
  release-only manifest overlay (`allowBackup=false`,
  `usesCleartextTraffic=false`) + ProGuard keep rules, idempotent and
  unit-testable.
- **Self-check.** `scripts/verify-skill.mjs` — zero-dependency repo verifier
  that CI runs on every push/PR.
- **Templates for contributors.** `.github/ISSUE_TEMPLATE/` (add a lesson /
  report an outdated guide) and `PULL_REQUEST_TEMPLATE.md`.

## Questions

**Do I need a Play developer account to use the skill?** No — the method, build
loop, device proof, audit and assets work for sideloaded apps too. You need the
Play account ($25) only for `publish/`.

**I already built my app halfway. Do I start over?** No. Open
`method/01-existing-app.md`: find your entry point, run the read-only audit,
follow the retrofit checklist and the gap plan. Working code is not rewritten.

**Is it tied to one AI agent?** No. Everything is plain markdown + scripts; it
works in OpenCode, Claude, Codex, or any agent that can read files and run
commands.

**Do I need scrcpy?** Recommended for the human mirror window; screenshots and
the agent's device helper work with adb alone (bundled with scrcpy or Android
platform-tools).

**What if Expo/Play/scrcpy changes after I install the skill?** Every dated
fact names its live source; `method/02-staying-up-to-date.md` has the upgrade
ritual and the `CHANGELOG.md` / releases track changes. Run
`node scripts/verify-skill.mjs` after pulling.

**Does it send my data anywhere?** No. There is no server, no telemetry, no
account. Scripts talk only to your phone over USB and, for the optional policy
checker, to Google's public help pages.

## Documentation

- **Start here:** [SKILL.md](SKILL.md) · [AI_PROMPT.md](AI_PROMPT.md) · [method/00-how-we-work.md](method/00-how-we-work.md)
- **Already have an app:** [method/01-existing-app.md](method/01-existing-app.md)
- **Stay current:** [method/02-staying-up-to-date.md](method/02-staying-up-to-date.md)
- **Device loop:** [dev-loop/16-scrcpy-and-device-control.md](dev-loop/16-scrcpy-and-device-control.md) · [testing/06-agent-testing.md](testing/06-agent-testing.md)
- **Build & audit:** [build/10-mvp-speed-and-feel.md](build/10-mvp-speed-and-feel.md) · [build/17-shippable-audit-method.md](build/17-shippable-audit-method.md) · [build/18-brand-assets-and-store-graphics.md](build/18-brand-assets-and-store-graphics.md)
- **Play launch:** [publish/README.md](publish/README.md) · [publish/11-release-build-and-signing.md](publish/11-release-build-and-signing.md) · [publish/12-play-store-publishing.md](publish/12-play-store-publishing.md) · [publish/13-play-policy-and-privacy.md](publish/13-play-policy-and-privacy.md) · [publish/14-release-security-audit.md](publish/14-release-security-audit.md) · [publish/15-closed-test-tester-playbook.md](publish/15-closed-test-tester-playbook.md)
- **Troubleshooting:** [testing/07-troubleshooting.md](testing/07-troubleshooting.md) · [testing/08-mistakes.md](testing/08-mistakes.md)
- **Design inputs:** [design-inputs.md](design-inputs.md)

### File map

| File | Job |
|---|---|
| `SKILL.md` | Skill entry point, triggers, and auto-routing table |
| `AI_PROMPT.md` | Full bootstrap instructions for a new AI session |
| `method/` | `00-how-we-work.md`, `01-existing-app.md`, `02-staying-up-to-date.md` |
| `setup/` | `01-phone-setup.md` (USB + scrcpy), `04-new-app-checklist.md` |
| `dev-loop/` | `02-daily-loop.md`, `03-rebuild-rules.md`, `05-logging-rule.md`, `16-scrcpy-and-device-control.md` |
| `testing/` | `06-agent-testing.md`, `07-troubleshooting.md`, `08-mistakes.md` |
| `build/` | `10-mvp-speed-and-feel.md`, `17-shippable-audit-method.md`, `18-brand-assets-and-store-graphics.md` |
| `publish/` | `11-release-build-and-signing.md`, `12-play-store-publishing.md`, `13-play-policy-and-privacy.md`, `14-release-security-audit.md`, `15-closed-test-tester-playbook.md` |
| `design-inputs.md` | Outside design tools: roles + limits |
| `CHANGELOG.md` / `VERSION` | Release history + current semver |
| `CONTRIBUTING.md` / `LICENSE` | Contribution rules + MIT |
| `kit/` | `scripts/` (launcher, log watcher, device.ps1), `play/` (policy checker, hardening plugin), `docs/` (doc templates), logger + snippets |
| `scripts/` | `verify-skill.mjs` self-check, `generate-brand-assets.mjs` brand/asset generator |
| `.github/` | CI verify workflow, issue templates, PR template |
| `assets/` | Logo, icon, hero, social preview |

## Non-negotiable rules

1. **Versioned Expo docs only:** read exact version docs (`https://docs.expo.dev/versions/vX.Y.Z/`) matching the project's SDK.
2. **Agent never runs native rebuilds:** the user runs `npx expo run:android` in their own shell; the agent handles JS, config and script logic.
3. **Never hand-start Metro:** launch via kit scripts (`kit/scripts/start-app.ps1` or `.bat`).
4. **Never hand-pin `expo-*` versions:** use `npx expo install` to keep SDK compatibility intact.
5. **If it isn't logged `[AppName]`, you're testing blind:** log all user actions, state transitions and API errors.
6. **Never continue on silent failure:** fail fast with visible user feedback.
7. **Universal across apps:** keep process generic; app-specific stories stay in that app's Snapshot.md / PROGRESS.md.
8. **Before ANY Play decision, check the live rules:** run the live policy checker (`publish/13`, `kit/play/check-play-policies.mjs`).
9. **Evidence or it didn't happen:** a screen counts as verified only after a captured screenshot is read back; never fake ticks or build results.
10. **No app names, secrets or personal data in this repo:** generalized lessons only.

## Community & Contributing

We'd love your help! A new **mistake lesson** is the most valuable
contribution and takes two minutes — see [CONTRIBUTING.md](CONTRIBUTING.md):

- **Add a lesson:** 3 lines in `testing/08-mistakes.md` (+ a row in
  `testing/07-troubleshooting.md` if searchable) + a `CHANGELOG.md` line.
- **Report an outdated guide/tool:** open an issue with the new official
  wording/link + date checked (template included).
- **Improve a guide or the kit:** keep interfaces stable, `.ps1` pure ASCII,
  update the router + changelog; run `node scripts/verify-skill.mjs` before
  pushing.
- **Release process:** semver in `VERSION` + `CHANGELOG.md`; releases tagged
  `vX.Y.Z` with GitHub Release notes.

<a href="https://www.star-history.com/?repos=lab1207%2Fexpo-android-skill&amp;type=date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=lab1207/expo-android-skill&amp;type=date&amp;theme=dark&amp;legend=top-left" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=lab1207/expo-android-skill&amp;type=date" />
    <img alt="expo-android-skill GitHub star history" src="https://api.star-history.com/chart?repos=lab1207/expo-android-skill&amp;type=date" />
  </picture>
</a>

## Disclaimer

See [DISCLAIMER.md](DISCLAIMER.md). The skill is a process guide and script
collection provided as-is, without warranty; app-store approval, third-party
tools (Expo, scrcpy, adb, REA, Google Play, Firebase, Google Cloud) and their
terms, licenses and policies remain their owners'. Always obey the law and the
terms of any software or service you analyze or publish to.

## License

[MIT](LICENSE)

Third-party tools referenced by the skill (Expo, React Native, scrcpy, adb,
REA, Node.js, sharp, Google Play, Firebase, Google Cloud) keep their own
licenses and terms. No third-party assets or text are bundled here — brand
assets in `assets/` are generated by `scripts/generate-brand-assets.mjs`.
