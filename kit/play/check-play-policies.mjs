#!/usr/bin/env node
// Live Google Play policy checker — READ ONLY. No build, no Metro, no Play API.
//
// WHY THIS EXISTS
// Google Play's rules change without notice (target API deadlines, listing
// limits, data-safety rules, monetisation rules, test requirements). Listing
// copy, pricing decisions and launch gates all depend on those rules being
// CURRENT. This script fetches the official help pages live, compares them
// against a stored snapshot (docs/play-policy-snapshot.json), and prints what
// changed so a human/agent can re-read the changed page before acting.
//
// SETUP (once per app repo):
//   mkdir scripts  (if missing)
//   copy this file to scripts/check-play-policies.mjs
//   node scripts/check-play-policies.mjs --update   # create the first snapshot
//   add docs/play-policy-snapshot.json to git (tracked)
//
// DAILY USE (before ANY Play decision — copy, tags, pricing, gates, assets):
//   node scripts/check-play-policies.mjs           # check, print diffs
//   node scripts/check-play-policies.mjs --update  # accept the new wording
//
// Exit codes:  0 = no change (or --update)   1 = a policy changed   2 = network error
//
// Rule this enforces: never copy Play rules from memory. If a page changed:
// open it, read it, decide whether it affects the app, update the docs and
// copy, then --update.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SNAPSHOT_PATH = path.join(ROOT, 'docs', 'play-policy-snapshot.json');
const UPDATE = process.argv.includes('--update');

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

// Official Play Console help pages (support.google.com/googleplay/android-developer/answer/<id>)
// that govern a launch. Each is mapped to WHY it matters.
// Page ids can move; if a page 404s or looks wrong, find its new id on
// support.google.com/googleplay/android-developer and update this list.
const PAGES = [
  { id: '9898842', key: 'metadata', why: 'Store listing text rules (title/description/CAPS/keywords)' },
  { id: '13393723', key: 'listing-best-practices', why: 'How to write the title, short + full description, assets' },
  { id: '9859673', key: 'category-tags', why: 'Category + up to 5 tags (a real ranking lever)' },
  { id: '9867158', key: 'custom-store-listings', why: 'Search-keyword-targeted listings (ASO)' },
  { id: '9866151', key: 'preview-assets', why: 'Icon / feature graphic / screenshot / video specs' },
  { id: '9958766', key: 'discovery-ranking', why: 'How Play ranks apps (relevance, quality, editorial)' },
  { id: '16561298', key: 'target-api-policy', why: 'Mandatory target API level for submissions' },
  { id: '11926878', key: 'target-api-requirements', why: 'Target API level deadlines + dates' },
  { id: '10787469', key: 'data-safety-form', why: 'Data safety form requirements' },
  { id: '10144311', key: 'user-data-policy', why: 'User Data policy (consent, minimisation)' },
  { id: '9898783', key: 'functionality-policy', why: 'App must do what the listing says' },
  { id: '9899034', key: 'spam-policy', why: 'Keyword stuffing / repetitive content' },
  { id: '9888374', key: 'impersonation-policy', why: 'Cannot imply a Google relationship' },
  { id: '17006354', key: 'deceptive-behavior-policy', why: 'No misleading claims' },
  { id: '9858738', key: 'payments-policy', why: 'If we ever charge, Play Billing is mandatory' },
  { id: '9900533', key: 'subscriptions-policy', why: 'If we ever add a subscription' },
  { id: '13965279', key: 'app-quality', why: 'Quality bar that feeds ranking' },
  { id: '15748846', key: 'review-sign-in', why: 'Giving the Play reviewer access' },
  { id: '13327111', key: 'account-deletion', why: 'Account/data deletion requirement' },
  { id: '9214102', key: 'declare-permissions', why: 'Permission declaration + sensitive-permission review' },
  { id: '9867159', key: 'target-audience', why: 'Target audience + Families rules' },
  { id: '9859655', key: 'content-rating', why: 'IARC questionnaire rules' },
  { id: '113477', key: 'support-users', why: 'Support contact / response expectations' },
  { id: '11131145', key: 'service-fee', why: 'Play service fee when monetising' },
  { id: '16247119', key: 'price-increase-limit', why: 'How much we may raise price later' },
  { id: '9859372', key: 'app-size-limits', why: 'App size limits (compressed download size) + the 200MB mobile-data warning' },
  { id: '9844279', key: 'app-bundles', why: 'AAB is mandatory; Play splits the bundle per device' },
  { id: '14151465', key: 'testing-requirements', why: 'THE 12-testers-for-14-days gate for new personal accounts + how to apply for production' },
  { id: '9845334', key: 'test-tracks', why: 'Internal / closed (Google Groups!) / open testing — who can install, how' },
  { id: '9844679', key: 'internal-app-sharing', why: 'Share an AAB by link (100 downloads, 60 days) — the no-approval channel' },
  { id: '14316361', key: 'device-verification', why: 'New personal accounts must verify an Android device via the Play Console app' },
];

// Remove accidental duplicates (same id fetched twice).
const seen = new Set();
const UNIQUE = PAGES.filter((p) => {
  if (seen.has(p.id)) return false;
  seen.add(p.id);
  return true;
});

function stripHtml(s) {
  return s
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, '\n')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n')
    .trim();
}

// The Play Console help nav is a fixed menu on every page. Strip it so the
// snapshot only changes when the ARTICLE text changes.
const NAV_MARKER = 'You can now request help from the';
const NAV_END = 'account for more information.';

