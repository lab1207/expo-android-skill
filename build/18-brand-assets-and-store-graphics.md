# 18 — Brand Assets & Store Graphics (icon, splash, screenshots, feature graphic, logos)

Everything visual that ships with the app or its listing, and **how to make it
with scripts** so it is reproducible, on-spec and repaintable in one command.
App-agnostic. Rules checked against live store specs Dec 2026 — re-check via
`../publish/13`.

**Golden rules**
- **One script per asset family.** Hand-resizing in an image editor loses
  specs/alpha consistency. A node script (sharp + SVG) reads the committed
  source art + brand tokens and writes every size; run again after any change.
- **Verify by reading the output**: script asserts size/channels/no-alpha; the
  agent opens the PNG and reads it visually. Never judge by file size.
- **Real captures only** in store assets (from the shipped build; status bar
  cropped, personal data scrubbed). Never fake UI.
- **No deal words / ranking claims** ("Free", "No ads", "#1", "100% free") in
  store assets — factual statements only.
- **Clean-room:** competitor assets/text are reference-only; never copied.

---

## 1. What exists and where it lives

```
assets/
  brand/
    source/            committed source art (so a fresh clone regenerates all)
    icon.config.json   colours/config for a code-drawn icon (alternative path)
    oauth-candidates/  option renders for review
  images/              generated app assets (icon, adaptive layers, splash, marks)
  play/
    feature-graphic-1024x500.png/.jpg + alt-text.txt
    screenshots/full/en/       raw device captures (1080 wide, status bar cropped)
    screenshots/designed/en/   composed 1080x1920 ads + alt-text.txt
    beta-invite-card.png       tester-invite image card (1080x1350)
scripts/
  use-downloaded-assets.mjs        source art → every launcher/splash/web icon
  generate-icon.mjs                alternative: code-drawn icon from config
  build-play-screenshots-v2.mjs    raw captures → designed 9:16 ads
  generate-play-feature-graphic.mjs
  generate-oauth-logo.mjs
  generate-beta-invite.mjs
```

Every generated file has one generator. If the design changes, edit the data
table at the top of the script and re-run — never edit generated PNGs.

---

## 2. App icon, adaptive layers, splash (the launcher set)

**Source of truth = the user's artwork**, committed in two forms: the art on a
transparent canvas (`*-transparent-1024.png`) and on its own solid canvas
(`*-1024.png`). All outputs derive from one helper `artLayer(size, scale,
{trim})` so launcher, splash and in-app mark always share proportions.

| Output | How it is built | Size / format | Notes |
|---|---|---|---|
| `icon.png` | trim transparent margin → art at **70%** on the art's own bg | 1024 opaque | legacy Android icon + iOS. A 70% square has a 99% diagonal → a circular launcher mask never cuts corners. **Trim first**: an untrimmed tile at 82% was actually only 56% (tiny icon floating in a square). |
| `play-icon-512.png` | same construction as icon.png | **512×512, 32-bit RGBA PNG, alpha fully opaque**, sRGB, ≤1024 KB | Play Console **App icon**: full square (Play applies its own corner mask), no shadow, keyline grid on a solid brand bg for distinct shapes. A 24-bit RGB PNG is NOT what Play asks for. |
| `android-icon-foreground.png` | art at **66%** of canvas | 1024 transparent | adaptive icon — only the centre 66% is visible in any mask |
| `android-icon-background.png` | solid art-bg fill | 1024 opaque | kept for a `backgroundImage` switch; `app.json` may use `backgroundColor` instead |
| `android-icon-monochrome.png` | **the brand glyph** extracted by colour threshold (dark warm W-style mark), bounding-box cropped, centred at 56% | 1024 transparent | Android 13+ themed icon. Using the artwork's alpha silhouette gave a **blank white square** because the art is an opaque tile. |
| `splash-icon.png` | trim → art at 88% | 512 transparent | native splash (`imageWidth: 150`) — stays inside Android's 192 dp circle |
| `favicon.png` | trim → art at 88% | 48 opaque | web favicon |
| `brand-mark.png` | trim → art at 100% | 256 transparent | in-app header tile (tile rounding done by the component) |

**sharp pitfalls that cost us:**
- `fit: 'contain'` pads with **opaque black** unless you pass
  `background: { r:0, g:0, b:0, alpha:0 }` — a black line appeared at the art's
  bottom edge until fixed.
- `removeAlpha()` → 3-channel (24-bit) PNG; `ensureAlpha()` → 32-bit RGBA whose
  alpha is fully opaque. Play's app icon needs the **32-bit** file; Play's
  feature graphic needs **24-bit, no alpha**. Verify `channels`/`hasAlpha`.
