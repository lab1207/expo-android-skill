// Generates the skill's brand assets with sharp + SVG (deterministic, no design tool).
//   npm i -D sharp   (or run where sharp is installed)
//   node scripts/generate-brand-assets.mjs
//
// Outputs:
//   assets/icon.svg       assets/icon.png       512x512  (skill mark / avatar)
//   assets/logo.svg       assets/logo.png       1024x1024 (README header)
//   assets/hero.svg       assets/hero.png       1600x840  (README hero)
//   assets/social-preview.png                    1280x640  (GitHub social preview)
//   assets/skill-icon.svg                        (replaced with the new mark)
//
// Brand tokens: indigo gradient (#5C4EE5 -> #2B2390), midnight ink, mint check,
// amber highlight. Fonts: Objectivity Black / Objectivity (fallback Segoe UI).
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets');

const INDIGO = '#5C4EE5';
const INDIGO_DEEP = '#2B2390';
const MIDNIGHT = '#0B1020';
const MIDNIGHT_2 = '#171033';
const MINT = '#34D399';
const AMBER = '#FBBF24';
const CYAN = '#22D3EE';
const LIGHT = '#F5F6FA';
const INK = '#0F172A';

const FONT_BLACK = 'Objectivity Black, Objectivity, Segoe UI, Arial, sans-serif';
const FONT = 'Objectivity, Segoe UI, Arial, sans-serif';
const MONO = 'Cascadia Mono, Consolas, Courier New, monospace';

const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function defs() {
  return `
  <defs>
    <linearGradient id="tile" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${INDIGO}"/>
      <stop offset="1" stop-color="${INDIGO_DEEP}"/>
    </linearGradient>
    <linearGradient id="bgDark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${MIDNIGHT}"/>
      <stop offset="1" stop-color="${MIDNIGHT_2}"/>
    </linearGradient>
    <radialGradient id="glowP" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${INDIGO}" stop-opacity="0.55"/>
      <stop offset="1" stop-color="${INDIGO}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowC" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${CYAN}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${CYAN}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowA" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${AMBER}" stop-opacity="0.25"/>
      <stop offset="1" stop-color="${AMBER}" stop-opacity="0"/>
    </radialGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="18"/>
    </filter>
  </defs>`;
}

