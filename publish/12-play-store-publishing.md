# 12 — Publishing on Google Play (the full flow)

> App-agnostic. Rules checked against Google's live pages in December 2026 —
> **re-check before you rely on any number here** (routine + page list in `13`).
> Companion guides: release build/SHA-1 → `11`, policies/privacy/website →
> `13`, pre-upload audit → `14`, tester gate + Google Group → `15`.

---

## 0. Before you open Play Console

| You need | Notes |
|---|---|
| Developer account | $25 one-time, personal accounts are fine |
| Signed **AAB** | Play only takes AAB for new apps (APK only for some existing apps) |
| Package name | `com.yourcompany.yourapp` — **locked forever after the first upload** |
| App icon | 512×512 PNG, 32-bit with alpha, ≤1 MB |
| Feature graphic | 1024×500 PNG/JPEG, **no alpha** |
| 2–8 phone screenshots | 9:16 at ≥1080×1920 if you want the large-format promotion; 24-bit PNG, no alpha |
| Privacy policy URL | Must be live over HTTPS; Play rejects a 404 |
| Support email | Shown publicly on the listing (use a domain you own) |
| Reviewer test account | If the app has a login, the reviewer needs working credentials |

---

## 1. The developer account

1. Create it at `play.google.com/console` ($25).
2. **Identity verification** (name, address, ID) can take a few days.
3. **Trader status** (EU/DSA law): if you sell anything or act as a business,
   declare **Trader** (registered name/address/email/phone become public to EU
   users). A hobby app with no monetisation can be **non-trader**; revisit later.
4. **Device verification — hard gate for new personal accounts:** Play Console
   → **Home** → *"Verify that you have access to an Android mobile device"* →
   **View details** → scan the QR with an Android phone → **Play Console app**
   → log in as the **account owner** → **Verify**. Under a minute, but it
   blocks making the app available. Do it first.
5. **Production gate for new personal accounts (created after 13 Nov 2023):**
   you cannot go to production directly — you must run a **closed test with
   ≥12 testers opted in continuously for 14 days**, then **Apply for
   production**, then Google reviews it (≤7 days). Full playbook: `15`.

---

## 2. Create the app entry

Console → **Create app**: name (≤30 chars), default language, **App** or Game,
**Free** or Paid.

- ⚠️ **Price is a one-way door** for the download price: free → paid is not
  possible after publishing. A free download can still sell in-app products or
  subscriptions later with Play Billing → most apps start **Free**.
- Leave the **"automatic protection"** panel **ON** (needs Play App Signing +
  AAB + `minSdk ≥ 24`) — it stops repackaged clones.

## 3. The dashboard checklist

The app dashboard shows **"Finish setting up your app"** (*N of M complete*).
Every item must be green before a release can roll out:

privacy policy · sign in details · ads · content rating · target audience ·
data safety · government apps · financial features · health · trader status ·
app category + contact details · store listing.

Then the tracks: **Internal testing → Closed testing → Production**.

---

## 4. Store listing

**Grow users → Store presence → Main store listing.**

| Field | Limit | Rules that matter (live-checked) |
|---|---|---|
| App name | 30 chars | Strongest search signal. Main keyword first, keep brand. **Never put "Google"** in the name (implies a Google product). |
| Short description | 80 chars | A keyword phrase with one differentiator. **No "Free", "No ads", "#1", "Best", "100% free"** — Play treats them as *deal words* in the promotional field. |
| Full description | 4 000 chars | Open with the **user's problem**, then scannable CAPS-heading bullets (what top competitors do). **Do not repeat the short description.** No technical detail (package name, version codes, SDK/API/scope names). No keyword stuffing. State the real limits. Keep FAQ blocks out — long-tail comes from tags + custom store listings. |
| Icon | 512×512 | 32-bit PNG with alpha, full square (Play applies the mask) |
| Feature graphic | 1024×500 | 24-bit PNG/JPEG, **no alpha**. Appears at the top of the store page — must explain the app at a glance: one promise headline, **2–4 factual bullets**, app icon + wordmark top-left, **1–2 real captures** as floating cards. No device frames, no price/ranking claims ("Free", "#1", "100% FREE"), decoration at edges. Add alt text. |
| Screenshots | 2–8 | Real captures from the shipped build; status bar clean (crop carrier/notifications/clock clutter, scrub personal data). 9:16 1080×1920 = large-format eligible. 24-bit PNG, no alpha. |
| Promo video | 1 YouTube URL | Optional; public/unlisted, ads off, no playlists. A named ranking element — competitors have one. |

**Screenshot design method** (screenshots are **ads, not documentation**):
- one idea per slide, 3–5 words per line, readable at thumbnail size;
- a deliberate background (pastel/gradient/dark) — never plain white;
- one accent word in a different colour per headline;
- the real UI inside a phone frame with a soft shadow;
- an optional floating chip with one real fact ("Works offline");
- vary layout between slides; same brand fonts throughout;
- no price/deal words, no fake UI, no claim you can't back.
- Script the composition (e.g. sharp + SVG → 1080×1920 RGB PNG) so you can
  regenerate after any capture changes; verify dimensions/channels by reading
  metadata back and visually read the PNG.

