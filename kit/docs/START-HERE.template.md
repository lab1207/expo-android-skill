# START HERE — where are we?

**Read this file first when you open a new session.** It tells any agent (or
the user) what the app is, the file reading order, hard rules, what is done,
what is blocked, who owns the next move.

Last updated: **<DATE> (session <N> — <one-line summary>)** · Latest commit: check `git log -1` (repo should be pushed, `main == origin/main`)

---

## 1. The app in one paragraph

**<AppName>** is <one sentence: what it does, for whom, on the phone>.
Stack: Expo SDK <X> (React Native). <Backend? none>. <Pricing: free download,
no ads>. <Diagnostics: crash reporting / analytics off by default>. Languages:
<...>. Package `<com.company.app>`, scheme `<app>://`, version <x.y.z>.

## 2. Files to read, in this order

| # | File | Why |
|---|---|---|
| 1 | `docs/START-HERE.md` (this file) | Current status + rules + who does what next |
| 2 | `AGENTS.md` | Hard rules: never run builds/Metro, verify only via evidence |
| 3 | `Snapshot.md` — newest `Date:` entry | The daily stop point: done / blocked / next |
| 4 | `docs/QUESTION-ANSWER-LOG.md` | Every user question + answer so far (check before re-asking) |
| 5 | `docs/YOU-TODO.md` | **The user's own checklist** — everything only the user can do |
| 6 | `docs/RUNBOOK.md` (if any) | Every launch step in order |
| 7 | `docs/PROJECT-STRUCTURE.md` | Repo map: where each feature's code lives |
| 8 | `SECURITY.md`, `TESTING.md` | Audit log + evidence conventions |

If the user says **"where are we"** → read this file + the newest `Snapshot.md`
entry and answer: done / blocked / next move + owner.

## 3. Rules that must not be broken

1. **The agent never starts, stops or manages Metro / the dev server**, and
   **never runs a build**. The user runs all of these and says when ready.
2. **A screen/feature is only reported as working after a screenshot (or a real
   artifact/console output) exists.** Never fake a tick or a result.
3. Device access only via `scripts\device.ps1` after the user says ready;
   `install` / `uninstall` only when asked.
4. Evidence lives in `testing/<date>/` (gitignored) — write `RESULT.md` there.
5. Commit and push at the end of each work session; update `Snapshot.md`.
6. Versioned Expo docs (`https://docs.expo.dev/versions/vX.Y.Z/`) are read
   before writing code.
7. Any store/policy decision: check the live policy pages first
   (`node scripts/check-play-policies.mjs`).

## 4. Status board

### Done (with evidence)
- **✅ Session <N> (<DATE>): <headline>.** <3–6 lines, each with where the
  evidence is.>

### Blocked — needs the user
1. <item linked to docs/YOU-TODO.md>

### Open technical items (agent can do once asked)
- <item>

## 5. Next move and owner

| Step | Owner | File with the steps |
|---|---|---|
| **🔴 NOW: <one line>** | **[YOU]** | <doc> |
| <next> | <[YOU]/[AGENT]> | <doc> |

## 6. Cheat sheet — "user says X → do Y"

| User says | You do |
|---|---|
| "where are we" | This file + newest Snapshot → status + next move |
| "ready" (after build/install) | `device.ps1` status/shot/log, read screenshots, proof pass, write RESULT.md |
| "change the UI" | Read the UI checklist guide first, then code, then tsc+lint, then device verify |
| <other> | <action> |

## 7. Where evidence lives

| Evidence | Location |
|---|---|
| Device screenshots / test reports | `testing/<YYYY-MM-DD>/` (gitignored, local) |
| Metro/build logs | `logs/` (gitignored) |
| Release APK / AAB | repo root or `android/app/build/outputs/…` (gitignored) |
| Keystore + passwords | `signing/` (gitignored — keep an offline backup) |
| Daily stop point | `Snapshot.md` (tracked) |