/** The mark: gradient rounded tile + white phone + terminal prompt + mint check. */
function mark(x, y, size) {
  const s = size / 512;
  const g = `translate(${x},${y}) scale(${s})`;
  return `
  <g transform="${g}">
    <rect width="512" height="512" rx="118" fill="url(#tile)"/>
    <rect x="172" y="86" width="168" height="286" rx="34" fill="none" stroke="#FFFFFF" stroke-width="16"/>
    <line x1="220" y1="118" x2="292" y2="118" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity="0.9"/>
    <path d="M214 196 L246 226 L214 256" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="262" y1="256" x2="306" y2="256" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity="0.92"/>
    <circle cx="352" cy="352" r="70" fill="${MINT}" stroke="#FFFFFF" stroke-width="12"/>
    <path d="M322 352 L344 374 L384 330" fill="none" stroke="#0B1020" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

// --- icon (512) --------------------------------------------------------------
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs()}${mark(0, 0, 512)}</svg>`;
await writeFile(join(OUT, 'icon.svg'), iconSvg + '\n', 'utf8');
await writeFile(join(OUT, 'skill-icon.svg'), iconSvg + '\n', 'utf8');
await sharp(Buffer.from(iconSvg)).png().toFile(join(OUT, 'icon.png'));

// --- logo (1024 square, light canvas like a classic wordmark lockup) ---------
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  ${defs()}
  <rect width="1024" height="1024" fill="${LIGHT}"/>
  <circle cx="512" cy="360" r="330" fill="${INDIGO}" opacity="0.05"/>
  ${mark(332, 92, 360)}
  <text x="512" y="600" text-anchor="middle" font-family="${FONT_BLACK}" font-size="82" font-weight="800" fill="${INK}">expo-android-skill</text>
  <text x="512" y="668" text-anchor="middle" font-family="${FONT}" font-size="31" font-weight="600" letter-spacing="5" fill="#4B5563">BUILD  ·  PROVE  ·  SHIP TO PLAY</text>
  <text x="512" y="736" text-anchor="middle" font-family="${FONT}" font-size="26" fill="#6B7280">Expo SDK 57+  ·  React Native  ·  Android  ·  Google Play</text>
</svg>`;
await writeFile(join(OUT, 'logo.svg'), logoSvg + '\n', 'utf8');
await sharp(Buffer.from(logoSvg)).png().toFile(join(OUT, 'logo.png'));

// --- shared hero composition ------------------------------------------------
function pipelineChip(x, y, label, dot) {
  const w = 30 + label.length * 15;
  return `
  <g>
    <rect x="${x}" y="${y}" width="${w}" height="46" rx="23" fill="#FFFFFF" opacity="0.08"/>
    <circle cx="${x + 23}" cy="${y + 23}" r="6" fill="${dot}"/>
    <text x="${x + 40}" y="${y + 31}" font-family="${FONT}" font-size="20" font-weight="600" fill="#E5E7EB">${esc(label)}</text>
  </g>`;
}

function checkRow(x, y, label) {
  return `
  <g>
    <circle cx="${x + 14}" cy="${y}" r="14" fill="${MINT}" opacity="0.18"/>
    <path d="M${x + 7} ${y} L${x + 12} ${y + 5} L${x + 21} ${y - 6}" fill="none" stroke="${MINT}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="${x + 40}" y="${y + 8}" font-family="${FONT}" font-size="24" font-weight="600" fill="#E5E7EB">${esc(label)}</text>
  </g>`;
}

const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="840" viewBox="0 0 1600 840">
  ${defs()}
  <rect width="1600" height="840" fill="url(#bgDark)"/>
  <circle cx="1380" cy="120" r="420" fill="url(#glowP)"/>
  <circle cx="150" cy="760" r="360" fill="url(#glowC)"/>
  <circle cx="900" cy="780" r="300" fill="url(#glowA)"/>

  <!-- faint grid -->
  <g stroke="#FFFFFF" stroke-opacity="0.045" stroke-width="1">
    ${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="840"/>`).join('')}
    ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="1600" y2="${i * 100}"/>`).join('')}
  </g>

  <!-- agent chat card -->
  <g>
    <rect x="76" y="170" width="680" height="500" rx="30" fill="#000000" opacity="0.35" filter="url(#shadow)"/>
    <rect x="70" y="156" width="680" height="500" rx="30" fill="#111827" stroke="#2A3550" stroke-width="2"/>
    <circle cx="112" cy="196" r="9" fill="#F87171"/>
    <circle cx="142" cy="196" r="9" fill="${AMBER}"/>
    <circle cx="172" cy="196" r="9" fill="${MINT}"/>
    <text x="400" y="204" text-anchor="middle" font-family="${FONT}" font-size="21" font-weight="600" fill="#9CA3AF">Your coding agent</text>
    <line x1="70" y1="228" x2="750" y2="228" stroke="#2A3550" stroke-width="2"/>

    <!-- user bubble -->
    <rect x="104" y="264" width="560" height="96" rx="20" fill="#243056"/>
    <text x="132" y="302" font-family="${FONT}" font-size="25" font-weight="600" fill="#F9FAFB">Build the app flow, prove it on a real phone,</text>
    <text x="132" y="336" font-family="${FONT}" font-size="25" font-weight="600" fill="#F9FAFB">and ship it to Google Play.</text>

    <!-- skill reply -->
    <rect x="104" y="390" width="92" height="34" rx="17" fill="${INDIGO}"/>
    <text x="150" y="413" text-anchor="middle" font-family="${FONT_BLACK}" font-size="17" font-weight="800" fill="#FFFFFF">SKILL</text>
    <text x="212" y="414" font-family="${FONT}" font-size="23" fill="#D1D5DB">read the method, routed to the right guide</text>

    ${checkRow(126, 470, 'Method — evidence first, one flow at a time')}
    ${checkRow(126, 516, 'Device loop — scrcpy mirror + device.ps1 shot')}
    ${checkRow(126, 562, 'Safety audit — secrets, signing, manifest')}

    <!-- prompt pill -->
    <rect x="104" y="596" width="604" height="40" rx="12" fill="#0B1020" stroke="#2A3550" stroke-width="1.5"/>
    <text x="126" y="623" font-family="${MONO}" font-size="20" fill="${MINT}">&gt; &quot;Follow expo-android-skill&quot;</text>
  </g>

  <!-- phone mockup -->
  <g>
    <rect x="1004" y="82" width="420" height="690" rx="64" fill="#000000" opacity="0.45" filter="url(#shadow)"/>
    <rect x="990" y="64" width="420" height="690" rx="64" fill="#0B1220" stroke="#33415C" stroke-width="3"/>
    <rect x="1006" y="80" width="388" height="658" rx="50" fill="#F4F7FF"/>
    <rect x="1142" y="96" width="116" height="24" rx="12" fill="#0B1220"/>

    <!-- app header -->
    <text x="1036" y="182" font-family="${FONT_BLACK}" font-size="34" font-weight="800" fill="${INK}">Today</text>
    <text x="1036" y="216" font-family="${FONT}" font-size="20" fill="#64748B">Flow verified on device</text>
    <circle cx="1346" cy="176" r="22" fill="${INDIGO}"/>
    <path d="M1337 176 L1344 183 L1356 169" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>

    <!-- cards -->
    <rect x="1030" y="252" width="340" height="112" rx="22" fill="#FFFFFF"/>
    <rect x="1052" y="276" width="76" height="64" rx="16" fill="#E8E9FF"/>
    <path d="M1072 300 L1086 312 L1072 324" fill="none" stroke="${INDIGO}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="1150" y="284" width="176" height="15" rx="7" fill="#1E293B" opacity="0.85"/>
    <rect x="1150" y="314" width="120" height="12" rx="6" fill="#94A3B8"/>
    <circle cx="1338" cy="308" r="14" fill="${MINT}" opacity="0.25"/>
    <path d="M1331 308 L1336 313 L1346 302" fill="none" stroke="#059669" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>

    <rect x="1030" y="382" width="340" height="112" rx="22" fill="#FFFFFF"/>
    <rect x="1052" y="406" width="76" height="64" rx="16" fill="#FFF1D6"/>
    <rect x="1070" y="424" width="40" height="8" rx="4" fill="${AMBER}"/>
    <rect x="1070" y="440" width="28" height="8" rx="4" fill="${AMBER}" opacity="0.7"/>
    <rect x="1150" y="414" width="196" height="15" rx="7" fill="#1E293B" opacity="0.85"/>
    <rect x="1150" y="444" width="140" height="12" rx="6" fill="#94A3B8"/>

    <rect x="1030" y="512" width="340" height="96" rx="22" fill="#FFFFFF"/>
    <rect x="1052" y="536" width="48" height="48" rx="14" fill="#E6FBF4"/>
    <circle cx="1076" cy="560" r="11" fill="${MINT}"/>
    <rect x="1120" y="544" width="160" height="14" rx="7" fill="#1E293B" opacity="0.85"/>
    <rect x="1120" y="572" width="104" height="12" rx="6" fill="#94A3B8"/>

    <!-- primary button -->
    <rect x="1030" y="644" width="340" height="64" rx="32" fill="${INDIGO}"/>
    <text x="1200" y="684" text-anchor="middle" font-family="${FONT_BLACK}" font-size="24" font-weight="800" fill="#FFFFFF">Next flow</text>
  </g>

  <!-- floating proof toast -->
  <g>
    <rect x="838" y="560" width="286" height="76" rx="20" fill="#000000" opacity="0.35" filter="url(#shadow)"/>
    <rect x="832" y="548" width="286" height="76" rx="20" fill="#FFFFFF"/>
    <circle cx="872" cy="586" r="18" fill="#E6FBF4"/>
    <path d="M863 586 L869 592 L882 577" fill="none" stroke="#059669" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="902" y="580" font-family="${FONT}" font-size="19" font-weight="700" fill="${INK}">device.ps1 shot</text>
    <text x="902" y="606" font-family="${MONO}" font-size="16" fill="#64748B">testing/session.png</text>
  </g>

  <!-- pipeline chips -->
  ${pipelineChip(76, 736, 'Method', INDIGO)}
  ${pipelineChip(206, 736, 'Build', CYAN)}
  ${pipelineChip(326, 736, 'Prove', MINT)}
  ${pipelineChip(446, 736, 'Publish to Play', AMBER)}
  <text x="1524" y="800" text-anchor="end" font-family="${FONT}" font-size="19" fill="#94A3B8">expo-android-skill  ·  Idea to live on Google Play</text>
</svg>`;

