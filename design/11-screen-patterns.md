# 11 — Screen Pattern Library (pick the blueprint, fill it, prove it)

Goal: never compose a screen from zero. Every common mobile screen already has a solved shape below —
4-box anatomy + Essential 8 primitives + own brand/words. Pick the blueprint, fill it, prove it on hardware.

All blueprints obey `design/09-ui-expensive.md`: tokens only, ink-checked both themes, one dominant CTA ≥56px,
touch targets, pressed/loading states, haptics on primary actions.

---

## How to use this file

1. Name the screen you need (welcome, paywall, receipt…).
2. Copy its blueprint zones (Header / Core / Body / Footer).
3. Fill with YOUR data, words, and brand. No competitor text, images, or assets — ever.
4. Prove per `build/10-mvp-speed-and-feel.md` §6 (match table + side-by-side + ≤3 rounds).

---

## 1. Welcome / onboarding entry

- **Header:** brand mark + name left; ONE utility pill right (plan/quota or language).
- **Core:** two-line value headline (line 2 in brand accent) + ONE big visual showing the payoff (mock, badge with live count).
- **Body:** nothing. No paragraphs, no feature lists. One sub-line max if the value needs a bridge.
- **Footer:** ONE full-width pill CTA (brand or neutral) → core action or auth sheet. Below it: one quiet helper link + one-line trust caption + terms line.
- **Proof:** all text readable both themes; CTA ≥56px with haptic; sheet (if any) has handle + terms.

## 2. Auth bottom sheet

- **Chrome:** drag handle, dismiss-outside (no dead end), optional help link top-right.
- **Core:** short headline + ONE provider CTA (pill, logo, ≥56px).
- **Body:** coaching steps ONLY if the flow has a known trap (e.g. a permission checkbox that silently breaks conversion) — numbered, highlighted trap step. Otherwise no body.
- **Footer:** "Not now" / skip + terms line. Never a dead end, never a forced choice.
- **Proof:** opens and closes cleanly; error text inline (never redbox); dark + light.

## 3. Paywall / upgrade

- **Core:** emblem + honest headline (never count what you sell) + one-line value subhead.
- **Reassurance row:** 2–3 pills with TRUE claims only (one-time, no subscription, private). No fake trials, no fake discounts, no fake urgency.
- **Body:** benefit list (icon + label + one-line body each), then plan selector (radio cards, yearly marked best value) or single honest price box.
- **Footer:** ONE purchase CTA (plan-aware label) + restore link + one-line trust caption (secure payment, restore terms).
- **Proof:** free user sees honest fallback until billing is configured; cancel path silent (no error alert on back-out); dark + light.

## 4. Success / receipt

- **Core:** status band (check emblem + headline + context line: today/quota).
- **Body:** detail cards (what was made, where it lives, link row with open action).
- **Actions:** circular action row (open/copy/share/more — `IconCircle` buttons with labels).
- **Footer:** ONE "do more" CTA + tiny viral line (share the app, one line only — never a promo card competing with the CTA).
- **Proof:** link opens the real artifact; copy confirms with toast; dark + light.

## 5. History / records

- **Header:** title + count pill.
- **Core:** ONE summary card (live count + lifetime total).
- **Body:** month-grouped `ListItem` rows (icon, title, subtitle date, copy/share accessories). Friendly `EmptyState` with CTA when zero.
- **Footer:** none (list screen) — or ONE contextual CTA in the empty state only.
- **Proof:** cold-open loads on mount; dates relative (Today/Yesterday); dark + light.

## 6. Processing / mid-state

- **Core:** animated mark + headline + file card (icon + name + `File X of N` for batches).
- **Body:** determinate progress where possible; rotating status messages; ONE reassurance line (keep app open).
- **Footer:** text-only Cancel (muted). Never a dead spinner without context.
- **Proof:** reaches success or a friendly retryable error — never stuck forever (snapshot async gates at mount; stable effect deps).

## 7. Settings / profile sheet

- **Core:** avatar + name + account + plan pill.
- **Body:** grouped rows (restore, share, sign out — danger tone last). DEV-only testing section stays `__DEV__`-gated, never in release.
- **Footer:** Close. Drag handle + dismiss-outside.
- **Proof:** sign-out returns to entry; state restores on next launch; dark + light.

---

## Copy formulas (own words, always)

- Headline: verb + object + payoff. ("Turn Excel into a live Google Sheet.")
- Sub-line: remove the objection. ("No computer needed. No typing.")
- CTA: verb-first, ≤4 words. ("Convert more files", "Continue with Google")
- Trust: mechanism, not promise. ("Files stay in your Drive" — not "100% safe!")
- Price: one number, one model word. ("One-time payment", never "only" + strikethrough lies.)

## Taste audit (run per screen, per round)

Fail the screen if ANY hold: centered card floating on empty canvas; generic blue/gray; robotic placeholder copy; flat dead buttons; competing equal-weight CTAs; text unreadable in either theme; off-scale spacing/radius; hardcoded colors; missing pressed/loading/empty states. Fix top three, re-prove, next round.