**Claim check:** keep a table in the store-listing doc mapping every listing
sentence to the code/behavior that proves it. Re-verify before every copy change.

**Copy promise rule (honesty):** never promise the future — if pricing may
change later, do not write "free forever". What stays true: "free download,
no ads, no watermark" (only if true). Remove stale promises from the listing,
app strings (all languages), website and README together.

**Localization:** extra listings per language are allowed, but **never upload
placeholder English screenshots into another language's listing**; if the
non-English assets are not real, publish the English listing only.

### ASO — where ranking actually comes from (live Play docs)

1. **Metadata relevance:** title (strongest), short + full description.
2. **Quality:** icon, title, screenshots, **video**, description, **crash-free
   rate** (+ ANRs), reviews.
3. **Editorial value** and ads (not ours to control).

Levers to set: category, **up to 5 honest tags** (from Google's suggested list;
wrong tags bring wrong users), **custom store listings** targeted by search
keyword (up to 50 — the closest thing Play has to a keyword field; post-launch),
promo video, and a review-request moment after a successful action.

**Competitor study:** fetch the live listings of 3–5 same-category apps, read
the method (keyword-first title, problem-first opening, CAPS bullet blocks,
asset craft) — never copy their claims/assets. Notice what they *all* do, and
what none of them mentions (a second tool, a real limit) — that gap is your
listing's edge.

---

## 5. Category, tags, contact

**Grow users → Store settings.**

- **Category:** closest match (Productivity, Tools, etc.) — main browse surface.
- **Tags (≤5):** Google's list only; honest ones. Changes can take up to 24 h.
- **Contact details:** support email (domain you own), optional phone, website.
  Shown publicly.

---

## 6. App content declarations (Policy → App content)

### 6.1 Privacy policy
A live HTTPS URL that actually describes what the app does. Play cross-checks
it against the Data safety form. See `13` for the website/privacy/DNS details.

### 6.2 Sign in details (formerly "App access")
If any part needs a login, choose **Yes** and add credentials + steps:

- Create a **dedicated review Google account** (never your personal one).
- **Turn 2FA off** on it — reviewers cannot use 2FA.
- Give email + password and **English** instructions with **exact button
  labels** and what success looks like.
- Keep the password valid until review is done; watch the account's inbox.
- Never reuse the internals-test account for the closed test, and don't use
  the same account in two tracks: *"A user who opts into your app's internal
  test is no longer eligible to receive an open or closed test."*

### 6.3 Ads
"No ads" unless you actually show ads (then declare the ad SDK).

### 6.4 Content rating
IARC questionnaire — answer honestly (violence, fear, sexuality, language,
drugs, gambling, user-generated content, ads, purchases, location, user
interaction, AI content). Saving is not submitting: review the Summary, Save.

### 6.5 Target audience
Age bands: under 13 triggers Families policy (extra requirements). Most utility
apps pick **18+** or **13+**. "Designed for children?" → honest answer.

### 6.6 Data safety
Users see this before installing. Answer for **every SDK**, including Google's
own (Crashlytics, Analytics, Ads):
- collected / shared / both, **required or optional**, and **why** (App
  functionality, Analytics, Advertising, …). Only what actually leaves the device.
- Encrypted in transit: Yes (HTTPS).
- Data deletion: Yes + URL if offered.
- Children: No unless targeted.
- Keep it **identical to the privacy policy**.
- Watch each data type's purpose: e.g. "App interactions" must be **Optional +
  Analytics** if analytics is opt-in — a wrong row in the submitted version
  needs a correction batch later.

### 6.7 The rest
Government apps (No), Financial features (No), Health (No), Trader status
(inherits account; confirm + optional Terms URL).

### 6.8 Late surprises on submit

- **Advertising ID declaration** blocks submission even after answering "No":
  the `AD_ID` permission is merged from an SDK inside the bundle (e.g. Firebase
  Analytics). Either answer **Yes → Analytics** or block the permission in
  `app.json` (`android.blockedPermissions: ["com.google.android.gms.permission.AD_ID"]`)
  and ship a **new versionCode**.
- **AI-asset declaration:** if listing assets are script-composed text/shapes
  around **real captures**, answer **"Don't label assets"** — the pixels are the
  app's own screens.

---

## 7. Uploading a release

**Test and release → Testing → Internal testing → Create new release.**

1. Upload the `.aab` (Play parses versionCode/versionName from the bundle).
2. Release notes (short, user-facing).
3. Testers: add your own account for internal.
4. **Save → Review release → Start rollout.**
5. Wait (minutes to hours), install from the internal-test link and **test the
   Play-installed build** — especially sign-in (error 10 = a SHA-1 is missing,
   see `11`).

- Every upload needs a **higher `versionCode`**; never change the package name.
- **"Version code N has already been used"** across tracks: Play never accepts
  the same versionCode twice — **Promote release** from the track that already
  has it instead of uploading again.
