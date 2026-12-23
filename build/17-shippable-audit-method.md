# 17 — Shippable Audit: 35 UI States + Production Checks

Before calling any build "done" or "shippable", audit it against two lists:
**35 UI/UX states** every screen can enter, and the **production-readiness
areas** a real release must answer. Method adapted from two public articles
(attribution at the bottom); this file is the reusable, app-agnostic procedure.

**Rules of the audit:**
- A check is ticked only with **evidence** on a real device: screenshot in
  `testing/<date>/`, log line, build artifact, or test output. Never tick by
  code reading.
- Every item that does not apply is marked **`N/A` WITH A REASON** from the
  architecture ("no DB", "no user accounts", "no payments"). "We didn't feel
  like it" is not a reason. Never delete items — a later version may need them.
- Verdicts: `OK` · `PARTIAL` · `GAP` · `N/A (reason)`.
- Every `GAP` is either fixed or explicitly accepted as a known V1 limitation
  in the Snapshot; every `OK` is re-verified on the device before release.

---

## 1. Copy the method into a new app (day 0 / audit day)

1. Copy this guide's two checklists into the app's docs (e.g. `AUDIT.md`) or
   keep one file per app, and add a **gap plan** table:

   | # | Gap (item) | Why it matters | Fix (file/action) | Done when (evidence) | Priority |
   |---|---|---|---|---|---|

   Sort by **blocking release > data loss/privacy > user-visible > polish**.
   A gap without an evidence criterion is not a task.
2. Write the **one-paragraph app scope** at the top (what's in V1, what has no
   backend/account/payments/ads). The scope decides which items are N/A.
3. Walk **every one of the 35 states** below and map it to a real screen:

   ```
   ### NN. State name
   - When:  <trigger in this app>
   - Show:  <what the user sees, incl. the recovery action>
   - Avoid: <the failure mode>
   - Test:  <exact device action that proves it>
   - Verdict: OK / PARTIAL / GAP / N/A — <screen/file>, <what is missing>
   ```
4. Walk the **production areas** (§5) and tag each item
   `APPLIES` / `PARTIAL` / `LATER` / `N/A (reason)`.
5. Verify on the device per `../testing/06-agent-testing.md` and
   `../dev-loop/16-scrcpy-and-device-control.md`; record `RESULT.md`.
6. Pass the **release gate** (§6).

---

## 2. Universal UI rules (hold for every app)

1. No blank screens, no unlabelled spinners, no raw errors.
2. Every failure path has a **visible recovery action** (Retry / Clear / Back /
   Support).
3. Empty, Loading, Error, Offline are designed **before** launch.
4. Success is never silent — and never fake.
5. Batch operations show **partial success** and per-item reasons.
6. Destructive actions are warned; reversible actions use Undo, not dialogs.
7. 48px touch targets, 4.5:1 contrast, labels on icon buttons, visible focus.

---

## 3. The 35 UI/UX states (must-handle checklist)

Each row = the state → what it must show. Map it to a screen and prove it.

### 1–10 Basic UI states
| # | State | Must show / avoid |
|---|---|---|
| 01 | Empty | Clear message + explanation + primary action. Avoid blank screen or treating "new" as an error. |
| 02 | Loading | Skeletons mirroring content / labelled progress; no blank freeze, no unlabelled infinite spinner, no layout shift. |
| 03 | Saving | In-button spinner, disabled button, "Saving…". Tap Save 5× fast → exactly one request. |
| 04 | Progress | Real progress (count/bytes), clear Cancel. No fake bar freezing at 99%. |
| 05 | Error | Friendly explanation + **Try again** + support contact. No stack traces / raw JSON / dead ends. |
| 06 | Permission denied | Which permission, why, who to contact, one-tap safe route back. |
| 07 | Success | High-contrast confirmation, reference details (name/link), logical next steps. Details must match the input. |
| 08 | No results | Exact query/filters shown + suggestions + **Clear filters** (different from Empty). |
| 09 | Validation | Inline corrective text under the field, live re-validation; never clear typed values. |
| 10 | Warning | Specific consequences, clear visual weight; Cancel is the safest option. No vague "Are you sure?". |

### 11–20 User-action states
| # | State | Must show / avoid |
|---|---|---|
| 11 | Offline | Persistent offline banner; cached records readable; drafts safe. No crash/white screen/lost edits. |
| 12 | Reconnecting | "Reconnecting…" + manual Retry; auto-dismiss on restore. No flicker, no reset input. |
| 13 | Session expired | Reason shown, prefilled account, return to the current work after sign-in. No silent redirect wiping input. |
| 14 | Unsaved changes | Named subject, Save / Discard / Stay; Back must not silently lose edits. |
| 15 | Partial success | Exact success/failure counts, per-item reasons, **Retry failed only**. Never re-do successes. |
| 16 | Disabled | Reduced opacity + helper text explaining why; instant activation once prerequisite is met. |
| 17 | Confirmation | Named subject, real consequence, explicit verbs ("Remove member" vs "Cancel"). No dialogs for routine reversible actions. |
| 18 | Timeout | Explicit timeout copy, warn against duplicate submit, safe **Check status**; buttons locked while checking. No infinite spinner. |
| 19 | Conflict | Who/when + merge or save-as-copy; never silent last-write-wins. |
| 20 | Upload / download | Per-file progress + individual pause/cancel; cancelling one file must not hide errors of others. |

