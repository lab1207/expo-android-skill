# 00 — How We Work (the method that makes building fast)

This is the operating system of the skill. Rules here are not suggestions —
they were learned the expensive way while taking an app from an empty folder to
a live Play Store release. Follow them and a complex app takes weeks, not
months. Skip them and you pay the same tuition again.

**No app names, no app-specific features — everything here is process.**

---

## 0. The one idea: start from the finish line

We already ran the race. The skill is the memory of that race: the proven
order, the traps, the fixes, the decisions, the docs. A new session does not
start "somewhere random" — it starts at the finish line looking back:

1. **Read before acting** (`SKILL.md` → this file → the routed guide).
2. **Decide once, write it down** (docs are the memory, not the chat).
3. **Build one flow at a time and prove it on a real phone.**
4. **Research live, official, exact-version sources — never memory.**
5. **When something breaks: freeze, capture evidence, find the mechanism,
   smallest fix, re-run the same proof, write a 3-line lesson.**
6. **Close the session cleanly** (evidence, docs, commit, push).
7. **Publish in the proven order** (`publish/11` → `15`).

---

## 1. Session loop (open → work → close)

### Open — "where are we" (5 minutes, every session)

```powershell
git log -3 --oneline
git status --short --branch        # expect clean + master == origin
```

Then read, in this order:
1. The app's **START-HERE** (current status, rules, next move, who owns it)
2. **AGENTS.md** (hard rules: who runs builds/Metro, proof rules)
3. Newest **Snapshot** entry (the daily stop point: done / blocked / next)
4. The **question-answer log** (don't re-ask what was already answered)
5. The routed guide for the current task (`SKILL.md` table)

If the user says **"where are we"** → answer from these files: done / blocked
/ the exact next click, with owner `[YOU]` or `[AGENT]`.

### Work — one unit at a time

One unit = view → code → `tsc` + lint → prove on device → log. Never a
multi-screen batch ("built many screens per batch" is a recorded mistake).
The user runs builds and Metro; the agent prepares code, scripts, docs, checks
and inspects the phone **after the user says ready**.

### Close — leave a clean stop point (10 minutes, required)

1. Write `testing/<YYYY-MM-DD>/RESULT.md` — what was tested, verdict per item,
   evidence filenames; anything not proven says **"not verified"**.
2. Update **Snapshot** today's entry (3 fixed points: completed / blockers /
   next step) and the app's **START-HERE** status line + next move.
3. Update the **question-answer log** with the questions asked and answers
   acted on (so the next session never re-asks or re-litigates).
4. **Lessons:** new mistake/fix → 3-line lesson in `testing/08-mistakes.md`
   + symptom row in `testing/07-troubleshooting.md`; flow rule changed →
   update the guide; `CHANGELOG.md` line. Generalized, no app names.
5. **Commit + push** — the session ends only when `origin/main..main` = 0 in
   every repo touched (app, docs, skill). "Saved on one disk" is not saved.
6. List **user-only leftovers** in the app's YOU-TODO (keys, console clicks,
   accounts, backups) — never leave them only in chat.

---

## 2. The memory system (docs are the product)

A new agent/session has zero chat memory. The repo must remember for it.

| Doc | One job | Rules |
|---|---|---|
| `AGENTS.md` | Hard rules every agent reads first | Who runs builds/Metro, proof-only claims, policy-check rule. Short. |
| `START-HERE.md` | "Where are we" in 60 seconds | Status line with date + session, file reading order, rules, status board (Done with evidence / Blocked — needs user / Open), next move + owner table, cheat sheet "user says X → do Y". |
| `Snapshot.md` | Dated stop point per session | Newest entry on top. Never delete old entries. Each entry: 1 completed · 2 bugs/roadblocks · 3 next step. A next step that gets done moves to section 1 and a new section 3 is written. |
| `QUESTION-ANSWER-LOG.md` | Every user question + answer | Newest on top; append, never rewrite history. Check before re-asking. |
| `YOU-TODO.md` | Everything only the user can do | Tickable checklist with exact steps; source of truth for "what do I still have to do". |
| `RESULT.md` (per test date) | Session evidence | Verdict per step, evidence paths; "not verified" when unproven. `testing/` is gitignored. |
| Task guide (e.g. runbook) | Exact steps for one big task | Paste-ready values, exact console paths, drafts of form answers. |
| `SECURITY.md` | Running audit log | Last round = current state; corrections marked inline; re-run commands, don't trust old prose. |
| `STATUS.md` / `QUESTIONS.md` names are flexible; the **jobs** above are not. |

