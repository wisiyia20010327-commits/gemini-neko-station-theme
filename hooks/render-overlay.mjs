import fs from 'node:fs';
import path from 'node:path';

// AGY Orbital Station V9 — Google Gemini AI Visual Design Language + Full 2.5K Dual-State Crew
// Pillars: Spectrum Shift (sharp leading edge + diffused tail), Organic Rounded Vessels,
// Four-Circle Negative-Space Gemini Sparkle (✦), and Dynamic Active-Thinking Aurora Scrim.
export const CREW = {
  neon: {
    key: 'neon',
    name: 'Neon',
    code: 'Ne-10',
    accent: '#FF8B38',
    accent2: '#FFD485',
    accentDeep: '#FF5E2B',
    gemBlend: '#9B82FF', // Spectrum Shift secondary harmony
    seatLabel: 'Seat 05',
    camLabel: 'Cam 05',
    seatType: 'desk',
    seat: { x: 884.8, y: 521.5, w: 116.2, h: 48.3, cx: 942.9, cy: 545.7, rx: 39, ry: 13.5 },
  },
  carbon: {
    key: 'carbon',
    name: 'Carbon',
    code: 'C-06',
    accent: '#32E0D4',
    accent2: '#C2A8FF',
    accentDeep: '#19B5B0',
    gemBlend: '#7EA6FF',
    seatLabel: 'Seat 02',
    camLabel: 'Cam 02',
    seatType: 'desk',
    seat: { x: 548.7, y: 510.3, w: 70.2, h: 32.9, cx: 583.9, cy: 526.7, rx: 23, ry: 9.5 },
  },
  helium: {
    key: 'helium',
    name: 'Helium',
    code: 'He-02',
    accent: '#F8CA6E',
    accent2: '#FFF0B8',
    accentDeep: '#E29E38',
    gemBlend: '#B89EFF',
    seatLabel: 'Seat 03',
    camLabel: 'Cam 03',
    seatType: 'desk',
    seat: { x: 636.3, y: 513.6, w: 81.8, h: 37.4, cx: 677.2, cy: 532.3, rx: 27, ry: 10.5 },
  },
  hydrogen: {
    key: 'hydrogen',
    name: 'Hydrogen',
    code: 'H-01',
    accent: '#4FC3FF',
    accent2: '#B8ECFF',
    accentDeep: '#1A96E8',
    gemBlend: '#8EA8FF',
    seatLabel: 'Seat 04',
    camLabel: 'Cam 04',
    seatType: 'desk',
    seat: { x: 735.0, y: 517.0, w: 94.9, h: 41.9, cx: 782.4, cy: 537.9, rx: 32, ry: 11.5 },
  },
  argon: {
    key: 'argon',
    name: 'Argon',
    code: 'Ar-18',
    accent: '#AC8EFF',
    accent2: '#F5DFB0',
    accentDeep: '#7E57F5',
    gemBlend: '#8AB4F8',
    seatLabel: 'Seat 01 · Retired',
    camLabel: 'Cam 01',
    seatType: 'desk',
    seat: { x: 474.7, y: 507.7, w: 62.0, h: 29.6, cx: 505.7, cy: 522.4, rx: 20, ry: 8.5 },
  },
  agy: {
    key: 'agy',
    name: 'AGY',
    code: 'Command',
    accent: '#66B2FF',
    accent2: '#C7E2FF',
    accentDeep: '#3C82F6',
    gemBlend: '#A68BFF',
    seatLabel: 'Command Deck',
    camLabel: 'Cam 00',
    seatType: 'console',
    seat: { x: 233.6, y: 573.6, w: 427.6, h: 178.6, cx: 447.4, cy: 662.9, rx: 168, ry: 54 },
  },
};

const EARTH_CITIES = [
  [1090, 578, 3.2, 3.4, 0.0],
  [1156, 560, 2.8, 4.7, 1.1],
  [1200, 594, 3.4, 3.9, 2.3],
  [1244, 588, 2.6, 5.2, 0.6],
  [1298, 608, 3.6, 4.1, 1.8],
  [1318, 636, 3.0, 5.6, 3.1],
  [1360, 616, 2.8, 3.7, 0.9],
  [1415, 622, 3.4, 4.9, 2.6],
  [1474, 634, 4.2, 3.5, 1.4],
  [1466, 655, 3.6, 5.1, 0.3],
  [1504, 668, 3.2, 4.3, 2.1],
  [1392, 664, 3.0, 6.0, 3.5],
  [1258, 634, 2.8, 4.5, 1.5],
  [1555, 650, 3.0, 3.8, 2.9],
];

const DEEP_STARS = [
  [1352, 42, 1.7, 4.2, 0.4],
  [1424, 96, 1.4, 5.8, 1.9],
  [1512, 62, 1.8, 3.9, 2.7],
  [1472, 162, 1.5, 6.2, 0.8],
  [1558, 128, 1.6, 4.6, 3.2],
  [1532, 240, 1.4, 5.1, 1.2],
  [1492, 305, 1.5, 4.4, 2.1],
  [1246, 288, 1.3, 5.5, 0.5],
  [1288, 355, 1.4, 4.8, 2.8],
  [1198, 48, 1.6, 5.3, 1.6],
  [1155, 22, 1.4, 4.0, 3.0],
];

const STATION_BEACONS = [
  [1304, 74, 5.8, 3.2, 0.0],
  [985, 449, 4.2, 3.2, 0.6],
  [1565, 443, 4.6, 3.2, 1.2],
  [1529, 441, 4.0, 3.2, 1.2],
];

// True Google Gemini four-circle negative-space sparkle path (unit radius r, centered at 0,0)
function geminiSparklePath(r = 7) {
  const k = (r * 0.28).toFixed(2);
  const R = r.toFixed(2);
  return `M 0 -${R} C 0 -${k} ${k} 0 ${R} 0 C ${k} 0 0 ${k} 0 ${R} C 0 ${k} -${k} 0 -${R} 0 C -${k} 0 0 -${k} 0 -${R} Z`;
}

