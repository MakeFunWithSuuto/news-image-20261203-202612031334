// Flat editorial illustrations for the 13 illustrated stories of Thursday 3 December 2026.
// Every scene shares one 300x120 viewBox and is cropped to its card with "slice",
// so a lead card (wide) and a grid card (small) both show the subject centred.

const W = 300;
const H = 120;

const INK = '#1d2433';
const PAPER = '#fbf7ee';

function svg(id, body, sky = ['#cfe3f2', '#f3ead7']) {
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/>
  </linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#sky-${id})"/>
  ${body}
</svg>`;
}

function flag(x, y, w, stripes, vertical = false) {
  const h = w * 0.62;
  const n = stripes.length;
  const parts = stripes.map((c, i) => vertical
    ? `<rect x="${x + (w / n) * i}" y="${y}" width="${w / n + 0.2}" height="${h}" fill="${c}"/>`
    : `<rect x="${x}" y="${y + (h / n) * i}" width="${w}" height="${h / n + 0.2}" fill="${c}"/>`);
  return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + h * 2.6}" stroke="${INK}" stroke-width="1.2"/>${parts.join('')}`;
}

function windows(x0, y0, cols, rows, dx, dy, lit, seed) {
  let out = '';
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const on = ((c * 7 + r * 3 + seed) % 5) < 2;
      out += `<rect x="${x0 + c * dx}" y="${y0 + r * dy}" width="${dx * 0.5}" height="${dy * 0.55}" fill="${on ? lit : '#3a4256'}"/>`;
    }
  }
  return out;
}

function smoke(cx, cy, s) {
  return `<g fill="#6b6f78" opacity="0.85">
    <circle cx="${cx}" cy="${cy}" r="${9 * s}"/><circle cx="${cx + 9 * s}" cy="${cy - 10 * s}" r="${11 * s}"/>
    <circle cx="${cx + 2 * s}" cy="${cy - 22 * s}" r="${10 * s}"/><circle cx="${cx + 16 * s}" cy="${cy - 30 * s}" r="${8 * s}"/>
  </g>`;
}

function fire(cx, cy, s) {
  return `<path d="M${cx - 9 * s} ${cy} Q${cx - 10 * s} ${cy - 12 * s} ${cx - 2 * s} ${cy - 20 * s} Q${cx} ${cy - 10 * s} ${cx + 4 * s} ${cy - 14 * s} Q${cx + 11 * s} ${cy - 6 * s} ${cx + 9 * s} ${cy} Z" fill="#f08a24"/>
  <path d="M${cx - 4 * s} ${cy} Q${cx - 4 * s} ${cy - 7 * s} ${cx} ${cy - 11 * s} Q${cx + 5 * s} ${cy - 5 * s} ${cx + 4 * s} ${cy} Z" fill="#ffd25a"/>`;
}

function drone(x, y, s) {
  return `<path d="M${x} ${y} L${x + 16 * s} ${y + 5 * s} L${x} ${y + 10 * s} L${x + 4 * s} ${y + 5 * s} Z" fill="${INK}"/>`;
}

function waves(y, color, amp = 3, step = 20) {
  let d = `M0 ${y}`;
  for (let x = 0; x <= W; x += step) d += ` q${step / 4} ${-amp} ${step / 2} 0 t${step / 2} 0`;
  return `<path d="${d} V${H} H0 Z" fill="${color}"/>`;
}