Templates: `../kit/docs/` — copy them into a new repo on day 0
(`setup/04` step 11).

**Write decisions the moment they are made.** The expensive things are the
things nobody wrote down: which account is for which track, where the keystore
lives, which fingerprint goes where, which promise the listing makes. A
decision in chat is gone in 20 minutes.

---

## 3. The build method (proven order)

```
idea
  → Benchmark & Beat (3–4 competitor apps, REA full lane, clean-room notes)
  → one-sentence job + V1 scope (5–8 screens, core loop first)
  → equip repo (kit scripts, logging, .gitignore, one-way doors locked early)
  → loop: build ONE flow → prove on hardware → fix → lesson → next flow
  → "app done" checklist (hardware proof, states, logs, light/dark)
  → publish/11 release build + signing + AAB + SHA-1
  → publish/14 security audit
  → publish/12 Play Console + declarations
  → publish/13 live policy check + privacy/website
  → publish/15 closed test 12/14 gate → production → live
```

Why this order:
- **Competitors first** stop the blank-canvas stall and give a concrete bar;
  the clean-room rule keeps it legal and original.
- **V1 scope first** stops feature creep; every screen must serve entry / core
  action / success / return.
- **Prove on device every flow** stops the "code looks right" illusion.
- **One-way doors early** (package name, keystore, privacy URL/support inbox,
  OAuth/Firebase project plan) — they are cheap on day 0 and expensive later.
- **Security audit before Play fixes** — don't upload something you haven't
  audited; don't change code after the audited build unless you re-audit.
- **Play last** — the store is a second project; release pipeline and tester
  clock run on calendar time, start them as early as the app is real.

---

## 4. The thinking rules (how both sides reason)

1. **Evidence or it didn't happen.** A screen is verified only by a screenshot
   you captured and read; a flow only by logs + a real artifact. No fake ticks,
   no "probably fine", no code-inspection claims.
2. **Never fake a build result.** The agent never runs builds/Metro; it gives
   the user the exact command, expected output, and stop cue. Missing evidence
   is written as "not verified".
3. **Live, official, exact-version sources only.** Versioned docs matching the
   installed SDK; Google's live policy pages; official vendor help pages. Search
   results and memory are leads, not sources.
4. **Distinguish what is verified vs user-confirmed vs assumed.** The machine
   cannot read some consoles → mark those "user-confirmed" and ask for the
   exact screenshot. A claim "the SHA-1 is registered" is only proven by
   installing the real build and signing in.
5. **Mechanism before fix.** When something fails, find *why* in the source,
   the jar, the manifest, the logs — not by trying random changes. Then the
   smallest fix and re-run the same proof.
6. **One unit at a time, fail fast.** A failed step stops everything: freeze,
   capture, classify (app bug / environment / needs human / blocked), fix,
   re-test, move on.
7. **Write it down immediately.** Decisions, exact values, console paths,
   drafts, "why not the other option". The next session has no memory.
8. **No silent failure.** Every error path logs a stable `[AppName]` line and
   shows the user a visible recovery action.
9. **Ask the user for user-only decisions, never for what the docs answer.**
   Check the question-answer log and guides first. Batch questions; offer a
   recommended option.
10. **Keep the human in the loop cleanly.** User = physical phone actions,
    logins/screenshots, builds, console clicks, final "ready". Agent = code,
    scripts, docs, read-only checks, logs/screenshots inspection. Hand-offs use
    the Handoff Card format (`testing/06`).
11. **Prefer free/local.** Local Gradle build scripts, no paid cloud build
    service, static hosting free tier, no backend unless truly required, SQLite/
    local storage first. Every added service is a bill, a privacy line and a
    failure mode.
12. **Privacy and least privilege by default.** Request the minimum scopes/
    permissions; prefer scoped pickers over storage permissions; keep promises
    equal to the build; declare every SDK honestly; never promise the future
    ("free forever" is a banned sentence unless the business model truly is).
13. **Cost-aware engineering.** Native libraries dominate app size; measure
    before optimizing; download size ≠ upload size; a big upload bundle is not
    a user problem until the per-device download crosses a real limit.