- Mask-safe scales: legacy 70% (circle mask), adaptive 66%, splash 88%, themed
  glyph 56%. Always read back the PNG and look at it in a circular masked
  context.

**app.json + splash:**
- Adaptive background + legacy icon background must match the art's own canvas
  so there is no seam; splash background must match the app's `Splash` token
  (same hex in both `app.json` and theme) — a stale background caused a
  green→blue launch flash until aligned to the brand light colour.
- Splash: **native splash only** (no JS overlay) — keep it until the cached
  session resolves (min ~650 ms, max ~1.8 s cap) then hide with the system
  exit animation; if restore still runs at the cap show a branded boot view
  (same bg + mark + small spinner), not a bare spinner.
- **Icons/splash are baked at prebuild.** After changing them the user runs
  `npx expo prebuild --clean --platform android` (then re-apply release
  signing). A plain rebuild ships the old icon.

**Alternative code-drawn icon:** a flat `icon.config.json` + SVG generator
(gradient tile, mark, optional badge) is handy before real artwork exists or
for quick iterations. Its modes: full / mark / foreground / background / mono /
splash. Keep it archived when the user's artwork becomes the active set.

---

## 3. Store screenshots — ads, not documentation

Method (from `ParthJadhav/app-store-screenshots`): each slide sells **one**
idea; the real UI is the proof.

- 2–8 phone screenshots, **9:16 at 1080×1920**, 24-bit PNG (no alpha) →
  eligible for Play's large-format promotion. Keep max side ≤ 2.3× min side.
- One headline (1–3 lines, 3–5 words per line, size ~84–96 on a 1080 canvas) in
  the **top third**; phone never overlaps the headline.
- A deliberate **gradient background** (pastel brand-tinted, never plain
  white) + soft radial glow + edge-only decoration (thin circles/dots at low
  opacity) — kept away from the copy.
- **One accent word per headline** in a second brand colour.
- The real capture (source 1080 wide, status bar already cropped) inside a
  **phone frame**: dark rounded rect (`rx ~72`), thin rim stroke, screen image
  clipped to a rounded rect (`clipPath`), soft drop shadow via blurred dark
  rect (`feGaussianBlur`) — and a slight rotation (`0 / ±3–4°`) for life.
- Optional **floating chip** (white pill card + coloured dot + one real fact,
  e.g. "Works offline") that slightly overlaps the phone edge.
- Vary the layout between slides; same font family throughout.
- **Typography:** bold geometric sans for headlines, regular/medium for chips
  (a locally installed font family list with a safe fallback, or ship the TTF).
  Estimate chip width from text length and clamp it inside the canvas.
- **Storyline (6 slides):** core action → scale/limit → result/shareable proof
  → history/management → second tool → settings (languages / light-dark).
- **Collector / verification in the script:** refuses missing captures; checks
  source width == 1080; **wipes the output folder first** so only current
  exports remain; flattens + removes alpha → asserts `channels===3 &&
  !hasAlpha && 1080×1920`; writes `alt-text.txt` (one line per slide).
  Then the agent **reads the PNGs** and checks: headline fully above phone,
  chip inside canvas, text legible at thumbnail scale.
- Never upload the same English screenshots into other locales' listings
  (placeholder folders are a trap); publish the English listing until real
  localized assets exist.

---

## 4. Play feature graphic (1024×500)

Live spec: **JPEG or 24-bit PNG (NO alpha)**, 1024×500, focal point central,
decoration at the edges, no device frames, don't reuse the app icon
prominently (it already sits next to it), no promo words, alt text required,
and **no repetition of the short description** (every asset adds a new fact).

Design that worked (final iteration):
- **App icon + WORKTOWAY wordmark lockup top-left**, clean brand background
  with soft shapes/wave at the bottom.
- **Headline (2 lines)**: one promise (e.g. "Convert in. / Share out.") — not
  a repeat of the short description.
- **3–4 factual bullets** with small coloured dots, each naming a real,
  different capability (include the second tool!).
- **1–2 real captures as floating white-framed cards** (rounded clip + soft
  shadow, slight rotation) — **no device frame**. Pick the most content-rich
  vertical crop automatically with a **row-energy scan** (sum of row-to-row
  pixel differences; choose the window with max energy) so the card shows the
  interesting part of the screen.
- Script also writes a **JPEG fallback** and `alt-text.txt`; asserts 1024×500
  RGB no alpha; read the PNG back visually.
- Iterate on user feedback (v6 in the reference build): "explain the app at a
  glance" = headline + bullets + real captures; drop anything that makes it
  dull or repeats other text.

---

## 5. OAuth consent logo (Google branding verification)

- Google's rule: the logo must **uniquely identify the brand** and not borrow
  another product's iconography. A generic folder/tile launcher artwork was
  rejected ("does not uniquely identify your brand and identity").