await writeFile(join(OUT, 'hero.svg'), heroSvg + '\n', 'utf8');
await sharp(Buffer.from(heroSvg)).png().toFile(join(OUT, 'hero.png'));

// --- social preview (1280x640) ----------------------------------------------
const socialSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" viewBox="0 0 1280 640">
  ${defs()}
  <rect width="1280" height="640" fill="url(#bgDark)"/>
  <circle cx="1100" cy="100" r="380" fill="url(#glowP)"/>
  <circle cx="140" cy="600" r="300" fill="url(#glowC)"/>
  ${mark(84, 96, 150)}
  <text x="270" y="152" font-family="${FONT_BLACK}" font-size="46" font-weight="800" fill="#FFFFFF">expo-android-skill</text>
  <text x="270" y="200" font-family="${FONT}" font-size="24" fill="#A5B4FC">Idea -&gt; app done -&gt; live on Google Play</text>
  <text x="84" y="360" font-family="${FONT_BLACK}" font-size="66" font-weight="800" fill="#FFFFFF">Build it. Prove it on the phone.</text>
  <text x="84" y="444" font-family="${FONT_BLACK}" font-size="66" font-weight="800" fill="${MINT}">Ship it to Google Play.</text>
  <text x="84" y="512" font-family="${FONT}" font-size="25" fill="#CBD5E1">Working method · scrcpy device loop · Benchmark &amp; Beat · assets · signing · Play launch</text>
  ${pipelineChip(84, 552, 'Method', INDIGO)}
  ${pipelineChip(238, 552, 'Build', CYAN)}
  ${pipelineChip(384, 552, 'Prove', MINT)}
  ${pipelineChip(530, 552, 'Publish to Play', AMBER)}
</svg>`;
await sharp(Buffer.from(socialSvg)).png().toFile(join(OUT, 'social-preview.png'));

for (const f of ['icon.png', 'logo.png', 'hero.png', 'social-preview.png']) {
  const m = await sharp(join(OUT, f)).metadata();
  console.log(`${f}: ${m.width}x${m.height} channels=${m.channels}`);
}
