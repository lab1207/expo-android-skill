# Security Policy

## Scope

This repository contains markdown guides and helper scripts. It has no server
and no runtime dependency. The security issues we care about:

- a secret accidentally committed (keystore, password, token, `.env`,
  `google-services.json`, OAuth client IDs, signing fingerprints);
- a script in `kit/` or `scripts/` that could damage a device or leak data;
- a guide that tells people to do something unsafe (e.g. ship a debug-signed
  release, expose a key, ignore a permission declaration).

## Reporting

Please **do not** open a public issue for a sensitive report. Use GitHub's
**Security → Report a vulnerability** (private) on this repository, or contact
the maintainer listed on the GitHub profile. We aim to respond within a few
days.

## Automated checks

`node scripts/verify-skill.mjs` (also run in CI on every push/PR) scans the
repo for personal identifiers, local user paths, emails and SHA-1 fingerprints,
and verifies JSON/JS/PowerShell syntax and routing integrity.

## Hard rules for contributors

- Never commit keystores, passwords, `.env` files, `google-services.json`,
  real device serials, real SHA-1 fingerprints or personal emails.
- Keep `.ps1` scripts pure ASCII and free of hard-coded machine paths.
- Scripts must only inspect the connected device; `install`/`uninstall` only
  when the user asks.