export function resolveCrew(modelName) {
  const m = String(modelName || '').toLowerCase();
  if (m.includes('neon')) return CREW.neon;
  if (m.includes('carbon')) return CREW.carbon;
  if (m.includes('helium')) return CREW.helium;
  if (m.includes('hydrogen')) return CREW.hydrogen;
  if (m.includes('argon')) return CREW.argon;
  if (m.includes('orchestrator') || m.includes('agy')) return CREW.agy;
  return CREW.agy;
}

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Dynamic V9 `wallpapers.chatColumn` — Gemini App "Active Thinking" Atmospheric Aurora Scrim.
 * Pure vector SVG (~2.8 KiB, zero impact on chat's 512 KiB cap!):
 * - Replaces rigid cyber rails/brackets with velvety Gemini dark smoked glass
 * - Working: soft luminous Spectrum-Shift aurora breathes gently along top horizon & bottom composer
 *            + silky leading-edge energy sweep along top & side soft edges
 * - Standby: serene calm twilight glass with whisper-soft static moonlit tint
 */
export function buildColumnScrimSvg({ crew = CREW.neon, status = 'standby', subagents = [] }) {
  const working = status === 'working';
  const a1 = crew.accent;
  const a2 = crew.accent2;
  const gMid = crew.gemBlend || '#8AB4F8';
  const hasSubs = (subagents || []).length > 0;
  const subC = hasSubs ? (CREW[typeof subagents[0] === 'string' ? subagents[0] : subagents[0]?.key] || null) : null;
  const bloom3 = subC ? subC.accent : '#8AB4F8';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" preserveAspectRatio="none">
  <defs>
    <!-- Velvety Gemini App smoked glass reading surface -->
    <linearGradient id="gemGlassH" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#0D121D" stop-opacity="0"/>
      <stop offset="4.8%" stop-color="#0D121D" stop-opacity="0.72"/>
      <stop offset="50%" stop-color="#0B101A" stop-opacity="0.76"/>
      <stop offset="95.2%" stop-color="#0D121D" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="#0D121D" stop-opacity="0"/>
    </linearGradient>

    <!-- Soft floor luminance tame for comfortable long reading -->
    <linearGradient id="gemFloorTame" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0B101A" stop-opacity="0.06"/>
      <stop offset="54%" stop-color="#0B101A" stop-opacity="0.04"/>
      <stop offset="78%" stop-color="#0B101A" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="#0B101A" stop-opacity="0.34"/>
    </linearGradient>

    <!-- Gemini Spectrum Shift atmospheric top aurora blooms -->
    <radialGradient id="topAuroraA" cx="50%" cy="0%" r="72%">
      <stop offset="0%" stop-color="${a2}" stop-opacity="${working ? '0.20' : '0.06'}"/>
      <stop offset="38%" stop-color="${a1}" stop-opacity="${working ? '0.11' : '0.025'}"/>
      <stop offset="76%" stop-color="${gMid}" stop-opacity="${working ? '0.04' : '0.008'}"/>
      <stop offset="100%" stop-color="${gMid}" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="topAuroraB" cx="50%" cy="0%" r="65%">
      <stop offset="0%" stop-color="${bloom3}" stop-opacity="${working ? '0.18' : '0.05'}"/>
      <stop offset="45%" stop-color="${gMid}" stop-opacity="${working ? '0.08' : '0.02'}"/>
      <stop offset="100%" stop-color="#0D121D" stop-opacity="0"/>
    </radialGradient>

    <!-- Gemini Composer soft bottom ambient focus bloom -->
    <radialGradient id="composerBloom" cx="50%" cy="100%" r="60%">
      <stop offset="0%" stop-color="${a1}" stop-opacity="${working ? '0.17' : '0.04'}"/>
      <stop offset="42%" stop-color="${gMid}" stop-opacity="${working ? '0.08' : '0.015'}"/>
      <stop offset="100%" stop-color="#0D121D" stop-opacity="0"/>
    </radialGradient>

    <!-- Spectrum Shift leading-edge top light ribbon (sharp bright head + diffused tail!) -->
    <linearGradient id="topSweepGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${gMid}" stop-opacity="0"/>
      <stop offset="35%" stop-color="${gMid}" stop-opacity="0.24"/>
      <stop offset="68%" stop-color="${a1}" stop-opacity="0.65"/>
      <stop offset="88%" stop-color="${a2}" stop-opacity="0.96"/>
      <stop offset="94%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>

    <!-- Soft organic edge light hairlines (no sharp cyber brackets!) -->
    <linearGradient id="softEdgeV" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${a2}" stop-opacity="0"/>
      <stop offset="18%" stop-color="${working ? a1 : '#8AB4F8'}" stop-opacity="${working ? '0.26' : '0.12'}"/>
      <stop offset="50%" stop-color="${gMid}" stop-opacity="${working ? '0.16' : '0.08'}"/>
      <stop offset="85%" stop-color="${working ? a1 : '#8AB4F8'}" stop-opacity="${working ? '0.22' : '0.10'}"/>
      <stop offset="100%" stop-color="${a2}" stop-opacity="0"/>
    </linearGradient>

    <style>
      .aurora-drift-a { transform-box: fill-box; transform-origin: center top; animation: ${working ? 'auroraDriftA 11s ease-in-out infinite' : 'none'}; }
      .aurora-drift-b { transform-box: fill-box; transform-origin: center top; animation: ${working ? 'auroraDriftB 14s ease-in-out infinite' : 'none'}; }
      .composer-breathe { animation: ${working ? 'bloomBreathe 5.4s ease-in-out infinite' : 'none'}; }
      .top-sweep { animation: ${working ? 'spectrumSweep 5.8s cubic-bezier(0.4, 0, 0.2, 1) infinite' : 'none'}; }
      .edge-breathe { animation: ${working ? 'edgePulse 4.6s ease-in-out infinite' : 'none'}; }
      @keyframes auroraDriftA {
        0%, 100% { transform: translateX(-14%) scaleX(1.00); opacity: 0.85; }
        50% { transform: translateX(14%) scaleX(1.12); opacity: 1.00; }
      }
      @keyframes auroraDriftB {
        0%, 100% { transform: translateX(16%) scaleX(1.06); opacity: 0.72; }
        50% { transform: translateX(-16%) scaleX(0.96); opacity: 0.96; }
      }
      @keyframes bloomBreathe {
        0%, 100% { opacity: 0.65; }
        50% { opacity: 1.0; }
      }
      @keyframes spectrumSweep {
        0% { transform: translateX(-65%); opacity: 0; }
        16% { opacity: 0.95; }
        80% { opacity: 0.88; }
        100% { transform: translateX(135%); opacity: 0; }
      }
      @keyframes edgePulse {
        0%, 100% { opacity: 0.55; }
        50% { opacity: 1.0; }
      }
      @media (prefers-reduced-motion: reduce) {
        .aurora-drift-a, .aurora-drift-b, .composer-breathe, .top-sweep, .edge-breathe { animation: none !important; }
      }
    </style>
  </defs>

  <!-- Base velvety smoked glass -->
  <rect x="0" y="0" width="100%" height="100%" fill="url(#gemGlassH)"/>
  <rect x="4%" y="0" width="92%" height="100%" fill="url(#gemFloorTame)"/>

  <!-- Atmospheric Gemini Spectrum-Shift top aurora (Active Thinking presence) -->
  <g class="aurora-drift-a">
    <ellipse cx="42%" cy="0%" rx="46%" ry="19%" fill="url(#topAuroraA)"/>
  </g>
  <g class="aurora-drift-b">
    <ellipse cx="62%" cy="0%" rx="42%" ry="16%" fill="url(#topAuroraB)"/>
  </g>

  <!-- Bottom composer soft ambient focus aura -->
  <g class="composer-breathe">
    <ellipse cx="50%" cy="100%" rx="44%" ry="13%" fill="url(#composerBloom)"/>
  </g>

  <!-- Spectrum Shift sharp-leading-edge top hairline sweep (only runs while Working!) -->
  ${working ? `<g class="top-sweep"><rect x="0" y="0" width="46%" height="1.8" rx="0.9" fill="url(#topSweepGrad)"/></g>` : ''}

  <!-- Whisper-thin organic side light threads (replacing rigid cyber rails and L-brackets) -->
  <g class="edge-breathe">
    <rect x="0" y="0" width="1.1" height="100%" fill="url(#softEdgeV)"/>
    <svg x="100%" y="0" overflow="visible">
      <rect x="-1.1" y="0" width="1.1" height="100%" fill="url(#softEdgeV)"/>
    </svg>
  </g>
</svg>
`;
}

export function buildChatSceneSvg({
  crew,
  status,
  rawModel,
  avatarDataUri,
  agyHostAvatarDataUri = '',
  seatPortraitDataUri = '',
  seatPortraitSeated = false,
  seatAnimSprite = null,
  googleSansDataUri = '',
  subagents = [],
  bgDataUri,
  stationDataUri,
  mullionsDataUri,
  stationBox,
}) {
  const working = status === 'working';
  const dotColor = working ? '#6DD5A8' : '#859BB8';
  const safeName = escapeXml(crew.name);
  const safeCode = escapeXml(crew.code);
  const safeSeat = escapeXml(crew.seatLabel);
  const safeCam = escapeXml(crew.camLabel || 'CAM');
  const safeModel = escapeXml(String(rawModel || crew.name).slice(0, 20));
  const a1 = crew.accent;
  const a2 = crew.accent2;
  const aDeep = crew.accentDeep;
  const gMid = crew.gemBlend || '#8AB4F8';
  const s = crew.seat;

  const seenSub = new Set([crew.key]);
  const activeSubs = [];
  for (const item of subagents || []) {
    const c = typeof item === 'string' ? CREW[item] : CREW[item?.key];
    if (c && !seenSub.has(c.key)) {
      seenSub.add(c.key);
      activeSubs.push(c);
    }
  }
  const hasSubs = activeSubs.length > 0;
  const totalSubCount = (subagents || []).length;

  // V9 Organic Gemini Rounded Vessel geometry (compact zero-overlap 178 x 252 footprint!)
  // Perimeter of rounded rect (x=9, y=14, w=160, h=192, rx=22): 2*(116+148) + 2*pi*22 = 666.2
  const vesselRimPathD = 'M 31 14 L 147 14 A 22 22 0 0 1 169 36 L 169 184 A 22 22 0 0 1 147 206 L 31 206 A 22 22 0 0 1 9 184 L 9 36 A 22 22 0 0 1 31 14 Z';
  const vesselInnerD = 'M 33 19 L 145 19 A 17 17 0 0 1 162 36 L 162 184 A 17 17 0 0 1 145 201 L 33 201 A 17 17 0 0 1 16 184 L 16 36 A 17 17 0 0 1 33 19 Z';
  const vesselPerim = 666.2;

  // Avatar Spectrum Shift ring radius r=36.5 -> circumference = 2*pi*36.5 = 229.34
  const avRingCirc = 229.34;
  const sparkle7 = geminiSparklePath(6.6);
  const sparkle4 = geminiSparklePath(4.4);
  const sparkleMini = geminiSparklePath(3.6);

  const cityTwinklesSvg = EARTH_CITIES.map(
    ([cx, cy, r, dur, delay]) =>
      `<circle class="twinkle" cx="${cx}" cy="${cy}" r="${r}" fill="url(#cityGold)" style="animation-duration:${dur}s;animation-delay:-${delay}s"/>`,
  ).join('');

  const starTwinklesSvg = DEEP_STARS.map(
    ([cx, cy, r, dur, delay]) =>
      `<circle class="star-twinkle" cx="${cx}" cy="${cy}" r="${r}" fill="url(#starIce)" style="animation-duration:${dur}s;animation-delay:-${delay}s"/>`,
  ).join('');

  const beaconsSvg = STATION_BEACONS.map(
    ([cx, cy, r, dur, delay]) =>
      `<g class="beacon-pulse" style="animation-duration:${dur}s;animation-delay:-${delay}s"><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#beaconRed)"/><circle cx="${cx}" cy="${cy}" r="${(r * 0.28).toFixed(1)}" fill="#FFD6DC"/></g>`,
  ).join('');

  const subDefsSvg = activeSubs.map((sub, idx) => `
    <linearGradient id="subArcGrad${idx}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="${a2}" stop-opacity="0.90"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.98"/>
      <stop offset="100%" stop-color="${sub.accent2}" stop-opacity="0.94"/>
    </linearGradient>
    <radialGradient id="subOrb${idx}" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="1"/>
      <stop offset="40%" stop-color="${sub.accent2}" stop-opacity="0.94"/>
      <stop offset="100%" stop-color="${sub.accent}" stop-opacity="0"/>
    </radialGradient>`).join('');

  const subStylesSvg = activeSubs.map((sub, idx) => {
    const ss = sub.seat;
    const y0 = crew.seatType === 'console' ? s.cy - 68 : s.cy - 34;
    const y1 = sub.seatType === 'console' ? ss.cy - 68 : ss.cy - 34;
    const mx = ((s.cx + ss.cx) * 0.5).toFixed(1);
    const arcLift = Math.min(85, Math.max(42, Math.abs(s.cx - ss.cx) * 0.22));
    const my = (Math.min(y0, y1) - arcLift).toFixed(1);
    const arcD = `M ${s.cx} ${y0} Q ${mx} ${my} ${ss.cx} ${y1}`;
    return `
      .sub-pkt-${idx} { offset-path: path("${arcD}"); offset-rotate: 0deg; animation: packetRun ${(2.4 + idx * 0.4).toFixed(1)}s ease-in-out infinite; }`;
  }).join('');

  const subSceneSvg = activeSubs.map((sub, idx) => {
    const ss = sub.seat;
    const y0 = crew.seatType === 'console' ? s.cy - 68 : s.cy - 34;
    const y1 = sub.seatType === 'console' ? ss.cy - 68 : ss.cy - 34;
    const mx = ((s.cx + ss.cx) * 0.5).toFixed(1);
    const arcLift = Math.min(85, Math.max(42, Math.abs(s.cx - ss.cx) * 0.22));
    const my = (Math.min(y0, y1) - arcLift).toFixed(1);
    const arcD = `M ${s.cx} ${y0} Q ${mx} ${my} ${ss.cx} ${y1}`;
    return `
      <g>
        <path d="${arcD}" fill="none" stroke="#08101E" stroke-width="4.2" stroke-opacity="0.40" stroke-linecap="round"/>
        <path class="arc-flow" d="${arcD}" fill="none" stroke="url(#subArcGrad${idx})" stroke-width="2.0" stroke-dasharray="7 6" stroke-opacity="0.92" filter="url(#softGlow)"/>
        <g class="sub-pkt-${idx}">
          <circle cx="0" cy="0" r="6.0" fill="url(#subOrb${idx})"/>
          <circle cx="0" cy="0" r="2.2" fill="#FFFFFF"/>
        </g>
      </g>`;
  }).join('');

  const subBadgeText = totalSubCount > 1
    ? `Swarm · ${totalSubCount} Active`
    : (activeSubs[0] ? `+1 Subagent · ${escapeXml(activeSubs[0].name)}` : `+${totalSubCount} Subagent`);
  const gFontStack = "'Google Sans', 'Segoe UI Variable', 'Noto Sans SC', system-ui, sans-serif";
  const fontFaceCss = googleSansDataUri
    ? `@font-face { font-family: 'Google Sans'; font-style: normal; font-weight: 400 700; src: url('${googleSansDataUri}') format('woff2'); }`
    : '';
  const subBadgeAccent = activeSubs[0] ? activeSubs[0].accent : '#6DD5A8';
  const subBadgeAccent2 = activeSubs[0] ? activeSubs[0].accent2 : '#C7E2FF';

  const hasFloatingStation = Boolean(stationDataUri && stationBox);
  const stationGroupSvg = hasFloatingStation
    ? `<g class="station-float">
      <image href="${stationDataUri}" x="${stationBox.x}" y="${stationBox.y}" width="${stationBox.w}" height="${stationBox.h}"/>
      <ellipse class="ring-shimmer" cx="1255" cy="459" rx="166" ry="13" fill="none" stroke="#8AB4F8" stroke-width="2.2" filter="url(#softGlow)"/>
      ${beaconsSvg}
    </g>
    ${mullionsDataUri ? `<image href="${mullionsDataUri}" x="${stationBox.x}" y="${stationBox.y}" width="${stationBox.w}" height="${stationBox.h}"/>` : ''}`
    : `<g>
      <ellipse class="ring-shimmer" cx="1255" cy="459" rx="166" ry="13" fill="none" stroke="#8AB4F8" stroke-width="2.2" filter="url(#softGlow)"/>
      ${beaconsSvg}
    </g>`;

  const hasPortrait = Boolean(seatPortraitDataUri);
  const hasAnimSprite = Boolean(working && hasPortrait && seatAnimSprite && seatAnimSprite.dataUri && seatAnimSprite.cols > 0 && seatAnimSprite.rows > 0);
  let spriteDefsSvg = '';
  let spriteStyleSvg = '';
  let spriteLayerSvg = '';
  if (hasAnimSprite) {
    const { dataUri: spUri, cols, rows, durSec = 3.3, px, py, pw, ph } = seatAnimSprite;
    const totalFrames = cols * rows;
    const fullW = (pw * cols).toFixed(2);
    const fullH = (ph * rows).toFixed(2);
    const kfLines = [];
    for (let i = 0; i < totalFrames; i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      const pct = ((i * 100) / totalFrames).toFixed(2);
      const tx = (-c * pw).toFixed(2);
      const ty = (-r * ph).toFixed(2);
      kfLines.push(`${pct}%{transform:translate(${tx}px,${ty}px)}`);
    }
    kfLines.push('100%{transform:translate(0px,0px)}');
    spriteStyleSvg = `
      .portrait-sprite { animation: portraitSpriteLoop ${Number(durSec).toFixed(2)}s step-end infinite; }
      @keyframes portraitSpriteLoop { ${kfLines.join(' ')} }`;
    const topFadePct = ((4.2 / ph) * 100).toFixed(2);
    const rightFadeStartPct = (((pw - 4.2) / pw) * 100).toFixed(2);
    spriteDefsSvg = `
    <clipPath id="spritePatchClip"><rect x="${px.toFixed(2)}" y="${py.toFixed(2)}" width="${pw.toFixed(2)}" height="${ph.toFixed(2)}"/></clipPath>
    <linearGradient id="spFadeY" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#000000"/>
      <stop offset="${topFadePct}%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#FFFFFF"/>
    </linearGradient>
    <linearGradient id="spFadeX" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="${rightFadeStartPct}%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#000000"/>
    </linearGradient>
    <mask id="spriteFeatherY"><rect x="${px.toFixed(2)}" y="${py.toFixed(2)}" width="${pw.toFixed(2)}" height="${ph.toFixed(2)}" fill="url(#spFadeY)"/></mask>
    <mask id="spriteFeatherX"><rect x="${px.toFixed(2)}" y="${py.toFixed(2)}" width="${pw.toFixed(2)}" height="${ph.toFixed(2)}" fill="url(#spFadeX)"/></mask>`;
    spriteLayerSvg = `<g mask="url(#spriteFeatherY)"><g mask="url(#spriteFeatherX)"><g clip-path="url(#spritePatchClip)"><g class="portrait-sprite"><image href="${spUri}" x="${px.toFixed(2)}" y="${py.toFixed(2)}" width="${fullW}" height="${fullH}" preserveAspectRatio="none"/></g></g></g></g>`;
  }

  // Bottom-right Live-Cam interior: full crisp portrait + Gemini LIVE Sparkle pill
  const arcInteriorSvg = hasPortrait
    ? `<g clip-path="url(#arcViewportClip)">
        <rect x="12" y="15" width="154" height="190" fill="#0B111E"/>
        <image href="${seatPortraitDataUri}" x="14" y="16" width="150" height="188" preserveAspectRatio="xMidYMid slice" opacity="${working ? '1' : '0.95'}"/>
        ${spriteLayerSvg}
        <rect x="14" y="16" width="150" height="188" fill="url(#portraitVignette)"/>
      </g>
      <g opacity="${working ? '0.96' : '0.80'}">
        <rect x="23" y="27" width="${working ? '54' : '52'}" height="16" rx="8" fill="#0D1424" fill-opacity="0.78" stroke="url(#geminiSpectrum)" stroke-opacity="${working ? '0.82' : '0.45'}" stroke-width="0.85"/>
        <g transform="translate(32, 35)">
          <g class="gem-sparkle-mini">
            <path d="${sparkleMini}" fill="url(#sparkleGrad)"/>
          </g>
        </g>
        <text x="39.5" y="37.8" fill="#EEF3FA" font-family="${gFontStack}" font-size="8.0" font-weight="500" letter-spacing="0.1">${working ? 'Live' : safeCam}</text>
      </g>`
    : `<g transform="translate(89, 110)">
        <g class="gem-sparkle-main"><path d="${geminiSparklePath(16)}" fill="url(#sparkleGrad)" filter="url(#softGlow)"/></g>
      </g>`;

  const showAgyDock = Boolean(agyHostAvatarDataUri && crew.key !== 'agy');
  const leftSvgH = 192 + (showAgyDock ? 64 : 0) + (totalSubCount > 0 ? 30 : 0);
  const subPillY = showAgyDock ? 264 : 200;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
  <defs>
    ${subDefsSvg}
    <!-- Gemini Spectrum Shift Multi-Tone Energy Gradient -->
    <linearGradient id="geminiSpectrum" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${a2}"/>
      <stop offset="46%" stop-color="${a1}"/>
      <stop offset="100%" stop-color="${gMid}"/>
    </linearGradient>

    <!-- Sharp Leading Edge + Diffused Tail Spectrum Comet (for Avatar Ring) -->
    <linearGradient id="cometRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="1"/>
      <stop offset="22%" stop-color="${a2}" stop-opacity="0.96"/>
      <stop offset="56%" stop-color="${a1}" stop-opacity="0.78"/>
      <stop offset="86%" stop-color="${gMid}" stop-opacity="0.32"/>
      <stop offset="100%" stop-color="${gMid}" stop-opacity="0"/>
    </linearGradient>

    <!-- Four-Circle Gemini Sparkle Core Gradient -->
    <linearGradient id="sparkleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="42%" stop-color="${a2}"/>
      <stop offset="100%" stop-color="${working ? a1 : gMid}"/>
    </linearGradient>

    <radialGradient id="cityGold" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF7D6" stop-opacity="0.95"/>
      <stop offset="42%" stop-color="#FFC96B" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="#FF9A2E" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="starIce" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.95"/>
      <stop offset="50%" stop-color="#C4E0FF" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#8AB4F8" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="beaconRed" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FF5C74" stop-opacity="0.98"/>
      <stop offset="45%" stop-color="#FF2848" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FF1030" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="portraitVignette" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0A101D" stop-opacity="0.16"/>
      <stop offset="16%" stop-color="#0A101D" stop-opacity="0.0"/>
      <stop offset="84%" stop-color="#0A101D" stop-opacity="0.0"/>
      <stop offset="100%" stop-color="#0A101D" stop-opacity="0.30"/>
    </linearGradient>

    <!-- Velvety Gemini Organic Glass Surface -->
    <linearGradient id="leftCardBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#141C2B" stop-opacity="0.82"/>
      <stop offset="100%" stop-color="#0D1320" stop-opacity="0.88"/>
    </linearGradient>

    <radialGradient id="leftAmbient" cx="50%" cy="32%" r="60%">
      <stop offset="0%" stop-color="${a1}" stop-opacity="${working ? '0.24' : '0.09'}"/>
      <stop offset="58%" stop-color="${gMid}" stop-opacity="${working ? '0.10' : '0.03'}"/>
      <stop offset="100%" stop-color="${gMid}" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="arcRimStroke" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${a2}" stop-opacity="${working ? '0.92' : '0.48'}"/>
      <stop offset="50%" stop-color="${a1}" stop-opacity="${working ? '0.80' : '0.38'}"/>
      <stop offset="100%" stop-color="${gMid}" stop-opacity="${working ? '0.72' : '0.30'}"/>
    </linearGradient>

    <radialGradient id="arcAmbient" cx="50%" cy="50%" r="52%">
      <stop offset="0%" stop-color="${a1}" stop-opacity="${working ? '0.30' : '0.10'}"/>
      <stop offset="56%" stop-color="${gMid}" stop-opacity="${working ? '0.12' : '0.03'}"/>
      <stop offset="100%" stop-color="${gMid}" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="1"/>
      <stop offset="38%" stop-color="${a2}" stop-opacity="0.95"/>
      <stop offset="72%" stop-color="${a1}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${gMid}" stop-opacity="0"/>
    </radialGradient>

    <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="2.8" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="bloomBlur" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="6.0"/>
    </filter>

    <clipPath id="avClipLeft"><circle cx="88" cy="68" r="31.5"/></clipPath>
    <clipPath id="avClipAgyHost"><circle cx="36" cy="221" r="18.5"/></clipPath>
    <clipPath id="avClipMini"><circle cx="20" cy="18" r="11"/></clipPath>
    <clipPath id="arcViewportClip"><path d="${vesselInnerD}"/></clipPath>
    <linearGradient id="agyHostSpectrum" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#C7E2FF"/>
      <stop offset="48%" stop-color="#66B2FF"/>
      <stop offset="100%" stop-color="#A68BFF"/>
    </linearGradient>
    ${spriteDefsSvg}

    <style>
      ${fontFaceCss}
      .wide-side { display: block; }
      .narrow-pill { display: none; }
      @media (max-width: 1079px) { .wide-side { display: none; } .narrow-pill { display: block; } }

      .station-float { animation: zeroGFloat 12s ease-in-out infinite; }
      .arc-enter { animation: vesselBloomIn 0.34s cubic-bezier(0.2, 0.8, 0.2, 1) both; }
      .left-enter { animation: vesselSlideIn 0.36s cubic-bezier(0.2, 0.8, 0.2, 1) both; }

      /* Gemini Spectrum-Shift flowing comet ring around avatar */
      .av-comet { transform-box: fill-box; transform-origin: center; animation: ${working ? 'cometSpin 3.6s cubic-bezier(0.42, 0.14, 0.58, 0.86) infinite' : 'cometSpin 26s linear infinite'}; }
      .av-aura { animation: ${working ? 'auraBreathe 3.4s ease-in-out infinite' : 'none'}; }

      /* Gemini four-circle negative-space Sparkle motion (fluid rotation + blossom) */
      .gem-sparkle-main { transform-box: fill-box; transform-origin: center; animation: ${working ? 'sparkleThink 3.2s cubic-bezier(0.4, 0, 0.2, 1) infinite' : 'none'}; }
      .gem-sparkle-mini { transform-box: fill-box; transform-origin: center; animation: ${working ? 'sparkleMiniSpin 3.8s ease-in-out infinite' : 'none'}; }
      .sparkle-ripple { transform-box: fill-box; transform-origin: center; animation: ${working ? 'rippleBlossom 2.6s cubic-bezier(0.2, 0.8, 0.3, 1) infinite' : 'none'}; }

      /* Bottom-right vessel: flowing Spectrum-Shift border comet + leading highlight orb */
      .vessel-comet { stroke-dasharray: 128 ${(vesselPerim - 128).toFixed(1)}; animation: ${working ? 'vesselSweep 4.8s linear infinite' : 'none'}; }
      .vessel-comet-glow { stroke-dasharray: 96 ${(vesselPerim - 96).toFixed(1)}; animation: ${working ? 'vesselSweep 4.8s linear infinite' : 'none'}; }
      .rim-orb { offset-path: path("${vesselRimPathD}"); offset-rotate: 0deg; offset-distance: 10%; animation: ${working ? 'orbitGlide 4.8s linear infinite' : 'none'}; }
      .arc-breathe { animation: ${working ? 'rimBreathe 3.8s ease-in-out infinite' : 'none'}; }

      .seat-pulse { animation: ${working || hasSubs ? 'seatBreathe 3.4s ease-in-out infinite' : 'none'}; }
      .arc-flow { animation: dashFlow 2.2s linear infinite; }
      .status-dot { animation: ${working || hasSubs ? 'dotPulse 1.6s ease-in-out infinite' : 'none'}; }
      .twinkle { animation: cityTwinkle 4.2s ease-in-out infinite; }
      .star-twinkle { animation: starTwinkle 5.0s ease-in-out infinite; }
      .beacon-pulse { animation: beaconBlink 3.2s ease-in-out infinite; }
      .ring-shimmer { animation: ringShimmer 4.8s ease-in-out infinite; }
      ${subStylesSvg}
      ${spriteStyleSvg}

      @keyframes zeroGFloat { 0%, 100% { transform: translateY(-3.5px); } 50% { transform: translateY(3.5px); } }
      @keyframes vesselBloomIn { 0% { opacity: 0.78; transform: translateY(5px) scale(0.985); } 100% { opacity: 1; transform: translateY(0) scale(1); } }
      @keyframes vesselSlideIn { 0% { opacity: 0.78; transform: translateX(-10px); } 100% { opacity: 1; transform: translateX(0); } }
      @keyframes cometSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes auraBreathe { 0%, 100% { opacity: 0.62; } 50% { opacity: 1.0; } }
      @keyframes sparkleThink {
        0%   { transform: rotate(0deg) scale(0.92); opacity: 0.88; }
        45%  { transform: rotate(90deg) scale(1.16); opacity: 1.00; }
        55%  { transform: rotate(90deg) scale(1.12); opacity: 0.96; }
        100% { transform: rotate(180deg) scale(0.92); opacity: 0.88; }
      }
      @keyframes sparkleMiniSpin {
        0%, 100% { transform: rotate(0deg) scale(0.92); opacity: 0.85; }
        50% { transform: rotate(90deg) scale(1.14); opacity: 1.00; }
      }
      @keyframes rippleBlossom {
        0%   { transform: scale(0.55); opacity: 0.72; }
        100% { transform: scale(2.15); opacity: 0; }
      }
      @keyframes vesselSweep {
        from { stroke-dashoffset: ${vesselPerim.toFixed(1)}; }
        to   { stroke-dashoffset: 0; }
      }
      @keyframes orbitGlide { from { offset-distance: 0%; } to { offset-distance: 100%; } }
      @keyframes seatBreathe { 0%, 100% { opacity: 0.68; } 50% { opacity: 1; } }
      @keyframes rimBreathe { 0%, 100% { opacity: 0.86; } 50% { opacity: 1; } }
      @keyframes packetRun { 0% { offset-distance: 0%; opacity: 0; } 12% { opacity: 1; } 88% { opacity: 1; } 100% { offset-distance: 100%; opacity: 0; } }
      @keyframes dashFlow { from { stroke-dashoffset: 26; } to { stroke-dashoffset: 0; } }
      @keyframes dotPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.38; } }
      @keyframes cityTwinkle { 0%, 100% { opacity: 0.14; } 50% { opacity: 0.88; } }
      @keyframes starTwinkle { 0%, 100% { opacity: 0.12; } 45% { opacity: 0.92; } 75% { opacity: 0.32; } }
      @keyframes beaconBlink { 0%, 72%, 100% { opacity: 0.16; } 84% { opacity: 1; } 92% { opacity: 0.55; } }
      @keyframes ringShimmer { 0%, 100% { opacity: 0.16; } 50% { opacity: 0.58; } }

      @media (prefers-reduced-motion: reduce) {
        .station-float, .arc-enter, .left-enter, .av-comet, .av-aura, .gem-sparkle-main, .gem-sparkle-mini, .sparkle-ripple, .vessel-comet, .vessel-comet-glow, .rim-orb, .arc-breathe, .seat-pulse, .arc-flow, .status-dot, .twinkle, .star-twinkle, .beacon-pulse, .ring-shimmer, .portrait-sprite { animation: none !important; }
      }
    </style>
  </defs>

  <!-- Full-resolution 2.5K Orbital Hall + 60fps Floating A-Station + Twinkling Earth and Stars -->
  <svg x="0" y="0" width="100%" height="100%" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice">
    ${bgDataUri ? `<image href="${bgDataUri}" x="0" y="0" width="1600" height="1000"/>` : ''}
    <g>${starTwinklesSvg}${cityTwinklesSvg}</g>
    ${stationGroupSvg}
    ${subSceneSvg}
    <g class="seat-pulse" opacity="${working ? '0.58' : '0.22'}">
      <ellipse cx="162.0" cy="827.2" rx="88" ry="27" fill="none" stroke="${a2}" stroke-opacity="${working ? '0.52' : '0.20'}" stroke-width="1.4" filter="url(#softGlow)"/>
    </g>
  </svg>

  <!-- Top-Left Gemini Organic Vessel Card + Permanent AGY Host Dock (V9.2) -->
  <svg class="wide-side" x="14" y="18" width="176" height="${leftSvgH}" viewBox="0 0 176 ${leftSvgH}" preserveAspectRatio="xMinYMin meet">
    <g class="left-enter">
      <!-- Soft atmospheric ambient bloom behind card -->
      <ellipse class="av-aura" cx="88" cy="78" rx="80" ry="74" fill="url(#leftAmbient)"/>

      <!-- Rounded Gemini glass vessel (rx=24 organic pill-card) -->
      <rect x="6" y="10" width="164" height="172" rx="24" fill="url(#leftCardBg)" stroke="url(#arcRimStroke)" stroke-width="${working ? '1.35' : '0.95'}"/>
      <!-- Subtle top Gemini luminous cap hairline -->
      <rect x="54" y="10" width="${working ? '68' : '38'}" height="2.0" rx="1" fill="url(#geminiSpectrum)" opacity="${working ? '0.95' : '0.45'}"/>

      <!-- Avatar Spectrum-Shift Comet Ring (sharp leading glow + diffused energy tail!) -->
      <circle cx="88" cy="68" r="36.5" fill="none" stroke="${gMid}" stroke-opacity="${working ? '0.18' : '0.14'}" stroke-width="1.2"/>
      <g class="av-comet">
        <circle cx="88" cy="68" r="36.5" fill="none" stroke="url(#cometRingGrad)" stroke-width="${working ? '2.4' : '1.4'}" stroke-linecap="round"
          stroke-dasharray="${working ? `126 ${(avRingCirc - 126).toFixed(1)}` : `74 ${(avRingCirc - 74).toFixed(1)}`}" filter="url(#softGlow)"/>
      </g>
      <circle cx="88" cy="68" r="32.4" fill="#0B111E" stroke="${a2}" stroke-opacity="0.46" stroke-width="0.9"/>
      ${avatarDataUri ? `<image href="${avatarDataUri}" x="56.5" y="36.5" width="63" height="63" preserveAspectRatio="xMidYMid slice" clip-path="url(#avClipLeft)" opacity="${working ? '0.98' : '0.88'}"/>` : ''}

      <!-- Live status gem indicator on avatar rim -->
      <circle cx="111.5" cy="91.5" r="6.2" fill="#0E1422"/>
      <circle class="status-dot" cx="111.5" cy="91.5" r="3.7" fill="${dotColor}"/>

      <!-- Coworker Name and Full-Pill Element Chip -->
      <text x="88" y="119.5" text-anchor="middle" fill="#EEF3FA" font-family="${gFontStack}" font-size="15.2" font-weight="500" letter-spacing="-0.2">${safeName}</text>
      <rect x="59" y="125" width="58" height="15.5" rx="7.75" fill="${a1}" fill-opacity="0.14" stroke="url(#geminiSpectrum)" stroke-opacity="0.46" stroke-width="0.8"/>
      <text x="88" y="135.5" text-anchor="middle" fill="${a2}" font-family="${gFontStack}" font-size="8.6" font-weight="500" letter-spacing="0.1">${safeCode}</text>

      <!-- Gemini Four-Circle Breathing Sparkle (✦) + State Readout -->
      <g transform="translate(55, 151.5)">
        ${working ? `<circle class="sparkle-ripple" cx="0" cy="0" r="6" fill="none" stroke="${a2}" stroke-opacity="0.65" stroke-width="0.9"/>` : ''}
        <g class="gem-sparkle-main">
          <path d="${sparkle7}" fill="url(#sparkleGrad)" ${working ? 'filter="url(#softGlow)"' : 'opacity="0.58"'}/>
        </g>
      </g>
      <text x="68" y="154.8" fill="${working ? '#D8EAFF' : '#8A9BB8'}" font-family="${gFontStack}" font-size="9.6" font-weight="500" letter-spacing="0.1">${working ? 'Thinking' : 'Standby'}</text>

      <!-- Soft hairline divider and model tag -->
      <line x1="26" y1="164" x2="150" y2="164" stroke="#9EC5FF" stroke-opacity="0.14" stroke-width="0.8"/>
      <text x="88" y="175" text-anchor="middle" fill="#8498B8" font-family="${gFontStack}" font-size="7.8" font-weight="400">${safeModel}</text>

      ${showAgyDock ? `<!-- Permanent AGY Host Dock (Antigravity Orbital Environment) -->
      <line x1="88" y1="182" x2="88" y2="194" stroke="url(#agyHostSpectrum)" stroke-opacity="0.32" stroke-width="1" stroke-dasharray="2 2"/>
      <g>
        <rect x="6" y="194" width="164" height="54" rx="20" fill="url(#leftCardBg)" stroke="url(#agyHostSpectrum)" stroke-opacity="0.50" stroke-width="0.95"/>
        <circle cx="36" cy="221" r="20.6" fill="none" stroke="url(#agyHostSpectrum)" stroke-opacity="0.68" stroke-width="1.25"/>
        <circle cx="36" cy="221" r="19.0" fill="#0B111E"/>
        <image href="${agyHostAvatarDataUri}" x="17.5" y="202.5" width="37" height="37" preserveAspectRatio="xMidYMid slice" clip-path="url(#avClipAgyHost)" opacity="0.96"/>
        <circle cx="50" cy="235" r="4.2" fill="#0E1422"/>
        <circle cx="50" cy="235" r="2.5" fill="#6DD5A8"/>
        <g transform="translate(69, 214)">
          <path d="${sparkleMini}" fill="url(#agyHostSpectrum)"/>
        </g>
        <text x="77" y="217.5" fill="#EEF3FA" font-family="${gFontStack}" font-size="11.6" font-weight="500" letter-spacing="-0.1">AGY</text>
        <rect x="108" y="207.5" width="48" height="13" rx="6.5" fill="#66B2FF" fill-opacity="0.14" stroke="#8AB4F8" stroke-opacity="0.38" stroke-width="0.7"/>
        <text x="132" y="216.2" text-anchor="middle" fill="#B8DCFF" font-family="${gFontStack}" font-size="7.2" font-weight="500">Host</text>
        <text x="65" y="233.5" fill="#8EA6C8" font-family="${gFontStack}" font-size="8.4" font-weight="400">Antigravity · Online</text>
      </g>` : ''}

      ${totalSubCount > 0 ? `<g transform="translate(88, ${subPillY})">
        <rect x="-78" y="-11" width="156" height="22" rx="11" fill="#101829" fill-opacity="0.88" stroke="${subBadgeAccent}" stroke-opacity="0.72" stroke-width="0.95"/>
        <g transform="translate(-65, 0)"><g class="gem-sparkle-mini"><path d="${sparkle4}" fill="${subBadgeAccent2}"/></g></g>
        <text x="5" y="3.2" text-anchor="middle" fill="${subBadgeAccent2}" font-family="${gFontStack}" font-size="8.3" font-weight="500">${subBadgeText}</text>
      </g>` : ''}
    </g>
  </svg>

  <!-- Bottom-Right Gemini Organic Live-Cam Vessel (V9 Spectrum-Shift Flowing Rim Comet!) -->
  <svg class="wide-side" x="0" y="0" width="100%" height="100%">
    <svg x="100%" y="0" width="178" height="100%" overflow="visible" viewBox="0 0 178 252" preserveAspectRatio="xMaxYMax meet">
      <g transform="translate(-188, -6)">
        <g class="arc-enter">
          <!-- Soft blossoming Gemini ambient energy behind vessel -->
          <ellipse class="av-aura" cx="89" cy="112" rx="86" ry="80" fill="url(#arcAmbient)"/>

          <!-- Rounded organic vessel body -->
          <path d="${vesselRimPathD}" fill="#0D1320" fill-opacity="0.96"/>
          ${arcInteriorSvg}

          <!-- Base subtle glass rim -->
          <g class="arc-breathe">
            <path d="${vesselRimPathD}" fill="none" stroke="url(#arcRimStroke)" stroke-width="${working ? '1.35' : '1.05'}"/>
            <path d="${vesselInnerD}" fill="none" stroke="${a2}" stroke-opacity="${working ? '0.32' : '0.18'}" stroke-width="0.75"/>
          </g>

          <!-- V9 Gemini Spectrum-Shift flowing luminous comet border (runs smoothly at 60fps while Working!) -->
          ${working ? `
          <path class="vessel-comet-glow" d="${vesselRimPathD}" fill="none" stroke="url(#geminiSpectrum)" stroke-width="4.2" stroke-linecap="round" opacity="0.48" filter="url(#softGlow)"/>
          <path class="vessel-comet" d="${vesselRimPathD}" fill="none" stroke="url(#cometRingGrad)" stroke-width="2.1" stroke-linecap="round" opacity="0.96"/>
          <g class="rim-orb">
            <circle cx="0" cy="0" r="6.4" fill="url(#orbGlow)"/>
            <circle cx="0" cy="0" r="2.0" fill="#FFFFFF"/>
          </g>` : ''}

          <!-- Soft Gemini pill status capsule beneath vessel -->
          <ellipse cx="89" cy="217" rx="46" ry="3.2" fill="${a1}" fill-opacity="${working ? '0.24' : '0.08'}"/>
          <g transform="translate(89, 234)">
            <rect x="-72" y="-10" width="144" height="20" rx="10" fill="#101726" fill-opacity="0.88" stroke="url(#arcRimStroke)" stroke-opacity="${working ? '0.78' : '0.42'}" stroke-width="0.9"/>
            <g transform="translate(-59, 0)">
              <g class="gem-sparkle-mini">
                <path d="${sparkle4}" fill="${working ? a2 : '#859BB8'}"/>
              </g>
            </g>
            <text x="-49" y="3.0" fill="#EEF3FA" font-family="${gFontStack}" font-size="8.4" font-weight="500" letter-spacing="0.1">${safeSeat} · ${working ? 'Active' : 'Idle'}</text>
          </g>
        </g>
      </g>
    </svg>
  </svg>

  <!-- Half-Screen Compact Gemini Pill (auto-switches below 1080px!) -->
  <svg class="narrow-pill" x="0" y="8" width="100%" height="36" viewBox="0 0 184 36" preserveAspectRatio="xMaxYMin meet">
    <g opacity="0.90">
      <rect x="4" y="2" width="168" height="32" rx="16" fill="#101726" fill-opacity="0.86" stroke="url(#geminiSpectrum)" stroke-opacity="${working ? '0.82' : '0.44'}" stroke-width="1.05"/>
      <circle cx="20" cy="18" r="11.6" fill="#0B111E" stroke="url(#geminiSpectrum)" stroke-opacity="0.72" stroke-width="1"/>
      ${avatarDataUri ? `<image href="${avatarDataUri}" x="9" y="7" width="22" height="22" preserveAspectRatio="xMidYMid slice" clip-path="url(#avClipMini)"/>` : ''}
      <g transform="translate(29, 26)">
        <g class="gem-sparkle-mini"><path d="${sparkleMini}" fill="${dotColor}"/></g>
      </g>
      <text x="39" y="16.5" fill="#EEF3FA" font-family="${gFontStack}" font-size="11.2" font-weight="500" letter-spacing="-0.1">${safeName}</text>
      <text x="39" y="27.8" fill="${working ? a2 : '#8A9BB8'}" font-family="${gFontStack}" font-size="8.2" font-weight="400">${totalSubCount > 0 ? `+${totalSubCount} Sub` : (working ? 'Thinking' : 'Standby')} · ${safeCode}</text>
    </g>
  </svg>
