// Avatar als SVG. Arme und Beine sind eigene Gruppen, damit sie beim Laufen schwingen.

export const DEFAULT_AVATAR = {
  groesse: 'mittel', statur: 'normal', haut: '#EBC09F', frisur: 'kurz', haar: '#5A3825',
  kopf: 'keine', jacke: '#D7263D', hose: '#2D3748', schuhtyp: 'wander', schuh: '#7A4A1E',
  extras: { rucksack: true }
};

export const OPTIONS = {
  groesse: ['Größe', 'txt', [['klein', 'Klein'], ['mittel', 'Mittel'], ['gross', 'Groß']]],
  statur: ['Statur', 'txt', [['schmal', 'Schmal'], ['normal', 'Normal'], ['breit', 'Breit']]],
  haut: ['Hautfarbe', 'col', ['#F6D7C3', '#EBC09F', '#D6A07A', '#B07A52', '#8A5A3A', '#5E3B26']],
  frisur: ['Frisur', 'txt', [['kurz', 'Kurz'], ['lang', 'Lang'], ['zopf', 'Zopf'], ['locken', 'Locken'], ['dutt', 'Dutt'], ['glatze', 'Glatze']]],
  haar: ['Haarfarbe', 'col', ['#1F1A17', '#5A3825', '#9A6B3E', '#E3C27A', '#B5502E', '#B8B8B8', '#3C6FD1', '#D64C8C']],
  kopf: ['Kopfbedeckung', 'txt', [['keine', 'Keine'], ['muetze', 'Mütze'], ['helm', 'Kletterhelm'], ['cap', 'Cap']]],
  jacke: ['Jacke', 'col', ['#D7263D', '#F5C400', '#F07B2E', '#2D6DB5', '#1E9C9A', '#3F8E4A', '#6B4FA0', '#22262B']],
  hose: ['Hose', 'col', ['#2D3748', '#3B5B8C', '#6B5B45', '#4E5D3A', '#9AA5B1']],
  schuhtyp: ['Schuhe', 'txt', [['wander', 'Wanderschuhe'], ['sneaker', 'Sneaker'], ['stiefel', 'Stiefel']]],
  schuh: ['Schuhfarbe', 'col', ['#7A4A1E', '#22262B', '#D7263D', '#2D6DB5', '#F2F2F2']],
  extras: ['Extras (mehrere möglich)', 'multi', [['rucksack', 'Rucksack'], ['stoecke', 'Wanderstöcke'], ['brille', 'Brille'], ['sonnenbrille', 'Sonnenbrille'], ['bart', 'Bart'], ['schal', 'Schal']]]
};
export const EDITOR_TABS = [['Körper', ['groesse', 'statur', 'haut']], ['Haare', ['frisur', 'haar']], ['Kleidung', ['kopf', 'jacke', 'hose']], ['Extras', ['schuhtyp', 'schuh', 'extras']]];

const HEX = /^#[0-9a-fA-F]{6}$/;
const pick = (v, allowed, d) => (allowed.includes(v) ? v : d);

// Daten von anderen Spielern sind nicht vertrauenswürdig: nur bekannte Werte durchlassen
export function cleanAvatar(c) {
  const d = DEFAULT_AVATAR, o = c && typeof c === 'object' ? c : {};
  const col = (v, def) => (typeof v === 'string' && HEX.test(v) ? v : def);
  const ids = (k) => OPTIONS[k][2].map((x) => x[0]);
  const ex = {};
  for (const k of ids('extras')) ex[k] = !!(o.extras && o.extras[k]);
  return {
    groesse: pick(o.groesse, ids('groesse'), d.groesse), statur: pick(o.statur, ids('statur'), d.statur),
    haut: col(o.haut, d.haut), frisur: pick(o.frisur, ids('frisur'), d.frisur), haar: col(o.haar, d.haar),
    kopf: pick(o.kopf, ids('kopf'), d.kopf), jacke: col(o.jacke, d.jacke), hose: col(o.hose, d.hose),
    schuhtyp: pick(o.schuhtyp, ids('schuhtyp'), d.schuhtyp), schuh: col(o.schuh, d.schuh), extras: ex,
    skin: typeof o.skin === 'string' && SKINS[o.skin] ? o.skin : ''
  };
}

export function randomAvatar() {
  const r = (a) => a[Math.floor(Math.random() * a.length)];
  const c = {};
  for (const [k, [, type, opts]] of Object.entries(OPTIONS)) {
    if (type === 'col') c[k] = r(opts);
    else if (type === 'txt') c[k] = r(opts)[0];
  }
  c.extras = {};
  for (const [k] of OPTIONS.extras[2]) c.extras[k] = Math.random() < 0.3;
  return c;
}