const SCENES = {
  // Kyiv: a shopping centre with its glass front blown in, smoke, and a rescuer's ladder.
  mall: (id) => svg(id, `
    ${smoke(150, 40, 1.5)}${smoke(196, 46, 1.1)}
    <g fill="#5d6477">
      <rect x="0" y="40" width="34" height="80"/><rect x="266" y="34" width="34" height="86"/>
    </g>
    ${windows(4, 46, 3, 6, 10, 11, '#f6d27a', 3)}${windows(270, 40, 3, 7, 10, 11, '#f6d27a', 1)}
    <rect x="40" y="58" width="220" height="50" fill="#c9cdd6" stroke="${INK}" stroke-width="1.4"/>
    <rect x="40" y="52" width="220" height="10" fill="#8f2f2a" stroke="${INK}" stroke-width="1.2"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<rect x="${48 + i * 26}" y="68" width="20" height="32" fill="${i >= 3 && i <= 5 ? '#2a2f3c' : '#8fb6d4'}" stroke="${INK}" stroke-width="0.8"/>`).join('')}
    <path d="M118 52 L134 40 L148 50 L160 36 L176 52 L192 44 L206 52 Z" fill="${INK}"/>
    <path d="M114 108 L126 96 L140 102 L152 92 L170 100 L186 94 L204 108 Z" fill="#7b7f88"/>
    ${fire(150, 66, 1.1)}${fire(184, 70, 0.8)}
    <rect x="0" y="108" width="${W}" height="12" fill="#9b9fa8"/>
    <path d="M228 108 L246 62" stroke="#e3c44c" stroke-width="3"/><path d="M236 108 L254 62" stroke="#e3c44c" stroke-width="3"/>
    ${[0, 1, 2, 3].map((i) => `<line x1="${231 + i * 4.5}" y1="${98 - i * 11}" x2="${239 + i * 4.5}" y2="${98 - i * 11}" stroke="#e3c44c" stroke-width="2"/>`).join('')}
    <g transform="translate(44 92)">
      <rect x="0" y="0" width="58" height="18" rx="2" fill="#c8281e" stroke="${INK}" stroke-width="1"/>
      <rect x="40" y="-6" width="18" height="12" rx="2" fill="#c8281e" stroke="${INK}" stroke-width="1"/>
      <rect x="44" y="-3" width="10" height="6" fill="#bcd8ec"/>
      <rect x="4" y="-4" width="34" height="3" fill="#d8d8d8"/>
      <rect x="44" y="-9" width="6" height="3" fill="#4a8fe8"/>
      <rect x="2" y="7" width="54" height="2.5" fill="#f3efe6"/>
      <circle cx="12" cy="18" r="4.5" fill="${INK}"/><circle cx="46" cy="18" r="4.5" fill="${INK}"/>
    </g>
    <path d="M112 96 Q130 58 150 70" fill="none" stroke="#9fd0f0" stroke-width="2.4" stroke-dasharray="3 2"/>
    <g fill="${INK}">
      <circle cx="110" cy="92" r="3.4"/><rect x="106.5" y="95" width="7" height="11" fill="#e3a21a"/>
      <circle cx="210" cy="96" r="3.4"/><rect x="206.5" y="99" width="7" height="9" fill="#e3a21a"/>
      <circle cx="220" cy="96" r="3.4"/><rect x="216.5" y="99" width="7" height="9" fill="#e3a21a"/>
    </g>
    <path d="M206 106 h18" stroke="#f3efe6" stroke-width="2.5"/>
    ${flag(18, 8, 22, ['#0057b7', '#ffd700'])}
  `, ['#8a93a6', '#e6d9c4']),

  // India: the Lok Sabha as a hemicycle of seats, a third of them shaded for women.
  seats: (id) => {
    let dots = '';
    const rows = [36, 46, 56, 66, 76, 86];
    rows.forEach((r, ri) => {
      const n = 10 + ri * 4;
      for (let k = 0; k < n; k++) {
        const a = Math.PI - (Math.PI * (k + 0.5)) / n;
        const share = k / n;
        const color = share < 0.33 ? '#7b3fa0' : (ri % 2 ? '#e8892b' : '#f2a54a');
        dots += `<circle cx="${(150 + r * 1.45 * Math.cos(a)).toFixed(1)}" cy="${(104 - r * Math.sin(a)).toFixed(1)}" r="3.4" fill="${color}"/>`;
      }
    });
    return svg(id, `
      <rect x="0" y="104" width="${W}" height="16" fill="#cbb994"/>
      ${dots}
      <rect x="132" y="88" width="36" height="16" fill="#7a5532" stroke="${INK}" stroke-width="1"/>
      <circle cx="150" cy="84" r="5" fill="${INK}"/>
      ${flag(14, 10, 26, ['#ff9933', '#ffffff', '#138808'])}
      <circle cx="27" cy="18" r="2.6" fill="none" stroke="#000080" stroke-width="0.9"/>
      <g font-family="Arial, sans-serif" font-weight="700" font-size="11">
        <rect x="236" y="10" width="10" height="10" fill="#7b3fa0"/><text x="250" y="19" fill="${INK}">women</text>
      </g>
    `, ['#f6ecd8', '#efe0c0']);
  },

  // Ethiopia: lawmakers raise their hands under the flag; the chair at the front gains a presidential sash.
  ethiopia: (id) => {
    let rows = '';
    [[78, 9, 30], [92, 8, 34], [106, 7, 38]].forEach(([y, n, gap], ri) => {
      const x0 = 150 - ((n - 1) * gap) / 2;
      for (let k = 0; k < n; k++) {
        const x = x0 + k * gap;
        const up = (k + ri) % 4 !== 3;
        rows += `<rect x="${x - 9}" y="${y}" width="18" height="16" rx="5" fill="${ri % 2 ? '#3a4256' : '#4a5368'}"/><circle cx="${x}" cy="${y - 3}" r="5" fill="#6b4a2f"/>`;
        if (up) rows += `<path d="M${x + 5} ${y + 2} L${x + 9} ${y - 12}" stroke="#6b4a2f" stroke-width="3" stroke-linecap="round"/>`;
      }
    });
    return svg(id, `
      <rect x="0" y="0" width="${W}" height="14" fill="#078930"/>
      <rect x="0" y="14" width="${W}" height="14" fill="#fcdd09"/>
      <rect x="0" y="28" width="${W}" height="14" fill="#da121a"/>
      <circle cx="150" cy="21" r="12" fill="#0f47af"/>
      <path d="M150 12 L152.6 19 L160 19 L154 23.5 L156.2 30.5 L150 26.2 L143.8 30.5 L146 23.5 L140 19 L147.4 19 Z" fill="none" stroke="#fcdd09" stroke-width="1.3"/>
      <rect x="0" y="42" width="${W}" height="78" fill="#d9c9a6"/>
      <rect x="118" y="46" width="64" height="18" fill="#7a5532" stroke="${INK}" stroke-width="1"/>
      <circle cx="150" cy="52" r="6" fill="#6b4a2f"/>
      <path d="M144 60 L156 52" stroke="#fcdd09" stroke-width="3"/><path d="M144 61 L156 53" stroke="#078930" stroke-width="1.2"/>
      ${rows}
    `, ['#d9c9a6', '#d9c9a6']);
  },

  // US Senate hearing: the dais, a witness table with microphones, a chip on the screen.
  hearing: (id) => svg(id, `
    <rect x="0" y="0" width="${W}" height="62" fill="#d9c9a6"/>
    ${[40, 90, 210, 260].map((x) => `<rect x="${x}" y="4" width="10" height="58" fill="#cbb78f"/>`).join('')}
    <rect x="116" y="8" width="68" height="42" rx="3" fill="#1d2433"/>
    <rect x="132" y="16" width="36" height="26" rx="2" fill="#76b900"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${126 + i * 11}" y="13" width="3" height="4" fill="#1d2433"/><rect x="${126 + i * 11}" y="41" width="3" height="4" fill="#1d2433"/>`).join('')}
    <rect x="140" y="22" width="20" height="14" fill="#1d2433"/>
    <path d="M10 62 Q150 44 290 62 V80 H10 Z" fill="#7a5532" stroke="${INK}" stroke-width="1.2"/>
    ${[36, 70, 104, 196, 230, 264].map((x) => `<circle cx="${x}" cy="${x < 150 ? 48 + (150 - x) * 0.04 : 48 + (x - 150) * 0.04}" r="7" fill="#3a4256"/>`).join('')}
    <rect x="0" y="80" width="${W}" height="40" fill="#5c2b2b"/>
    <rect x="96" y="92" width="108" height="20" fill="#8a6440" stroke="${INK}" stroke-width="1.2"/>
    <circle cx="150" cy="80" r="9" fill="#e0c3a0"/><path d="M134 104 Q136 88 150 88 Q164 88 166 104 Z" fill="#111"/>
    <path d="M142 74 Q150 66 158 74" fill="#d8d8d8"/>
    <path d="M128 92 L136 80 M172 92 L164 80" stroke="#333" stroke-width="1.6"/><circle cx="136" cy="79" r="2" fill="#333"/><circle cx="164" cy="79" r="2" fill="#333"/>
    ${flag(20, 6, 20, ['#b22234', '#ffffff', '#b22234', '#ffffff', '#b22234'])}
    <rect x="20" y="6" width="9" height="7" fill="#3c3b6e"/>
  `),

  // WMO El Niño: a warm tongue of water stretching across the equatorial Pacific.
  elnino: (id) => svg(id, `
    <rect x="0" y="0" width="${W}" height="${H}" fill="#2d6fa8"/>
    <path d="M0 18 Q40 10 70 20 L64 40 Q30 34 0 44 Z" fill="#7aa36b"/>
    <path d="M240 0 H300 V120 H262 Q252 90 268 70 Q250 50 256 30 Q244 14 240 0 Z" fill="#7aa36b"/>
    <path d="M262 50 Q200 34 130 46 Q60 56 10 52 Q60 68 130 74 Q200 80 262 62 Z" fill="#e8892b"/>
    <path d="M262 52 Q210 46 150 54 Q100 60 50 58 Q100 66 150 68 Q210 70 262 60 Z" fill="#d6402c"/>
    <line x1="0" y1="60" x2="${W}" y2="60" stroke="#fff" stroke-width="0.8" stroke-dasharray="4 3" opacity="0.8"/>
    <g transform="translate(22 72)">
      <rect x="0" y="0" width="12" height="38" rx="6" fill="#fff" stroke="${INK}" stroke-width="1.2"/>
      <rect x="3.5" y="8" width="5" height="26" fill="#d6402c"/><circle cx="6" cy="40" r="8" fill="#d6402c" stroke="${INK}" stroke-width="1.2"/>
    </g>
    <circle cx="222" cy="22" r="13" fill="#ffd25a"/>
    ${[0, 60, 120, 180, 240, 300].map((a) => `<line x1="${222 + 16 * Math.cos(a * Math.PI / 180)}" y1="${22 + 16 * Math.sin(a * Math.PI / 180)}" x2="${222 + 22 * Math.cos(a * Math.PI / 180)}" y2="${22 + 22 * Math.sin(a * Math.PI / 180)}" stroke="#ffd25a" stroke-width="2"/>`).join('')}
    <text x="150" y="104" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="12" fill="#fff">PACIFIC · EQUATOR</text>
  `, ['#2d6fa8', '#2d6fa8']),

  // Denmark under France's nuclear umbrella: the two flags sheltered by one canopy.
  nuclear: (id) => svg(id, `
    <path d="M60 64 Q150 -6 240 64 Z" fill="#1d2433"/>
    ${[90, 120, 150, 180, 210].map((x) => `<path d="M${x} 64 Q${x + 15} 54 ${x + 30} 64" fill="#f7f2e7" opacity="0.18"/>`).join('')}
    <line x1="150" y1="20" x2="150" y2="104" stroke="${INK}" stroke-width="3"/>
    <path d="M150 104 q0 8 -8 8" fill="none" stroke="${INK}" stroke-width="3"/>
    <g transform="translate(86 72)">
      <rect width="50" height="32" fill="#c8102e"/><rect x="15" width="7" height="32" fill="#fff"/><rect y="12.5" width="50" height="7" fill="#fff"/>
    </g>
    <g transform="translate(164 72)">
      <rect width="17" height="32" fill="#002395"/><rect x="17" width="17" height="32" fill="#fff"/><rect x="34" width="17" height="32" fill="#ed2939"/>
    </g>
    <rect x="0" y="110" width="${W}" height="10" fill="#c9bfa8"/>
    ${[30, 270].map((x) => `<path d="M${x - 2} 20 v8 M${x + 6} 14 v8 M${x - 10} 34 v8" stroke="#8aa4c4" stroke-width="1.4"/>`).join('')}
  `, ['#c9d6e6', '#efe6d4']),

  // Nepal: Himalayan peaks over a swollen river, with a row of memorial lamps.
  nepal: (id) => svg(id, `
    <path d="M0 76 L40 36 L66 58 L110 14 L150 54 L186 24 L230 60 L262 38 L300 66 V120 H0 Z" fill="#6c7a8f"/>
    <path d="M100 24 L110 14 L122 26 L114 24 L108 30 Z M178 32 L186 24 L196 34 L188 32 Z M34 42 L40 36 L48 44 Z" fill="#fff"/>
    <path d="M0 84 Q60 74 120 86 T240 84 T300 86 V120 H0 Z" fill="#8c6b42"/>
    <path d="M0 92 Q50 86 100 94 T200 92 T300 94 V104 Q240 100 180 104 T60 102 T0 104 Z" fill="#5b7c99"/>
    <rect x="0" y="104" width="${W}" height="16" fill="#3b3226"/>
    ${[96, 120, 144, 168, 192].map((x) => `<g><rect x="${x - 7}" y="104" width="14" height="6" rx="2" fill="#c9893a"/>${fire(x, 104, 0.45)}</g>`).join('')}
    <line x1="16" y1="4" x2="16" y2="58" stroke="${INK}" stroke-width="1.2"/>
    <path d="M16 4 L40 22 H24 L42 42 H16 Z" fill="#dc143c" stroke="#003893" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="23" cy="17" r="3" fill="#fff"/><circle cx="23" cy="34" r="3.6" fill="#fff"/>
  `, ['#a9b8cc', '#e8e0d0']),

  // Venezuela: a plane descending toward Caracas under the Ávila ridge, flag waving.
  homecoming: (id) => svg(id, `
    <path d="M0 74 Q50 40 110 56 Q170 30 230 50 Q270 40 300 58 V120 H0 Z" fill="#4e7a4a"/>
    <g fill="#c9bfa8" stroke="${INK}" stroke-width="0.6">
      ${[20, 44, 68, 96, 124, 196, 222, 250, 276].map((x, i) => `<rect x="${x}" y="${88 - (i % 3) * 8}" width="18" height="${32 + (i % 3) * 8}"/>`).join('')}
    </g>
    <g transform="translate(150 34) rotate(12)">
      <path d="M-42 0 Q-44 -6 -30 -6 H34 Q46 -4 48 0 Q46 4 34 6 H-30 Q-44 6 -42 0 Z" fill="#f4f6fa" stroke="${INK}" stroke-width="1.2"/>
      <path d="M-6 -4 L-20 -26 H-10 L14 -4 Z M-6 4 L-20 26 H-10 L14 4 Z M-36 -4 L-44 -18 H-38 L-28 -5 Z" fill="#c9d3e6" stroke="${INK}" stroke-width="1"/>
      ${[-22, -14, -6, 2, 10, 18, 26].map((x) => `<circle cx="${x}" cy="-1" r="1.4" fill="#3a4256"/>`).join('')}
    </g>
    <path d="M86 22 Q110 26 120 30" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 3"/>
    ${flag(250, 6, 34, ['#ffcc00', '#00247d', '#cf142b'])}
    ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${258 + i * 2.6}" cy="${16 - Math.sin((i / 7) * Math.PI) * 3}" r="0.9" fill="#fff"/>`).join('')}
  `, ['#bcd8ec', '#f4e8d0']),

  // Crypto markets: Bitcoin and Ether coins over a falling price line.
  crypto: (id) => svg(id, `
    <rect x="0" y="0" width="${W}" height="${H}" fill="#1d2433"/>
    ${[24, 48, 72, 96].map((y) => `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="#2f3a52" stroke-width="1"/>`).join('')}
    <polyline points="0,22 30,30 52,26 80,44 104,40 130,62 156,56 182,78 210,74 236,94 262,90 300,108" fill="none" stroke="#e85a4a" stroke-width="3"/>
    <path d="M286 98 L300 108 L284 110 Z" fill="#e85a4a"/>
    <g transform="translate(92 54)">
      <circle r="30" fill="#f7931a" stroke="#fff3" stroke-width="3"/>
      <path d="M-8 -16 H5 Q15 -16 15 -8 Q15 -1 7 0 Q17 1 17 9 Q17 17 6 17 H-8 Z M-2 -10 V-3 H4 Q8 -3 8 -6.5 Q8 -10 4 -10 Z M-2 3 V11 H5 Q10 11 10 7 Q10 3 5 3 Z" fill="#fff" fill-rule="evenodd"/>
      <path d="M-3 -21 V-16 M4 -21 V-16 M-3 17 V22 M4 17 V22" stroke="#fff" stroke-width="2.6"/>
    </g>
    <g transform="translate(196 52)">
      <circle r="24" fill="#627eea"/>
      <path d="M0 -16 L-10 1 L0 7 L10 1 Z" fill="#fff"/><path d="M0 9 L-10 3 L0 17 L10 3 Z" fill="#dfe5ff"/>
    </g>
  `, ['#1d2433', '#1d2433']),

  // Riyadh skyline at dusk: an interceptor bursts a Houthi missile over the towers.
  missile: (id) => svg(id, `
    <rect x="0" y="100" width="${W}" height="20" fill="#d3b98b"/>
    <g fill="#3c4559">
      <rect x="20" y="70" width="30" height="32"/><rect x="56" y="58" width="24" height="44"/>
      <path d="M140 102 V40 L150 20 L160 40 V102 Z"/><rect x="134" y="40" width="32" height="4" fill="#c8d4e6"/>
      <path d="M196 102 V30 Q212 8 228 30 V102 Z M204 32 Q212 22 220 32 V40 H204 Z" fill-rule="evenodd"/>
      <rect x="240" y="64" width="26" height="38"/><rect x="270" y="76" width="30" height="26"/><rect x="96" y="76" width="28" height="26"/>
    </g>
    ${windows(60, 62, 2, 4, 10, 9, '#f6d27a', 1)}
    ${flag(10, 6, 30, ['#006c35'])}
    <path d="M14 14 h18 M15 18 h20" stroke="#fff" stroke-width="1.6"/>${windows(244, 68, 2, 3, 11, 10, '#f6d27a', 2)}
    <path d="M10 46 Q60 30 92 32" fill="none" stroke="#f3efe6" stroke-width="2" stroke-dasharray="3 3"/>
    <path d="M130 108 Q110 70 96 34" fill="none" stroke="#fff" stroke-width="1.6"/>
    <circle cx="96" cy="32" r="12" fill="#ffb347"/><circle cx="96" cy="32" r="6" fill="#fff2b0"/>
    ${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="96" y1="32" x2="${96 + 20 * Math.cos(a * Math.PI / 180)}" y2="${32 + 20 * Math.sin(a * Math.PI / 180)}" stroke="#ff8a24" stroke-width="1.4"/>`).join('')}
  `, ['#29345a', '#7d6d8c']),

  // Kim Jong Un's green train pulling out past a Chinese-style hall, two flags.
  train: (id) => svg(id, `
    <circle cx="262" cy="24" r="12" fill="#f6d27a"/>
    <rect x="0" y="94" width="${W}" height="26" fill="#c9bfa8"/>
    <g>
      <rect x="150" y="52" width="140" height="44" fill="#c23b2c" stroke="${INK}" stroke-width="1.2"/>
      <path d="M140 54 L220 30 L300 54 Z" fill="#8a2a20" stroke="${INK}" stroke-width="1.2"/>
      <path d="M156 38 L220 20 L284 38 Z" fill="#a8342a" stroke="${INK}" stroke-width="1"/>
      ${[170, 196, 222, 248, 274].map((x) => `<rect x="${x - 7}" y="66" width="14" height="30" rx="7" fill="#5a1d15"/>`).join('')}
    </g>
    <g stroke="${INK}" stroke-width="1.2">
      <rect x="6" y="66" width="62" height="26" rx="4" fill="#2f5b3b"/>
      <rect x="72" y="66" width="62" height="26" rx="2" fill="#2f5b3b"/>
      <rect x="138" y="66" width="50" height="26" rx="2" fill="#2f5b3b"/>
    </g>
    <rect x="6" y="80" width="182" height="3" fill="#e3c44c"/>
    ${[18, 30, 42, 54, 84, 96, 108, 120, 148, 160, 172].map((x) => `<rect x="${x}" y="71" width="7" height="6" fill="#d8e2d0"/>`).join('')}
    ${[16, 56, 82, 122, 148, 178].map((x) => `<circle cx="${x}" cy="94" r="4" fill="${INK}"/>`).join('')}
    <rect x="0" y="98" width="${W}" height="2" fill="#6d6a5f"/>
    <path d="M2 62 Q-6 52 4 46" fill="none" stroke="#8b8f97" stroke-width="5" stroke-linecap="round" opacity="0.6"/>
    ${flag(14, 16, 22, ['#de2910'])}
    <rect x="16" y="17" width="5" height="4" fill="#ffde00"/>
    ${flag(46, 16, 22, ['#024fa2', '#ffffff', '#ed1c27', '#ffffff', '#024fa2'])}
    <circle cx="53" cy="22.8" r="3.4" fill="#fff"/>
    <path d="M53 20 L53.8 22.1 L56 22.1 L54.2 23.4 L54.9 25.5 L53 24.2 L51.1 25.5 L51.8 23.4 L50 22.1 L52.2 22.1 Z" fill="#ed1c27"/>
  `, ['#cfe0ee', '#f4ead6']),

  // Europa Clipper's solar arrays sweeping past Earth on its gravity-assist arc.
  clipper: (id) => svg(id, `
    ${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 53) % 300}" cy="${(i * 29) % 70}" r="${i % 4 === 0 ? 1.3 : 0.8}" fill="#fff" opacity="0.8"/>`).join('')}
    <circle cx="70" cy="150" r="96" fill="#2f6db5"/>
    <path d="M10 92 Q40 70 70 80 Q96 74 110 96 Q90 110 60 104 Q30 112 10 92 Z" fill="#5aa154"/>
    <path d="M120 70 Q140 64 150 80 Q138 88 124 84 Z" fill="#d8c27a"/>
    <circle cx="70" cy="150" r="96" fill="none" stroke="#9cc8ff" stroke-width="4" opacity="0.5"/>
    <path d="M300 10 Q180 30 172 70 Q166 104 300 112" fill="none" stroke="#f2c14e" stroke-width="1.6" stroke-dasharray="5 4"/>
    <g transform="translate(176 62) rotate(-18)">
      <rect x="-44" y="-5" width="36" height="10" fill="#33457a" stroke="#c9d3f0" stroke-width="0.8"/>
      <rect x="8" y="-5" width="36" height="10" fill="#33457a" stroke="#c9d3f0" stroke-width="0.8"/>
      <rect x="-8" y="-8" width="16" height="16" fill="#d9dde6"/><circle cx="0" cy="-12" r="7" fill="#e6e9ef" stroke="#999" stroke-width="0.8"/>
    </g>
  `, ['#0d1838', '#22356b']),

  // Geneva world title match: the board and the clock.
  chess: (id) => svg(id, `
    <rect x="0" y="0" width="${W}" height="${H}" fill="#6b4a2f"/>
    <g transform="translate(40 14)">
      ${Array.from({ length: 64 }, (_, i) => `<rect x="${(i % 8) * 11.5}" y="${Math.floor(i / 8) * 11.5}" width="11.5" height="11.5" fill="${((i % 8) + Math.floor(i / 8)) % 2 ? '#7a5532' : '#f0d9b5'}"/>`).join('')}
      <path d="M30 40 q6 -10 0 -16 q10 4 8 16 z M27 42 h14 v4 h-14z" fill="#fff" stroke="${INK}" stroke-width="0.8"/>
      <path d="M58 56 q-2 -12 6 -14 q8 2 6 14 z M55 58 h18 v4 h-18z" fill="${INK}"/>
    </g>
    <g transform="translate(176 36)">
      <rect x="0" y="10" width="96" height="52" rx="6" fill="#1d2433"/>
      <circle cx="26" cy="38" r="17" fill="#fff"/><circle cx="70" cy="38" r="17" fill="#fff"/>
      <path d="M26 38 V26 M70 38 L78 32" stroke="#c8281e" stroke-width="2.4"/>
      <rect x="20" y="2" width="12" height="8" fill="#9aa1ad"/><rect x="64" y="4" width="12" height="6" fill="#9aa1ad"/>
    </g>
  `),
};

export function renderScene(key, id) {
  const scene = SCENES[key];
  if (!scene) throw new Error(`no scene "${key}"`);
  return scene(id);
}

export const SCENE_KEYS = Object.keys(SCENES);
export { PAPER };