14. **Optimize for the critical path to launch.** Ask "what blocks going
    live?" and do that first; nice-to-haves go to the leftovers list. Parallelize
    user-only console work with agent docs work.

---

## 5. Research playbook (how we actually searched)

When an answer is needed, search like this — not by gut:

| Question type | Where to go | What to bring back |
|---|---|---|
| Exact API/behavior | Versioned docs matching the installed SDK (`docs.expo.dev/versions/vX.Y.Z/`); the installed package's `.d.ts`/changelog when runtime disagrees with types | The exact import/path/flag; date + URL |
| Play rules (copy, tags, pricing, gates, assets, data safety) | `support.google.com/googleplay/android-developer/answer/<id>` — fetch raw HTML/landing page → follow links; **never memory** | Quotes + snapshot via `kit/play/check-play-policies.mjs` (exit 1 = changed) |
| Competitor/store method | Live Play listings (fetch text + look at assets), walk real apps on device (REA) | The **method** (structure, wording patterns, asset craft) — never their claims/assets/text |
| Build error inside a Gradle plugin/AGP | Repo's `node_modules` jars: list jar entries, `javap` the class, read the bytecode/strings for order/register logic | The exact mechanism + the smallest config-plugin fix + a unit test |
| Console state the machine can't read | User screenshots of the exact console page / tooltip; ask for the page value, not "is it set?" | Exact values, which page, which account; mark user-confirmed |
| Docs/auth provider config | Live provider docs (e.g. Google Cloud sign-in/Play App Signing pages) | Exact console path + propagation warnings |
| Something failed on device | logcat, `dumpsys`, `uiautomator dump`, screenshots, real second-account test | Timeline + branch lines; never guess from the UI alone |

Rules:
- **Search → open the primary source → quote it → write the link + date.**
- If web search is unavailable, fetch the official help center landing page and
  follow article links directly; use GitHub/API/CLI when a web page won't
  render (repo contents, releases, tags).
- Record policy/rule research in a **snapshot + checker script**, so the next
  session gets a tripwire instead of re-reading 30 pages.
- **Verify claims against the artifact**: read the shipped bundle, the merged
  manifest, the signed cert, the actual JSON shape (e.g. nested fields), the
  tooltip text of a copy button.
- When you find a doc of yours is wrong (it happens), **correct it inline +
  update every surface** that repeats the wrong claim, and add a lesson.

---

## 6. Debugging protocol (what to do when it breaks)

1. **Freeze & capture** — screenshot, UI dump, last ~200 log lines, full error
   text, the exact command. No code edits before capture.
2. **Classify** — A app bug · B environment · C needs human · D blocked.
3. **Instrument** — add one log line that splits the hypothesis space (e.g.
   mount counter, branch taken, payload shape). Logs are cheaper than guesses.
4. **Isolate** — control experiment: same build without the trigger; second
   account; another device/source; cold vs warm; release vs debug.
5. **Find the mechanism** — read the native module / plugin / manifest / jar;
   don't "try a fix and see". Look for two independent bugs (one native, one
   JS) that were hiding each other. Check the actual data shape, the ordering,
   the lifecycle timing.
6. **Smallest fix** — prefer a config plugin / patch / guard over hand edits
   that a prebuild will wipe. Keep hooks pure/exported and unit-test them if
   the fix is in build wiring.
7. **Re-run the same proof** — same matrix that failed before must pass on the
   release build, with log lines as evidence.
8. **Generalize** — 3-line lesson in `08-mistakes.md` + symptom row in `07`.
9. **If the fix needs the user** — give exact copy-paste steps, what to
   expect, and a stop cue.

Slow debugging is almost always a skipped step: fixed before capturing;
two bugs at once; guessed instead of reading the source; tested only the warm
path; trusted a stale screenshot; forgot to verify the built artifact carries
the change.

---

## 7. Decision playbook (defaults we already proved)

When building a similar utility app, start from these defaults — confirm with
the user where it's a product choice (batched, with a recommendation):

