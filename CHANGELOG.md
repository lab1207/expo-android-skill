# Changelog

All notable changes are released with a version tag (`v1.0.0`, `v1.1.0`, â€¦). Scheme: MAJOR = kit-interface or file-contract change (equipped apps must adapt), MINOR = new lesson/guide/template (drop-in), PATCH = wording/fix with no behavior change.

## Unreleased

- **MINOR new part-folder `publish/` — Google Play launch, end to end** (generalized from a real launch, Dec 2026): `11-release-build-and-signing.md` (one-way doors, prebuild-proof signing/keystore outside `android/`, config-plugin traps + ordering, AAB vs APK + app-size pass, R8 + Crashlytics symbol upload incl. Hermes JS map, the **SHA-1 / Play App Signing / error 10** registry map, OAuth consent publishing + brand-unique logo), `12-play-store-publishing.md` (developer account + device verification, app entry + Free one-way door, listing/ASO + asset specs + claim check, every declaration incl. Data safety + Advertising ID + AI-assets, uploads/tracks/review/production, pitfalls table), `13-play-policy-and-privacy.md` (live-policy check routine, ranking levers, pricing, copy promise rules, release gates, privacy truth, launch website + support inbox DNS, 30-day ASO), `14-release-security-audit.md` (secrets incl. git history + bundle, signing, merged manifest, deep links/share intents, deps, honest residual risks), `15-closed-test-tester-playbook.md` (12-testers/14-days gate, Google Group settings + welcome message + post + pin, opt-in link vs store link, invite message, production application answers).
- **MINOR kit: `kit/play/`** — `check-play-policies.mjs` (live Play policy page checker with snapshot + exit 1 on change) and `with-release-hardening.js` (release-only manifest overlay + ProGuard keep rules plugin template, idempotent, unit-testable).
- **MINOR `testing/08-mistakes.md` + `testing/07-troubleshooting.md`**: new sections **H release/Play**, **I tester community**, **J app engineering** — lessons 58–100 (Play SHA-1 / 3 keys / one client per fingerprint, Crashlytics Gradle plugin ordering, R8 + symbol upload, keystore outside `android/`, deal words + "free forever" rule, live-policy rule, versionCode across tracks, test-track exclusivity, AD_ID declaration, Google Group visibility + pinning + opt-in vs store link, 15-min propagation, share-intent text-branch + cold remount, vector icon bloat, allowBackup merger, splash, site auto-deploy, OAuth logo, npm audit classification, stale docs) + ~30 new symptom→fix rows.
- Router/AI_PROMPT/README/`setup/04` updated: publish triggers + routing, Play publish step, lock one-way doors early (package name, keystore, OAuth/Firebase plan, privacy URL + support inbox).
- `design-inputs.md`: the outside design chain with honest roles — screenshot-to-code loop method only, taste audit method, diagram-design for docs only, dicebear avatars approved, ip-as-logo gated. Methods flow in; copied screens/code/assets never do.
- MAJOR removal: design system deleted (09 UI/UX Engine, 11 screen patterns, whole design/ folder) — visual system is now developer-owned. All live references scrubbed (SKILL router, AI_PROMPT, README engine section/map/rules, build/10 build/UI/After-V1/prompt-pack wording, setup/04 foundation step).
- `design/11-screen-patterns.md`: solved blueprints for 7 screens (welcome, auth sheet, paywall, receipt, history, processing, settings) + copy formulas + taste audit — pick, fill with own data, prove. This is the fast-follow mechanism.
- `build/10` §6: adversarial self-review gate — argue against your own screen in writing every round (3 specific cheapness judgments, fix or one-line justify each). Checklist-clean-but-ugly ships when the builder judges its own work.
- `build/10` §6: refinement never launders copying (restyled copies stay derivative — clean-room is the only protection) + approved outside inputs only (DiceBear-class procedural assets, credited open-archive photos, commercially-free generated art).
- `build/10` §6: generate → render → compare → refine loop (max 3 rounds) + generated-code ban (screenshot-to-code-style output is web-only and reuses screenshot assets — never paste into the repo).
- MAJOR restructure: guides grouped into part-folders (`setup/`, `dev-loop/`, `testing/`, `design/`, `build/`, each with a README) — same files, same numbers, new paths. All references updated (SKILL router, AI_PROMPT, README map, in-guide links, `kit/` → `../kit/`). Re-read CHANGELOG + router after pulling.
- 10-mvp-speed-and-feel: §6 screen-to-screen match proof — match table per flow (their screen → our screen → what transfers → deliberately skipped + reason) + side-by-side screenshots required before any screen counts as done. Studying without matching is not done.
- 04-new-app-checklist + SKILL: store-assets step 10 (adaptive icon, feature graphic, own-words listing, keeper screenshots, privacy URL, rating) — clean-room covers the listing too.
- 10-mvp-speed-and-feel: saved the REA→OpenCode connection process (§5 setup: setup-picker path, manual `opencode.json` fallback with pinned `--mcp` command, 3-step validation) so any machine can reproduce it.
- 10-mvp-speed-and-feel + SKILL: REA is now a mandatory full-potential lane (§5) — device + APK + resources always, network/SQLite/web/Flutter as applicable, notes-then-close, clean-room + lawful-use hard rules. No part of REA stays unused.
- 08-mistakes: lesson 57 — context function identity in effect deps re-ran a long pipeline mid-flight and swallowed navigation (snapshot quota gates at mount, stable deps only).
- 10-mvp-speed-and-feel + SKILL + AI_PROMPT: Build-Done Loop (capture → learn → build → UI → prove → repeat, one flow at a time, proof at every stage, "app done" checklist) — the closed loop from competitor capture to finished app.
- 10-mvp-speed-and-feel + SKILL: optional REA deep-dive (§5) for unanswered how-it-works questions — device lane over existing adb, APK lane needs headless JADX + JDK, decompiled output never pasted (notes → clean-room rebuild), lawful use only.
- 10-mvp-speed-and-feel + SKILL: Benchmark & Beat now covers existing apps per-flow (pick one weak flow, benchmark 2–3 apps for just that flow, rebuild only those screens; After V1 rules unchanged).
- 10-mvp-speed-and-feel + SKILL + 04 + AI_PROMPT + README: "I want to build [X]" now auto-runs Benchmark & Beat (install 3–4 same-category apps, walk 1-by-1 into `benchmarks/`, synthesize best-of-3 into features + design). Clean-room hardened: same direction OK, 100% own code, never the same app — always better/faster/cleaner. Benchmark mandatory for every new app in Speed Workflow + 04.
- 10-mvp-speed-and-feel + README: integrated Clean-Room Competitive Deconstruction (REA pattern) for legally and cleanly extracting features from competitor apps and target APKs.

