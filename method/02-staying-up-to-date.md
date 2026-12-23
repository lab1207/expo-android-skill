# 02 — Staying Up to Date (tools, framework, Play rules)

Everything here changes: Expo ships SDKs, Android raises target API deadlines,
Play rewrites policy pages and console paths, scrcpy and Gradle plugins
release, and new tools appear that may be better than ours.

The skill survives this because it stores **method, not facts copied from
memory** — and every dated fact says where to re-check it. This guide is the
maintenance system for a living skill.

---

## 1. The three freshness layers

| Layer | What it is | How it stays current |
|---|---|---|
| **Durable method** | `method/`, `build/10`, `testing/06`, the working rules | Changes only when a better proven practice exists; versioned in `CHANGELOG.md` |
| **Dated specifics** | Play limits/gates, console paths, asset specs, SDK behaviors, API names | Each guide says "checked <date> — re-check at <source>"; live checker script; see §2 table |
| **Version-blind code** | `kit/scripts/*`, templates | Never hard-code versions/paths when avoidable: `npx expo install --check`, adb discovery via globs/PATH, versioned docs URL uses the app's own SDK version, placeholders `<package>` |

**Rule of the skill:** if a number or UI path can change without warning, the
guide must name the official source and the agent must check it before acting.
That is already enforced for Play policies (`kit/play/check-play-policies.mjs`,
"never copy Play rules from memory").

---

## 2. External dependencies & where to re-check them

Run this review **monthly**, **before any launch**, and **whenever something
breaks after an update**. Update the "last verified" date when you do.