// Liefert den inneren SVG-Inhalt (viewBox 0 0 120 240). Füße stehen bei (60, 234).
export function avatarInner(cfg) {
  const c = cleanAvatar(cfg), ex = c.extras;
  if (c.skin) return SKINS[c.skin].draw();
  const sy = { klein: 0.88, mittel: 1, gross: 1.1 }[c.groesse];
  const sx = { schmal: 0.86, normal: 1, breit: 1.2 }[c.statur];
  const body = `translate(60 234) scale(${sx} ${sy}) translate(-60 -234)`;
  const head = `translate(0 ${(-168 * (sy - 1)).toFixed(1)})`;
  const sole = c.schuhtyp === 'sneaker' ? '#F2F2F2' : '#2A2018';
  const shoe = (x) => c.schuhtyp === 'stiefel'
    ? `<rect x="${x - 2}" y="204" width="16" height="26" rx="3" fill="${c.schuh}"/><rect x="${x - 3}" y="230" width="20" height="4" rx="2" fill="${sole}"/>`
    : c.schuhtyp === 'sneaker'
      ? `<rect x="${x - 5}" y="222" width="19" height="9" rx="4.5" fill="${c.schuh}"/><rect x="${x - 6}" y="230" width="21" height="4" rx="2" fill="${sole}"/>`
      : `<rect x="${x - 6}" y="220" width="21" height="12" rx="5" fill="${c.schuh}"/><rect x="${x - 7}" y="230" width="22" height="4" rx="2" fill="${sole}"/>`;
  const pole = (x2) => (ex.stoecke ? `<path d="M0 0 L${x2} 90" stroke="#5B6878" stroke-width="2.6" stroke-linecap="round" transform="translate(0 0)"/>` : '');
  const hasHat = c.kopf !== 'keine';
  const topHair = ['kurz', 'lang', 'zopf', 'dutt'].includes(c.frisur) || (hasHat && c.frisur === 'locken');
  return `
<g transform="${body}">
  ${ex.rucksack ? '<rect x="34" y="86" width="52" height="52" rx="9" fill="#A8692E"/>' : ''}
  <g class="lg l"><rect x="46" y="140" width="13" height="86" rx="3" fill="${c.hose}"/>${shoe(46)}</g>
  <g class="lg r"><rect x="61" y="140" width="13" height="86" rx="3" fill="${c.hose}"/>${shoe(61)}</g>
  <rect x="55" y="64" width="10" height="16" fill="${c.haut}"/>
  <g class="am l"><rect x="29" y="84" width="11" height="58" rx="5.5" fill="${c.jacke}"/><circle cx="34.5" cy="144" r="5.5" fill="${c.haut}"/><g transform="translate(34.5 144)">${pole(-10)}</g></g>
  <g class="am r"><rect x="80" y="84" width="11" height="58" rx="5.5" fill="${c.jacke}"/><circle cx="85.5" cy="144" r="5.5" fill="${c.haut}"/><g transform="translate(85.5 144)">${pole(10)}</g></g>
  <path d="M38 84 Q60 72 82 84 L83 148 L37 148Z" fill="${c.jacke}"/>
  <path d="M60 78 V148" stroke="#000" stroke-opacity=".22" stroke-width="2"/>
  <path d="M37 132 H83" stroke="#000" stroke-opacity=".12" stroke-width="4"/>
  ${ex.rucksack ? '<g stroke="#7A4A1E" stroke-width="4" stroke-linecap="round"><path d="M47 80 V122"/><path d="M73 80 V122"/></g>' : ''}
  ${ex.schal ? '<path d="M48 72 Q60 82 72 72 L73 80 Q60 90 47 80Z M64 82 L70 104 L63 105 L58 84Z" fill="#F5C400"/>' : ''}
</g>
<g class="hd" transform="${head}">
  ${c.frisur === 'lang' ? `<path d="M41 46 Q38 80 45 94 L75 94 Q82 80 79 46Z" fill="${c.haar}"/>` : ''}
  ${c.frisur === 'zopf' ? `<path d="M76 44 Q92 52 86 84 Q80 70 74 56Z" fill="${c.haar}"/>` : ''}
  ${c.frisur === 'dutt' && !hasHat ? `<circle cx="60" cy="27" r="9" fill="${c.haar}"/>` : ''}
  <circle cx="43" cy="51" r="4" fill="${c.haut}"/><circle cx="77" cy="51" r="4" fill="${c.haut}"/>
  <circle cx="60" cy="50" r="17.5" fill="${c.haut}"/>
  ${topHair && !hasHat ? `<path d="M42 49 Q42 30 60 30 Q78 30 78 49 Q73 38 60 38 Q47 38 42 49Z" fill="${c.haar}"/>` : ''}
  ${c.frisur === 'locken' && !hasHat ? `<g fill="${c.haar}"><circle cx="45" cy="42" r="6"/><circle cx="51" cy="34" r="6.5"/><circle cx="60" cy="31" r="7"/><circle cx="69" cy="34" r="6.5"/><circle cx="75" cy="42" r="6"/><circle cx="43" cy="50" r="4.5"/><circle cx="77" cy="50" r="4.5"/></g>` : ''}
  ${hasHat && c.frisur !== 'glatze' ? `<path d="M42 49 Q42 44 46 42 L74 42 Q78 44 78 49Z" fill="${c.haar}"/>` : ''}
  <circle cx="54" cy="50" r="1.9" fill="#13263B"/><circle cx="66" cy="50" r="1.9" fill="#13263B"/>
  <path class="mouth" d="M55 58 Q60 62 65 58" fill="none" stroke="#13263B" stroke-width="1.6" stroke-linecap="round"/>
  ${ex.bart ? `<path d="M46 52 Q47 69 60 70 Q73 69 74 52 Q68 62 60 61 Q52 62 46 52Z" fill="${c.haar}"/>` : ''}
  ${ex.brille ? '<g fill="none" stroke="#13263B" stroke-width="1.6"><circle cx="54" cy="50" r="5"/><circle cx="66" cy="50" r="5"/><path d="M59 50 H61"/></g>' : ''}
  ${ex.sonnenbrille ? '<rect x="46" y="46" width="28" height="8" rx="3.5" fill="#13263B"/>' : ''}
  ${c.kopf === 'muetze' ? `<path d="M41 46 Q41 26 60 26 Q79 26 79 46Z" fill="${c.jacke}"/><rect x="40" y="41" width="40" height="8" rx="4" fill="#fff" fill-opacity=".55"/><circle cx="60" cy="24" r="5.5" fill="#fff"/>` : ''}
  ${c.kopf === 'helm' ? '<path d="M40 46 Q40 27 60 27 Q80 27 80 46Z" fill="#F5C400" stroke="#B08A00" stroke-width="1.5"/><path d="M44 46 Q50 66 60 67 Q70 66 76 46" fill="none" stroke="#13263B" stroke-width="1.4"/>' : ''}
  ${c.kopf === 'cap' ? `<path d="M42 43 Q42 28 60 28 Q78 28 78 43Z" fill="${c.jacke}"/><ellipse cx="60" cy="43" rx="22" ry="3.5" fill="${c.jacke}"/><ellipse cx="60" cy="43" rx="22" ry="3.5" fill="#000" fill-opacity=".2"/>` : ''}
</g>`;
}

