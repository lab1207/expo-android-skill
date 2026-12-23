# 14 — Pre-Release Security Audit (read-only, before the first upload)

Run this before shipping the release build / uploading to Play, and repeat it
after big changes. It is a **read-only** audit: the agent greps, reads
artifacts and re-runs commands; **the user runs builds**. Evidence goes in the
session's `RESULT.md` / a SECURITY doc.

The file is a running log: **the last round is the current state**. Re-verify
earlier claims with real commands instead of trusting the prose — a multi-day
doc drifts.

---

## 1. Secrets

- Scan the working tree **and the entire git history** for keys/tokens/service
  account JSON/keystore passwords.
- Scan the **shipped JS bundle** (APK/AAB assets or `npx expo export` output)
  for secrets. What is allowed to be embedded: public identifiers (e.g. the
  public OAuth **web client ID**), Firebase config (public with restrictions).
  Anything else = rotate it and remove.
- `signing/`, `*.keystore`, `*.jks`, `release-signing.properties`,
  `google-services.json`-adjacent secrets: check `.gitignore`, never committed.
- `google-services.json` / Firebase API keys are not secrets by themselves, but
  they must be **restricted** (Android apps: package + signing SHA-1s).

## 2. Signing & artifacts

- `apksigner verify --print-certs` (APK) / `jarsigner -verify -verbose -certs`
  (AAB): signer is your release key, **not** `CN=Android Debug`.
- The release keystore is backed up (password manager + offline copy + private
  cloud, password separate).
- Debug-only things not in the shipped artifact: dev HTTP allowed only in debug
  (`usesCleartextTraffic=false` in release overlay), no dev-client OTA channel,
  Metro `localhost` meta-data is only a string (harmless).

## 3. Merged release manifest (count, don't guess)

- `allowBackup="false"` and `usesCleartextTraffic="false"`.
- Exact list of **exported components** (`exported="true"`): expect your
  launcher activity + possibly library components protected by
  signature-level permissions. Write down the real count — earlier claims like
  "only MainActivity is exported" were wrong once library components showed up.
- Exact permission list; cap storage perms with `maxSdkVersion` if merged from
  an older template; check for `AD_ID`, biometrics from secure-store, etc.
- App Links: `autoVerify` only if `assetlinks.json` will be served with the
  correct SHA-256; otherwise no autoVerify.
- OAuth redirect scheme: app scheme `yourapp://` — exported share/deep-link
  paths are a valid entry point; validate them (next section).

## 4. Code / deep links / share intents

- Zero `eval`, `new Function`, `WebView`, `innerHTML`, cleartext `http://` in
  app code (links open in browser via the OS).
- **Deep links + share intents are untrusted input:**
  - allow-list file extensions/MIME types; reject others with a visible message;
  - per-file size cap + total/batch cap + dedupe by URI/name;
  - never trust the file name as a path; derive paths from cache dir;
  - share payload can arrive with `EXTRA_TEXT` **and** `EXTRA_STREAM`/
    `ClipData` — take the stream/clip URI over the text branch.
- Tokens (OAuth access tokens/refresh) **never persisted** in plain storage and
  never logged; release logs are dev-only (no `console.log` of payloads).
- Auth gate: don't navigate before the navigator/auth state is ready (also a
  crash/cold-start bug — see `testing/08` H and `07` rows).
- Populate failures visibly (toast/alert) — no silent catches.

## 5. Dependencies

- `npm audit --omit=dev` (runtime) vs full audit (includes build tooling).
  Count by severity and record both.
- For every runtime advisory: prove whether the vulnerable code path actually
  reaches the shipped bundle (e.g. a web SDK pulled as a transitive dep but
  zero references in the Hermes bundle). Document it; do not hand-wave
  "deps are clean" if the audit output says otherwise.
- Keep packages on Expo-managed versions (`npx expo install --check`).

## 6. Honest residual risks (state them, don't hide them)

A static audit cannot prove "unhackable". Write the accepted risks:
- untrusted document parsers (xlsx/pdf) are bounded by size cap but still parse
  untrusted input;
- no certificate pinning (normal for consumer apps);
- exported share scheme/deep link can be triggered by other apps;
- shared links (e.g. Drive editor links) are public by design unless the user
  picks a private mode;
- debug-signed test builds should never be distributed as release.

## 7. Release hygiene checklist

- [ ] `signing/` gitignored; keystore backup exists (drive + offline)
- [ ] secrets clean in tree + full history + shipped bundle
- [ ] release artifact signed by the release key; verified
- [ ] merged manifest: backup off, cleartext off, permissions & exported components documented
- [ ] deep link/share validation caps in place and device-verified
- [ ] tokens not persisted/logged; release logs off
- [ ] runtime dependency audit classified; build-time-only findings documented
- [ ] privacy policy / Data safety / listing / website consistent with SDKs
- [ ] last audit round noted in the repo; stale claims corrected inline
