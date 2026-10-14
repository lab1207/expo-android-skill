# design-inputs.md — Outside design tools: role + limits each

These tools feed the design process. None of them replaces clean-room (notes → independent rebuild).
Rule of the chain: ideas and methods flow in; copied screens, code, and assets never do.

## 1. screenshot-to-code → the loop method only

Use: generate → render → compare → refine rounds (already `build/10` §6).
Never: its code output (HTML/Tailwind/React — not React Native) and its extracted assets
(real logos/images lifted from screenshots — banned, see `testing/08` lesson 54).

## 2. taste-skill → the audit method + product-UI taste

Use: audit-first workflow (audit layout/spacing/hierarchy, then fix); `minimalist` / `soft`
variants for calm product UI; real pictures with credit.
Limits: the default skill targets public websites, not app screens — adapt, don't transplant.
Refinement never launders copying: a restyled copy stays derivative (see `testing/08` lesson 54).

## 3. diagram-design → docs and decks only

Use: architecture/flowchart/sequence diagrams for documentation and articles.
Not app UI: it draws diagrams, not screens. No role in Benchmark & Beat or screen building.

## 4. dicebear → avatars and placeholders (approved)

Use: procedural avatars for placeholders, empty states, test profiles.
Never the logo. Licensed for reuse — the only commit-safe art source on this list.

## 5. ip-as-logo → mascots only, gated

Use: cute IP mascot directions ONLY when (a) the source is explicitly free for commercial use
and (b) the project owns top-tier image-model access. Otherwise skip — a mascot is a brand
decision, not a default, and never a substitute for the app's own mark.

## The chain, in order

Benchmark captures → plain-English notes → independent rebuild (own code/brand/words) →
§6 rounds (loop method from 1, audit method from 2) → approved inputs only (4, or 5 if gated) →
side-by-side proof. Docs diagrams (3) live outside the app repo loop.
