---
name: expo-android-skill
description: Reusable process skill for any Expo Android app over USB — from idea to live on Google Play. Covers the working method (research, decisions, debugging, session memory), phone setup, scrcpy/adb device loop, logging, agent testing, troubleshooting, Benchmark & Beat idea-to-V1 speed, pre-ship UI/production audit, brand assets (icon/splash/store graphics), release signing/AAB/SHA-1, Play Console publishing, security audit and the closed-test gate. Activate when the user mentions this skill by name, Expo Android, USB device testing, scrcpy, app icon/store screenshots, MVP scope, onboarding, competitor benchmarking, Play Store publishing, or hardware debug. Prefer self-routing to the matching guide below instead of asking the user which file to open.
---

# SKILL.md — This folder IS a skill (living)

> Activate on: "follow expo-android-skill", "use the skill", "follow the skill", Expo Android + USB, UI looks AI/cheap, stuck on V1, onboarding, motion, screenshot rebuild, white screen, logs, rebuild issues, benchmark competitor apps.
> After activation, route yourself to the right file. Do not force the user to name files.

## Short triggers (user can say only this)

Any of these means: load this skill and self-route.

- `Follow expo-android-skill`
- `Use expo-android-skill`
- `Follow the skill` / `Use the skill` (when this folder is the active skill)
- `Skill was updated — use the latest expo-android-skill`
- `Benchmark competitor apps for [app idea]`
- `I want to build [app idea]` / `I wanted to build this app` (= auto-run Benchmark & Beat: install 3–4 same-category apps, walk 1-by-1, synthesize, then build)
- `Publish to Play` / `Ship to Play Store` / `Release build` / `Build AAB` (= auto-route to `publish/`: signing, SHA-1, listing, declarations, closed test, review, production)
- `Use scrcpy` / `Mirror the phone` / `Device loop` (= auto-route to `dev-loop/16-scrcpy-and-device-control.md`)
- `How do we work` / `How to build fast` / `Start from scratch` (= read `method/00-how-we-work.md` first)
- `I already have an app` / `I'm mid-build` / `my app is partially built` (= `method/01-existing-app.md` — audit, retrofit, continue; no rewrite)
- `Are the tools/framework updated?` / `stay up to date` / `new Expo SDK` (= `method/02-staying-up-to-date.md`)
- `App icon` / `Splash` / `Store screenshots` / `Feature graphic` / `OAuth logo` (= `build/18-brand-assets-and-store-graphics.md`)

If the user only says the name, read `AI_PROMPT.md` first, then route by need.

## Auto-routing (AI must choose the file)

| User need / symptom | Open first |
|---------------------|------------|
| New app / equip project | `AI_PROMPT.md` → `setup/04-new-app-checklist.md` |
| **How we work** (thinking, research, decisions, debugging, session loop, memory docs) | `method/00-how-we-work.md` (read first) |
| **Already have an app** (mid-build, stuck, shipped, existing project) | `method/01-existing-app.md` (find entry point → audit → retrofit) |
| **Staying up to date** (tool/framework/policy changes, updates, skill maintenance) | `method/02-staying-up-to-date.md` |
| scrcpy mirror, device helper, screenshots, taps, share-intent device tests | `dev-loop/16-scrcpy-and-device-control.md` |
| App icon, splash, adaptive/themed icon, store screenshots, feature graphic, OAuth logo, invite card | `build/18-brand-assets-and-store-graphics.md` (specs also `publish/12`) |
| Pre-ship audit: 35 UI states + production checks + release gate | `build/17-shippable-audit-method.md` |
| Daily plug phone + test | `dev-loop/02-daily-loop.md` |
| Rebuild / white screen / stale bundle | `dev-loop/03-rebuild-rules.md` + `testing/07-troubleshooting.md` |
| Logging missing / blind testing | `dev-loop/05-logging-rule.md` |
| How to test on hardware | `testing/06-agent-testing.md` |
| Something broken (symptom) | `testing/07-troubleshooting.md` → `testing/08-mistakes.md` |
| UI looks cheap / AI-generated (past lesson) | `build/10-mvp-speed-and-feel.md` §6 (adversarial self-review) + `build/18-brand-assets-and-store-graphics.md` §7 (tokens/UI rules) + `design-inputs.md` |
| Benchmark 3–4 competitor apps / deconstruct competitor flow / "I want to build [X]" / improve one flow in an existing app | `build/10-mvp-speed-and-feel.md` |
| How does [feature] work inside [app]? | `build/10-mvp-speed-and-feel.md` (§5 REA full lane: device + APK + resources + captures, mandatory) |
| Build loop / per-stage proof / when is the app done | `build/10-mvp-speed-and-feel.md` (Build-Done Loop) |
| Outside design tools (roles + limits) | `design-inputs.md` |
| Too many screens / never finish V1 / onboarding / motion / screenshot "build this" | `build/10-mvp-speed-and-feel.md` |
| Past V1, still want quality | `build/10` (After V1 section) |
| Skill updated | Re-read `CHANGELOG.md` + changed guides; apply latest rules |
| Publishing / release / Play Store | `publish/README.md` → route below |
| Release build, signing, AAB, R8, Crashlytics symbols | `publish/11-release-build-and-signing.md` |
| Google Sign-In error 10, Play SHA-1 / App Signing, OAuth consent | `publish/11-release-build-and-signing.md` §7 |
| Store listing copy / assets / ASO / declarations / review / production | `publish/12-play-store-publishing.md` |
| Play rules changed? pricing? privacy policy? website/support inbox? | `publish/13-play-policy-and-privacy.md` |
| Before first upload: security audit, secrets, manifest, deps | `publish/14-release-security-audit.md` |
| 12 testers / 14 days, Google Group, invite, opt-in vs store link, apply for production | `publish/15-closed-test-tester-playbook.md` |
| "App done" → what is next | `publish/README.md` (ship phase starts) |