function extractArticle(text) {
  let start = text.indexOf(NAV_MARKER);
  if (start >= 0) {
    const after = text.indexOf('\n', start);
    start = after >= 0 ? after + 1 : start;
  } else {
    start = text.indexOf('\n', text.indexOf('Play Console Help')) + 1;
  }
  let body = text.slice(start);
  const end = body.indexOf('Was this helpful?');
  if (end > 0) body = body.slice(0, end);
  // Cut the trailing nav/related-content block that follows the article.
  const rel = body.indexOf('\nRelated content');
  if (rel > 0) body = body.slice(0, rel);
  return body.trim();
}

async function fetchPage(page) {
  const url = `https://support.google.com/googleplay/android-developer/answer/${page.id}?hl=en`;
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  const html = await res.text();
  const text = stripHtml(html);
  const article = extractArticle(text);
  return {
    ...page,
    url,
    status: res.status,
    ok: res.status === 200 && article.length > 400,
    length: article.length,
    article,
  };
}

function summarize(article) {
  // A cheap but stable fingerprint: the sorted set of "significant" lines.
  // Ignore pure navigation noise and keep policy sentences.
  const lines = article
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 40)
    .filter((l) => !/^(Was this helpful|Did you find|©|Privacy Policy|Terms of Service)/.test(l));
  return lines;
}

async function main() {
  console.log('Fetching live Google Play policy pages (read-only)…\n');
  const results = [];
  const failures = [];

  // Fetch with a small concurrency cap so we do not hammer the help centre.
  const queue = [...UNIQUE];
  const workers = Array.from({ length: 6 }, async () => {
    while (queue.length) {
      const page = queue.shift();
      try {
        const r = await fetchPage(page);
        if (!r.ok) failures.push(`${r.id} (${r.key}) -> HTTP ${r.status}, ${r.length} chars`);
        results.push(r);
      } catch (err) {
        failures.push(`${page.id} (${page.key}) -> ${err.message}`);
      }
    }
  });
  await Promise.all(workers);

  results.sort((a, b) => a.id.localeCompare(b.id));

  const prev = fs.existsSync(SNAPSHOT_PATH)
    ? JSON.parse(fs.readFileSync(SNAPSHOT_PATH, 'utf8'))
    : { pages: {} };
  const prevPages = prev.pages || {};

  const changed = [];
  const unchanged = [];
  const fresh = [];

  for (const r of results) {
    const old = prevPages[r.key];
    if (!old) {
      fresh.push(r);
      continue;
    }
    const oldLines = old.lines || [];
    const newLines = summarize(r.article);
    const added = newLines.filter((l) => !oldLines.includes(l));
    const removed = oldLines.filter((l) => !newLines.includes(l));
    if (added.length || removed.length) {
      changed.push({ ...r, added, removed });
    } else {
      unchanged.push(r);
    }
  }

  const stamp = new Date().toISOString();

  if (UPDATE) {
    const pages = {};
    for (const r of results) {
      pages[r.key] = {
        id: r.id,
        url: r.url,
        why: r.why,
        status: r.status,
        checkedAt: stamp,
        lines: summarize(r.article),
      };
    }
    const out = {
      _note:
        'Snapshot of the live Google Play policy/help pages, taken by scripts/check-play-policies.mjs. ' +
        'Do not hand-edit. Re-run `node scripts/check-play-policies.mjs --update` to refresh.',
      checkedAt: stamp,
      pages,
    };
    fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(out, null, 2) + '\n', 'utf8');
    console.log(`Snapshot updated → docs/play-policy-snapshot.json (${results.length} pages, ${stamp})\n`);
    for (const f of failures) console.log(`  WARN  ${f}`);
    process.exit(0);
  }

  console.log('='.repeat(72));
  console.log('GOOGLE PLAY POLICY CHECK');
  console.log('='.repeat(72));
  console.log(`Checked ${results.length} pages live at ${stamp}`);
  if (prev.checkedAt) console.log(`Previous snapshot: ${prev.checkedAt}`);
  console.log('');

  if (fresh.length) {
    console.log(`NEWLY TRACKED (${fresh.length}) — first time this page was seen:`);
    for (const r of fresh) console.log(`  + ${r.key}  (${r.id})  ${r.why}`);
    console.log('');
  }

  if (changed.length) {
    console.log(`!! CHANGED (${changed.length}) — RE-READ THESE PAGES BEFORE ACTING !!`);
    for (const r of changed) {
      console.log('');
      console.log(`--- ${r.key} (${r.id}) — ${r.why}`);
      console.log(`    ${r.url}`);
      for (const l of r.added.slice(0, 12)) console.log(`    + ${l}`);
      for (const l of r.removed.slice(0, 12)) console.log(`    - ${l}`);
      if (r.added.length > 12 || r.removed.length > 12) {
        console.log(`    … (${r.added.length} added / ${r.removed.length} removed in total)`);
      }
    }
    console.log('');
    console.log('ACTION: open each changed URL, decide whether the change affects the');
    console.log('        listing copy / pricing / release gates, update the docs, then');
    console.log('        re-run: node scripts/check-play-policies.mjs --update');
    console.log('');
    process.exit(1);
  }

  console.log(`UNCHANGED (${unchanged.length}) — recorded rules still match the live pages.`);
  console.log('');
  if (failures.length) {
    console.log('WARNINGS (could not read):');
    for (const f of failures) console.log(`  ! ${f}`);
    console.log('');
    process.exit(2);
  }
  console.log('All good. You can act on the recorded rules.');
  process.exit(0);
}

main().catch((err) => {
  console.error('Policy check failed:', err);
  process.exit(2);
});