export function avatarSVG(cfg, cls = '') {
  return `<svg class="avatar ${cls}" viewBox="0 0 120 240" aria-hidden="true">${avatarInner(cfg)}</svg>`;
}

// Pose setzen: Winkel für Beine und Arme (Grad). Drehpunkte: Hüfte und Schultern.
export function pose(root, legA, armA, armB = -armA) {
  const set = (sel, a, cx, cy) => root.querySelectorAll(sel).forEach((g) => g.setAttribute('transform', `rotate(${a.toFixed(1)} ${cx} ${cy})`));
  set('.lg.l', legA, 52, 142); set('.lg.r', -legA, 68, 142);
  set('.am.l', armA, 34.5, 88); set('.am.r', armB, 85.5, 88);
}

// ---------- Shop-Figuren (Pixel-Look) ----------
// Gleiche Gelenkpunkte wie der normale Avatar: Schultern (34.5|88 und 85.5|88), Hüfte (52|142 und 68|142).
const px = (x, y, w, h, f, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${extra}/>`;
// Gesicht als 8x8-Raster, jeder Buchstabe eine Farbe
function face(rows, pal, x0 = 40, y0 = 48, u = 5) {
  let out = '';
  rows.forEach((row, r) => [...row].forEach((ch, k) => { if (pal[ch]) out += px(x0 + k * u, y0 + r * u, u, u, pal[ch]); }));
  return out;
}
function nachtkraxler() {
  const hood = '#1C2026', hood2 = '#11141A', skin = '#CDB49A', shade = '#A8917A', pants = '#15171B', boot = '#0A0B0D';
  const eyes = '<g class="glow"><rect x="48" y="61" width="9" height="9" fill="#FF2A2A" opacity=".35"/><rect x="63" y="61" width="9" height="9" fill="#FF2A2A" opacity=".35"/></g>';
  const bottle = `<g>${px(81, 147, 9, 21, '#2E7D32')}${px(81, 147, 2, 21, '#4CAF50')}${px(83, 139, 5, 8, '#2E7D32')}${px(82.5, 136, 6, 3, '#C9CED6')}${px(81, 153, 9, 7, '#F5C400')}${px(83, 155, 5, 3, '#D7263D')}</g>`;
  return `<g shape-rendering="crispEdges">
  <g class="lg l">${px(41, 142, 19, 80, pants)}${px(41, 142, 3, 80, '#000', ' opacity=".25"')}${px(40, 220, 21, 11, boot)}${px(40, 231, 21, 3, '#3A3F47')}</g>
  <g class="lg r">${px(60, 142, 19, 80, pants)}${px(76, 142, 3, 80, '#000', ' opacity=".25"')}${px(59, 220, 21, 11, boot)}${px(59, 231, 21, 3, '#3A3F47')}</g>
  <g class="am l">${px(27.5, 86, 14, 56, hood)}${px(27.5, 86, 3, 56, '#000', ' opacity=".3"')}${px(27.5, 138, 14, 4, hood2)}${px(27.5, 142, 14, 8, skin)}</g>
  ${px(41, 84, 38, 60, hood)}${px(47, 120, 26, 12, hood2)}${px(47, 120, 26, 2, '#2A3038')}${px(54, 88, 2, 13, '#8A9099')}${px(64, 88, 2, 13, '#8A9099')}${px(41, 140, 38, 4, hood2)}
  <g class="am r">${px(78.5, 86, 14, 56, hood)}${px(89.5, 86, 3, 56, '#000', ' opacity=".3"')}${px(78.5, 138, 14, 4, hood2)}${bottle}${px(78.5, 142, 14, 8, skin)}</g>
</g>
<g class="hd" shape-rendering="crispEdges">
  ${px(36, 43, 48, 48, hood)}${px(36, 43, 48, 4, '#262B33')}
  ${face(['HHHHHHHH', 'HHHHHHHH', 'HDSSSSDH', 'HSRSSRSH', 'HSSSSSSH', 'HSSSMMSH', 'HDSSSSDH', 'HHDDDDHH'],
    { H: hood2, S: skin, D: shade, R: '#FF2A2A', M: '#5A3A30' })}
  ${eyes}
  <rect class="mouth" x="0" y="0" width="0" height="0"/>
</g>`;
}
function laudi() {
  const hair = '#1C1717', hair2 = '#2E2626', skin = '#F2D3C2', cheek = '#E8908A', jacket = '#2D5FA0', jeans = '#2E3A55';
  const g = '#5FA88E', o = '#F08A3C', b = '#3B6FB6', pk = '#E07A8A';
  // Strickpulli mit Norweger-Muster: Reihen aus kleinen Pixeln
  let knit = px(47, 96, 26, 46, g);
  [[100, o], [106, b], [112, pk], [118, o], [124, b], [130, g], [136, o]].forEach(([y, c], r) => {
    for (let x = 47 + (r % 2) * 3; x < 73; x += 6) knit += px(x, y, 3, 3, c);
  });
  return `<g shape-rendering="crispEdges">
  <g class="lg l">${px(41, 142, 19, 80, jeans)}${px(41, 142, 3, 80, '#000', ' opacity=".2"')}${px(40, 222, 21, 9, '#F2F2F2')}${px(40, 231, 21, 3, '#B8BEC6')}</g>
  <g class="lg r">${px(60, 142, 19, 80, jeans)}${px(76, 142, 3, 80, '#000', ' opacity=".2"')}${px(59, 222, 21, 9, '#F2F2F2')}${px(59, 231, 21, 3, '#B8BEC6')}</g>
  <g class="am l">${px(27.5, 86, 14, 56, jacket)}${px(27.5, 86, 3, 56, '#000', ' opacity=".25"')}${px(27.5, 136, 14, 6, g)}${px(27.5, 142, 14, 8, skin)}</g>
  ${px(41, 84, 38, 60, jacket)}${knit}${px(41, 140, 38, 4, '#244E85')}
  ${px(40, 82, 40, 14, '#F2EFE6')}${px(44, 85, 32, 2, '#DAD6CB')}${px(44, 90, 32, 2, '#DAD6CB')}${px(64, 92, 10, 24, '#F2EFE6')}${px(64, 100, 10, 2, '#DAD6CB')}${px(64, 108, 10, 2, '#DAD6CB')}
  <g class="am r">${px(78.5, 86, 14, 56, jacket)}${px(89.5, 86, 3, 56, '#000', ' opacity=".25"')}${px(78.5, 136, 14, 6, g)}${px(78.5, 142, 14, 8, skin)}</g>
</g>
<g class="hd" shape-rendering="crispEdges">
  ${px(35, 42, 50, 50, hair)}${px(38, 42, 44, 4, hair2)}
  ${face(['HHHHHHHH', 'HHHHHHHH', 'HSSHSSSH', 'HSSSSSSH', 'HRSSSSRH', 'HRMWWMRH', 'HSSMMSSH', 'HSSSSSSH'],
    { H: hair, S: skin, R: cheek, M: '#B5474F', W: '#FFFFFF' })}
  ${px(46, 62, 7, 2, '#3A2A2A')}${px(44, 64, 2, 2, '#3A2A2A')}${px(53, 64, 2, 2, '#3A2A2A')}${px(67, 62, 7, 2, '#3A2A2A')}${px(65, 64, 2, 2, '#3A2A2A')}${px(74, 64, 2, 2, '#3A2A2A')}
  ${px(35, 88, 6, 6, hair)}${px(79, 88, 6, 6, hair)}
  <rect class="mouth" x="0" y="0" width="0" height="0"/>
</g>`;
}
// Weißes Auto (Seitenansicht, fährt nach rechts), viewBox 0 0 160 100, Räder stehen bei y = 96
export function laudiCar() {
  return `<g>
  <path d="M12 84 L12 58 Q14 47 27 45 L45 23 Q51 16 63 16 L102 16 Q113 16 119 24 L134 44 Q150 46 154 57 L154 78 Q154 84 147 84 Z" fill="#F7F8FA" stroke="#8C96A3" stroke-width="2"/>
  <path d="M49 27 Q53 21 61 21 L84 21 L84 44 L33 44 Z" fill="#2B3A4A"/>
  <path d="M88 21 L102 21 Q109 21 113 27 L126 44 L88 44 Z" fill="#2B3A4A"/>
  <g shape-rendering="crispEdges"><rect x="97" y="28" width="16" height="16" fill="#1C1717"/><rect x="100" y="32" width="11" height="12" fill="#F2D3C2"/><rect x="100" y="28" width="11" height="5" fill="#1C1717"/><rect x="104" y="36" width="2" height="2" fill="#3A2A2A"/><rect x="109" y="36" width="2" height="2" fill="#3A2A2A"/><rect x="104" y="40" width="7" height="2" fill="#B5474F"/></g>
  <path d="M86 21 V82" stroke="#8C96A3" stroke-width="2"/><rect x="72" y="50" width="10" height="3" rx="1.5" fill="#8C96A3"/>
  <path d="M12 72 H154" stroke="#C3CAD3" stroke-width="2"/>
  <rect x="8" y="76" width="150" height="10" rx="5" fill="#2A2F36"/>
  <path d="M146 52 L154 56 L154 62 L142 60 Z" fill="#F5E6A8" stroke="#8C96A3" stroke-width="1"/>
  <rect x="12" y="52" width="6" height="10" rx="2" fill="#D7263D"/>
  <g class="wheel"><circle cx="40" cy="84" r="14" fill="#1A1D21"/><circle cx="40" cy="84" r="7" fill="#C3CAD3"/><circle cx="40" cy="84" r="2.5" fill="#6B7888"/></g>
  <g class="wheel"><circle cx="122" cy="84" r="14" fill="#1A1D21"/><circle cx="122" cy="84" r="7" fill="#C3CAD3"/><circle cx="122" cy="84" r="2.5" fill="#6B7888"/></g>
</g>`;
}
function rasmus() {
  const skin = '#F1C5AE', shade = '#D9A58C', hair = '#7A4A26', hair2 = '#5E3619', towel = '#FFFFFF', stripe = '#3E7CB1';
  return `<g shape-rendering="crispEdges">
  ${px(36, 66, 48, 26, hair2)}
  <g class="lg l">${px(44, 150, 15, 72, skin)}${px(44, 150, 3, 72, shade)}${px(41, 222, 20, 6, stripe)}${px(41, 228, 20, 4, '#244E73')}</g>
  <g class="lg r">${px(61, 150, 15, 72, skin)}${px(73, 150, 3, 72, shade)}${px(59, 222, 20, 6, stripe)}${px(59, 228, 20, 4, '#244E73')}</g>
  <g class="am l">${px(27.5, 86, 14, 64, skin)}${px(27.5, 86, 3, 64, shade)}</g>
  ${px(41, 84, 38, 50, skin)}${px(41, 84, 4, 50, shade)}
  ${px(39, 130, 42, 48, towel)}${px(39, 130, 42, 4, '#E4E9EF')}${px(39, 162, 42, 4, stripe)}${px(39, 169, 42, 2, stripe)}${px(70, 132, 8, 44, '#E4E9EF')}${px(39, 130, 3, 48, '#000', ' opacity=".08"')}
  <g class="am r">${px(78.5, 86, 14, 64, skin)}${px(89.5, 86, 3, 64, shade)}</g>
</g>
<g class="hd" shape-rendering="crispEdges">
  ${px(38, 48, 44, 42, skin)}${px(36, 38, 48, 14, hair)}${px(35, 44, 5, 22, hair)}${px(80, 44, 5, 22, hair)}${px(35, 66, 5, 18, hair2)}${px(80, 66, 5, 18, hair2)}${px(48, 36, 26, 4, hair)}
  ${face(['HHHHHHHH', 'HHSHHHSH', 'SDDSSDDS', 'SSESSESS', 'RSSSSSSR', 'SSBBBBSS', 'SSMMMMSS', 'SSSBBSSS'],
    { H: hair, S: skin, D: hair2, E: '#2A1E16', R: '#E9A590', B: '#A8743F', M: '#9C3B35', W: '#fff' })}
  <rect class="mouth" x="0" y="0" width="0" height="0"/>
</g>`;
}
// Rasmus schwitzt sich in seiner Sauna-Hütte nach oben
export function saunaHut() {
  const wood = '#B9773E', wood2 = '#9A5F2D', dark = '#5B3517';
  let planks = '';
  for (let y = 40; y < 84; y += 8) planks += `<path d="M22 ${y} H138" stroke="${wood2}" stroke-width="1.5"/>`;
  const head = `<g shape-rendering="crispEdges"><rect x="72" y="47" width="22" height="22" fill="#F1C5AE"/><rect x="70" y="43" width="26" height="7" fill="#7A4A26"/><rect x="69" y="47" width="4" height="16" fill="#7A4A26"/><rect x="93" y="47" width="4" height="16" fill="#7A4A26"/>
    <rect x="77" y="54" width="3" height="3" fill="#2A1E16"/><rect x="86" y="54" width="3" height="3" fill="#2A1E16"/><rect x="77" y="61" width="12" height="2" fill="#A8743F"/><rect x="79" y="64" width="8" height="2" fill="#9C3B35"/>
    <rect x="66" y="69" width="34" height="5" fill="#fff"/><rect x="66" y="72" width="34" height="2" fill="#3E7CB1"/></g>`;
  return `<g>
  <g class="steam"><circle cx="118" cy="2" r="6" fill="#fff"/><circle cx="123" cy="-6" r="8" fill="#fff"/><circle cx="114" cy="-12" r="7" fill="#fff"/></g>
  <rect x="111" y="6" width="12" height="20" fill="#6B6F75"/><rect x="109" y="4" width="16" height="4" fill="#4D5157"/>
  <rect x="20" y="30" width="120" height="56" fill="${wood}"/>${planks}
  <path d="M12 34 L80 8 L148 34 Z" fill="${dark}"/><path d="M12 34 L80 8 L148 34" fill="none" stroke="#3E2410" stroke-width="3" stroke-linejoin="round"/>
  <rect x="64" y="42" width="38" height="34" rx="3" fill="#FFB347" stroke="${dark}" stroke-width="3"/>
  <rect x="64" y="42" width="38" height="34" rx="3" fill="#FF7A1A" opacity=".25"/>${head}
  <rect x="28" y="44" width="26" height="40" fill="${wood2}" stroke="${dark}" stroke-width="2"/><circle cx="49" cy="64" r="2" fill="#E8C36A"/>
  <rect x="106" y="44" width="28" height="12" rx="2" fill="#F3E2C0" stroke="${dark}" stroke-width="1.5"/><text x="120" y="53.5" text-anchor="middle" font-size="7" font-weight="700" font-family="Barlow, sans-serif" fill="${dark}">SAUNA</text>
  <rect x="14" y="86" width="132" height="5" rx="2.5" fill="${dark}"/><path d="M10 92 H150" stroke="#3E2410" stroke-width="4" stroke-linecap="round"/>
</g>`;
}
function eyouel() {
  const skin = '#8A5A3C', shade = '#6E4630', hair = '#0D0D10', red = '#D7263D', red2 = '#A81C2E', jeans = '#B9C0C9';
  // Locken: kleine Pixel-Buckel rund um den Kopf
  let curls = '';
  [[34, 38], [41, 34], [48, 37], [55, 33], [62, 36], [69, 33], [76, 37], [80, 41], [32, 46], [82, 49]].forEach(([x, y]) => { curls += px(x, y, 8, 8, hair); });
  return `<g shape-rendering="crispEdges">
  <g class="lg l">${px(41, 142, 19, 80, jeans)}${px(41, 142, 3, 80, '#000', ' opacity=".15"')}${px(40, 222, 21, 9, '#111')}${px(40, 231, 21, 3, '#444')}</g>
  <g class="lg r">${px(60, 142, 19, 80, jeans)}${px(76, 142, 3, 80, '#000', ' opacity=".15"')}${px(59, 222, 21, 9, '#111')}${px(59, 231, 21, 3, '#444')}</g>
  <g class="am l">${px(27.5, 86, 14, 22, red)}${px(27.5, 105, 14, 3, '#111')}${px(27.5, 108, 14, 42, skin)}${px(27.5, 108, 3, 42, shade)}</g>
  ${px(41, 84, 38, 60, red)}${px(41, 84, 4, 60, red2)}${px(51, 84, 18, 4, '#111')}${px(55, 88, 10, 3, '#111')}
  ${px(60, 96, 12, 12, '#fff')}<path d="M67 97 L62.5 103 L66 103 L64 107 L70 100.5 L66.5 100.5 L68.5 97 Z" fill="#111"/>
  ${px(41, 138, 38, 6, '#111')}
  <g class="am r">${px(78.5, 86, 14, 22, red)}${px(78.5, 105, 14, 3, '#111')}${px(78.5, 108, 14, 42, skin)}${px(89.5, 108, 3, 42, shade)}</g>
</g>
<g class="hd" shape-rendering="crispEdges">
  ${px(38, 48, 44, 42, skin)}${px(36, 40, 48, 12, hair)}${px(36, 48, 5, 18, hair)}${px(79, 48, 5, 18, hair)}${curls}
  ${face(['HHHHHHHH', 'HSSSSSSH', 'SDDSSDDS', 'SSESSESS', 'SSSSSSSS', 'SSSNNSSS', 'SSSMMSSS', 'SSSSSSSS'],
    { H: hair, S: skin, D: '#1A1210', E: '#111', N: shade, M: '#5E2E24' })}
  <rect class="mouth" x="0" y="0" width="0" height="0"/>
</g>`;
}
// Zaziki: glatter, menschlicher Zeichenstil (keine Pixel). Gelenke wie beim normalen Avatar.
function zaziki() {
  const skin = '#F4D5C4', skin2 = '#E6BBA6', hair = '#9A7262', hair2 = '#7E5A4C', hairHi = '#B8907E';
  const shirt = '#F8F9F7', fold = '#E2E6E2', green = '#1F8A44', jeans = '#A9BED3', jeans2 = '#8FA6BE', jeansHi = '#C6D5E3';
  const leg = (x, flip) => `
    <path d="M${x} 140 L${x + 17} 140 L${x + 18 + flip} 224 L${x - 2 + flip} 224 Z" fill="${jeans}"/>
    <path d="M${x + 3} 150 Q${x + 6} 185 ${x + 3 + flip} 220" stroke="${jeansHi}" stroke-width="3" fill="none" opacity=".8"/>
    <path d="M${x + 14} 146 L${x + 15 + flip} 222" stroke="${jeans2}" stroke-width="2" fill="none" opacity=".7"/>
    <path d="M${x - 2 + flip} 221 H${x + 18 + flip}" stroke="${jeans2}" stroke-width="2"/>
    <path d="M${x - 5 + flip} 230 Q${x - 5 + flip} 222 ${x + 4 + flip} 222 L${x + 16 + flip} 222 Q${x + 22 + flip} 223 ${x + 22 + flip} 230 Z" fill="#FAFAFA" stroke="#C9CDD2" stroke-width="1"/>
    <rect x="${x - 6 + flip}" y="229" width="29" height="5" rx="2.5" fill="#B9BEC5"/>`;
  return `
<g class="lg l">${leg(43, -2)}</g>
<g class="lg r">${leg(60, 2)}
  <path d="M64 182 Q70 179 76 182 Q75 189 70 190 Q65 189 64 182Z" fill="${skin}"/>
  <g stroke="#F4F6F8" stroke-width="1.3" stroke-linecap="round"><path d="M63 182 H77"/><path d="M63.5 185 H76.5"/><path d="M64 188 H76"/></g>
</g>
<path d="M55 64 H65 V82 Q60 85 55 82Z" fill="${skin2}"/>
<g class="am l">
  <path d="M30.5 92 Q30 100 31 140 Q34.5 143 38 140 Q39.5 100 39 92Z" fill="${skin}"/>
  <path d="M27 92 Q28 84 38 82 L42 84 L42 108 Q35 110 28 106Z" fill="${shirt}" stroke="${fold}" stroke-width="1.2"/>
  <ellipse cx="34.5" cy="145" rx="5" ry="6" fill="${skin}"/>
</g>
<path d="M38 86 Q44 79 54 78 Q60 82 66 78 Q76 79 82 86 L84 153 Q72 157 60 156 Q48 157 36 153 Z" fill="${shirt}"/>
<path d="M44 100 Q46 126 42 151 M76 104 Q73 126 78 151 M54 118 Q57 136 52 154" stroke="${fold}" stroke-width="2" fill="none"/>
<path d="M53.5 78.5 L60 91 L66.5 78.5" fill="none" stroke="${green}" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M54.8 78.8 L60 88.8 L65.2 78.8" fill="none" stroke="#fff" stroke-width="1" stroke-linejoin="round"/>
<path d="M66 102 L71 94 L74 98 L76 96 L80 102 Z" fill="${green}"/><path d="M69.6 96.2 L71 94 L72.4 96.2 Z" fill="#fff"/>
<g class="am r">
  <path d="M81 92 Q80.5 100 82 140 Q85.5 143 89 140 Q90 100 89.5 92Z" fill="${skin}"/>
  <path d="M93 92 Q92 84 82 82 L78 84 L78 108 Q85 110 92 106Z" fill="${shirt}" stroke="${fold}" stroke-width="1.2"/>
  <path d="M81.5 134 Q85.5 136.5 89.5 134" stroke="#C9CED6" stroke-width="2.2" fill="none"/>
  <ellipse cx="85.5" cy="145" rx="5" ry="6" fill="${skin}"/>
</g>
<g class="hd">
  <ellipse cx="60" cy="31" rx="10" ry="8" fill="${hair2}"/>
  <path d="M41 50 Q40 30 60 29 Q80 30 79 50 Q79 62 76 66 L44 66 Q41 62 41 50Z" fill="${hair2}"/>
  <ellipse cx="42.5" cy="54" rx="3.4" ry="4.6" fill="${skin}"/><ellipse cx="77.5" cy="54" rx="3.4" ry="4.6" fill="${skin}"/>
  <path d="M42.5 58 V62 M77.5 58 V62" stroke="#C9A646" stroke-width="1"/><ellipse cx="42.5" cy="64" rx="2" ry="2.8" fill="${green}"/><ellipse cx="77.5" cy="64" rx="2" ry="2.8" fill="${green}"/>
  <path d="M44 50 Q44 34 60 34 Q76 34 76 50 Q76 63 66 69 Q60 71 54 69 Q44 63 44 50Z" fill="${skin}"/>
  <path d="M42.5 52 Q41 32 60 31 Q79 32 77.5 52 Q75 44 73 42 Q70 47 66 45 Q63 48 59 45 Q55 48 51 45 Q48 47 46 43 Q44 46 42.5 52Z" fill="${hair}"/>
  <path d="M50 36 Q58 33 68 36" stroke="${hairHi}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  <path d="M44.5 47 Q43.5 56 46 62" stroke="${hair}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M75.5 47 Q76.5 56 74 62" stroke="${hair}" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M50.5 48.5 Q53.5 47.4 56.5 48.6 M63.5 48.6 Q66.5 47.4 69.5 48.5" stroke="${hair2}" stroke-width="1.1" fill="none" stroke-linecap="round"/>
  <ellipse cx="53.5" cy="53" rx="1.8" ry="2.1" fill="#3B2A22"/><ellipse cx="66.5" cy="53" rx="1.8" ry="2.1" fill="#3B2A22"/>
  <circle cx="54.1" cy="52.3" r=".6" fill="#fff"/><circle cx="67.1" cy="52.3" r=".6" fill="#fff"/>
  <path d="M60 55 Q59 58.5 60.8 59" stroke="${skin2}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
  <ellipse cx="50" cy="59" rx="3" ry="1.6" fill="#EE9D94" opacity=".35"/><ellipse cx="70" cy="59" rx="3" ry="1.6" fill="#EE9D94" opacity=".35"/>
  <path class="mouth" d="M56 62 Q60.5 64.6 64.5 61.6" fill="none" stroke="#B2585A" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M54 72 Q60 75 66 72" stroke="#EDE3D2" stroke-width="3" fill="none"/><circle cx="60" cy="75.5" r="1.3" fill="#C9CED6"/>
</g>`;
}
export const SKINS = {
  zaziki: { name: 'Zaziki', price: 35, desc: 'Läuft nicht einfach hoch: Sie schlägt auf dem ganzen Weg Purzelbäume.', draw: zaziki, flip: true },
  eyouel: { name: 'Eyouel', price: 25, desc: 'Speed', draw: eyouel, speed: true },
  rasmus: { name: 'Rasmus', price: 35, desc: 'Kommt im Handtuch und bringt seine eigene Sauna mit. Oben angekommen ist er gut durchgeschwitzt.', draw: rasmus, ride: saunaHut, rideSound: 'steam' },
  laudi: { name: 'Laudi', price: 35, desc: 'Fährt mit ihrem weißen Flitzer bis ganz nach oben. Wer braucht schon Wanderschuhe?', draw: laudi, ride: laudiCar },
  lukas: { name: 'Lukas', price: 25, desc: 'Flasche in der Hand und trotzdem genug Energie für die Spitze. Die roten Augen kommen vom Grinden.', draw: nachtkraxler }
};