| Decision | Default | Why |
|---|---|---|
| Backend / database | **None for V1** — direct provider APIs + local storage | fewer failures, zero running cost, simpler privacy story |
| Auth | Native provider sign-in with one public web client ID; dedicated review account for Play | works with Play-signed builds once SHA-1s are registered |
| File access | Scoped system picker (SAF) / share intents | no storage permissions; fewer policy forms |
| Diagnostics | Crash reporting always on (anonymous); analytics **opt-in only, off by default** | crash visibility without a privacy lie; declare both in privacy/Data safety |
| Pricing | Free download; Play Billing later if ever | price is a one-way door; free maximizes installs; never promise "free forever" |
| Localization | Only languages you can actually write; reuse existing translations; never fake localized assets | honesty + fewer bugs |
| Build | Local Gradle scripts; **no cloud build service**; config plugins for every native edit | free, reproducible, survives `prebuild --clean` |
| Signing | Keystore in `signing/` outside `android/`, re-applied every build, verified on every artifact; backed up | prebuild-proof; never debug-signed |
| Release | `publish/11` → `15` in order; Play App Signing fingerprints everywhere | the only proven path to a Play build that signs in |
| Tester channel | Google Group (unlimited, no approvals) + read-only group + pinned post | official and zero-admin |
| Site / inbox | Static site on free HTTPS hosting + support email on a domain you own; check live DNS first | real store prerequisites without extra infrastructure |
| Styling | Own tokens + components; script-generated store assets around real captures | consistent, fast, repaintable |
| Docs | The memory system above + dated evidence | the next session can resume in minutes |

---

## 8. Calendar strategy (weeks not months)

The coding is fast; the calendar has external gates. Plan backwards:

| Week | Focus |
|---|---|
| 0 | Equip repo (kit, logging, docs, one-way doors). Benchmark & Beat. Lock V1 scope. |
| 1 | Build + prove core flows on the phone, one unit at a time. Daily close ritual. |
| 2 | Polish the flows, onboarding, states, light/dark, every failure path. Set up Google Cloud/Firebase/OAuth clients if sign-in/crash reporting is in scope. |
| 3 | Release build + security audit + AAB; Play developer account + app entry + listing assets/copy/declarations; internal test on the Play build (sign-in proof); start the closed test with testers (Google Group) as soon as approved. |
| 3–5 | The **14-day tester clock** runs in the background (starts with the 12th opted-in tester). Use the time for feedback fixes, the website, ASO (tags, custom listings, screenshots), post-launch plan. |
| +14 days | Apply for production → Google review (≤7 days) → rollout 100% → live. |

Key schedule facts: the Play 12-testers/14-days gate is **calendar time** on
new personal accounts; tester links only work **after** the closed release is
reviewed; every upload needs a higher `versionCode`; a rejected review costs
days — spend 30 minutes on the pre-submission checklist instead.

---

## 9. Anti-patterns (what loses the race)

- Building several screens before proving one on the device.
- Reporting "working" from code inspection or trusting a stale screenshot.
- Guessing Play rules / SDK behavior instead of fetching live official sources.
- Not writing decisions down → the next session re-discovers/re-does them.
- Regenerating keys/keystores casually, or regenerating a release without
  checking the signer.
- Going to the store before the Play-installed build signs in.
- Promising the future in copy; claims the build doesn't back.
- Hand-editing `android/` or `node_modules` without a plugin/patch.
- Skipping the `testing/08` lesson after a fix (the next person pays again).
- Leaving work uncommitted/unpushed.
- Chat-only handoffs: a decision lives in the docs or it did not happen.

---

## 10. How a brand-new app starts with this skill (first 30 minutes)

1. Read `SKILL.md`, this file, `setup/01-phone-setup.md`,
   `setup/04-new-app-checklist.md`.
2. Ask the user for the minimal product facts (app name, slug, package,
   SDK version, one-sentence job, native modules?) — not more.
3. Run the equip checklist: scaffold, app.json identity, copy `kit/` scripts +
   logger, `.gitignore`, copy `kit/docs/` templates and write the first
   **START-HERE** and **Snapshot** entry.
4. Lock the one-way doors (`setup/04` step 7) and start Benchmark & Beat
   (`build/10`) — unless the user explicitly skips it.
5. Write the one-sentence job + V1 scope (5–8 screens).
6. First build (user runs it) → rebuild ritual → first device proof →
   `RESULT.md` → commit + push.
7. Then follow the loop in §3 until "app done", then `publish/11` → `15`.

At every step: **the guide already exists** — read it before improvising.
The race is won before the first line of code.
