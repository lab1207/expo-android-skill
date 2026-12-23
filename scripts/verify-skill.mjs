#!/usr/bin/env node
// Self-check for the expo-android-skill repo. Zero dependencies.
//   node scripts/verify-skill.mjs
// Exit 0 = clean, 1 = problems. CI runs this on every push/PR.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, spawnSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

const exists = (rel) => fs.existsSync(path.join(ROOT, rel));
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

function walk(relDir, out = []) {
  const abs = path.join(ROOT, relDir);
  if (!fs.existsSync(abs)) return out;
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    if (e.name === 'node_modules' || e.name === '.git') continue;
    const rel = relDir ? `${relDir}/${e.name}` : e.name;
    if (e.isDirectory()) walk(rel, out);
    else out.push(rel);
  }
  return out;
}

// --- 1. required files -------------------------------------------------------
const REQUIRED = [
  'SKILL.md',
  'README.md',
  'AI_PROMPT.md',
  'CHANGELOG.md',
  'VERSION',
  'LICENSE',
  'CONTRIBUTING.md',
  'SECURITY.md',
  'DISCLAIMER.md',
  'assets/logo.png',
  'assets/icon.png',
  'assets/hero.png',
  'assets/social-preview.png',
  'scripts/generate-brand-assets.mjs',
  'design-inputs.md',
  'method/README.md',
  'method/00-how-we-work.md',
  'method/01-existing-app.md',
  'method/02-staying-up-to-date.md',
  'setup/README.md',
  'setup/01-phone-setup.md',
  'setup/04-new-app-checklist.md',
  'dev-loop/README.md',
  'dev-loop/02-daily-loop.md',
  'dev-loop/03-rebuild-rules.md',
  'dev-loop/05-logging-rule.md',
  'dev-loop/16-scrcpy-and-device-control.md',
  'testing/README.md',
  'testing/06-agent-testing.md',
  'testing/07-troubleshooting.md',
  'testing/08-mistakes.md',
  'build/README.md',
  'build/10-mvp-speed-and-feel.md',
  'build/17-shippable-audit-method.md',
  'build/18-brand-assets-and-store-graphics.md',
  'publish/README.md',
  'publish/11-release-build-and-signing.md',
  'publish/12-play-store-publishing.md',
  'publish/13-play-policy-and-privacy.md',
  'publish/14-release-security-audit.md',
  'publish/15-closed-test-tester-playbook.md',
  'kit/logger.ts',
  'kit/app-json-snippet.json',
  'kit/gitignore-snippet.txt',
  'kit/start-app.bat',
  'kit/watch-logs.bat',
  'kit/scripts/start-app.ps1',
  'kit/scripts/watch-logs.ps1',
  'kit/scripts/device.ps1',
  'kit/play/check-play-policies.mjs',
  'kit/play/with-release-hardening.js',
  'kit/docs/START-HERE.template.md',
  'kit/docs/Snapshot.template.md',
  'kit/docs/QUESTION-ANSWER-LOG.template.md',
  'kit/docs/RESULT.template.md',
  'kit/docs/YOU-TODO.template.md',
];
for (const rel of REQUIRED) if (!exists(rel)) err(`missing required file: ${rel}`);

// --- 2. JSON + JS syntax -----------------------------------------------------
for (const rel of ['kit/app-json-snippet.json']) {
  if (exists(rel)) {
    try {
      JSON.parse(read(rel));
    } catch (e) {
      err(`${rel} is not valid JSON: ${e.message}`);
    }
  }
}
for (const rel of walk('kit').concat(walk('scripts')).filter((f) => /\.(mjs|js)$/.test(f))) {
  const r = spawnSync(process.execPath, ['--check', path.join(ROOT, rel)], { encoding: 'utf8' });
  if (r.status !== 0) err(`JS syntax error in ${rel}:\n${(r.stderr || '').trim()}`);
}