### 21–30 System & workflow states
| # | State | Must show / avoid |
|---|---|---|
| 21 | Background processing | "You can navigate away", ETA, how completion is signalled. Don't force the screen frozen/abort on tab switch. |
| 22 | Cancelled | Confirm cancellation; say whether any partial result was saved; clean restart. |
| 23 | Maintenance | Friendly explanation + return time + external status page. Never fake a status page on the down server. |
| 24 | First-time user | Short welcome + one activation action + visible Skip; do not show the tour twice. |
| 25 | Completion | Celebratory confirmation + milestone summary + next-step button; wizard must not reappear. |
| 26 | Hover / focus / pressed | Touch feedback (<150ms), visible focus ring with keyboard navigation. |
| 27 | Instant update & undo | Optimistic update + Undo toast; rollback + notice on rejection. |
| 28 | Undo state | Instant toast with prominent Undo (6–10 s timer); restore exact position. No dialog for everyday reversible actions. |
| 29 | Too many requests (429) | Transparent explanation, live countdown, auto-unlock; no silent/permanent lockout. |
| 30 | Waiting in queue | Real position + ETA; refresh keeps the spot; no fake "processing now". |

### 31–35 Advanced states
| # | State | Must show / avoid |
|---|---|---|
| 31 | Old data | Last-updated timestamp + obvious Refresh; never present cached data as live truth. |
| 32 | Sync | Syncing / Synced / Sync failed — distinct from local save; never say "Saved" before confirmation. |
| 33 | Multi-step form | Numbered progress, safe Back keeping answers, per-step autosave. |
| 34 | Accessibility | ≥4.5:1 contrast, 48px targets, labels on icon buttons, visible focus, screen-reader + keyboard test. |
| 35 | Update required | Reason, direct store link, highlights. Never abrupt crash or a dead screen. |

**Pre-release gate for states:** all `OK` re-verified on device with a
screenshot · every `GAP` fixed or accepted in the Snapshot · no raw error /
unlabelled spinner / fake success · every failure path has a recovery action.

---

## 4. How to test a state on the phone

- Airplane mode / network toggle for Offline & Reconnecting (restore after).
- Revoke a permission or deny the prompt for Permission denied; re-grant after.
- Force-stop + cold launch for First-time / Boot / Session flows.
- Pick a 21-item batch / oversized file for Validation, Partial success,
  Progress, Timeout paths.
- Force failure (server error/airplane mid-flight) for Error, Retry, Partial
  success.
- Tap fast repeatedly for double-submit protection.
- Read screenshots; logs prove the branch; write verdicts in `RESULT.md`.

---

## 5. Production-readiness areas (103-check audit, classified)

Copy the full list from the source article into your app audit and classify
each item; the categories to walk:

1. **Database & data management** — indexes, N+1, pooling, migrations +
   rollbacks, backups + restore test, transactions, race conditions, unique
   constraints, foreign keys, soft deletes, pagination.
2. **Performance & infrastructure** — timezones (store UTC), caching +
   invalidation, load test, cold starts, timeouts, retries with backoff,
   idempotency (double-tap!), queues/jobs, webhooks, debouncing, CDN, image
   optimization, bundle size, error tracking, structured logs, uptime.
3. **Reliability & system management** — alerts, health checks, error
   boundaries, friendly error pages, status page, rollbacks (tag releases, keep
   previous artifact), feature flags/kill switches, circuit breakers,
   fallbacks, postmortems.
4. **Security** — input validation, injection/XSS/CSRF/CORS/SSRF, password
   hashing, session expiry, token rotation, OAuth least-privilege scopes, 2FA.
5. **Deployment & development workflow** — webhook signatures, upload limits
   (type + size + count caps), dependency updates, least privilege, git
   branches, code review, automated tests, CI/CD, rollback path, versioning.
6. **Email, payments & billing** — deliverability (SPF/DKIM/DMARC), bounce
   handling, payment idempotency, receipts, refunds, webhooks, tax/receipts.
7. **User data & privacy** — privacy policy matches SDKs, consent, data
   minimisation, deletion/export, data safety form, analytics opt-in.
8. **AI/ML features (if any)** — prompt safety, cost limits, rate limits,
   output validation, fallback when the model fails, logging without PII.
9. **Bonus** — the one thing you would fix if you had one more hour.

For a local-first/no-backend app most server items are `N/A` with the
architecture reason — but the **device-side ones stay APPLIES**: input
validation, size/type caps, timeouts + retries, idempotency (double-tap),
error boundaries, rollbacks/git tags, dependency audit, least privilege, store
asset/claim verification, privacy truthfulness.

---

## 6. Release gate (all must be true)

- [ ] All 35 states are `OK` or explicitly accepted `GAP`/`N/A` with reason.
- [ ] All production-check items are `APPLIES` (verified), `PARTIAL`
      (verified), `LATER`, or `N/A` with reason.
- [ ] Typecheck + lint clean on the exact commit being shipped.
- [ ] Release artifact exists, installs, and is recorded with version + hash;
      signature verified with the release key.
- [ ] Device proof: core flows + states on the release build, screenshots +
      logs in `testing/<date>/RESULT.md`.
- [ ] `Snapshot.md` has the dated release entry; docs/claims updated.
- [ ] Security audit (`../publish/14`) done before the store upload.
- [ ] The user has confirmed the device pass — no agent "probably works".

---

## Source articles (attribution)

- 35 UI & UX States Visual Guide (Vikas Yadav) —
  <https://vikasbuilds.com/resources/35-ui-ux-states-visual-guide>
- 103 Things Developers Should Know Before Shipping to Production (Vikas Yadav) —
  <https://vikasbuilds.com/resources/103-things-before-shipping-to-production>
