# Contributing to expo-android-skill

Thanks for helping make shipping Expo Android apps boringly reliable. This
repo is a **process skill**: plain markdown guides + a few safe scripts. Every
lesson here cost somebody real time once — your job is to make sure nobody pays
that cost again.

## Ground rules (non-negotiable)

1. **No app names, no promotion.** Write "the app", `<AppName>`, or "the
   reference build". Never a real product name, package name, domain, email,
   OAuth client ID, project number or signing SHA-1 fingerprint.
2. **No secrets or personal data.** No keystores, passwords, service-account
   JSON, service-account JSON, screenshots/logs from a real device, user emails,
   phone serials or local machine user paths (home-folder paths).
3. **Generalize.** A lesson is mechanism + rule, not a story:
   *what happened → cost → rule that prevents it next time* (3 lines max).
4. **Never fake evidence.** Add a rule only after you actually proved the
   problem and the fix (test output, device log, artifact, official doc quote).
5. **Cite live sources.** For external facts/policies/APIs: name the official
   page and when you checked it. Never copy Play/Expo rules from memory.
6. **Keep scripts portable.** PowerShell scripts in `kit/` must be pure ASCII
   (Windows PowerShell 5 reads `.ps1` as ANSI — non-ASCII breaks string
   parsing) and must not hard-code machine paths.
7. **Don't delete numbered lessons/checks** — if an item is obsolete, mark it
   retired with a date + reason instead.
8. **No agent lock-in.** Everything must work by reading plain files; no tool
   or vendor-specific dependency unless it is clearly optional.

## Ways to contribute

### 1. Add a mistake lesson (most valuable, 2 minutes)

1. Add the 3-line lesson to `testing/08-mistakes.md` in the right section:
   - A setup · B Metro / tunnel · C version / native · D testing / evidence ·
     E process · H release / Play · I tester community · J app engineering ·
     K device control (scrcpy / adb) · L visual assets.
   - Continue the lesson number (never renumber existing ones).
2. If the symptom is searchable, add a row to `testing/07-troubleshooting.md`
   (`Symptom | Cause | Fix`).
3. If the fix changed a workflow rule, update the guide that owns it
   (`setup/04`, `dev-loop/*`, `build/*`, `publish/*`) — one source of truth.
4. Add a one-line entry under `## Unreleased` in `CHANGELOG.md`.

### 2. Fix or improve a guide

- Keep the style: imperative, short paragraphs, tables, no fluff, no app names.
- If it changes routing, update the router table in `SKILL.md` and the file
  map in `README.md` (and `AI_PROMPT.md` if the boot flow changes).
- If it's a new dated fact (Play limit, SDK behavior), add it to
  `method/02-staying-up-to-date.md`'s "last verified" list.
- New guides get a number in the global sequence (next free number), a row in
  the part-folder `README.md`, and a route in `SKILL.md`.

### 3. Improve the kit (`kit/`)

- Keep the public interface stable (e.g. `device.ps1` action names, `.bat`
  entry points, guide paths) — other apps call them. Add, don't rename.
- `kit/play/check-play-policies.mjs` and `kit/play/with-release-hardening.js`
  must stay dependency-free (Node built-ins; the plugin file may require
  `@expo/config-plugins` only inside an app project).
- Test before opening a PR: run `node scripts/verify-skill.mjs` and, for
  scripts, at least a parse/smoke test.

### 4. Report a drift / outdated tool or framework

- Open an issue using the **Outdated guide / tool** template with: guide file
  + line, what changed, the official source link, what we should say now.
- See `method/02-staying-up-to-date.md` for the update ritual and the list of
  external sources the skill depends on.

## Verify before you push

```powershell
node scripts/verify-skill.mjs
```

Checks required files, JSON/JS validity, PowerShell ASCII + parse (when
PowerShell is available), routing paths exist, lesson numbering is sequential,
no personal identifiers/paths, and VERSION ↔ CHANGELOG consistency. CI runs
the same script on every push/PR (`.github/workflows/verify.yml`).

## Versioning & releases

- Semver in `VERSION` + `CHANGELOG.md`:
  - **MAJOR** — folder/route/kit-interface changes apps must adapt to;
  - **MINOR** — new guide, lesson, template, script feature (drop-in);
  - **PATCH** — wording/typo fixes with no behavior change.
- Every PR updates `CHANGELOG.md` under `## Unreleased`.
- A release moves `Unreleased` under `## [X.Y.Z] — YYYY-MM-DD`, updates
  `VERSION`, is tagged `vX.Y.Z`, and gets a GitHub Release (maintainers).

## PR checklist

- [ ] `node scripts/verify-skill.mjs` passes
- [ ] No app names / secrets / personal data / real fingerprints
- [ ] Lesson added to `testing/08-mistakes.md` (+ `07` row if searchable)
- [ ] Router / README / part README updated if files/routes changed
- [ ] `CHANGELOG.md` has a line under `## Unreleased`
- [ ] No unrelated formatting churn