// --- 3. PowerShell scripts: ASCII + parse (when PowerShell is available) -----
const psFiles = walk('kit').filter((f) => /\.ps1$/.test(f));
function findPs() {
  const cands = process.platform === 'win32' ? ['powershell', 'pwsh'] : ['pwsh'];
  for (const c of cands) {
    const r = spawnSync(c, ['-NoProfile', '-Command', 'exit 0'], { encoding: 'utf8' });
    if (r.status === 0) return c;
  }
  return null;
}
const psExe = findPs();
if (psFiles.length && !psExe) warn('PowerShell not found - skipped .ps1 parse check (ASCII check still ran)');
for (const rel of psFiles) {
  const text = read(rel);
  const nonAscii = [...new Set(text.match(/[^\x00-\x7F]/g) || [])];
  if (nonAscii.length) err(`${rel} contains non-ASCII characters (${nonAscii.join(' ')}); Windows PowerShell 5 mis-parses them`);
  if (psExe) {
    const abs = path.join(ROOT, rel).replace(/'/g, "''");
    const cmd = `$errs=$null; [System.Management.Automation.Language.Parser]::ParseFile('${abs}',[ref]$null,[ref]$errs)|Out-Null; if($errs){ $errs | ForEach-Object { Write-Output $_.Message }; exit 1 }`;
    const r = spawnSync(psExe, ['-NoProfile', '-Command', cmd], { encoding: 'utf8' });
    if (r.status !== 0) err(`PowerShell parse error in ${rel}:\n${(r.stdout || r.stderr || '').trim()}`);
  }
}

// --- 4. paths referenced from SKILL.md and README.md exist -------------------
const ROOT_PREFIXES = [
  'method/', 'setup/', 'dev-loop/', 'testing/', 'build/', 'publish/', 'kit/', 'assets/', 'scripts/',
  'README.md', 'SKILL.md', 'AI_PROMPT.md', 'CHANGELOG.md', 'CONTRIBUTING.md', 'LICENSE', 'VERSION', 'design-inputs.md',
];
for (const doc of ['SKILL.md', 'README.md', 'AI_PROMPT.md']) {
  if (!exists(doc)) continue;
  const text = read(doc);
  const re = /`([^`\s]+)`/g;
  let m;
  while ((m = re.exec(text))) {
    const ref = m[1].replace(/^\.\//, '');
    if (!ROOT_PREFIXES.some((p) => ref.startsWith(p))) continue;
    if (/[<>*{}$]/.test(ref)) continue;
    // Only check real file paths (with an extension) or directories (trailing /).
    // Shorthand guide numbers like `build/10` or `publish/12` are not paths.
    const isFile = /\.(md|mjs|js|json|ps1|bat|txt|ts|yml|yaml|svg)$/.test(ref);
    const isDir = ref.endsWith('/');
    if (!isFile && !isDir) continue;
    if (!exists(ref)) err(`${doc} references a missing path: ${ref}`);
  }
}

// --- 5. lesson numbering in 08-mistakes is 1..N sequential -------------------
if (exists('testing/08-mistakes.md')) {
  const nums = [...read('testing/08-mistakes.md').matchAll(/^(\d+)\.\s+\*\*/gm)].map((m) => Number(m[1]));
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== i + 1) {
      err(`testing/08-mistakes.md lesson numbering broken at position ${i + 1}: expected ${i + 1}, found ${nums[i]}`);
      break;
    }
  }
  if (!nums.length) warn('no lessons found in testing/08-mistakes.md');
}

// --- 6. no personal identifiers / secrets ------------------------------------
const SCAN = walk('.').filter((f) => /\.(md|txt|json|js|mjs|ps1|bat|ts|yml|yaml)$/.test(f) && !f.startsWith('.git/'));
const BAD_PATTERNS = [
  [/C:\\Users\\/i, 'Windows user path'],
  [/[A-Za-z0-9._%+-]+@(gmail|outlook|yahoo|hotmail)\.com/i, 'personal email address'],
  [/\b[0-9A-F]{2}(?::[0-9A-F]{2}){19}\b/i, 'SHA-1 fingerprint'],
  [/\b\d{13}-\d{10}\b/, 'OAuth client id pattern'],
];
for (const rel of SCAN) {
  if (rel.startsWith('scripts/verify-skill.mjs')) continue;
  const lines = read(rel).split('\n');
  lines.forEach((line, i) => {
    for (const [re, what] of BAD_PATTERNS) {
      if (re.test(line)) err(`${rel}:${i + 1} contains ${what}`);
    }
  });
}

// --- 7. VERSION <-> CHANGELOG ------------------------------------------------
if (exists('VERSION') && exists('CHANGELOG.md')) {
  const ver = read('VERSION').trim();
  if (!/^\d+\.\d+\.\d+$/.test(ver)) err(`VERSION is not semver: "${ver}"`);
  const cl = read('CHANGELOG.md');
  if (!cl.includes('## Unreleased')) warn('CHANGELOG.md has no "## Unreleased" section');
  if (!cl.includes(`[${ver}]`)) err(`CHANGELOG.md has no [${ver}] release heading matching VERSION`);
}

// --- report -------------------------------------------------------------------
const rel = (p) => path.relative(ROOT, p).replaceAll('\\', '/');
if (warnings.length) {
  console.log('\nWARNINGS:');
  for (const w of warnings) console.log('  ! ' + w);
}
if (errors.length) {
  console.log(`\nFAILED — ${errors.length} problem(s):`);
  for (const e of errors) console.log('  x ' + e);
  process.exit(1);
}
console.log(`\nOK — verify-skill passed (${SCAN.length} text files scanned, ${psFiles.length} PowerShell scripts checked${psExe ? ' (parsed with ' + psExe + ')' : ''}).`);
