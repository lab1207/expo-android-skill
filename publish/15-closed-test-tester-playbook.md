# 15 — Closed Test & Tester Playbook (the 12-testers / 14-days gate)

For **new personal Play developer accounts** (created after 13 Nov 2023):
production access is locked behind a closed test. This guide makes the tester
side mechanical.

---

## 1. The gate (live-checked Dec 2026 — re-check via `13`)

- Run a **closed test with ≥12 testers who have been opted in continuously
  for at least 14 days**.
- Then **Dashboard → Apply for production** → answer the question sections →
  Google reviews the application (**≤ 7 days**).
- **Open testing unlocks only after production access.**
- **Device verification** (Play Console app + QR) is a separate hard gate —
  do it on day 0.
- The 14-day clock effectively starts when the **12th tester** opts in, and
  counts only continuous opted-in testers. Recruit **15–20** so one dropout
  doesn't reset you; uninstalling, opting out or leaving the tester list
  removes that tester from the count.

**Never put the internal-test account into the closed test** — Play: *"A user
who opts into your app's internal test is no longer eligible to receive an open
or closed test."* Use different Google accounts per track.

---

## 2. Closed testing on Play Console

1. Internal testing first: upload the AAB (internal track) → wait → install
   from the internal link on the phone → **sign in** (proves the Play SHA-1s —
   see `11` §7) → smoke the core flows.
2. **Promote** that release to **Closed testing** (Internal testing → the
   published release → *Promote release* → Closed testing). Do NOT re-upload:
   Play rejects a reused `versionCode` across tracks.
3. Closed testing → **Testers** tab → choose **Google Groups** → enter
   `yourgroup@googlegroups.com` → pick feedback URL/email → **Save**.
4. Add release notes; countries; **Save → Review release → Start rollout**.
5. Submit the batch for Google review (Publishing overview → send for review).
   Wait for **Approved / Published** — Submission activity shows *Published*
   with a timestamp when the release is live. The tester links only work after
   that.

---

## 3. The Google Group (where testers come from)

Group link to share: **`https://groups.google.com/g/<group-name>`** (that's
the address in the browser; also `yourgroup@googlegroups.com` by email).

### 3.1 Settings that make "join → read → install" work

Group settings → General / Posting policies:

| Setting | Value | Why |
|---|---|---|
| Who can join group | **Anyone on the web can join** | no approval queue; Play supports unlimited group size |
| **Who can view conversations** | **Anyone on the web** | **non-members otherwise get "Content unavailable" — no group page, no Join button.** Can be tightened to members later |
| Who can post | **Owners** | group is read-only for testers; support goes to your email |
| Who can view members | Group members (default) | — |
| Who can contact group owners | Anyone on the web (for support) | — |
| **Welcome message** | paste the install steps (below) | every new member sees it at join + by email |
| Group description | one line about the app | — |

### 3.2 The post + pin

- **Welcome message is not a conversation.** Create a real post: **New
  conversation** → subject (e.g. `Install <app> beta - start here`) → paste the
  steps → Post.
- **Pin it:** open the group → Conversations list → tick the **checkbox** next
  to the conversation → click **Pin** in the toolbar (Google Groups has
  pinning; it needs the moderate-content permission, which the owner has).
- New members then see: welcome message + the pinned post at the top.

### 3.3 The links — opt-in vs store (don't mix them up)

- **Play Console → Closed testing → Testers → "How testers join your test" →
  Join on Android → Copy link**. In 2026 this copies the **store link**
  (`https://play.google.com/store/apps/details?id=<package>`), shown in the
  button tooltip.
- The classic explicit **opt-in page** is
  **`https://play.google.com/apps/testing/<package>`** — it has the
  **"Become a tester"** button and then "Download it on Google Play".
- A plain store link gives **"Item not found"** to anyone not yet opted in.
  So the post gives **the opt-in page first** ("Become a tester"), then the
  store link (or just the opt-in page — it links onward).

### 3.4 Ready message (paste into post + welcome message)

```
Welcome to the <App> beta test.

1. Join this group with the SAME Google account you use on your Android phone.

2. Open this link on your phone:
   https://play.google.com/apps/testing/<package>

3. Tap "Become a tester".

4. Then install from Google Play:
   https://play.google.com/store/apps/details?id=<package>

Open the app, sign in, try <core flow 1> and <core flow 2>.

Please keep the app installed for 14 days - do not uninstall it.
Questions or bugs: <support@yourdomain>
```

(An optional 4:5 image card with the app name and the 4 numbered
steps is a nice WhatsApp attachment; render it with sharp/SVG like the store
screenshots so it stays on-brand.)

### 3.5 Invite message (WhatsApp/Telegram)

```
<App> beta test (Android)

1. Join here (same Google account as your phone):
   https://groups.google.com/g/<group-name>

2. Open the app link posted inside the group and tap "Become a tester"

3. Install from Google Play and keep it installed for 14 days
```

---

## 4. The tester flow (verify it yourself with a 2nd account first)

1. Open the group link → **Join group** (same Google account as the phone).
2. Open the opt-in link **on the phone** → **Become a tester**.
3. Wait — the store page can take **~15 minutes** (minutes to hours) to show
   the app. "Item not found" right after opt-in is usually this or the Play
   Store app signed into a different account (profile icon top-right must be
   the tester account).
4. Install from Play Store. Opening the app must sign in and run the core
   flows. Remove any internal-test account from the phone first.
5. Stay in the group + keep app installed **14 continuous days**.

Play Console → Dashboard → *Apply for access to production* shows the live
checklist: "Have at least 12 testers opted-in — N testers currently opted-in"
and the 14-day line. Trust the console numbers, not the group member count
(joining the group ≠ opting in).

Have testers actually use the flows — the production application asks whether
testers used the app's features and what feedback you got.

---

## 5. Day 14: apply for production

**Dashboard → Apply for production** → 3 sections. Draft answers (adjust to
reality — the feedback part MUST be true):

**Part 1 — About your closed test**
1. *How easy was it to recruit testers?* → "Easy — recruited from our own
   community through a Google Group; members opted in themselves, no
   one-by-one approval."
2. *Did testers use all the app features?* → "Yes — each tester was asked to
   <core flow 1> and <core flow 2>, exercising <sign-in / core paths>."
3. *Did usage match expected production behaviour?* → "Yes — testers used it
   the way daily users do (pick/open → convert → share). Production mainly adds
   more devices and languages."
4. *Summarise the feedback and how you collected it.* → "Collected in the
   community Google Group and Play's private testing feedback. Testers
   reported <real issues>. We fixed <real fixes> and shipped the updated build
   in the closed track before applying."

**Part 2 — About your app**
- *Target audience:* one honest paragraph (who uses it and why).
- *Value proposition:* one paragraph (what it does, where data lives, no
  account of ours / whatever is true).
- *Estimated install range (first year):* honest bucket (e.g. 1,000–10,000).

**Part 3 — About your production readiness**
- *What did you change because of the closed test?* → real fixes + "re-tested
  the release build end to end on a physical phone: <list verified paths>".
- *How did you decide the app was ready?* → "Closed test ran 14 days with
  >12 testers continuously opted in, no crashes reported, every core path
  verified on the Play-installed build."

---

## 6. After approval

1. **Production → Create release → upload the AAB → rollout 100%.**
2. Public: anyone can search `<Title>` in Play and install — no link, no
   opt-in, no approval.
3. **Open testing** unlocks ("any user with the link can access the open
   test") — a permanent community channel.
4. Put the store URL in the website hero, README, GitHub description; set up
   custom store listings + promo video + review moment (`13` §8).