| Dependency | Used for | Official source to re-check | Trigger to re-check |
|---|---|---|---|
| Expo SDK + versioned docs | every API/config/plugin fact | `https://docs.expo.dev/versions/vX.Y.Z/` (matching the app's `package.json`) + Expo changelog/upgrade guide | new SDK release, before adding a native module, any API mismatch |
| Expo `expo install --check` | package↔SDK compatibility | local `npx expo install --check`; Expo docs | every rebuild (already a rule in `dev-loop/03`) |
| Google Play policy / help pages | listing rules, metadata, data safety, pricing, permissions, app size, testing gate | `support.google.com/googleplay/android-developer/answer/<id>` via `kit/play/check-play-policies.mjs` (exit 1 = changed) | **before every Play decision**; monthly; before every release |
| Target API requirement | `targetSdkVersion` floor | Play target API policy page (tracked in the checker) | every August deadline season + before Play upload |
| Play App Signing / Play Console UI paths | SHA-1 registry, test tracks, submission activity | Play Console Help + live console screens (paths change; sections collapse) | before every release/upload session |
| Google Identity / OAuth clients | sign-in clients, consent branding, error 10 | Google Cloud / Google Auth Platform docs (live) | when sign-in breaks or a client changes |
| Firebase / Crashlytics Gradle plugin | symbol upload, R8 | Firebase docs + the actual installed plugin jar (`javap`) when a build error is internal | when a build fails or Crashlytics is empty |
| scrcpy (+ bundled adb) | device mirror / device loop | `https://github.com/Genymobile/scrcpy/releases` + `scrcpy --version` | new release / flag change / Windows update |
| Android SDK, build-tools, JDK | local Gradle builds | `sdkmanager --list` / Gradle/AGP docs | build errors, toolchain upgrades, new machine |
| Node.js | scripts (Expo, sharp, verify) | Node LTS schedule | new LTS; before a fresh machine setup |
| sharp / SVG asset scripts | icons, screenshots, graphics | sharp docs/changelog | image rendering bug or Node upgrade |
| Google Play Console | most publishing steps | (no public API for most actions — human-driven in the console) | UI changes; ask the user for the exact current screen |
| REA (benchmark lane) | competitor deconstruction | `https://github.com/morluto/rea` | when the REA tool/setup changes; fall back to manual device capture |

A dated line in a guide ("checked Dec 2026") is a **lead**, not a source.
When you act on it, open the source; if it differs, update the guide, the
snapshot (`--update`), `CHANGELOG.md` and this table's "last verified".

---

## 3. What to do when the framework updates (Expo SDK / React Native)

When the app's SDK changes (or the project upgrades):

1. **Read the official upgrade guide** for that SDK version (Expo docs /
   changelog) — breaking changes, removed APIs, new config fields.
2. **Let tooling pick versions:** `npx expo install --check` →
   `npx expo install <pkgs>` (never hand-edit `expo-*` versions).
3. **Re-run prebuild-aware checks:** config plugins still apply idempotently
   (run a non-clean prebuild for stale native projects; check the plugin
   order rules in `publish/11` §3/§5). The user runs prebuild/builds.
4. **Re-prove on the device:** core flows, share intents/deep links (cold +
   warm), auth/sign-in if present, plus the specific area the upgrade touched.
5. **Versioned docs link** in the app repo now points at the new SDK URL.
6. **Update the skill if a rule changed** (new API path, removed flag, new
   default) — same PR: guide + lesson + CHANGELOG.
7. **Never upgrade mid-release-freeze.** Upgrade on a branch, prove on device,
   then merge.

---

## 4. What if a tool we use is outdated or a better one appears?

Treat tools as **replaceable edges** of a stable interface:

- The skill's contracts are the **action names** (`device.ps1 -Action ...`),
  the **guide paths**, and the **doc templates** — not the tool behind them.
- Every tool use is isolated: scrcpy/adb behind `kit/scripts/device.ps1` +
  `start-app.ps1`; asset rendering behind the `sharp` generators; local build
  steps behind `scripts/build-*.ps1`; Play policy checks behind one script.

**When a better tool appears, evaluate against the criteria:**
1. maintained + free/open source or clearly licensed for this use;
2. works on Windows/macOS/Linux (or at least the user's machine);
3. **scriptable** (CLI/API — the agent cannot click a GUI);
4. produces inspectable evidence (files, logs, screenshots, JSON);
5. no account/vendor lock-in for the core loop.

If it wins: update the kit script (keep the same action names / flags), update
the guide that names it, add a `CHANGELOG` line, and mention the old tool's
deprecation with a date. If only some users need it, keep both and select
automatically (e.g. adb discovery tries scrcpy bundle → PATH → SDK).

Examples of current choices (and why):
- **Local Gradle builds instead of a cloud build service** — free, no queue,
  no vendor dependency; a cloud service remains a fine alternative if the user
  prefers it (the guide says who runs what).
- **scrcpy for mirroring** — open-source, CLI-flags, bundles adb; the
  Android Studio mirror is an alternative but heavier (needs Studio running).
- **sharp + SVG for assets** — deterministic, scriptable, no design tool
  dependency; the output spec is verified by metadata + reading the PNG.
- **REA for competitor benchmarking** — device + APK + resources lanes; if
  unavailable, manual capture still works (`build/10`).
- **Plain markdown + scripts for the skill** — works with any agent
  (OpenCode, Claude, Codex, a human); no agent-specific format.

---

## 5. The update ritual (skill maintainers + users)

**Users** (app repos using the skill):
- Pull the skill repo monthly or before a launch: `git pull`.
- Read the `CHANGELOG.md` entries since your last pull; re-read changed
  guides (`SKILL.md` "Skill was updated" protocol).
- Run the app's live policy check before any Play decision; run
  `npx expo install --check` before rebuilds.

**Maintainers** (this repo):
1. Run `node scripts/verify-skill.mjs`.
2. Sweep §2 triggers: policy checker snapshot (`--update` after reading),
   Expo SDK/upgrade notes, scrcpy release notes, build-tool/JDK changes, any
   tool candidate from §4.
3. Update guides + troubleshooting rows; add a lesson if a mistake happened.
4. `CHANGELOG.md` under `## Unreleased` → when releasing, move to
   `## [X.Y.Z] — YYYY-MM-DD`, bump `VERSION`, tag `vX.Y.Z`, GitHub Release.
5. Update the "last verified" note at the top of changed guides.

**What users should send back** (issues/PRs): an outdated guide line + the
new official wording/link + date checked; a new lesson in the 3-line format;
a tool suggestion with the evaluation criteria above. Templates are in
`.github/ISSUE_TEMPLATE/`.

---

## 6. Last verified log

Keep this short — one row per external review sweep.

| Date | What was checked | Result / what changed |
|---|---|---|
| 2026-12-23 | Initial freshness system added: dependencies table, update ritual, tool-replacement policy | No guide changes; future sweeps append rows here |
