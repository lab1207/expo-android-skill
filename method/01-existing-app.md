# 01 — Already Have an App? Adopt the Skill Mid-Race

The skill is not only for starting from an empty folder. If an app already
exists — half-built, working but unshipped, shipped and needing updates, or
stuck — you still start from the finish line. You just **audit, retrofit, and
continue** instead of starting over.

> Rule zero: **do not rewrite working code to please the skill.** Add the
> process around it, prove what exists, fix the highest-impact gap, move on.

---

## 1. Find your entry point (read this table first)

| Your situation | Start at |
|---|---|
| Idea only / nothing built | `../setup/04-new-app-checklist.md` → `../build/10-mvp-speed-and-feel.md` |
| Code exists, never tested on a phone | `../setup/01-phone-setup.md` → copy kit scripts (`../setup/04` step 3) → `../dev-loop/16-scrcpy-and-device-control.md` |
| Dev loop works, no docs / no memory | `../method/00-how-we-work.md` §2 + `../kit/docs/*.template.md` (write the baseline Snapshot now) |
| App works on phone, quality/states unsure | `../build/17-shippable-audit-method.md` (35 states + production checks) → gap plan |
| Release build / signing / AAB missing | `../publish/11-release-build-and-signing.md` |
| Play listing / declarations / uploads not done | `../publish/12-play-store-publishing.md` + `../publish/13-play-policy-and-privacy.md` |
| Play-installed build fails sign-in / Crashlytics empty | `../publish/11-release-build-and-signing.md` §7 (SHA-1 registry) |
| Before first upload / after big changes | `../publish/14-release-security-audit.md` |
| Closed test / 12 testers / production application | `../publish/15-closed-test-tester-playbook.md` |
| Bug / crash / build broken | `../testing/07-troubleshooting.md` → `../testing/08-mistakes.md` → debugging protocol in `00` §6 |
| Weak flow / UI looks cheap | `../build/10-mvp-speed-and-feel.md` After-V1 (per-flow Benchmark & Beat) + `../build/18` |
| Brand / icon / store screenshots / feature graphic | `../build/18-brand-assets-and-store-graphics.md` |
| Existing module/feature to understand | `../build/10` §5 REA lane |

---

## 2. Read-only audit (10–20 minutes, before touching anything)

The agent can run read-only checks; **the user still runs builds/Metro**.