- Submissions batch several changes (listing + declarations + track). Watch
  **Publishing overview → Submission activity**: a submission shows
  **Published** once Google approved it (closed/production tracks need review).
- The first look at a test build may show a bare page (`<package> (unreviewed)`,
  generic icon) — normal until the listing is reviewed.

### Tracks

| Track | Who | Review | Use |
|---|---|---|---|
| Internal testing | up to 100 testers you add | fast | Smoke test the Play-signed build (especially sign-in) |
| Closed testing | Google Groups / email lists, unlimited via Groups | Google review required | The real beta; **counts toward the production gate** (`15`) |
| Open testing | anyone with the link | review | Public beta — unlocks only **after production access** |
| Production | everyone | review | Release, staged rollout 1% → 100% |

---

## 8. The production gate (new personal accounts)

1. Closed test with **≥12 testers opted in continuously for 14 days**.
2. **Dashboard → Apply for production** (3 sections of questions; be concrete).
3. Google reviews the application (≤7 days) → then production rollout.

Subtleties, Google Group setup and the application answers: `15`.

---

## 9. Play App Signing / SHA-1 / OAuth

Every trap and fix: `11` §7. Summary: Play re-signs with Google's keys →
register the Play fingerprints (three keys in 2026) in Google Cloud OAuth
clients (one client per fingerprint), Firebase SHA1, and the API-key Android
restriction; publish the OAuth consent screen; prove with a Play-installed
sign-in.

---

## 10. Review and rejection avoidance

Google reviews every release (automated + human). The most common causes of a
rejectable first submission:

- the reviewer can't log in (no test account, 2FA on, expired password, a
  missing SHA-1 so Sign-In fails);
- the privacy policy URL is dead or contradicts Data safety;
- the app crashes on launch or on a core feature;
- the listing claims features/permissions the app doesn't have (or is missing
  required disclosures);
- sensitive permissions without the required declaration form;
- target API level too old (target API requirement changes every year — live).

Status lives in **Publishing overview**; reject reasons arrive there and by
email. Fix the exact field, resubmit — don't guess-fix unrelated things.

---

## 11. Quick final checklist

- [ ] Device verification done
- [ ] Listing text + icon + feature graphic + screenshots uploaded (claims verified)
- [ ] Category + up to 5 honest tags, contact email/website
- [ ] Privacy policy URL live, matches Data safety
- [ ] Review account created (2FA off) + English steps in Sign in details
- [ ] Ads / content rating / target audience / data safety / government /
      financial / health / trader declarations done; Advertising ID answer matches SDKs
- [ ] AAB (higher versionCode) on internal, installed from Play, **signed in**
- [ ] Closed testing live; Google Group added; invite message posted + pinned;
      opt-in link works on a second phone
- [ ] ≥12 testers opted in continuously 14 days → apply for production
- [ ] Production access granted → rollout 100%
- [ ] After launch: open testing for the community; store URL in website/README/
      GitHub description; custom store listings + promo video + review moment

---

## 12. Pitfalls we actually hit

| Symptom | Cause | Fix |
|---|---|---|
| `Could not find method firebaseCrashlytics()` during the AAB build | Crashlytics Gradle plugin applied after the `android {}` block | move `apply plugin` to the top of `app/build.gradle` (`11`) |
| Google Sign-In error 10 on the Play build | Play signing SHA-1 missing on the OAuth client | one Android OAuth client per fingerprint (`11`) |
| OAuth client form refuses a second SHA-1 | new console UI stores one fingerprint per client | create a new client per fingerprint |
| Crashlytics empty on Play builds | API key restricted to the upload SHA-1 only | add Play SHA-1s to the API-key Android restriction |
| Testers can't join the closed test | tester list expects a **Google Group**, not individuals | add `group@googlegroups.com` to Testers → Google Groups |
| An account from internal testing can't join the closed test | Play: one test track per account | use different accounts |
| "Version code N has already been used" on a second track | same versionCode never accepted twice, even across tracks | **Promote release** from the track that has it |
| "Item not found" after opening the store link | wrong Play account, or track not propagated yet | same account as the tester list; wait ~15–60 min; use the opt-in page (`15`) |
| "Content unavailable" opening the Google Group link | group hides conversations from non-members | Who can view conversations = Anyone on the web (`15`) |
| Play page is `<package> (unreviewed)` with a generic icon | unreviewed test build | normal; real listing appears after first review |
| Advertising ID declaration blocks even after answering "No" | `AD_ID` merged from an SDK in the bundle | answer Yes → Analytics, or block the permission + new versionCode |
| AI-assets declaration screen | Play asks about AI-generated assets | script-composed layout around real captures → **Don't label assets** |
| Screenshots rejected / sized wrong | alpha, wrong size, clutter | crop status bar, 1080×1920 RGB no alpha, 2–8 files |
| Website says one thing, store says another | copy drifted | one source of truth for listing copy; re-check live policies first |
| Listing copy contains "Free"/"No ads"/"#1" | deal words banned in promo/metadata | rewrite as a factual feature statement |
| App "has no permissions" claim wrong | merged manifest declares capped storage perms | verify merged manifest before claiming anything |
