// Generates the skill's brand assets with sharp + SVG (deterministic, no design tool).
//   npm i -D sharp   (or run where sharp is installed)
//   node scripts/generate-brand-assets.mjs
//
// Outputs:
//   assets/icon.svg       assets/icon.png       512x512   (skill mark / avatar)
//   assets/logo.svg       assets/logo.png       1024x1024 (README header)
//   assets/hero.svg       assets/hero.png       1600x840  (README hero)
//   assets/social-preview.png                    1280x640  (GitHub social preview)
//   assets/skill-icon.svg                        (same as icon.svg)
//
// Brand tokens: indigo gradient (#5C4EE5 -> #2B2390), midnight ink, mint check,
// cyan + amber accents. Fonts: Objectivity Black / Objectivity (fallback Segoe UI).
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'assets');

const INDIGO = '#5C4EE5';
const INDIGO_DEEP = '#2B2390';
const MIDNIGHT = '#080B1A';
const MIDNIGHT_2 = '#141033';
const MINT = '#34D399';
const AMBER = '#FBBF24';
const CYAN = '#22D3EE';
const LIGHT = '#F6F7FB';
const INK = '#0F172A';

const FONT_BLACK = 'Objectivity Black, Objectivity, Segoe UI, Arial, sans-serif';
const FONT = 'Objectivity, Segoe UI, Arial, sans-serif';
const MONO = 'Cascadia Mono, Consolas, Courier New, monospace';

const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function defs() {
  return `
  <defs>
    <linearGradient id="tile" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6E5FF0"/>
      <stop offset="0.55" stop-color="${INDIGO}"/>
      <stop offset="1" stop-color="${INDIGO_DEEP}"/>
    </linearGradient>
    <linearGradient id="bgDark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${MIDNIGHT}"/>
      <stop offset="0.55" stop-color="#120E30"/>
      <stop offset="1" stop-color="#241456"/>
    </linearGradient>
    <linearGradient id="screenBg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F7F9FF"/>
      <stop offset="1" stop-color="#ECF1FF"/>
    </linearGradient>
    <linearGradient id="wave" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${INDIGO}" stop-opacity="0"/>
      <stop offset="0.5" stop-color="${CYAN}" stop-opacity="0.5"/>
      <stop offset="1" stop-color="${MINT}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="glowP" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#7C5CFF" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#7C5CFF" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowC" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${CYAN}" stop-opacity="0.42"/>
      <stop offset="1" stop-color="${CYAN}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowA" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${AMBER}" stop-opacity="0.32"/>
      <stop offset="1" stop-color="${AMBER}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="card" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#161D35"/>
      <stop offset="1" stop-color="#0E1428"/>
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="0.4" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="22"/>
    </filter>
    <filter id="shadowSm" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="10"/>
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
    <rect x="4" y="4" width="504" height="504" rx="114" fill="none" stroke="url(#shine)" stroke-width="5"/>
    <rect x="172" y="86" width="168" height="286" rx="34" fill="none" stroke="#FFFFFF" stroke-width="16"/>
    <line x1="220" y1="118" x2="292" y2="118" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity="0.9"/>
    <path d="M214 196 L246 226 L214 256" fill="none" stroke="#FFFFFF" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
    <line x1="262" y1="256" x2="306" y2="256" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity="0.92"/>
    <circle cx="352" cy="352" r="70" fill="${MINT}" stroke="#FFFFFF" stroke-width="12"/>
    <path d="M322 352 L344 374 L384 330" fill="none" stroke="#0B1020" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`;
}