1. **Identity & stack:** read `package.json` (Expo SDK version, React Native,
   scripts, deps), `app.json` / `app.config.*` (slug, `android.package`, icon,
   plugins, version), `.env` presence (don't print secrets).
2. **Repo state:** `git log -5 --oneline`, `git status --short --branch`, is
   `android/` committed or generated? Is there a `signing/` folder?
3. **Static health:** `npx tsc --noEmit` and `npx expo lint` if present;
   `npx expo install --check` (version drift).
4. **What exists:** list screens/routes, storage, network calls, permissions
   in the merged manifest, native modules, auth flow, release artifacts.
5. **Memory check:** does `Snapshot.md` / `START-HERE.md` / `YOU-TODO.md` /
   `SECURITY.md` exist? What can be reconstructed from git + files?
6. **One-way doors already crossed:** package name uploaded? keystore where?
   Play app created? OAuth/Firebase projects? Privacy URL live? Test tracks
   used? (These change what you may safely do next.)

Write the findings as the **first Snapshot entry** + a short gap list — the
same 3 sections the skill always uses (completed / roadblocks / next).

---

## 3. Retrofit checklist (safe order)

Do these in order; each is independent and safe on a working app.

1. **Memory docs:** copy `../kit/docs/*.template.md` into `docs/` and fill
   START-HERE, Snapshot (today's state), QUESTION-ANSWER-LOG, YOU-TODO.
2. **`.gitignore`:** use `../kit/gitignore-snippet.txt` — make sure
   `testing/`, `logs/`, `benchmarks/`, `signing/`, keys, `.env`,
   `android/`, `*.apk`, `*.aab` are ignored.
3. **Dev loop:** copy `../kit/scripts/` → `scripts/` (start-app, watch-logs,
   **device.ps1**), rename the `.bat` files; install scrcpy; add
   `src/logger.ts` with `[AppName]` prefix if missing; replace silent catches
   with `logError` as you touch them (not a big-bang rewrite).
4. **Signing safety:** if the release keystore lives inside `android/` (or
   nowhere committed-safe), move it to `signing/` **before** the next
   prebuild; add a setup script that re-applies credentials; verify the next
   artifact's signer. Never regenerate a key that has already shipped.
5. **Config plugins:** any hand edit inside `android/` will die on the next
   `prebuild --clean` — move it into a plugin as you need to touch it
   (`../publish/11` §3, template `../kit/play/with-release-hardening.js`).
6. **Docs truth pass:** check the app's existing README/claims against the
   build (permissions, features, pricing promise). Correct drift as you go.
7. **Baseline proof:** run the `../build/17` audit on the *existing* app.
   Mark every one of the 35 states `OK/PARTIAL/GAP/N/A(reason)` from real
   device evidence. Produce a gap plan sorted: blocking release > data
   loss/privacy > user-visible > polish.
8. **Publish path:** run the `../publish/` order from wherever you are
   (`11` build/signing → `14` audit → `12`/`13` console/policies → `15`
   testers). Skip what is proven done; don't skip the proofs.

---

## 4. Mid-build (the most common case)

You are halfway: some screens work, some don't, docs are thin, launch is
weeks away.

1. **Freeze new features** for one session. Finish nothing new — make the
   existing app *known*.
2. **Set the memory baseline** (§3.1–3.4) so the next session resumes in 5
   minutes.
3. **Pick the next unit from the gap plan** — usually one broken flow or one
   missing state (Loading / Error / Permissions / Empty), not a new feature.
4. **Build → prove on the device → lesson → next** (`build/10` Build-Done
   Loop). One unit at a time; never a multi-screen batch.
5. **Per-flow benchmark only weak screens:** pick one weak flow, benchmark
   2–3 apps for that flow (`build/10` After V1), rebuild just those screens.
6. **Run the release lane in parallel with the calendar gates:** the day the
   app core is real, start `publish/11` + Play app entry + listing assets so
   the review and 14-day tester clock run while you polish.

A mid-build rescue usually takes **days, not weeks**, because the gap plan
tells you exactly what blocks launch — not what feels unfinished.

---

## 5. Already shipped / updating an existing app

- **Never reuse a `versionCode`**; every upload is strictly higher. Don't
  change the package name — a new package is a new app.
- **Signing:** same upload key (or a Play-reset key). Verify the artifact
  with `jarsigner`/`apksigner` before upload.
- **Play metadata:** update listing/declarations only with the live-policy
  check first (`../publish/13`); resubmit changed declarations with the
  release.
- **User data:** if local storage/DB schema changes, write migrations and
  test upgrade-from-old-version on the device (install old build → new build
  `-r` keeps data → verify).
- **Test tracks:** release to internal first, prove sign-in + core flows on
  the Play-installed build, then closed/production; staged rollout
  1% → 100% for public updates.
- **Regression proof:** re-run the flows the change can touch plus the
  `../build/17` gate items that changed; record in `RESULT.md`.
- **Lessons:** every surprise in the update goes into `testing/08-mistakes.md`
  (generalized) the same session.

---

## 6. What NOT to do when adopting mid-race

- Don't start Benchmark & Beat for the whole app if it already works —
  per-flow only for weak screens.
- Don't refactor architecture just because the skill suggests defaults; apply
  defaults to *new* code and high-impact gaps.
- Don't re-prebuilt/upgrade dependencies while a release is in review —
  upgrade on a branch, prove on device, then merge.
- Don't regenerate keys, rename the package, or promise "free forever" in new
  copy.
- Don't skip the audit because "it already worked" — the audit is where the
  launch blockers hide.
