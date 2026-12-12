// Doodle illustration kit for the Wi Experts carousels.
// Flat people (waist up) + props, ink outline, Wi palette. Every scene returns an inline <svg>.
//   scene(key, { ground })  -> inner-slide card, 920x560
//   cover(key, { ground })  -> arch art, 640x860
'use strict';

const INK = '#0B1828', BLUE = '#2778E1', GREEN = '#7CD256', PAPER = '#F6F4EF', STONE = '#E6E3DB';
const PB = '#D3E5FB', PG = '#DDF2CF', PY = '#FFF0C2', YEL = '#FFD25E', WHITE = '#FFFFFF', PINK = '#F7A8A0', SLATE = '#4A5562', GREY = '#C9CED6';
const SKIN = { a: '#F6CDAE', b: '#E0A67A', c: '#B87A4B', d: '#8A5632' };
const SK = `stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"`;

// ---------- primitives ----------
const at = (x, y, s, r, inner) => `<g transform="translate(${x} ${y}) rotate(${r || 0}) scale(${s || 1})">${inner}</g>`;
const rect = (x, y, w, h, r, fill, ex = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${SK} ${ex}/>`;
const circ = (x, y, r, fill, ex = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${SK} ${ex}/>`;
const path = (d, fill = 'none', ex = '') => `<path d="${d}" fill="${fill}" ${SK} ${ex}/>`;
const line = (x1, y1, x2, y2, w = 5, c = INK, ex = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`;
const txt = (x, y, t, size, fill = INK, anchor = 'middle', weight = 800) =>
  `<text x="${x}" y="${y}" font-family="Bricolage,sans-serif" font-weight="${weight}" font-size="${size}" fill="${fill}" text-anchor="${anchor}">${t}</text>`;
const bar = (x, y, w, c = STONE, h = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${c}"/>`;
const plus = (x, y, c = INK, s = 12) => `<path d="M${x - s} ${y}H${x + s}M${x} ${y - s}V${y + s}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
const ring = (x, y, r, c = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="4.5"/>`;
const dot = (x, y, r = 6, c = INK) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const squig = (x, y, w = 80, c = INK) => {
  const n = Math.max(2, Math.round(w / 20));
  let d = `M${x} ${y}`;
  for (let i = 0; i < n; i++) d += ` q${w / n / 4} -14 ${w / n / 2} 0 t${w / n / 2} 0`;
  return `<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
};
const spark = (x, y, r = 22, fill = YEL) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="${fill}" ${SK} stroke-width="4"/>`;
const arrow = (x1, y1, cx, cy, x2, y2, c = INK, w = 6) => {
  const a = Math.atan2(y2 - cy, x2 - cx), h = 18;
  const p = (t) => `${x2 - Math.cos(a + t) * h} ${y2 - Math.sin(a + t) * h}`;
  return `<path d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}M${p(0.5)}L${x2} ${y2}L${p(-0.5)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
};
const question = (x, y, size = 80, c = INK) => txt(x, y, '?', size, c);

function blob(cx, cy, rx, ry, fill, seed = 1) {
  const n = 8; let a = seed * 9301 + 7; const rnd = () => { a = (a * 9301 + 49297) % 233280; return a / 233280; };
  const P = []; for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2, k = 0.86 + rnd() * 0.24; P.push([cx + Math.cos(t) * rx * k, cy + Math.sin(t) * ry * k]); }
  let d = `M${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
    d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return `<path d="${d}Z" fill="${fill}"/>`;
}

// ---------- people (local origin = bottom centre of torso, head centre at y=-170) ----------
const POSES = {
  idle: { L: [[-62, -98], [-84, -48], [-78, -6]], R: [[62, -98], [84, -48], [78, -6]] },
  think: { L: [[-62, -98], [-84, -48], [-78, -6]], R: [[62, -98], [92, -52], [28, -124]] },
  wave: { L: [[-62, -98], [-84, -48], [-78, -6]], R: [[62, -98], [112, -104], [122, -176]] },
  cheer: { L: [[-62, -98], [-108, -124], [-120, -202]], R: [[62, -98], [108, -124], [120, -202]] },
  shrug: { L: [[-62, -98], [-112, -66], [-128, -122]], R: [[62, -98], [112, -66], [128, -122]] },
  hold: { L: [[-62, -98], [-96, -42], [-40, -34]], R: [[62, -98], [96, -42], [40, -34]] },
  point: { L: [[-62, -98], [-84, -48], [-78, -6]], R: [[62, -98], [112, -88], [160, -128]] },
  stop: { L: [[-62, -98], [-84, -48], [-78, -6]], R: [[62, -98], [104, -104], [106, -172]] },
  cover: { L: [[-62, -98], [-104, -128], [-62, -176]], R: [[62, -98], [104, -128], [62, -176]] },
  fold: { L: [[-62, -98], [-86, -44], [18, -52]], R: [[62, -98], [86, -44], [-18, -34]] },
};
const FACES = {
  smile: (b) => `<path d="M-15 -150Q0 -134 15 -150" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
  grin: () => `<path d="M-17 -152Q0 -124 17 -152Z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-9 -142Q0 -135 9 -142" fill="${PINK}"/>`,
  flat: () => `<path d="M-11 -147H11" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
  hmm: () => `<path d="M-15 -147q7 -8 15 0t15 0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
  worry: () => `<path d="M-13 -142Q0 -154 13 -142" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
  oh: () => `<ellipse cx="0" cy="-146" rx="8" ry="10" fill="${INK}"/>`,
};
const BROWS = {
  none: '',
  up: `<path d="M-30 -194q10 -9 20 -2M10 -196q10 -7 20 2" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
  worry: `<path d="M-31 -190L-10 -197M31 -190L10 -197" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
  calm: `<path d="M-30 -193H-10M10 -193H30" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
};

function arm(pts, sleeve, skin) {
  const d = `M${pts[0].join(' ')}L${pts[1].join(' ')}L${pts[2].join(' ')}`;
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="35" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${sleeve}" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/>` +
    circ(pts[2][0], pts[2][1], 16, skin);
}

function person(o = {}) {
  const { x = 0, y = 0, s = 1, flip = false, skin = SKIN.a, hair = 'short', hc = INK, shirt = BLUE, pose = 'idle', mouth = 'smile', brow = 'none',
    glasses = false, beard = false, blazer = false, front = '', behind = '', blush = true, scarf = GREEN } = o;
  const P = POSES[pose] || POSES.idle;
  const headR = hair === 'scarf' ? 40 : 46;
  const hy = hair === 'scarf' ? -166 : -170;
  let back = '', frontHair = '';
  if (hair === 'long') back = path('M-54 -168C-60 -232 60 -232 54 -168L60 -84L-60 -84Z', hc);
  if (hair === 'curly') back = [[-42, -192], [-22, -214], [2, -222], [26, -212], [44, -190], [-54, -166], [54, -166]].map(([a, b]) => circ(a, b, 20, hc)).join('');
  if (hair === 'bun') back = circ(0, -230, 22, hc);
  if (hair === 'short' || hair === 'bun') frontHair = path('M-47 -164C-54 -228 54 -228 47 -164C40 -190 22 -202 0 -200C-24 -198 -40 -186 -47 -164Z', hc);
  if (hair === 'long') frontHair = path('M-47 -164C-54 -228 54 -228 47 -164C34 -184 12 -196 -8 -196C-28 -194 -42 -182 -47 -164Z', hc);
  if (hair === 'curly') frontHair = path('M-40 -184C-20 -204 20 -204 40 -184C24 -196 -24 -196 -40 -184Z', hc, 'stroke-width="3"');
  if (hair === 'bald') frontHair = '';
  const torso = path('M-82 0L-76 -68Q-72 -108 -34 -114L34 -114Q72 -108 76 -68L82 0Z', shirt);
  const neck = `<rect x="-15" y="-132" width="30" height="26" fill="${skin}" ${SK}/>`;
  const detail = blazer
    ? path('M-22 -114L0 -56L22 -114Z', WHITE) + path('M-22 -114L-40 -70L0 -56M22 -114L40 -70L0 -56', 'none')
    : path('M-20 -114Q0 -88 20 -114', skin);
  const ears = circ(-headR, hy + 4, 9, skin) + circ(headR, hy + 4, 9, skin);
  const head = circ(0, hy, headR, skin);
  const eyes = `<circle cx="-17" cy="${hy - 2}" r="5" fill="${INK}"/><circle cx="17" cy="${hy - 2}" r="5" fill="${INK}"/>`;
  const cheeks = blush ? `<circle cx="-29" cy="${hy + 14}" r="7" fill="${PINK}" opacity=".7"/><circle cx="29" cy="${hy + 14}" r="7" fill="${PINK}" opacity=".7"/>` : '';
  const feat = eyes + cheeks + (FACES[mouth] || FACES.smile)() + (BROWS[brow] || '');
  const specs = glasses ? `<circle cx="-18" cy="${hy - 2}" r="15" fill="#fff" fill-opacity=".35" ${SK} stroke-width="4"/><circle cx="18" cy="${hy - 2}" r="15" fill="#fff" fill-opacity=".35" ${SK} stroke-width="4"/><path d="M-3 ${hy - 2}H3" ${SK} stroke-width="4"/>` : '';
  const bd = beard ? path(`M-44 ${hy + 6}Q-46 ${hy + 52} 0 ${hy + 52}Q46 ${hy + 52} 44 ${hy + 6}Q30 ${hy + 24} 0 ${hy + 22}Q-30 ${hy + 24} -44 ${hy + 6}Z`, hc) : '';
  const arms = arm(P.L, shirt, skin) + arm(P.R, shirt, skin);
  let body;
  if (hair === 'scarf') {
    const sc = path('M-58 -164C-64 -240 64 -240 58 -164C58 -130 80 -112 86 -76L-86 -76C-80 -112 -58 -130 -58 -164Z', scarf);
    body = back + neck + torso + arms + sc + circ(0, hy, headR, skin) + feat + specs;
  } else {
    body = back + neck + torso + detail + arms + ears + head + feat + frontHair + specs + bd;
  }
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${behind}${body}${front}</g>`;
}

// mini avatar for cards
function avatar(cx, cy, r, o = {}) {
  const { skin = SKIN.b, hair = INK, shirt = BLUE, bg = PB, style = 'short' } = o;
  const id = 'av' + Math.round(cx * 7 + cy * 13 + r);
  return `<g><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${bg}"/>
    <g clip-path="url(#${id})"><path d="M${cx - r} ${cy + r}Q${cx - r * 0.9} ${cy + r * 0.25} ${cx} ${cy + r * 0.3}Q${cx + r * 0.9} ${cy + r * 0.25} ${cx + r} ${cy + r}Z" fill="${shirt}" ${SK} stroke-width="3.5"/>
    <circle cx="${cx}" cy="${cy - r * 0.12}" r="${r * 0.42}" fill="${skin}" ${SK} stroke-width="3.5"/>
    ${style === 'long' ? `<path d="M${cx - r * 0.46} ${cy - r * 0.1}Q${cx - r * 0.5} ${cy - r * 0.7} ${cx} ${cy - r * 0.62}Q${cx + r * 0.5} ${cy - r * 0.7} ${cx + r * 0.46} ${cy - r * 0.1}L${cx + r * 0.52} ${cy + r * 0.42}L${cx - r * 0.52} ${cy + r * 0.42}Z" fill="${hair}" ${SK} stroke-width="3.5"/>` : `<path d="M${cx - r * 0.43} ${cy - r * 0.2}Q${cx - r * 0.45} ${cy - r * 0.66} ${cx} ${cy - r * 0.62}Q${cx + r * 0.45} ${cy - r * 0.66} ${cx + r * 0.43} ${cy - r * 0.2}Q${cx} ${cy - r * 0.45} ${cx - r * 0.43} ${cy - r * 0.2}Z" fill="${hair}" ${SK} stroke-width="3.5"/>`}
    <circle cx="${cx - r * 0.16}" cy="${cy - r * 0.1}" r="${r * 0.05}" fill="${INK}"/><circle cx="${cx + r * 0.16}" cy="${cy - r * 0.1}" r="${r * 0.05}" fill="${INK}"/></g>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" ${SK} stroke-width="4"/></g>`;
}

// ---------- props ----------
function laptopBack(x, y, s = 1, c = BLUE) {
  return at(x, y, s, 0, rect(-130, -150, 260, 150, 18, c) + circ(0, -75, 17, WHITE) + rect(-170, -8, 340, 24, 12, STONE));
}
function browser(x, y, w, h, content = '', fill = WHITE) {
  return rect(x, y, w, h, 20, fill) +
    `<path d="M${x} ${y + 44}H${x + w}" stroke="${INK}" stroke-width="5"/>` +
    circ(x + 28, y + 22, 6, YEL, 'stroke-width="3.5"') + circ(x + 50, y + 22, 6, PINK, 'stroke-width="3.5"') + circ(x + 72, y + 22, 6, GREEN, 'stroke-width="3.5"') +
    `<g transform="translate(${x} ${y + 44})">${content}</g>`;
}
function phone(x, y, w, h, content = '', rot = 0) {
  return at(x, y, 1, rot, rect(0, 0, w, h, 34, WHITE) + rect(w / 2 - 28, 14, 56, 10, 5, INK, 'stroke-width="0"') + `<g transform="translate(0 40)">${content}</g>`);
}
function magnifier(x, y, r = 50, rot = 0, tint = 'rgba(255,255,255,.55)') {
  return at(x, y, 1, rot, `<path d="M${r * 0.7} ${r * 0.7}L${r * 1.9} ${r * 1.9}" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M${r * 0.7} ${r * 0.7}L${r * 1.9} ${r * 1.9}" stroke="${BLUE}" stroke-width="11" stroke-linecap="round"/>` + circ(0, 0, r, tint, 'stroke-width="8"') + `<path d="M${-r * 0.55} ${-r * 0.1}Q${-r * 0.4} ${-r * 0.55} ${r * 0.1} ${-r * 0.6}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`);
}
function bubble(x, y, w, h, content = '', o = {}) {
  const { tail = 'bl', fill = WHITE } = o;
  const tx = tail === 'br' ? x + w * 0.72 : tail === 'bc' ? x + w * 0.5 - 14 : x + w * 0.16;
  const dir = tail === 'br' ? 1 : tail === 'bc' ? 0.3 : -1;
  const tp = `M${tx} ${y + h - 3}L${tx + dir * 20 + (dir === 0.3 ? 8 : 0)} ${y + h + 34}L${tx + 30} ${y + h - 3}`;
  return path(tp, fill) + rect(x, y, w, h, Math.min(34, h / 2), fill) + `<path d="M${tx + 4} ${y + h}H${tx + 26}" stroke="${fill}" stroke-width="7"/>` + `<g transform="translate(${x} ${y})">${content}</g>`;
}
function thought(x, y, w, h, content = '', o = {}) {
  const { fill = WHITE, dir = 1 } = o;
  const bx = dir > 0 ? x + 24 : x + w - 24;
  return circ(bx, y + h + 30, 9, fill, 'stroke-width="4"') + circ(bx + dir * -16, y + h + 62, 6, fill, 'stroke-width="4"') +
    `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" fill="${fill}" ${SK}/>` + `<g transform="translate(${x} ${y})">${content}</g>`;
}
function coin(x, y, r = 26, rot = 0) {
  return at(x, y, 1, rot, circ(0, 0, r, YEL) + `<circle r="${r * 0.62}" fill="none" stroke="${INK}" stroke-width="3.5"/>` + `<path d="M${-r * 0.22} ${r * 0.18}L${r * 0.02} ${-r * 0.3}L${r * 0.26} ${r * 0.18}" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`);
}
function bulb(x, y, s = 1) {
  return at(x, y, s, 0, `<path d="M0 -46C-34 -46 -48 -18 -34 6C-26 20 -20 26 -20 40H20C20 26 26 20 34 6C48 -18 34 -46 0 -46Z" fill="${YEL}" ${SK}/>` +
    rect(-16, 40, 32, 14, 6, STONE) + `<path d="M-6 54H6" ${SK}/>` + `<path d="M-8 6L0 -8L8 6" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` +
    [[-64, -30, -48, -22], [64, -30, 48, -22], [0, -78, 0, -62], [-52, -66, -40, -52], [52, -66, 40, -52]].map(([a, b, c, d]) => line(a, b, c, d, 5)).join(''));
}
function briefcase(x, y, s = 1, c = BLUE) {
  return at(x, y, s, 0, path('M-14 -22V-34Q-14 -40 -8 -40H8Q14 -40 14 -34V-22', 'none') + rect(-44, -24, 88, 62, 12, c) + `<path d="M-44 4H44" stroke="${INK}" stroke-width="5"/>` + rect(-8, -2, 16, 14, 4, YEL, 'stroke-width="4"'));
}
function chart(x, y, s = 1) {
  return at(x, y, s, 0, rect(-46, 0, 20, 26, 4, BLUE) + rect(-16, -22, 20, 48, 4, GREEN) + rect(14, -50, 20, 76, 4, BLUE) + `<path d="M-56 36H46" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`);
}
function shop(x, y, s = 1) {
  const st = [-45, -15, 15].map((a, i) => `<path d="M${a} -30h30v26a15 15 0 0 1 -30 0Z" fill="${i % 2 ? WHITE : GREEN}" ${SK} stroke-width="4"/>`).join('');
  return at(x, y, s, 0, rect(-42, -8, 84, 50, 4, WHITE) + `<path d="M-52 -32L-42 -50H42L52 -32Z" fill="${BLUE}" ${SK}/>` + `<path d="M-45 -32h90v6a15 15 0 0 1 -30 0a15 15 0 0 1 -30 0a15 15 0 0 1 -30 0Z" fill="${GREEN}" ${SK} stroke-width="4"/>` + rect(-12, 12, 24, 30, 3, BLUE, 'stroke-width="4"') + void st);
}
function heart(x, y, s = 1, c = PINK) {
  return at(x, y, s, 0, path('M0 30C-50 -4 -44 -44 -20 -44C-6 -44 0 -32 0 -32C0 -32 6 -44 20 -44C44 -44 50 -4 0 30Z', c));
}
function tick(x, y, r = 24, c = GREEN) {
  return circ(x, y, r, c) + `<path d="M${x - r * 0.42} ${y + r * 0.02}L${x - r * 0.1} ${y + r * 0.34}L${x + r * 0.46} ${y - r * 0.3}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
}
function cross(x, y, r = 24) {
  return circ(x, y, r, PINK) + `<path d="M${x - r * 0.38} ${y - r * 0.38}L${x + r * 0.38} ${y + r * 0.38}M${x + r * 0.38} ${y - r * 0.38}L${x - r * 0.38} ${y + r * 0.38}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
}
function shield(x, y, s = 1, c = BLUE) {
  return at(x, y, s, 0, path('M0 -70L56 -50V0C56 36 28 60 0 74C-28 60 -56 36 -56 0V-50Z', c));
}
function pin(x, y, s = 1, c = GREEN) {
  return at(x, y, s, 0, path('M0 0C-34 -36 -40 -56 -40 -70A40 40 0 0 1 40 -70C40 -56 34 -36 0 0Z', c) + circ(0, -70, 15, WHITE));
}
function puzzle(x, y, side, c, inner = '', s = 1) {
  const d = side === 'L'
    ? 'M0 0H150V55a22 22 0 1 1 0 40V150H0Z'
    : 'M0 0H150V150H0V95a22 22 0 1 0 0 -40Z';
  return at(x, y, s, 0, path(d, c) + inner);
}
function profileCard(x, y, w, h, o = {}) {
  const { av = {}, icon = '', stars = 4, tag = GREEN, tick: tk = true } = o;
  const r = Math.min(w * 0.16, 44);
  return rect(x, y, w, h, 24, WHITE) + avatar(x + 24 + r, y + 24 + r, r, av) +
    bar(x + 24 + r * 2 + 18, y + 30, w - r * 2 - 90, INK, 12) + bar(x + 24 + r * 2 + 18, y + 54, (w - r * 2 - 90) * 0.7, STONE, 10) +
    (tk ? tick(x + w - 40, y + 40, 15) : '') +
    (h > 130 ? `<g>${[0, 1, 2, 3, 4].map((i) => `<path d="M${x + 28 + i * 30} ${y + 24 + r * 2 + 30}l5 11h12l-9 8 3 12-11-7-11 7 3-12-9-8h12z" fill="${i < stars ? YEL : STONE}" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`).join('')}</g>` : '') +
    (h > 130 ? `<g transform="translate(${x + 24} ${y + h - 46})">${rect(0, 0, 70, 26, 13, tag, 'stroke-width="3.5"')}${rect(82, 0, 58, 26, 13, PB, 'stroke-width="3.5"')}</g>` : '') + icon;
}
function calendar(x, y, w, h, hi = 10) {
  let cells = '';
  const cw = (w - 40) / 7, ch = (h - 110) / 4;
  for (let i = 0; i < 28; i++) {
    const cx = x + 20 + (i % 7) * cw + cw / 2, cy = y + 84 + Math.floor(i / 7) * ch + ch / 2;
    cells += i === hi ? circ(cx, cy, Math.min(cw, ch) * 0.42, GREEN) + `<path d="M${cx - 8} ${cy}L${cx - 2} ${cy + 7}L${cx + 10} ${cy - 7}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` : dot(cx, cy, 5, GREY);
  }
  return rect(x, y, w, h, 24, WHITE) + path(`M${x} ${y + 58}V${y + 24}Q${x} ${y} ${x + 24} ${y}H${x + w - 24}Q${x + w} ${y} ${x + w} ${y + 24}V${y + 58}Z`, BLUE) +
    rect(x + 50, y - 16, 14, 40, 7, INK, 'stroke-width="0"') + rect(x + w - 64, y - 16, 14, 40, 7, INK, 'stroke-width="0"') + cells;
}
function books(x, y, s = 1) {
  const bk = [[0, 200, BLUE], [-8, 180, GREEN], [6, 210, WHITE], [-4, 170, PB]];
  let yy = 0, out = '';
  bk.forEach(([dx, w, c]) => { yy -= 40; out += rect(-w / 2 + dx, yy, w, 40, 8, c) + bar(-w / 2 + dx + 18, yy + 15, 40, INK, 8); });
  return at(x, y, s, 0, out);
}
function gradcap(x, y, s = 1) {
  return at(x, y, s, 0, path('M-70 0L0 -30L70 0L0 30Z', INK) + path('M-38 14V44Q0 64 38 44V14L0 30Z', BLUE) + `<path d="M60 4V40" stroke="${INK}" stroke-width="5"/>` + circ(60, 46, 7, YEL, 'stroke-width="3.5"'));
}
function rosette(x, y, s = 1) {
  return at(x, y, s, 0, path('M-26 20L-40 74L-18 62L-6 80L4 28Z', BLUE) + path('M26 20L40 74L18 62L6 80L-4 28Z', GREEN) + circ(0, 0, 40, YEL) + `<circle r="26" fill="none" stroke="${INK}" stroke-width="4"/>` + `<path d="M0 -14l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="${WHITE}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`);
}
function target(x, y, r = 150) {
  return circ(x, y, r, WHITE) + circ(x, y, r * 0.72, BLUE) + circ(x, y, r * 0.46, WHITE) + circ(x, y, r * 0.2, GREEN);
}
function signpost(x, y, s = 1) {
  return at(x, y, s, 0, rect(-8, -120, 16, 200, 4, STONE) + path('M-96 -96H56L84 -72L56 -48H-96Z', BLUE) + path('M96 -30H-56L-84 -6L-56 18H96Z', GREEN) + briefcaseMini(-40, -72) + question(40, -6, 34));
}
function briefcaseMini(x, y) {
  return rect(x - 14, y - 10, 28, 22, 4, WHITE, 'stroke-width="3.5"');
}
function silhouette(x, y, s = 1, c = GREY) {
  return at(x, y, s, 0, `<circle cx="0" cy="-34" r="26" fill="${c}" ${SK}/><path d="M-50 40Q-50 -2 0 -2Q50 -2 50 40Z" fill="${c}" ${SK}/>`);
}
function chatLines(x, y, w, n = 3, c = STONE) {
  return Array.from({ length: n }, (_, i) => bar(x, y + i * 24, i === n - 1 ? w * 0.6 : w, c, 12)).join('');
}
function paper(x, y, w, h, rot = 0, accent = BLUE) {
  return at(x, y, 1, rot, rect(0, 0, w, h, 8, WHITE) + bar(16, 20, w * 0.5, accent, 9) + bar(16, 44, w - 32, STONE, 8) + bar(16, 62, w - 32, STONE, 8) + bar(16, 80, w * 0.6, STONE, 8));
}
function idcard(x, y, rot = 0) {
  return at(x, y, 1, rot, rect(0, 0, 360, 230, 26, WHITE) + avatar(90, 112, 56, { skin: SKIN.b, hair: INK, shirt: BLUE, bg: PG }) + bar(176, 56, 150, INK, 14) + bar(176, 88, 120, STONE, 12) + bar(176, 114, 140, STONE, 12) + bar(176, 140, 90, STONE, 12) + bar(36, 190, 288, STONE, 12));
}
function price(x, y, rot = 0, s = 1) {
  return at(x, y, s, rot, path('M-120 -50H70L130 0L70 50H-120Q-140 50 -140 30V-30Q-140 -50 -120 -50Z', WHITE) + circ(-100, 0, 13, PB, 'stroke-width="4"') + bar(-70, -20, 100, INK, 14) + bar(-70, 6, 70, STONE, 12) + `<path d="M-100 0C-130 -50 -150 -90 -190 -100" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`);
}
function slider(x, y, w, k = 0.6, c = GREEN) {
  return `<rect x="${x}" y="${y - 8}" width="${w}" height="16" rx="8" fill="${STONE}" ${SK} stroke-width="4"/><rect x="${x}" y="${y - 8}" width="${w * k}" height="16" rx="8" fill="${c}" ${SK} stroke-width="4"/>` + circ(x + w * k, y, 20, WHITE);
}
function video(x, y, w, h, who = {}) {
  return rect(x, y, w, h, 24, PB) + `<g clip-path="url(#vc${x}${y})"><clipPath id="vc${x}${y}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="24"/></clipPath>${person({ x: x + w / 2, y: y + h + 46, s: h / 230, ...who })}</g>` + rect(x, y, w, h, 24, 'none');
}
function spot(x, y, w, h) {
  return `<path d="M${x - 24} ${y}H${x + 24}L${x + w / 2} ${y + h}H${x - w / 2}Z" fill="${YEL}" opacity=".35"/>`;
}

// ---------- casts ----------
const CAST = {
  A: { skin: SKIN.b, hair: 'long', hc: '#3B2418', shirt: BLUE },
  B: { skin: SKIN.a, hair: 'short', hc: '#6B4423', shirt: GREEN },
  C: { skin: SKIN.b, hair: 'scarf', scarf: GREEN, shirt: BLUE },
  D: { skin: SKIN.d, hair: 'curly', hc: INK, beard: true, shirt: GREEN },
  E: { skin: SKIN.a, hair: 'short', hc: '#B8BEC6', glasses: true, blazer: true, shirt: INK },
  F: { skin: SKIN.c, hair: 'bun', hc: INK, shirt: GREEN },
  G: { skin: SKIN.c, hair: 'bald', hc: INK, beard: true, shirt: BLUE },
  H: { skin: SKIN.a, hair: 'long', hc: '#C58A3A', shirt: INK, blazer: true },
};
const P = (k, o = {}) => person({ ...CAST[k], ...o });

// ---------- frames ----------
const frame = (bg, inner, blobs = '') =>
  `<svg class="art" viewBox="0 0 920 560" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="artclip"><rect width="920" height="560" rx="46"/></clipPath></defs><g clip-path="url(#artclip)"><rect width="920" height="560" fill="${bg}"/>${blobs}${inner}</g><rect x="2.5" y="2.5" width="915" height="555" rx="44" fill="none" stroke="${INK}" stroke-width="5"/></svg>`;
const cframe = (inner, ground) => {
  const soft = ground === 'Paper' ? PB : ground === 'Blue' ? '#4F95EA' : '#9BE27A';
  return `<svg class="art" viewBox="0 0 640 860" xmlns="http://www.w3.org/2000/svg">${blob(320, 560, 280, 300, soft, 3)}${inner}</svg>`;
};

// helper: browser window with search bar + results
const searchWin = (x, y, w, h, hot = BLUE) => browser(x, y, w, h,
  rect(24, 18, w - 48, 44, 22, PAPER, 'stroke-width="4"') + circ(56, 40, 11, 'none', 'stroke-width="4"') + `<path d="M65 49L73 57" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` + bar(86, 34, w * 0.4, STONE, 12) +
  [0, 1, 2].map((i) => `<g transform="translate(24 ${88 + i * 64})">${rect(0, 0, 30, 30, 8, i === 0 ? hot : PB, 'stroke-width="3.5"')}${bar(46, 2, w - 150 - i * 20, INK, 11)}${bar(46, 22, w - 110, STONE, 9)}</g>`).join(''));

// ---------- inner scenes (920x560) ----------
const S = {};

S['career-think'] = () => frame(PB,
  P('F', { x: 300, y: 610, s: 1.7, pose: 'think', mouth: 'hmm', brow: 'up' }) +
  thought(470, 40, 400, 250, signpost(200, 150, 0.95) + briefcase(80, 90, 0.8, GREEN) + question(330, 60, 60, BLUE)) +
  plus(70, 90) + plus(120, 400, BLUE, 10) + ring(860, 380, 14, BLUE) + squig(80, 230, 70) + spark(430, 330, 18), blob(300, 360, 230, 200, PG, 4));

S['finance-search'] = () => frame(PG,
  searchWin(520, 56, 340, 270) + magnifier(760, 230, 46, 0) + coin(540, 400, 32, -10) + coin(620, 440, 26, 8) + chart(800, 440, 1.2) +
  P('B', { x: 290, y: 600, s: 1.5, pose: 'hold', mouth: 'hmm', brow: 'up', front: '' }) + laptopBack(290, 580, 1.05) +
  plus(70, 110) + spark(110, 300, 18) + ring(470, 80, 14, BLUE) + squig(60, 420, 60), blob(280, 330, 240, 200, PB, 2));

S['diff-answers'] = () => frame(PY,
  bubble(60, 80, 210, 130, `<g transform="translate(105 65)">${arrow(-30, 34, -30, -6, 22, -30, BLUE, 12)}</g>`, { tail: 'br' }) +
  bubble(355, 22, 210, 130, `<g transform="translate(105 65)">${arrow(0, 40, 0, 0, 0, -38, GREEN, 12)}</g>`, { tail: 'bc' }) +
  bubble(650, 80, 210, 130, `<g transform="translate(105 65)">${arrow(36, 0, 0, 0, -36, 0, BLUE, 12)}</g>`, { tail: 'bl' }) +
  P('G', { x: 460, y: 610, s: 1.6, pose: 'shrug', mouth: 'hmm', brow: 'worry' }) +
  question(110, 340, 64, BLUE) + question(810, 340, 64, GREEN) + spark(230, 450, 16) + plus(710, 470) + ring(60, 500, 12), blob(460, 380, 280, 190, WHITE, 5));

S['trust'] = () => frame(PB,
  P('C', { x: 290, y: 610, s: 1.7, pose: 'think', mouth: 'flat', brow: 'worry' }) +
  shield(660, 290, 2.1, BLUE).replace('</g>', question(0, 22, 80, WHITE) + '</g>') +
  bubble(510, 40, 120, 90, tick(60, 45, 26), { tail: 'br', fill: WHITE }) + bubble(740, 60, 120, 90, cross(60, 45, 26), { tail: 'bl', fill: WHITE }) +
  plus(520, 470) + spark(840, 420, 18) + ring(70, 100, 14, BLUE), blob(300, 380, 230, 190, PG, 6));

S['no-opinion'] = () => frame(PG,
  P('E', { x: 270, y: 610, s: 1.7, pose: 'stop', mouth: 'flat', brow: 'calm' }) +
  [[560, 80, 150, 90, 'bl'], [730, 60, 130, 90, 'br'], [600, 250, 170, 90, 'br'], [770, 270, 110, 90, 'bl'], [560, 410, 130, 90, 'bl']].map(([a, b, c, d, t], i) => bubble(a, b, c, d, chatLines(22, 24, c - 44, 2), { tail: t, fill: i % 2 ? PB : WHITE })).join('') +
  `<circle cx="720" cy="270" r="190" fill="none" stroke="${INK}" stroke-width="22" opacity=".9"/><circle cx="720" cy="270" r="190" fill="none" stroke="${PINK}" stroke-width="12"/><path d="M586 136L854 404" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M586 136L854 404" stroke="${PINK}" stroke-width="12" stroke-linecap="round"/>`
  + plus(60, 100) + spark(480, 380, 16), blob(280, 370, 230, 190, WHITE, 7));

S['fork'] = () => frame(PY,
  `<path d="M460 600V380Q460 330 400 280L260 130M460 380Q460 330 520 280L660 130" fill="none" stroke="${INK}" stroke-width="96" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M460 600V380Q460 330 400 280L260 130M460 380Q460 330 520 280L660 130" fill="none" stroke="${STONE}" stroke-width="84" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M460 600V380Q460 330 400 280L260 130M460 380Q460 330 520 280L660 130" fill="none" stroke="#fff" stroke-width="6" stroke-dasharray="4 24" stroke-linecap="round"/>` +
  circ(230, 96, 42, YEL) + txt(230, 114, 'A', 52) + circ(690, 96, 42, GREEN) + txt(690, 114, 'B', 52) +
  P('B', { x: 460, y: 640, s: 1.15, pose: 'think', mouth: 'hmm', brow: 'up', shirt: BLUE }) + question(560, 410, 90, BLUE) + question(340, 440, 70, GREEN) + spark(120, 260, 18) + plus(820, 300), blob(460, 300, 400, 230, PB, 8));

S['search-answers'] = () => frame(PB,
  P('F', { x: 250, y: 610, s: 1.6, pose: 'hold', mouth: 'smile', brow: 'up', shirt: BLUE, front: phone(-34, -112, 68, 110, bar(14, 10, 40, STONE, 8) + bar(14, 28, 40, STONE, 8), 0) }) +
  searchWin(480, 60, 380, 300) + magnifier(680, 250, 52) + paper(560, 400, 110, 110, -8, GREEN) + paper(700, 410, 110, 110, 7, BLUE) +
  plus(60, 100) + ring(420, 480, 12, BLUE) + spark(450, 90, 18), blob(260, 360, 220, 190, PG, 9));

S['overload'] = () => frame(PY,
  paper(60, 90, 130, 110, -12) + paper(200, 40, 130, 110, 8, GREEN) + paper(700, 60, 130, 110, 10, GREEN) + paper(780, 200, 130, 110, -8) +
  bubble(80, 270, 150, 100, question(75, 70, 60, BLUE), { tail: 'br' }) + bubble(700, 350, 150, 100, txt(75, 72, '!', 64, GREEN), { tail: 'bl' }) + bubble(250, 110, 130, 90, chatLines(22, 24, 86, 2), { tail: 'br' }) +
  `<path d="M440 70c-30 -10 -60 14 -40 36s60 6 56 -26-52 -50 -78 -10" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` +
  P('D', { x: 460, y: 620, s: 1.6, pose: 'cover', mouth: 'oh', brow: 'worry' }) + spark(120, 470, 16) + plus(860, 500) + squig(540, 110, 70), blob(460, 380, 280, 190, WHITE, 10));

S['diff-advice'] = () => frame(PG,
  P('A', { x: 170, y: 620, s: 1.25, mouth: 'smile' }) + P('E', { x: 460, y: 620, s: 1.25, mouth: 'hmm', brow: 'up' }) + P('D', { x: 750, y: 620, s: 1.25, shirt: GREEN, mouth: 'flat' }) +
  bubble(70, 100, 200, 120, `<g transform="translate(100 62)">${arrow(-26, 30, -26, -4, 22, -28, BLUE, 12)}</g>`, { tail: 'br' }) +
  bubble(360, 80, 200, 120, `<g transform="translate(100 62)">${arrow(0, -34, 0, 0, 0, 34, GREEN, 12)}</g>`, { tail: 'bc' }) +
  bubble(650, 100, 200, 120, `<g transform="translate(100 62)">${arrow(-34, 0, 0, 0, 34, 0, BLUE, 12)}</g>`, { tail: 'bl' }) +
  spark(450, 30, 14) + plus(60, 40) + plus(860, 40), blob(460, 440, 420, 190, PB, 11));

S['who-understands'] = () => frame(PB,
  P('C', { x: 280, y: 610, s: 1.7, pose: 'think', mouth: 'hmm', brow: 'up', scarf: GREEN, shirt: INK }) +
  thought(500, 50, 360, 250, silhouette(130, 180, 1.55) + question(262, 160, 120, BLUE) + ring(300, 60, 12, BLUE)) +
  spark(470, 380, 18) + plus(860, 400) + squig(560, 440, 100) + ring(80, 100, 14, BLUE), blob(280, 380, 220, 190, PG, 12));

// ---- two-sided pairs ----
function pair({ bg, L, R, lIcon, rIcon, link = 'dashed', mid = 'heart', seed = 3 }) {
  const lb = bubble(60, 60, 250, 150, question(70, 112, 90, BLUE) + `<g transform="translate(190 80)">${lIcon}</g>`, { tail: 'bl' });
  const rb = bubble(610, 60, 250, 150, `<g transform="translate(70 76)">${bulb(0, 0, 0.8)}</g><g transform="translate(180 84)">${rIcon}</g>`, { tail: 'br' });
  const linkSvg = link === 'solid'
    ? `<path d="M330 210Q460 90 590 210" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M330 210Q460 90 590 210" fill="none" stroke="${GREEN}" stroke-width="7" stroke-linecap="round"/>` + (mid === 'heart' ? heart(460, 140, 0.9) : spark(460, 140, 26))
    : `<path d="M330 210Q460 90 590 210" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="2 18" stroke-linecap="round"/>` + question(460, 138, 56, SLATE);
  return frame(bg, linkSvg + lb + rb + P(L.k, { x: 230, y: 620, s: 1.35, mouth: L.mouth || 'hmm', brow: L.brow || 'up', pose: L.pose || 'idle', ...(L.o || {}) }) + P(R.k, { x: 690, y: 620, s: 1.35, mouth: 'smile', pose: R.pose || 'idle', ...(R.o || {}) }) + plus(480, 440) + spark(460, 330, 14), blob(460, 420, 420, 180, WHITE, seed));
}
S['pair-career'] = () => pair({ bg: PB, L: { k: 'F' }, R: { k: 'E' }, lIcon: briefcase(0, 0, 0.9), rIcon: briefcase(0, 0, 0.9, GREEN) });
S['pair-finance'] = () => pair({ bg: PG, L: { k: 'B', o: { shirt: BLUE } }, R: { k: 'H' }, lIcon: coin(0, 0, 34), rIcon: chart(0, 0, 0.9), seed: 4 });
S['pair-business'] = () => pair({ bg: PY, L: { k: 'G' }, R: { k: 'A', o: { blazer: true, shirt: INK } }, lIcon: shop(0, 10, 0.9), rIcon: chart(0, 0, 0.9), seed: 5 });
S['pair-career-2'] = () => pair({ bg: PG, L: { k: 'D', o: { shirt: BLUE } }, R: { k: 'H' }, lIcon: briefcase(0, 0, 0.9), rIcon: briefcase(0, 0, 0.9, GREEN), seed: 6 });
S['pair-finance-2'] = () => pair({ bg: PY, L: { k: 'C' }, R: { k: 'E' }, lIcon: coin(0, 0, 34), rIcon: chart(0, 0, 0.9), seed: 7 });
S['pair-business-2'] = () => pair({ bg: PB, L: { k: 'A', o: { shirt: GREEN } }, R: { k: 'G', o: { blazer: true, shirt: INK } }, lIcon: shop(0, 10, 0.9), rIcon: chart(0, 0, 0.9), seed: 8 });
S['pair-found'] = () => pair({ bg: PB, L: { k: 'F', o: { mouth: 'smile', brow: 'none' } }, R: { k: 'E' }, lIcon: heart(0, 0, 0.7), rIcon: heart(0, 0, 0.7), link: 'solid', mid: 'spark', seed: 9 });
S['pair-heart'] = () => pair({ bg: PG, L: { k: 'D', o: { shirt: BLUE, mouth: 'smile', brow: 'none' } }, R: { k: 'H' }, lIcon: heart(0, 0, 0.7), rIcon: heart(0, 0, 0.7), link: 'solid', mid: 'heart', seed: 10 });

S['puzzle'] = () => frame(PY,
  puzzle(180, 130, 'L', BLUE, question(75, 110, 100, WHITE), 1.45) + puzzle(540, 130, 'R', GREEN, `<g transform="translate(75 80)">${bulb(0, 0, 0.9)}</g>`, 1.45) +
  `<path d="M452 270H520" stroke="${INK}" stroke-width="5" stroke-dasharray="2 14" stroke-linecap="round"/>` +
  P('A', { x: 110, y: 640, s: 0.95, mouth: 'hmm', brow: 'up' }) + P('E', { x: 810, y: 640, s: 0.95 }) + spark(460, 90, 16) + plus(460, 460) + ring(460, 400, 12, BLUE), blob(460, 300, 420, 230, WHITE, 13));

S['crowd-find'] = () => {
  const mute = [STONE, PB, GREY, PB, STONE, GREY, PB];
  const skins = [SKIN.a, SKIN.c, SKIN.b, SKIN.d, SKIN.a, SKIN.b, SKIN.c];
  const hairs = ['short', 'long', 'bun', 'curly', 'short', 'long', 'bun'];
  const xs = [90, 220, 340, 580, 700, 820, 460];
  const crowd = xs.slice(0, 6).map((x, i) => person({ x, y: 640 + (i % 2) * 24, s: 0.78, skin: skins[i], hair: hairs[i], hc: INK, shirt: mute[i], mouth: 'flat', blush: false })).join('');
  return frame(PB, crowd + `<circle cx="460" cy="360" r="150" fill="${YEL}" opacity=".5"/>` + P('H', { x: 460, y: 650, s: 1.15, mouth: 'grin', shirt: INK }) +
    `<circle cx="460" cy="360" r="152" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="2 16" stroke-linecap="round"/>` + magnifier(300, 120, 44, 0) + searchWin(560, 40, 300, 170).replace(/<g transform="translate\(24 \d+\)">/g, (m) => m) +
    plus(60, 80) + spark(520, 330, 18) + ring(120, 330, 12, BLUE), blob(460, 420, 420, 160, PG, 14));
};

S['cards3'] = () => frame(PG,
  profileCard(50, 100, 255, 340, { av: { skin: SKIN.b, shirt: BLUE, style: 'long', bg: PB }, tag: GREEN, stars: 5, icon: briefcase(152, 430, 0.1) }) +
  profileCard(332, 70, 255, 340, { av: { skin: SKIN.d, shirt: GREEN, bg: PY }, tag: BLUE, stars: 4 }) +
  profileCard(615, 100, 255, 340, { av: { skin: SKIN.a, shirt: INK, style: 'long', bg: PG, hair: '#C58A3A' }, tag: YEL, stars: 5 }) +
  at(178, 508, 1, 0, briefcase(0, 0, 0.8)) + at(460, 480, 1, 0, chart(0, 0, 0.8)) + at(742, 500, 1, 0, shop(0, 0, 0.8)) + spark(460, 40, 16) + plus(40, 40) + plus(880, 40), blob(460, 300, 420, 240, PB, 15));

S['browser-q'] = () => frame(PB,
  browser(70, 60, 460, 330, rect(26, 18, 408, 44, 22, PAPER, 'stroke-width="4"') + bar(70, 34, 150, STONE, 12) + [0, 1, 2].map((i) => `<g transform="translate(26 ${90 + i * 64})">${rect(0, 0, 30, 30, 8, PB, 'stroke-width="3.5"')}${bar(46, 2, 300 - i * 20, INK, 11)}${bar(46, 22, 340, STONE, 9)}</g>`).join('')) +
  bubble(440, 40, 190, 150, question(95, 118, 120, BLUE), { tail: 'bl' }) +
  P('D', { x: 730, y: 620, s: 1.55, pose: 'think', mouth: 'hmm', brow: 'up', shirt: GREEN }) + spark(80, 460, 18) + plus(300, 470) + ring(620, 470, 12, BLUE), blob(300, 380, 260, 180, PG, 16));

S['expert-cert'] = () => frame(PY,
  P('E', { x: 270, y: 620, s: 1.7, pose: 'point', mouth: 'smile', brow: 'calm' }) +
  rect(500, 90, 340, 250, 22, WHITE) + `<rect x="516" y="106" width="308" height="218" rx="12" fill="none" stroke="${BLUE}" stroke-width="4" stroke-dasharray="14 8"/>` + bar(570, 150, 200, INK, 14) + bar(600, 184, 140, STONE, 11) + bar(560, 214, 220, STONE, 11) + bar(590, 244, 160, STONE, 11) + rosette(750, 300, 0.9) +
  briefcase(560, 440, 0.9) + spark(460, 60, 18) + plus(880, 440) + ring(660, 470, 12, BLUE) + squig(70, 90, 60), blob(280, 380, 230, 190, WHITE, 17));

S['target'] = () => frame(PB,
  target(650, 290, 190) + `<path d="M650 290L800 110" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M800 110L770 100L780 130M800 110L826 128L808 92" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M800 110L772 98M800 110L808 82" stroke="${GREEN}" stroke-width="8" stroke-linecap="round"/>` +
  P('B', { x: 240, y: 620, s: 1.7, pose: 'cheer', mouth: 'grin', shirt: BLUE }) + spark(430, 90, 20) + plus(90, 90) + ring(430, 470, 14, BLUE) + tick(870, 470, 24), blob(240, 380, 220, 190, PG, 18));

S['discover'] = (o = {}) => frame(o.bg || PG,
  phone(230, 36, 270, 560, profileCard(18, 4, 234, 112, { av: { skin: SKIN.b, shirt: BLUE, style: 'long' }, tk: true }) + profileCard(18, 130, 234, 112, { av: { skin: SKIN.d, shirt: GREEN, bg: PY }, tick: true }) + profileCard(18, 256, 234, 112, { av: { skin: SKIN.a, shirt: INK, hair: '#C58A3A', style: 'long', bg: PG } })) +
  magnifier(420, 260, 44, 0) +
  P(o.k || 'F', { x: 740, y: 620, s: 1.6, pose: 'point', mouth: 'grin', brow: 'up', flip: false, ...(o.o || {}) }) + bubble(630, 50, 220, 100, `<g transform="translate(110 50)">${heart(0, 0, 0.55)}</g>`, { tail: 'bc' }) +
  plus(100, 120) + spark(120, 380, 18) + ring(90, 480, 12, BLUE) + squig(70, 250, 60), blob(740, 380, 200, 190, o.blob || PB, 19));
S['discover-2'] = () => S['discover']({ bg: PB, k: 'G', o: { shirt: GREEN }, blob: PG });

S['calendar'] = (o = {}) => frame(o.bg || PY,
  calendar(90, 70, 440, 380, o.hi || 17) +
  bubble(470, 340, 220, 130, `<g transform="translate(30 30)">${rect(0, 0, 80, 60, 10, PB, 'stroke-width="4"')}${tick(40, 30, 18)}</g>${bar(124, 40, 70, INK, 12)}${bar(124, 66, 50, STONE, 10)}`, { tail: 'bl' }).replace(/^/, '') +
  P(o.k || 'C', { x: 770, y: 620, s: 1.55, pose: 'hold', mouth: 'grin', ...(o.o || {}), front: phone(-34, -108, 68, 110, tick(34, 40, 18)) }) + spark(600, 80, 18) + plus(60, 500) + ring(860, 140, 12, BLUE), blob(300, 300, 340, 220, o.blob || WHITE, 20));
S['calendar-2'] = () => S['calendar']({ bg: PB, k: 'A', o: { shirt: GREEN }, hi: 9, blob: PG });

S['books'] = () => frame(PB,
  P('E', { x: 270, y: 620, s: 1.7, pose: 'fold', mouth: 'smile', brow: 'calm' }) + books(640, 520, 1.15) + gradcap(640, 100, 1.25) + calendar(750, 220, 130, 120, 5) + at(520, 120, 1, 0, rosette(0, 0, 0.55)) +
  spark(430, 80, 18) + plus(80, 100) + ring(850, 480, 12, BLUE) + squig(480, 530, 60), blob(280, 380, 230, 190, PY, 21));

S['discoverable'] = () => frame(PY,
  spot(660, 20, 380, 420) + profileCard(500, 130, 320, 220, { av: { skin: SKIN.a, shirt: INK, hair: '#B8BEC6', bg: PG }, stars: 5 }) + magnifier(780, 70, 46, 0) + pin(540, 110, 0.9) +
  P('E', { x: 250, y: 620, s: 1.7, pose: 'wave', mouth: 'grin', brow: 'calm' }) + spark(430, 90, 20) + spark(870, 410, 16) + plus(120, 110) + ring(460, 480, 14, BLUE), blob(260, 380, 230, 190, PB, 22));

S['create-profile'] = () => frame(PB,
  browser(70, 50, 520, 420,
    avatar(110, 100, 56, { skin: SKIN.b, shirt: BLUE, bg: PG, style: 'long' }) + circ(150, 140, 20, GREEN, 'stroke-width="4"') + `<path d="M150 130V150M140 140H160" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` +
    bar(210, 64, 220, INK, 16) + bar(210, 96, 150, STONE, 12) + bar(40, 190, 440, STONE, 14) + bar(40, 222, 360, STONE, 14) +
    rect(40, 260, 80, 32, 16, GREEN, 'stroke-width="4"') + rect(132, 260, 100, 32, 16, PB, 'stroke-width="4"') + rect(244, 260, 70, 32, 16, YEL, 'stroke-width="4"') + rect(300, 322, 180, 44, 22, BLUE, 'stroke-width="4"') + bar(350, 340, 80, '#fff', 10)) +
  `<path d="M440 440l0 -40l14 12l12 -24l12 6l-12 24l18 4z" fill="${WHITE}" ${SK} stroke-width="4"/>` +
  P('F', { x: 770, y: 620, s: 1.55, pose: 'point', mouth: 'grin', flip: true }) + spark(640, 80, 18) + plus(80, 520) + ring(860, 100, 14, BLUE), blob(660, 400, 220, 190, PG, 23));

S['verify'] = () => frame(PG,
  idcard(130, 130, -6) + shield(760, 200, 1.6, BLUE).replace('</g>', `<path d="M-26 -8L-8 14L30 -30" fill="none" stroke="${WHITE}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></g>`) +
  [[70, 70, 1, 1], [850, 70, -1, 1], [70, 490, 1, -1], [850, 490, -1, -1]].map(([x, y, a, b]) => `<path d="M${x} ${y + 50 * b}V${y}H${x + 50 * a}" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`).join('') +
  spark(560, 100, 20) + plus(600, 470) + ring(720, 450, 14, BLUE) + tick(530, 440, 28), blob(460, 300, 420, 230, PB, 24));

S['fee'] = () => frame(PY,
  price(420, 210, -8, 1.45) + coin(700, 430, 38, -12) + coin(760, 480, 32, 14) + coin(640, 490, 30, 6) +
  rect(120, 380, 420, 120, 22, WHITE) + slider(160, 420, 340, 0.62) + slider(160, 466, 340, 0.35, BLUE) +
  spark(800, 130, 22) + plus(110, 90) + ring(860, 330, 14, BLUE) + squig(90, 330, 70), blob(460, 300, 400, 230, WHITE, 25));

S['bookings'] = () => frame(PG,
  P('F', { x: 700, y: 620, s: 1.6, pose: 'cheer', mouth: 'grin', shirt: BLUE }) +
  bubble(60, 70, 330, 110, `<g transform="translate(50 56)">${tick(0, 0, 26)}</g>${bar(100, 36, 180, INK, 14)}${bar(100, 62, 120, STONE, 11)}`, { tail: 'br' }) +
  bubble(110, 250, 330, 110, `<g transform="translate(50 56)">${tick(0, 0, 26)}</g>${bar(100, 36, 180, INK, 14)}${bar(100, 62, 120, STONE, 11)}`, { tail: 'br' }) +
  coin(540, 120, 28, -10) + coin(880, 200, 24, 10) + coin(520, 300, 24, 14) + coin(860, 400, 22, -6) + spark(450, 440, 18) + plus(70, 450) + ring(240, 470, 14, BLUE), blob(700, 380, 220, 190, PB, 26));

S['dashboard'] = () => frame(PB,
  at(300, 80, 1, 0, rect(-10, 0, 560, 360, 24, WHITE) + `<path d="M-10 60H550" stroke="${INK}" stroke-width="5"/>` + circ(20, 30, 7, YEL, 'stroke-width="3.5"') + circ(44, 30, 7, PINK, 'stroke-width="3.5"') + circ(68, 30, 7, GREEN, 'stroke-width="3.5"') +
    `<path d="M130 60V360" stroke="${INK}" stroke-width="5"/>` + [0, 1, 2].map((i) => `<g transform="translate(14 ${84 + i * 80})">${avatar(34, 28, 28, { skin: [SKIN.a, SKIN.c, SKIN.b][i], shirt: [BLUE, GREEN, INK][i], bg: [PG, PY, PB][i] })}${bar(0, 66, 100, STONE, 9)}</g>`).join('') +
    `<g transform="translate(160 84)">${calendar(0, 0, 160, 140, 8).replace(/stroke-width="5"/g, 'stroke-width="4"')}</g>` + at(430, 236, 1.1, 0, chart(0, 0, 1)).replace('<g', '<g') +
    bar(160, 262, 190, INK, 14) + bar(160, 290, 140, STONE, 11) + bar(160, 314, 170, STONE, 11) + rect(360, 130, 160, 70, 14, GREEN, 'stroke-width="4"') + bar(384, 150, 100, INK, 12) + bar(384, 172, 70, '#fff', 10)) +
  P('E', { x: 780, y: 620, s: 1.45, pose: 'point', mouth: 'smile', flip: true }) + bubble(660, 70, 200, 100, tick(100, 50, 26), { tail: 'bc' }) + spark(130, 70, 16) + plus(80, 470) + ring(620, 480, 12, BLUE), blob(300, 300, 300, 220, PG, 27));

S['need-guidance'] = () => frame(PY,
  P('G', { x: 290, y: 620, s: 1.7, pose: 'think', mouth: 'hmm', brow: 'worry', shirt: BLUE }) +
  thought(480, 40, 390, 260, question(195, 175, 170, BLUE) + `<g transform="translate(70 140)" opacity=".9">${silhouette(40, 70, 0.8, PB)}</g><g transform="translate(300 60)">${spark(0, 0, 22)}</g>`) +
  plus(70, 90) + ring(500, 460, 14, BLUE) + squig(620, 480, 90) + spark(120, 440, 18), blob(290, 380, 220, 190, WHITE, 28));

S['profile-explore'] = () => frame(PG,
  profileCard(360, 40, 470, 400, { av: { skin: SKIN.a, shirt: INK, hair: '#B8BEC6', bg: PY }, stars: 5, tag: GREEN }) + magnifier(700, 290, 56, 0) +
  bar(400, 300, 300, STONE, 12) + bar(400, 330, 240, STONE, 12) + bar(400, 360, 280, STONE, 12) +
  P('A', { x: 170, y: 620, s: 1.55, pose: 'think', mouth: 'smile', brow: 'up', shirt: GREEN }) + spark(330, 480, 16) + plus(860, 500) + ring(870, 60, 14, BLUE), blob(560, 300, 340, 230, PB, 29));

S['video-share'] = () => frame(PB,
  P('C', { x: 200, y: 600, s: 1.5, pose: 'hold', mouth: 'smile', shirt: GREEN }) + laptopBack(200, 560, 0.95) +
  video(430, 90, 430, 290, { ...CAST.E, mouth: 'smile', pose: 'idle' }) + bubble(560, 400, 250, 110, `<g transform="translate(60 56)">${bulb(0, 0, 0.55)}</g>${bar(110, 36, 100, INK, 12)}${bar(110, 62, 80, STONE, 10)}`, { tail: 'bc' }) +
  spark(380, 60, 16) + plus(60, 100) + ring(860, 460, 14, BLUE), blob(300, 380, 260, 190, PG, 30));

S['payment'] = () => frame(PY,
  phone(540, 60, 250, 520, `<g transform="translate(125 90)">${circ(0, 0, 52, GREEN)}<path d="M-24 2L-6 22L28 -20" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>` + bar(40, 190, 170, INK, 16) + bar(60, 224, 130, STONE, 12) + rect(36, 280, 178, 56, 28, BLUE, 'stroke-width="4"') + bar(76, 302, 98, '#fff', 12), -4) +
  P('F', { x: 250, y: 620, s: 1.65, pose: 'wave', mouth: 'grin', shirt: BLUE }) + coin(450, 120, 30, -10) + coin(870, 160, 26, 10) + coin(460, 400, 26, 14) + coin(860, 400, 30, -6) + spark(440, 260, 18) + plus(80, 100) + ring(130, 470, 12, BLUE), blob(260, 380, 230, 190, WHITE, 31));

// ---------- covers (640x860, art for the arch) ----------
const C = {};

C['who'] = (g) => cframe(P('F', { x: 320, y: 930, s: 3.15, pose: 'think', mouth: 'hmm', brow: 'up', shirt: g === 'Blue' ? GREEN : BLUE }) +
  bubble(40, 190, 130, 100, question(65, 76, 70, BLUE), { tail: 'br' }) + thought(440, 160, 170, 120, question(85, 90, 80, g === 'Blue' ? BLUE : GREEN)) + spark(560, 420, 22) + plus(70, 470, '#fff'), g);
C['ask'] = (g) => cframe(P('G', { x: 320, y: 940, s: 3.1, pose: 'hold', mouth: 'worry', brow: 'worry', shirt: g === 'Blue' ? GREEN : BLUE, front: '' }) + laptopBack(320, 900, 2.1) +
  question(80, 330, 110, INK) + question(570, 290, 90, '#fff') + bubble(430, 150, 150, 100, bar(26, 30, 98, STONE, 12) + bar(26, 56, 70, STONE, 12), { tail: 'bl' }) + spark(70, 200, 20), g);
C['find'] = (g) => cframe(P('A', { x: 170, y: 930, s: 2.45, pose: 'hold', mouth: 'smile', brow: 'up', shirt: g === 'Blue' ? GREEN : BLUE, front: phone(-34, -112, 68, 110, bar(14, 10, 40, STONE, 8)) }) +
  P('E', { x: 470, y: 930, s: 2.45, pose: 'hold', mouth: 'smile', front: phone(-34, -112, 68, 110, tick(34, 40, 18)) }) +
  `<path d="M170 250Q320 120 470 250" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="2 18" stroke-linecap="round"/>` + spark(320, 170, 26) + plus(60, 300, '#fff') + plus(590, 300, '#fff'), g);
C['noise'] = (g) => cframe(P('D', { x: 320, y: 940, s: 3.1, pose: 'cover', mouth: 'oh', brow: 'worry', shirt: g === 'Blue' ? GREEN : BLUE }) +
  bubble(40, 170, 130, 90, chatLines(22, 24, 86, 2), { tail: 'br' }) + bubble(470, 150, 130, 90, chatLines(22, 24, 86, 2), { tail: 'bl' }) + bubble(20, 400, 120, 80, txt(60, 56, '!', 50, GREEN), { tail: 'br' }) + bubble(500, 390, 120, 80, question(60, 62, 56, BLUE), { tail: 'bl' }) + spark(320, 90, 20), g);
C['whatif'] = (g) => cframe(P('B', { x: 320, y: 940, s: 3.1, pose: 'think', mouth: 'grin', brow: 'up', shirt: g === 'Blue' ? GREEN : BLUE }) +
  thought(380, 120, 220, 170, `<g transform="translate(110 78)">${bulb(0, 0, 1.05)}</g>`) + question(60, 300, 100, INK) + spark(70, 440, 22) + plus(580, 420, '#fff'), g);
C['value'] = (g) => cframe(P('E', { x: 320, y: 940, s: 3.15, pose: 'fold', mouth: 'smile', brow: 'calm' }) +
  at(110, 400, 1, 0, rosette(0, 0, 1)) + at(530, 320, 1, 0, gradcap(0, 0, 1)) + spark(560, 480, 24) + spark(70, 250, 20) + plus(520, 160, '#fff'), g);
C['sides'] = (g) => cframe(P('C', { x: 170, y: 930, s: 2.45, pose: 'hold', mouth: 'smile', brow: 'up', shirt: g === 'Blue' ? GREEN : BLUE, front: phone(-34, -112, 68, 110, bar(14, 10, 40, STONE, 8)) }) +
  P('E', { x: 470, y: 930, s: 2.45, pose: 'hold', mouth: 'smile', front: phone(-34, -112, 68, 110, tick(34, 40, 18)) }) +
  bubble(250, 150, 140, 100, heart(70, 52, 0.55).replace(/^/, ''), { tail: 'bc' }) + coin(560, 250, 30, 10) + spark(70, 230, 20) + plus(600, 430, '#fff'), g);

const scene = (key, o = {}) => { if (!S[key]) throw new Error('unknown scene ' + key); return S[key](o); };
const cover = (key, o = {}) => { if (!C[key]) throw new Error('unknown cover ' + key); return C[key](o.ground || 'Paper'); };
module.exports = { scene, cover, scenes: Object.keys(S), covers: Object.keys(C) };