- Build it from **the brand's own mark + wordmark** in the brand colour
  **sampled from the artwork** (read the pixel colour, don't guess). Output
  **120×120** (upload) + 512×512 reference + a few `oauth-candidates/`.
- Technique: take the transparent monochrome glyph, **recolour** it by
  compositing a solid colour rect with the glyph as `dest-in` mask; render the
  wordmark as SVG text via sharp, `trim()` transparent margins to measure it,
  then place glyph + text with fixed padding. Verify: read the PNG at real
  size and 4× zoom — legible at badge size; no Google product names/marks.
- Same idea works for any brand logo that must be verified by a platform.

---

## 6. Tester-invite card (bonus asset)

A 1080×1350 (4:5) image for WhatsApp/Telegram invites:
light brand gradient, white rounded card, **app icon** (rounded clip via
`dest-in`), title "`<App>` beta test", 4 numbered steps drawn with coloured
circles + title/sub lines, a tinted "note" pill (the same-Google-account
reminder), footer domain. Script renders SVG + composites icon; verify
1080×1350 RGB no alpha and read it back. Links live in the message text (an
image cannot be clicked).

---

## 7. Design tokens + UI rules that keep assets and app consistent

- Define **one tokens file** (brand blue/deep/mid, accent orange/yellow, ink,
  muted, light/dark surfaces) and import it in both the app theme and the
  asset scripts — screenshots and app use the same hexes.
- Light + dark parity: every surface/text token pair exists in both themes.
- No emoji as icons in the app (vector icon set, per-family imports — the
  root import bundles every font family, several MB saved).
- 48px touch targets, 4.5:1 contrast, labels on icon buttons (`accessibilityLabel`),
  visible focus.
- Screenshot = reference only; rebuild with own tokens + components
  (`../design-inputs.md`).

---

## 8. Asset QA checklist (before any Play upload)

- [ ] `icon.png` readable in a circular mask (corners not cut); no text clutter.
- [ ] `android-icon-foreground/background/monochrome` present; themed icon is a
      real glyph, not a blank square.
- [ ] `play-icon-512.png` = 512×512 **32-bit RGBA**, opaque alpha, ≤1 MB.
- [ ] splash bg hex matches theme token; native splash only; no colour seam.
- [ ] after any icon/splash change: `prebuild` was run (user) + build verified
      on device.
- [ ] screenshots: 2–8 files, 1080×1920 24-bit RGB no alpha, headline above
      phone, real captures, status bar clean, no deal words, alt text written.
- [ ] feature graphic: 1024×500 24-bit PNG no alpha + alt text, no device
      frame, no deal words, adds facts not in the short description.
- [ ] OAuth logo: brand-unique, 120×120, legible at badge size.
- [ ] every generated PNG was **read back visually** and its metadata asserted.
- [ ] no competitor assets/text; no placeholder localized screenshots.

## 9. Symptom → fix

| Symptom | Cause | Fix |
|---|---|---|
| Icon looks tiny floating in a square | scaled untrimmed source art | `trim({threshold})` the transparent margin first, then scale (70% legacy) |
| Icon corners clipped by circular mask | tile drawn too large | draw tile ≤70% of canvas (70% square → 99% diagonal) |
| Black line at art edge after resize | sharp `contain` pads opaque black | pass transparent background `{r:0,g:0,b:0,alpha:0}` |
| Themed icon is a blank white square | used opaque tile's alpha silhouette | extract the brand glyph (colour threshold mask) and centre it |
| Play rejects icon format | 24-bit RGB instead of 32-bit | `ensureAlpha()` → RGBA with opaque alpha, verify `channels===4` |
| Feature graphic rejected / wrong | alpha or wrong size | flatten on bg, `removeAlpha()`, assert 1024×500 RGB |
| Screenshot has alpha / wrong channels | SVG canvas kept alpha | `.flatten({background}).removeAlpha()` then assert metadata |
| Screenshot folder has old/stale files | outputs not cleaned | `rm -rf` output dir at the top of the generator |
| Headline overlaps phone | fixed layout not sized for 3 lines | reduce head size / raise phone start for 3-line slides |
| Chip text runs off canvas | fixed x | estimate chip width from text length, clamp x to `[24, W-w-24]` |
| Store screenshots identical in every locale | copied English captures | never upload placeholders — English listing only until real assets |
| Icon change not visible after rebuild | baked at prebuild | user runs `npx expo prebuild --clean --platform android` then build |
| Splash colour seam | `app.json` splash bg ≠ theme token | use one shared hex in both |
| OAuth logo rejected | generic icon, not brand-identifying | wordmark + own mark, sampled brand colour, no third-party iconography |