</svg>
`;
}

export function buildThemeJson(
  chatSceneRelPath,
  homeRelPath = 'assets/agy_hall_v3_5_home_all6_up_4k.webp',
  columnScrimRelPath = 'assets/column_scrim.svg',
  themeId = 'gemini-neko-station',
) {
  return {
    id: themeId,
    label: 'Gemini Neko Station Theme',
    mode: 'dark',
    seeds: {
      // V9 Gemini App velvety orbital dark surfaces (WCAG AA/AAA verified!)
      background: '#0E131E',
      foreground: '#EEF3FA',
      primary: '#8AB4F8',
      primaryForeground: '#091324',
      codeForeground: '#A8D4FF',
      sidebar: '#0C111BEE',
      sidebarStrong: '#090D16',
      card: '#161D2BD6',
      cardStrong: '#1A2334F0',
      homeGlow: '#8AB4F830',
      border: '#9EC5FF26',
      borderStrong: '#9EC5FF4E',
      cardBorder: '#AECBFF36',
      cardBorderStrong: '#AECBFF62',
      link: '#8AB4F8',
      success: '#6DD5A8',
      warning: '#FDD663',
      error: '#F28B82',
    },
    syntax: {
      comment: '#8A9BB8',
      punctuation: '#9FB2CE',
      property: '#8CD8FF',
      deleted: '#F28B82',
      inserted: '#6DD5A8',
      tag: '#8AB4F8',
      constant: '#FDD663',
      number: '#FDD663',
      string: '#7BE0B8',
      attrName: '#C0C4FF',
      builtin: '#8AB4F8',
      operator: '#A2BCE0',
      variable: '#EEF3FA',
      attrValue: '#7BE0B8',
      keyword: '#C5A3FF',
      function: '#84C5FF',
      className: '#FDE08B',
      regex: '#FFA8CC',
    },
    wallpapers: {
      home: {
        src: homeRelPath,
        rendering: 'auto',
        opacity: 0.98,
      },
      chat: {
        src: chatSceneRelPath,
        rendering: 'auto',
        opacity: 0.98,
      },
      chatColumn: {
        src: columnScrimRelPath,
        rendering: 'auto',
        opacity: 0.94,
      },
    },
  };
}

export function atomicWriteFile(filePath, content) {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  const tmp = `${filePath}.tmp.${process.pid}.${Date.now()}`;
  fs.writeFileSync(tmp, content, 'utf8');
  fs.renameSync(tmp, filePath);
}
