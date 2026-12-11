// <wi-doodle kind="wink" delay="-1s"> — glossy 3D-style Wi icons (iOS emoji look, brand colours)
(() => {
  if (customElements.get('wi-doodle')) return;
  const INK = '#0B1828';
  const defs = `<defs>
<radialGradient id="gG" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#C8F59A"/><stop offset=".45" stop-color="#7CD256"/><stop offset="1" stop-color="#3B7920"/></radialGradient>
<radialGradient id="gB" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#9CC6FA"/><stop offset=".45" stop-color="#2778E1"/><stop offset="1" stop-color="#0F3A78"/></radialGradient>
<radialGradient id="gW" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#F1F5FB"/><stop offset="1" stop-color="#C9D6E8"/></radialGradient>
<radialGradient id="gL" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#F0F7FF"/><stop offset=".5" stop-color="#CCDEF5"/><stop offset="1" stop-color="#7FA6DA"/></radialGradient>
<radialGradient id="gE" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DDE4EE"/></radialGradient>
<radialGradient id="gP" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#3A4A60"/><stop offset="1" stop-color="#0B1828"/></radialGradient>
<linearGradient id="gHi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<filter id="sh" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="7" stdDeviation="5" flood-color="#0B1828" flood-opacity=".22"/></filter>
<filter id="bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
</defs>`;
  const hi = (x, y, rx, ry, r = -18) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#gHi)" transform="rotate(${r} ${x} ${y})" filter="url(#bl)"/>`;
  const line = (d, w = 3.2) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const eye = (x, y, px = 1.5, py = 1) => `<ellipse cx="${x}" cy="${y}" rx="7.5" ry="8.5" fill="url(#gE)"/><circle cx="${x + px}" cy="${y + py}" r="4.2" fill="url(#gP)"/><circle cx="${x + px + 1.6}" cy="${y + py - 1.8}" r="1.5" fill="#fff"/>`;
  const cheeks = `<ellipse cx="27" cy="61" rx="6" ry="4" fill="#fff" opacity=".35" filter="url(#bl)"/><ellipse cx="73" cy="61" rx="6" ry="4" fill="#fff" opacity=".35" filter="url(#bl)"/>`;
  const face = (inner) => `<g filter="url(#sh)"><rect x="12" y="14" width="76" height="72" rx="26" fill="url(#gG)"/></g>${hi(36, 26, 20, 8)}${inner}`;
  const heartD = 'M0 8 C-9 3 -12 -3 -12 -7 A6 6 0 0 1 0 -8 A6 6 0 0 1 12 -7 C12 -3 9 3 0 8Z';
  const heart = (x, y, s, fill, shadow = true) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${heartD}" fill="${fill}" ${shadow ? 'filter="url(#sh)"' : ''}/><ellipse cx="-5" cy="-5" rx="3.6" ry="2" fill="#fff" opacity=".7" transform="rotate(-30 -5 -5)"/></g>`;
  const bubble = (fill, inner, flip) => `<g filter="url(#sh)"><path d="${flip ? 'M88 24 a12 12 0 0 0 -12 -12 H24 a12 12 0 0 0 -12 12 v32 a12 12 0 0 0 12 12 h40 l16 12 v-12 a12 12 0 0 0 8 -12z' : 'M12 24 a12 12 0 0 1 12 -12 h52 a12 12 0 0 1 12 12 v32 a12 12 0 0 1 -12 12 h-40 l-16 12 v-12 a12 12 0 0 1 -8 -12z'}" fill="${fill}"/></g><rect x="22" y="16" width="56" height="10" rx="5" fill="url(#gHi)" opacity=".8" filter="url(#bl)"/>${inner}`;
  const mouthOpen = (w = 12) => `<path d="M${50 - w} 60 q${w} ${w * 1.2} ${w * 2} 0z" fill="${INK}"/><path d="M${50 - w * .5} 66 q${w * .5} 5 ${w} 0" fill="#1F4A12"/>`;
  const K = {
    happy: face(`${line('M30 46 q7 -8 14 0 M56 46 q7 -8 14 0')}${cheeks}${mouthOpen()}`),
    wink: face(`${eye(38, 46)}${line('M55 47 q7 -7 14 0')}${line('M30 34 q7 -4 14 -1 M56 33 q7 -3 14 1', 2.6)}${cheeks}${line('M38 60 q12 12 24 -2')}`),
    love: face(`${heart(38, 45, .8, 'url(#gB)', false)}${heart(62, 45, .8, 'url(#gB)', false)}${cheeks}${mouthOpen(10)}`) + `<g class="pulse">${heart(86, 14, .9, 'url(#gB)')}</g>`,
    wow: face(`${eye(38, 44, 0, 0)}${eye(62, 44, 0, 0)}<ellipse cx="50" cy="65" rx="6.5" ry="8" fill="${INK}"/>`) + `<g opacity=".6">${line('M8 12 l6 6 M4 26 l8 1 M92 12 l-6 6 M96 26 l-8 1', 2.6)}</g>`,
    think: face(`${line('M30 34 q7 -3 14 0 M56 32 q7 -4 14 0', 2.6)}${eye(38, 47, 2, -3)}${eye(62, 47, 2, -3)}${line('M42 65 h16')}`) + `<g class="bob"><circle cx="86" cy="12" r="11" fill="url(#gW)" filter="url(#sh)"/>${line('M82 9 q4 -4 8 0 q0 4 -4 5 v2', 2.6)}<circle cx="86" cy="19" r="1.4" fill="${INK}"/></g>`,
    laugh: face(`${line('M30 46 l7 -5 l7 5 M56 46 l7 -5 l7 5')}<path d="M33 56 h34 q-4 20 -17 20 q-13 0 -17 -20z" fill="${INK}"/><rect x="36" y="56" width="28" height="6" rx="2" fill="#fff"/>`) + `<g class="bob"><path d="M12 42 q-7 9 0 14 q7 -5 0 -14z M88 42 q-7 9 0 14 q7 -5 0 -14z" fill="url(#gL)"/></g>`,
    msg: bubble('url(#gW)', `<rect x="24" y="30" width="44" height="7" rx="3.5" fill="#2778E1"/><rect x="24" y="43" width="30" height="7" rx="3.5" fill="#8FB9EF"/><rect x="24" y="56" width="18" height="6" rx="3" fill="#CCDEF5"/>`),
    'msg-typing': bubble('url(#gW)', `<circle class="d1" cx="36" cy="40" r="6" fill="url(#gB)"/><circle class="d2" cx="50" cy="40" r="6" fill="url(#gB)"/><circle class="d3" cx="64" cy="40" r="6" fill="url(#gB)"/>`, true),
    'msg-check': bubble('url(#gB)', `<path d="M35 40 l10 10 l20 -21" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
    'msg-heart': bubble('url(#gG)', `<g class="pulse">${heart(50, 39, 1.3, '#fff', false)}</g>`, true),
    heart: `<g class="pulse">${heart(50, 52, 3.3, 'url(#gG)')}</g>`,
    star: `<g class="spin"><path d="M50 6 C53 34 66 47 94 50 C66 53 53 66 50 94 C47 66 34 53 6 50 C34 47 47 34 50 6Z" fill="url(#gG)" filter="url(#sh)"/><ellipse cx="44" cy="38" rx="4" ry="9" fill="#fff" opacity=".6" transform="rotate(-30 44 38)" filter="url(#bl)"/></g>`,
    bell: `<g class="ring"><g filter="url(#sh)"><path d="M50 14 c-17 0 -25 12 -25 26 v14 l-8 12 h66 l-8 -12 v-14 c0 -14 -8 -26 -25 -26z" fill="url(#gG)"/><circle cx="50" cy="74" r="9" fill="url(#gB)"/></g>${hi(40, 30, 7, 12, 20)}<circle cx="50" cy="12" r="5" fill="url(#gB)"/></g><circle cx="76" cy="24" r="10" fill="url(#gB)" filter="url(#sh)"/><circle cx="73" cy="21" r="3" fill="#fff" opacity=".6"/>`,
    pin: `<g class="bob"><g filter="url(#sh)"><path d="M50 92 C 32 68, 20 56, 20 40 a30 30 0 0 1 60 0 c0 16 -12 28 -30 52z" fill="url(#gB)"/></g><circle cx="50" cy="40" r="12" fill="url(#gW)"/>${hi(36, 22, 10, 5)}</g>`,
    bulb: `<g class="glow"><circle cx="50" cy="38" r="34" fill="#7CD256" opacity=".25" filter="url(#bl)"/></g><g filter="url(#sh)"><path d="M50 10 a26 26 0 0 0 -15 47 c3 3 4 6 4 10 h22 c0 -4 1 -7 4 -10 a26 26 0 0 0 -15 -47z" fill="url(#gG)"/><rect x="38" y="68" width="24" height="16" rx="5" fill="url(#gL)"/></g>${hi(40, 24, 7, 11, 25)}`,
    people: `<path d="M20 46 C 36 22, 64 22, 80 46" fill="none" stroke="#8FB9EF" stroke-width="3" stroke-dasharray="4 6" stroke-linecap="round"/><g filter="url(#sh)"><circle cx="20" cy="54" r="13" fill="url(#gB)"/><path d="M2 88 c0 -13 8 -20 18 -20 s18 7 18 20z" fill="url(#gB)"/><circle cx="80" cy="54" r="13" fill="url(#gG)"/><path d="M62 88 c0 -13 8 -20 18 -20 s18 7 18 20z" fill="url(#gG)"/></g><circle cx="15" cy="49" r="4" fill="#fff" opacity=".55"/><circle cx="75" cy="49" r="4" fill="#fff" opacity=".55"/><g class="pulse">${heart(50, 22, .95, 'url(#gB)')}</g>`,
    plane: `<path d="M6 74 q14 -6 22 2 q8 8 18 0" fill="none" stroke="#8FB9EF" stroke-width="3" stroke-dasharray="3 6" stroke-linecap="round"/><g class="bob"><g filter="url(#sh)"><path d="M8 48 L92 12 L66 88 L48 60 Z" fill="url(#gW)"/><path d="M48 60 L92 12 L46 82 Z" fill="url(#gL)"/></g></g>`
  };
  const css = `wi-doodle{display:block;pointer-events:none}wi-doodle svg{width:100%;height:100%;overflow:visible;display:block}
.wid-fl{animation:wid-fl var(--fd,4.6s) ease-in-out var(--dl,0s) infinite alternate}@keyframes wid-fl{to{transform:translateY(-8px) rotate(3deg)}}
.wid-pulse{transform-box:fill-box;transform-origin:center;animation:wid-pu 1.6s ease-in-out infinite}@keyframes wid-pu{50%{transform:scale(1.12)}}
.wid-bob{animation:wid-bo 2.4s ease-in-out infinite alternate}@keyframes wid-bo{to{transform:translateY(-5px)}}
.wid-spin{transform-box:fill-box;transform-origin:center;animation:wid-sp 9s linear infinite}@keyframes wid-sp{to{transform:rotate(360deg)}}
.wid-ring{transform-box:fill-box;transform-origin:50% 0;animation:wid-ri 3s ease-in-out infinite}@keyframes wid-ri{0%,70%,100%{transform:rotate(0)}76%{transform:rotate(12deg)}84%{transform:rotate(-10deg)}92%{transform:rotate(5deg)}}
.wid-glow{animation:wid-gl 2.2s ease-in-out infinite alternate}@keyframes wid-gl{to{opacity:.4}}
.wid-d1,.wid-d2,.wid-d3{animation:wid-dt 1.1s ease-in-out infinite}.wid-d2{animation-delay:.15s}.wid-d3{animation-delay:.3s}@keyframes wid-dt{50%{transform:translateY(-5px);opacity:.5}}
@media (prefers-reduced-motion:reduce){wi-doodle *{animation:none!important}}`;
  if (!document.getElementById('wid-css')) { const st = document.createElement('style'); st.id = 'wid-css'; st.textContent = css; document.head.appendChild(st); }
  class WiDoodle extends HTMLElement {
    static n = 0;
    static get observedAttributes() { return ['kind', 'delay']; }
    constructor() { super(); this._n = ++WiDoodle.n; }
    set kind(v) { this._k = v; this.render(); } get kind() { return this._k || this.getAttribute('kind'); }
    set delay(v) { this._d = v; this.render(); } get delay() { return this._d || this.getAttribute('delay'); }
    connectedCallback() { this.render(); }
    attributeChangedCallback() { this.render(); }
    render() {
      const k = this.kind; if (!k || !K[k]) return;
      const n = this._n, svg = `<svg viewBox="0 0 100 100" aria-hidden="true">${defs}<g class="fl" style="--dl:${this.delay || '0s'}">${K[k]}</g></svg>`;
      this.innerHTML = svg.replace(/id="(\w+)"/g, (m, id) => `id="${id}_${n}"`).replace(/url\(#(\w+)\)/g, (m, id) => `url(#${id}_${n})`).replace(/class="(\w+)"/g, (m, c) => `class="wid-${c}"`);
    }
  }
  customElements.define('wi-doodle', WiDoodle);
})();
