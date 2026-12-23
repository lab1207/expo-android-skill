# publish/ — From "app done" to live on Google Play

The store is a second project. Building the app is maybe 60% of the work; the
release build, the declarations and the tester gate are where first submissions
die. These guides are the whole path, generalized from a real launch.

| Guide | When |
|---|---|
| `11-release-build-and-signing.md` | Release keystore, prebuild-proof config plugins, AAB, R8, Crashlytics symbols, **SHA-1 / Play App Signing trap**, OAuth consent publishing |
| `12-play-store-publishing.md` | Play Console end to end: account, app entry, listing + ASO, asset specs, every declaration, tracks, review, production |
| `13-play-policy-and-privacy.md` | Live-policy checking routine, metadata rules, pricing, permissions, release gates, privacy policy + website + support inbox |
| `14-release-security-audit.md` | Pre-release audit: secrets, signing, manifest, deep links/share intents, dependencies, honest residual risks, keystore backup |
| `15-closed-test-tester-playbook.md` | The 12-testers / 14-days gate, Google Group setup, invite message, opt-in link vs store link, apply for production |

Kit templates: `../kit/play/` (live policy checker, release-hardening plugin).

**Rule zero for anything Play-related:** never work from memory. Google changes
its policy pages without notice — run the live check first (see `13`).

**Hard rules carried from the root skill:**
- The agent never runs builds/prebuilds — the user runs them; the agent prepares
  scripts, config plugins and read-only checks.
- No app names, no secrets, no keystores, no account emails in the skill.