function checkPath(cx, cy, r, color = MINT, dotOpacity = 0.2) {
  const k = r / 14;
  return `
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="${dotOpacity}"/>
  <path d="M${cx - 6 * k} ${cy + 1 * k} L${cx - 1 * k} ${cy + 6 * k} L${cx + 8 * k} ${cy - 6 * k}"
        fill="none" stroke="${color === MINT ? '#059669' : color}" stroke-width="${4 * k}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

// --- icon (512) --------------------------------------------------------------
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${defs()}${mark(0, 0, 512)}</svg>`;
await writeFile(join(OUT, 'icon.svg'), iconSvg + '\n', 'utf8');
await writeFile(join(OUT, 'skill-icon.svg'), iconSvg + '\n', 'utf8');
await sharp(Buffer.from(iconSvg)).png().toFile(join(OUT, 'icon.png'));

// --- logo (1024 square, light canvas) ----------------------------------------
const logoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
  ${defs()}
  <rect width="1024" height="1024" fill="${LIGHT}"/>
  <radialGradient id="logoGlow" cx="0.5" cy="0.32" r="0.55">
    <stop offset="0" stop-color="${INDIGO}" stop-opacity="0.12"/>
    <stop offset="1" stop-color="${INDIGO}" stop-opacity="0"/>
  </radialGradient>
  <rect width="1024" height="1024" fill="url(#logoGlow)"/>
  <g opacity="0.35" fill="${INDIGO}">
    ${Array.from({ length: 9 }, (_, i) => `<circle cx="${92 + i * 105}" cy="936" r="2.4"/>`).join('')}
  </g>
  <rect x="312" y="96" width="400" height="400" rx="130" fill="#0F172A" opacity="0.12" filter="url(#shadow)"/>
  ${mark(332, 84, 360)}
  <line x1="412" y1="536" x2="612" y2="536" stroke="url(#tile)" stroke-width="6" stroke-linecap="round"/>
  <text x="512" y="634" text-anchor="middle" font-family="${FONT_BLACK}" font-size="78" font-weight="800" fill="${INK}">expo-android-skill</text>
  <text x="512" y="700" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="600" letter-spacing="5.5" fill="#4B5563">BUILD  ·  PROVE  ·  SHIP TO PLAY</text>
  <text x="512" y="764" text-anchor="middle" font-family="${FONT}" font-size="26" fill="#6B7280">The Expo Android process skill for coding agents</text>
</svg>`;
await writeFile(join(OUT, 'logo.svg'), logoSvg + '\n', 'utf8');
await sharp(Buffer.from(logoSvg)).png().toFile(join(OUT, 'logo.png'));

// --- hero (1600x840) ---------------------------------------------------------
const W = 1600;
const H = 840;

// Phone geometry
const PX = 1016, PY = 60, PW = 416, PH = 700, PRX = 62;
const SX = PX + 16, SY = PY + 16, SW = PW - 32, SH = PH - 32, SRX = 48;

function phoneMock() {
  // relative Y inside the screen (origin SY)
  const cards = [
    { title: 'Sign in', sub: 'PASS · logs + screenshot', tint: '#E8E9FF', glyph: 'check', color: INDIGO },
    { title: 'Core action', sub: 'PASS · device.ps1 shot', tint: '#FFF1D6', glyph: 'lines', color: AMBER },
    { title: 'Share flow', sub: 'PASS · cold + warm', tint: '#E6FBF4', glyph: 'check', color: '#059669' },
  ];
  const cardSvg = cards
    .map((c, i) => {
      const cy = 150 + i * 104;
      const iconX = SX + 38, iconY = SY + cy + 17;
      let glyph = '';
      if (c.glyph === 'check') {
        glyph = `<circle cx="${iconX + 30}" cy="${iconY + 30}" r="14" fill="${c.color}"/>
                 <path d="M${iconX + 23} ${iconY + 30} L${iconX + 28.5} ${iconY + 35.5} L${iconX + 38} ${iconY + 24}"
                       fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
      } else {
        glyph = `<rect x="${iconX + 14}" y="${iconY + 18}" width="32" height="7" rx="3.5" fill="${c.color}"/>
                 <rect x="${iconX + 14}" y="${iconY + 32}" width="22" height="7" rx="3.5" fill="${c.color}" opacity="0.7"/>`;
      }
      const cx = SX + SW - 36, cyCheck = SY + cy + 44;
      return `
      <g>
        <rect x="${SX + 20}" y="${SY + cy}" width="${SW - 40}" height="92" rx="20" fill="#FFFFFF"/>
        <rect x="${SX + 20}" y="${SY + cy}" width="${SW - 40}" height="92" rx="20" fill="none" stroke="#E3E9F7" stroke-width="1.5"/>
        <rect x="${iconX}" y="${iconY}" width="60" height="60" rx="16" fill="${c.tint}"/>
        ${glyph}
        <text x="${SX + 116}" y="${SY + cy + 42}" font-family="${FONT_BLACK}" font-size="21" font-weight="800" fill="${INK}">${esc(c.title)}</text>
        <text x="${SX + 116}" y="${SY + cy + 68}" font-family="${FONT}" font-size="15" fill="#64748B">${esc(c.sub)}</text>
        <circle cx="${cx}" cy="${cyCheck}" r="13" fill="${MINT}" opacity="0.22"/>
        <path d="M${cx - 5.5} ${cyCheck} L${cx - 1} ${cyCheck + 4.5} L${cx + 6.5} ${cyCheck - 5}"
              fill="none" stroke="#059669" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`;
    })
    .join('');

  return `
  <!-- phone mockup -->
  <g>
    <rect x="${PX + 14}" y="${PY + 26}" width="${PW}" height="${PH}" rx="${PRX}" fill="#000000" opacity="0.55" filter="url(#shadow)"/>
    <rect x="${PX - 4}" y="${PY + 130}" width="6" height="64" rx="3" fill="#2A3550"/>
    <rect x="${PX - 4}" y="${PY + 214}" width="6" height="44" rx="3" fill="#2A3550"/>
    <rect x="${PX + PW - 2}" y="${PY + 170}" width="6" height="86" rx="3" fill="#2A3550"/>
    <rect x="${PX}" y="${PY}" width="${PW}" height="${PH}" rx="${PRX}" fill="#0A0F1E" stroke="#3A4566" stroke-width="3"/>
    <rect x="${SX}" y="${SY}" width="${SW}" height="${SH}" rx="${SRX}" fill="url(#screenBg)"/>
    <!-- dynamic island -->
    <rect x="${PX + PW / 2 - 58}" y="${PY + 28}" width="116" height="26" rx="13" fill="#0A0F1E"/>

    <!-- status bar -->
    <text x="${SX + 26}" y="${SY + 46}" font-family="${FONT}" font-size="16" font-weight="700" fill="${INK}">9:41</text>
    <g fill="${INK}" opacity="0.75">
      <rect x="${SX + SW - 104}" y="${SY + 40}" width="4" height="8" rx="1"/>
      <rect x="${SX + SW - 97}" y="${SY + 36}" width="4" height="12" rx="1"/>
      <rect x="${SX + SW - 90}" y="${SY + 32}" width="4" height="16" rx="1"/>
      <rect x="${SX + SW - 76}" y="${SY + 31}" width="26" height="14" rx="4" fill="none" stroke="${INK}" stroke-width="2" opacity="0.7"/>
      <rect x="${SX + SW - 73}" y="${SY + 34}" width="16" height="8" rx="2"/>
    </g>

    <!-- header -->
    <text x="${SX + 26}" y="${SY + 106}" font-family="${FONT_BLACK}" font-size="34" font-weight="800" fill="${INK}">Today</text>
    <text x="${SX + 26}" y="${SY + 136}" font-family="${FONT}" font-size="19" fill="#64748B">Flow verified on device</text>
    <circle cx="${SX + SW - 48}" cy="${SY + 92}" r="21" fill="${INDIGO}"/>
    <path d="M${SX + SW - 58} ${SY + 92} L${SX + SW - 52} ${SY + 98} L${SX + SW - 39} ${SY + 83}"
          fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>

    ${cardSvg}

    <!-- primary button -->
    <rect x="${SX + 20}" y="${SY + 484}" width="${SW - 40}" height="58" rx="29" fill="${INDIGO}"/>
    <text x="${SX + SW / 2}" y="${SY + 521}" text-anchor="middle" font-family="${FONT_BLACK}" font-size="23" font-weight="800" fill="#FFFFFF">Next flow</text>

    <!-- bottom tab bar -->
    <rect x="${SX + 20}" y="${SY + 556}" width="${SW - 40}" height="54" rx="18" fill="#FFFFFF"/>
    <rect x="${SX + 20}" y="${SY + 556}" width="${SW - 40}" height="54" rx="18" fill="none" stroke="#E3E9F7" stroke-width="1.5"/>
    <rect x="${SX + 32}" y="${SY + 566}" width="${Math.round((SW - 64) / 3)}" height="34" rx="12" fill="${INDIGO}" opacity="0.12"/>
    ${[0, 1, 2].map((i) => {
      const cx = SX + 32 + ((SW - 64) / 3) * (i + 0.5);
      const cy = SY + 583;
      const active = i === 0;
      return `<circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="${active ? INDIGO : '#94A3B8'}" stroke-width="${active ? 4 : 3}"/>
              ${active ? `<rect x="${cx - 4}" y="${cy - 4}" width="8" height="8" rx="2" fill="${INDIGO}"/>` : ''}`;
    }).join('')}

    <!-- bottom home indicator -->
    <rect x="${SX + SW / 2 - 62}" y="${SY + SH - 26}" width="124" height="5" rx="2.5" fill="${INK}" opacity="0.85"/>
  </g>`;
}