- 09-ui-expensive + AI_PROMPT: established Autonomous UI/UX Protocol for backend developers (AI takes 100% design ownership, automatic data-to-UI mapping engine, and zero design overhead for developers).

- 09-ui-expensive: added Android vs iOS platform ergonomics (Material You vs Apple HIG, edge-to-edge navigation insets, back gestures, haptic feedback, and cross-platform parity without code sprawl).

- 09-ui-expensive: upgraded to World-Class UI/UX Engine (incorporates top Google/Claude design principles, bans AI tells, 60-30-10 color rule with tone-on-tone accents, layered depth, tactile micro-interactions, and Master UI/UX prompt for any app on the planet).

- 09-ui-expensive + 04-new-app-checklist: established universal backend-developer UI framework for ANY future app (Day 1 anchor reference app, 4-destination feature placement rules, 4-box anatomy, and Essential 8 primitives).

- 09-ui-expensive: added Zero-Guesswork UI Design workflow (3-step reference workflow with Refero.design, Screenlane/Appshot, and Play Store; 4-box screen anatomy; deconstructing references into the Essential 8 primitives; and UX-first prompt pattern).

- 09-ui-expensive: updated with full mobile design system rules (light/dark token parity, dark-mode ink contrast rule, the Essential 8 core UI components, single dominant CTA focus, touch targets, and zero-hardcoded-color rule).

- Launcher: fall back to plain `MainActivity` launch when the `exp+slug` deep link is unresolvable (plain run APKs register only the app scheme); lesson 56 + `07` row.

- Strengthen `SKILL.md`: short triggers (â€œfollow the skillâ€), auto-routing table, self-activation description, and â€œskill was updatedâ€ protocol.
- README: â€œJust say thisâ€ section so users need not name individual files.
- Add â€œAfter V1â€ section + prompt to `10-mvp-speed-and-feel.md`.
- Add `10-mvp-speed-and-feel.md` (ideaâ†’V1, onboarding, motion, screenshots).
- Add `09-ui-expensive.md` (tokens, components, presets, good vs risky changes).
- Initial skill: 01â€“08 + kit + mistakes + evolution protocol.
