# 13 — Live Play Rules, Privacy Truth & the Launch Website

The rules that decide listing copy, pricing, declarations and release gates are
**Google's live pages**, not anyone's memory. Google edits them without notice
(target API deadlines, metadata limits, data-safety wording, test requirements).

---

## 1. Rule zero: check the live rules first

Before **any** Play decision (listing copy, tags, pricing, monetisation, gates,
assets):

1. Run the live policy checker: `node scripts/check-play-policies.mjs`
   (template: `../kit/play/check-play-policies.mjs`).
   - Fetches the official Play Console help pages, compares them with a stored
     snapshot (`docs/play-policy-snapshot.json`), prints changed sentences.
   - Exit codes: **0** unchanged · **1** a rule changed · **2** network error.
   - `--update` accepts the new wording after a human re-reads the page.
2. If exit 1: open the changed URL, read it, decide what it changes in the
   listing/declarations/gates, update docs + copy, then `--update`.
3. Keep a short "what the rules mean for us" doc next to the snapshot.

Pages worth tracking (IDs in the kit template): metadata / listing best
practices · category + tags · custom store listings · preview assets · discovery
ranking · target API policy + deadlines · data safety form · user data policy ·
functionality · spam · impersonation · deceptive behaviour · payments +
subscriptions · service fee · app quality · review sign-in · account deletion ·
declare permissions · target audience · content rating · support · app size
limits · app bundles (AAB) · testing requirements (12 testers/14 days) · test
tracks · internal app sharing · device verification.

> The snapshot is a tripwire, not a substitute for reading: when a page changes,
> read the actual page.

---

## 2. Ranking — what Play actually says

Live Play docs name: **user relevance** (metadata: title strongest, short +
full description), **quality of the app experience** (icon, title, screenshots,
**video**, description, plus crash-free rate / ANRs), **editorial value**, ads.
Installs and retention compound it.

What that means in practice:
- Put the head keyword in the **title** first, brand second.
- Short description: one keyword phrase + one real differentiator, ≤80 chars.
- Full description: problem-first, scannable CAPS headings + bullets, natural
  language, no stuffing, no repetition of the short description.
- Set category + up to 5 honest **tags** (easy win most new apps skip).
- Add a **promo video** if you can (named ranking element).
- The **review-request moment** (after a successful action) is the only lever
  that compounds; never gate features for reviews.

---

## 3. Pricing

- Play: *"Once you've published, you can't change a free app to paid."*
  The lock is the **download price only**.
- Free download + **Play Billing** in-app product / subscription later is a
  normal model (big PDF/office/todo apps do exactly this). Start **Free**
  unless you are certain.
- **Automatic protection** ON (needs Play App Signing + AAB + `minSdk ≥ 24`).

## 4. Copy & promise rules (live metadata + deceptive-behaviour policy)

- **Deal words** are banned in the promotional/short-description field and on
  assets: "Free", "No ads", "#1", "Best", "100% free" → say what the app does
  instead.
- **No "Google"** in the app name (impersonation/metadata).
- **Never promise the future.** If the plan is "free now, paid later", do not
  write "free forever" anywhere (listing, app strings, onboarding, website,
  README). Say only what is true today: e.g. "free download, no ads, no
  watermark" — and be sure it IS true.
- Listing, website, screenshots and app UI must tell the **same** story. When a
  promise changes, search every surface for it (6 locales, README, GitHub
  description, website pages) and update all.
- Claims must be **verified against the build** — keep a claim-check table.

---

## 5. Release gates that silently block a submission

Re-checked live via the script; the usual suspects:

| Gate | What it does |
|---|---|
| **Target API level** | Uploads rejected when targetSdk below the current deadline — bump + rebuild before submission season |
| **AAB mandatory** | New apps upload bundles, not APKs |
| **Data safety** | Must cover every SDK, match the privacy policy and the app's actual behavior |
| **Permissions declaration** | Sensitive permissions (SMS, Call Log, etc.) need a declaration form; avoid unless core |
| **Advertising ID** | `AD_ID` permission merged from any SDK triggers the declaration even if you don't show ads |
| **Content rating / target audience** | Missing questionnaire blocks rollout |
| **App size** | 500 MB compressed download limit; mobile-data warning above 200 MB; Play splits AAB per device |
| **Testing requirements** | New personal accounts: 12 testers / 14 days closed test (`15`) |
| **Device verification** | New personal accounts must verify an Android device in the Play Console app |

Reality checks before declaring anything:
- **Permissions:** look at the **merged release manifest**, not memory. A
  SAF-based document picker needs no storage permission; an SDK may still merge
  `READ/WRITE_EXTERNAL_STORAGE` capped at `maxSdkVersion=32` (inert on 13+) or
  `AD_ID`. Never write "no permissions" unless the manifest proves it.
- **App size:** compare upload size vs download size; read `minSdk`/`targetSdk`
  out of the merged manifest or `aapt dump badging`.
- **Play Integrity API:** inert without your own backend verifying tokens;
  linking Cloud projects here does NOT register a sign-in SHA-1.
- **Automatic protection** annotation (`@PlayAutomaticIntegrityProtection`) is
  on a confidential/partners-only page — do not use.

---

## 6. Privacy truth (policy ↔ SDK ↔ app ↔ listing)

- **Crashlytics** sends crash/diagnostic data → declare it (Diagnostics +
  Device or other IDs), mention it in the privacy page.
- **Analytics** is a bigger step: it changes the privacy page, the Data safety
  form, the listing, and ideally needs an in-app opt-in toggle with
  auto-collection off by default. If you add it, update all four places
  together; if the listing says "no analytics", the SDK cannot ship without
  rewriting that line.
- **No servers ≠ no data:** Google Sign-In, Drive APIs and crash reporting are
  third-party processing — describe them honestly ("files stay on your phone /
  in your own Drive; crash reports go to Google").
- **Data deletion:** Play expects an account/data deletion path when accounts
  are used — a URL (can live on the website) + in-app path.
- Keep **privacy policy, Data safety form, listing text and the website**
  consistent sentence-for-sentence on the facts (what is collected, purposes,
  encryption, deletion).

---

## 7. The launch website + support inbox

A static site is enough (privacy, terms, homepage, contact) and takes an
afternoon:

- **Host:** static host (e.g. Cloudflare Pages). Deploy via CLI or connect the
  Git repo — **check whether the project is actually Git-connected** before
  assuming pushes auto-deploy; many CLI-created projects show "Git Provider:
  No" and need a manual redeploy command after every edit.
- **Custom domain + HTTPS:** verify HTTP 301 → HTTPS, HSTS + security headers,
  clean `/privacy` `/terms` URLs (the Play privacy URL must return 200).
- **Support inbox on a domain you own:** first check the domain's real mail
  setup (MX, SPF, DKIM, DMARC) in public DNS — do not build a parallel mail
  plan before confirming what already works. Verify DKIM (`selector._domainkey`)
  and DMARC (`_dmarc`) live.
- **Contact email:** when it changes, redeploy and verify the live pages
  (obfuscated emails in the HTML need decoding to verify).
- **Search Console:** domain property (TXT verify) + submit sitemap — also the
  domain-ownership proof Google asks for during OAuth branding verification.
- **Copy:** the site uses the same promise rules as the listing (no "free
  forever", no "no permission" claims that contradict the manifest).
- **Screenshots/alt:** reuse real captures; keep one source of truth for copy.

---

## 8. After launch — the 30-day ASO checklist

- Set the 5 tags if not done; fill every store field.
- Create **custom store listings** targeted at search keywords (A/B/C), keep
  the default listing clean.
- Record/upload a **promo video** (≤30–60 s: problem → one tap → result).
- Ask for a rating right after a successful action (no gating, no begging).
- Watch crash-free rate in Crashlytics; fix crashes before they hurt ranking.
- Re-run the live policy checker monthly and before every release.