function chip(x, y, label, color) {
  const w = 34 + label.length * 14.5;
  return `
  <g>
    <rect x="${x}" y="${y}" width="${w}" height="46" rx="23" fill="#FFFFFF" opacity="0.07"/>
    <rect x="${x}" y="${y}" width="${w}" height="46" rx="23" fill="none" stroke="#FFFFFF" stroke-opacity="0.12" stroke-width="1.5"/>
    <circle cx="${x + 24}" cy="${y + 23}" r="6" fill="${color}"/>
    <text x="${x + 42}" y="${y + 31}" font-family="${FONT}" font-size="20" font-weight="600" fill="#E5E7EB">${esc(label)}</text>
  </g>`;
}

function row(x, y, label) {
  return `
  <g>
    <circle cx="${x + 15}" cy="${y}" r="15" fill="${MINT}" opacity="0.2"/>
    <path d="M${x + 8} ${y} L${x + 13} ${y + 5} L${x + 22} ${y - 6}" fill="none" stroke="${MINT}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="${x + 44}" y="${y + 8}" font-family="${FONT}" font-size="22" font-weight="600" fill="#E5E7EB">${esc(label)}</text>
  </g>`;
}

const heroSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${defs()}
  <rect width="${W}" height="${H}" fill="url(#bgDark)"/>
  <!-- light -->
  <circle cx="1390" cy="40" r="520" fill="url(#glowP)"/>
  <circle cx="80" cy="800" r="420" fill="url(#glowC)"/>
  <circle cx="860" cy="840" r="380" fill="url(#glowA)"/>
  <ellipse cx="1180" cy="450" rx="420" ry="330" fill="url(#glowP)" opacity="0.35"/>

  <!-- faint grid -->
  <g stroke="#FFFFFF" stroke-opacity="0.045" stroke-width="1">
    ${Array.from({ length: 17 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="${H}"/>`).join('')}
    ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="${W}" y2="${i * 100}"/>`).join('')}
  </g>
  <rect x="0" y="838" width="${W}" height="2" fill="url(#wave)"/>

  <!-- brand lockup -->
  ${mark(64, 38, 46)}
  <text x="124" y="60" font-family="${FONT_BLACK}" font-size="25" font-weight="800" fill="#FFFFFF">expo-android-skill</text>
  <text x="124" y="84" font-family="${FONT}" font-size="16" fill="#94A3B8">Idea  ·  Build  ·  Prove  ·  Live on Google Play</text>

  <!-- agent chat card -->
  <g>
    <rect x="76" y="166" width="700" height="516" rx="30" fill="#000000" opacity="0.45" filter="url(#shadow)"/>
    <rect x="64" y="148" width="700" height="516" rx="30" fill="url(#card)" stroke="#2B3555" stroke-width="2"/>
    <rect x="64" y="148" width="700" height="516" rx="30" fill="url(#shine)" opacity="0.5"/>
    <circle cx="106" cy="188" r="9" fill="#F87171"/>
    <circle cx="136" cy="188" r="9" fill="${AMBER}"/>
    <circle cx="166" cy="188" r="9" fill="${MINT}"/>
    <text x="414" y="196" text-anchor="middle" font-family="${FONT}" font-size="21" font-weight="600" fill="#9CA3AF">Your coding agent</text>
    <line x1="64" y1="220" x2="764" y2="220" stroke="#2B3555" stroke-width="2"/>

    <!-- user bubble -->
    <rect x="96" y="254" width="604" height="96" rx="22" fill="#243056"/>
    <rect x="96" y="254" width="604" height="96" rx="22" fill="none" stroke="#3B4B7A" stroke-width="1.5"/>
    <text x="126" y="294" font-family="${FONT}" font-size="25" font-weight="600" fill="#F9FAFB">Build the app flow, prove it on a real phone,</text>
    <text x="126" y="328" font-family="${FONT}" font-size="25" font-weight="600" fill="#F9FAFB">and ship it to Google Play.</text>

    <!-- skill reply -->
    <rect x="96" y="378" width="90" height="34" rx="17" fill="${INDIGO}"/>
    <text x="141" y="401" text-anchor="middle" font-family="${FONT_BLACK}" font-size="17" font-weight="800" fill="#FFFFFF">SKILL</text>
    <text x="204" y="402" font-family="${FONT}" font-size="22" fill="#C7D2FE">read the method · routed to the right guide</text>

    ${row(112, 456, 'Method — evidence first, one flow at a time')}
    ${row(112, 500, 'Device loop — scrcpy mirror + device.ps1 shot')}
    ${row(112, 544, 'Play launch — signing, SHA-1, audit, testers')}

    <!-- prompt pill -->
    <rect x="96" y="592" width="580" height="42" rx="13" fill="#0A0F1E" stroke="#2B3555" stroke-width="1.5"/>
    <text x="122" y="620" font-family="${MONO}" font-size="20" fill="${MINT}">&gt; &quot;Follow expo-android-skill&quot;</text>
    <rect x="494" y="605" width="10" height="20" fill="${MINT}" opacity="0.85"/>
  </g>

  ${phoneMock()}

  <!-- floating proof toast -->
  <g transform="rotate(-2 940 600)">
    <rect x="822" y="574" width="270" height="78" rx="18" fill="#000000" opacity="0.4" filter="url(#shadowSm)"/>
    <rect x="812" y="562" width="270" height="78" rx="18" fill="#FFFFFF"/>
    <circle cx="850" cy="601" r="19" fill="#E6FBF4"/>
    <path d="M841 601 L847 607 L861 592" fill="none" stroke="#059669" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="880" y="594" font-family="${FONT}" font-size="19" font-weight="700" fill="${INK}">device.ps1 shot</text>
    <text x="880" y="620" font-family="${MONO}" font-size="15" fill="#64748B">testing/session.png</text>
  </g>

  <!-- floating Play badge -->
  <g>
    <rect x="1218" y="680" width="300" height="74" rx="18" fill="#111827"/>
    <rect x="1218" y="680" width="300" height="74" rx="18" fill="none" stroke="#3B4B7A" stroke-width="1.5"/>
    <circle cx="1256" cy="717" r="18" fill="${AMBER}" opacity="0.2"/>
    <circle cx="1256" cy="717" r="7" fill="${AMBER}"/>
    <text x="1286" y="709" font-family="${FONT}" font-size="19" font-weight="700" fill="#FFFFFF">Play release ready</text>
    <text x="1286" y="735" font-family="${FONT}" font-size="16" fill="#94A3B8">12 testers · 14 days · 100%</text>
  </g>

  <!-- pipeline chips -->
  ${chip(64, 748, 'Method', INDIGO)}
  ${chip(198, 748, 'Build', CYAN)}
  ${chip(322, 748, 'Prove', MINT)}
  ${chip(448, 748, 'Publish to Play', AMBER)}
  <text x="1530" y="778" text-anchor="end" font-family="${FONT}" font-size="17" fill="#8B93AD">Every flow proven on a real phone</text>
</svg>`;

await writeFile(join(OUT, 'hero.svg'), heroSvg + '\n', 'utf8');
await sharp(Buffer.from(heroSvg)).png().toFile(join(OUT, 'hero.png'));

// --- social preview (1280x640) ----------------------------------------------
const socialSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640" viewBox="0 0 1280 640">
  ${defs()}
  <rect width="1280" height="640" fill="url(#bgDark)"/>
  <circle cx="1150" cy="40" r="430" fill="url(#glowP)"/>
  <circle cx="80" cy="620" r="340" fill="url(#glowC)"/>
  <circle cx="720" cy="660" r="280" fill="url(#glowA)"/>
  <g stroke="#FFFFFF" stroke-opacity="0.045" stroke-width="1">
    ${Array.from({ length: 14 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="640"/>`).join('')}
    ${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${i * 100}" x2="1280" y2="${i * 100}"/>`).join('')}
  </g>

  <!-- watermark mark -->
  <g opacity="0.10" transform="translate(880 130)">${mark(0, 0, 380)}</g>

  <!-- brand lockup -->
  ${mark(84, 76, 110)}
  <text x="218" y="128" font-family="${FONT_BLACK}" font-size="43" font-weight="800" fill="#FFFFFF">expo-android-skill</text>
  <text x="218" y="168" font-family="${FONT}" font-size="22" fill="#A5B4FC">The Expo Android process skill for coding agents</text>

  <!-- headline -->
  <text x="84" y="336" font-family="${FONT_BLACK}" font-size="61" font-weight="800" fill="#FFFFFF">Build it. Prove it on the phone.</text>
  <text x="84" y="414" font-family="${FONT_BLACK}" font-size="61" font-weight="800" fill="${MINT}">Ship it to Google Play.</text>
  <text x="84" y="476" font-family="${FONT}" font-size="22" fill="#CBD5E1">Working method · scrcpy device loop · Benchmark &amp; Beat · assets · signing · Play launch</text>

  <!-- pipeline chips -->
  ${chip(84, 524, 'Method', INDIGO)}
  ${chip(218, 524, 'Build', CYAN)}
  ${chip(342, 524, 'Prove', MINT)}
  ${chip(468, 524, 'Publish to Play', AMBER)}
</svg>`;
await sharp(Buffer.from(socialSvg)).png().toFile(join(OUT, 'social-preview.png'));

for (const f of ['icon.png', 'logo.png', 'hero.png', 'social-preview.png']) {
  const m = await sharp(join(OUT, f)).metadata();
  console.log(`${f}: ${m.width}x${m.height} channels=${m.channels}`);
}