Do not ask "which file?" if the table already answers.

## How to use

1. On activate → read `method/00-how-we-work.md`, then `AI_PROMPT.md` (full process) unless the user is clearly on one symptom only.
2. **If the app already exists** (mid-build, partially built, shipped) → read `method/01-existing-app.md` first: find the entry point, run the read-only audit, follow the retrofit checklist — do not rewrite working code.
3. New app → equip via `setup/04` (copy `kit/` scripts + `kit/docs/` templates), benchmark 3–4 apps via `build/10`, V1 scope via `build/10`.
4. Build & prove on device: daily loop `dev-loop/02`, scrcpy + `device.ps1` `dev-loop/16`, testing `testing/06`.
5. Stuck → `testing/07` then `testing/08`.
6. Before calling a build shippable → `build/17-shippable-audit-method.md` (35 states + production checks).
7. Assets (icon/splash/store graphics) → `build/18-brand-assets-and-store-graphics.md`.
8. After "app done" → publish phase: `publish/11` → `12` → `13` → `14` → `15`.
9. Something outdated / tool or framework changed → `method/02-staying-up-to-date.md`.
10. After fix → add a short lesson to `testing/08` (and update guides if the rule changed).

## Updates ("skill has updates")

When the user says the skill was updated or to use the latest:

1. Re-read `CHANGELOG.md` (Unreleased / latest entries).
2. Re-read any guides mentioned there (`build/10`, etc.).
3. Prefer new rules over memory from older chats.
4. Confirm briefly: which guides changed, then continue with latest behavior.

Pulling/cloning the repo is the user's job. Once files on disk are new, "use updated skill" means re-read those files.

## How to add a lesson (2 min)

Add to `testing/08-mistakes.md` in the right section (A setup / B Metro / C version-native / D testing / E process / H release+Play / I tester community / J app engineering / K device control / L visual assets):

```
N. **Title (when).** What happened, generalized (no app names).
   Cost: what it wasted. Rule: the check that prevents it next time.
```

Then:

- Symptom → fix → also add a row to `testing/07-troubleshooting.md`.
- Flow/MVP rule change → update `dev-loop/02`/`dev-loop/03`/`setup/04`/`build/10`.
- Keep each lesson 3 lines max. Generalize: mechanism + rule, not app story.

## When to add

- Silent failure → always.
- Works on PC, fails on phone → always.
- ROM/OEM-specific → always (device + Android version).
- Failed user rebuild → always.
- Flaky hardware → after 2nd sighting.
- UI still looks AI/cheap → always (testing/08-F).
- V1 stalled on extra screens / over-animation / screenshot copy → always (build/10 or testing/08-G).

## Review (per app, 5 min)

- After ship: re-read testing/08 + build/10, delete dupes, promote repeated pain into guides.
- Never delete a lesson because "fixed in SDK" — mark `retired (SDK X)` with date.
- Bump `CHANGELOG.md`. Keep skill generic — app stories stay in that app's `Snapshot.md` / `PROGRESS.md`.

## What NOT to put here

- App features, screens, product decisions.
- **HARD RULE — no names, no promotion.** No project/app names in files or commit messages. Write "the app", never the real name.
- Secrets, keystores, phone numbers, device serials.
- Raw logs/screenshots (gitignored in that app's `testing/` or `benchmarks/`).
