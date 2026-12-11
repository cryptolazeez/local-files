// <wi-network> — animated "Wi asks around" network map for the Insight section
(() => {
  if (customElements.get('wi-network')) return;
  const INK = '#0B1828', B = '#2778E1', BD = '#195CB3', BL = '#CCDEF5', B3 = '#8FB9EF', G = '#7CD256', GD = '#3B7920', C = 320;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = k => 1 - Math.pow(1 - clamp(k), 3);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const inner = [], outer = [];
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2 + rnd() * .2, r = 64 + rnd() * 86; inner.push({ a: (a + Math.PI * 2) % (Math.PI * 2), x: C + Math.cos(a) * r, y: C + Math.sin(a) * r }); }
  for (let i = 0; i < 40; i++) { const a = rnd() * Math.PI * 2, r = 182 + rnd() * 110; outer.push({ x: C + Math.cos(a) * r, y: C + Math.sin(a) * r, t: 3.3 + rnd() * 1.6 }); }
  const T = [
    { id: 'SR', name: 'Sara', note: 'home nurse · 12 yrs', q: 'Who knows a good home nurse?', x: 170, y: 540, fill: BL, col: '#134586' },
    { id: 'AN', name: 'Anu', note: 'teaches at Greenwood', q: 'Anyone know Greenwood school?', x: 510, y: 480, fill: '#DAF0D0', col: GD },
    { id: 'DV', name: 'Dev', note: 'opened a café', q: "Who's opened a café before?", x: 150, y: 140, fill: BL, col: '#134586' }];
  T.forEach(t => { const ta = Math.atan2(t.y - C, t.x - C); let best = inner[0], bd = 9; inner.forEach(n => { const d = Math.abs(((n.a - ta + Math.PI * 3) % (Math.PI * 2)) - Math.PI); if (d < bd) { bd = d; best = n; } }); t.via = best; });
  const LOOP = 9;
  class WiNetwork extends HTMLElement {
    connectedCallback() {
      if (this._init) return; this._init = true;
      this.style.display = 'block';
      const edgesIn = inner.map(n => `<line x1="${C}" y1="${C}" x2="${n.x}" y2="${n.y}" stroke="${BL}" stroke-width="1.2" opacity=".55"/>`).join('');
      const edgesOut = outer.map((o, i) => { const n = inner[i % inner.length]; return `<line x1="${n.x}" y1="${n.y}" x2="${o.x}" y2="${o.y}" stroke="${BL}" stroke-width="1" opacity=".35"/>`; }).join('');
      this.innerHTML = `<svg viewBox="0 0 640 640" role="img" aria-label="Animation: Wi scans your circle of about 150 people, then friends of friends, and finds the one person who knows." style="width:100%;height:auto;display:block;overflow:visible;font-family:'Bricolage Grotesque',sans-serif">
<defs><radialGradient id="wn-sw" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(320 320) scale(300)"><stop offset="0" stop-color="${B}" stop-opacity=".0"/><stop offset=".5" stop-color="${B}" stop-opacity=".18"/><stop offset="1" stop-color="${B}" stop-opacity="0"/></radialGradient></defs>
<circle cx="${C}" cy="${C}" r="300" fill="none" stroke="${BL}" stroke-width="2" stroke-dasharray="6 8"/>
<circle cx="${C}" cy="${C}" r="236" fill="none" stroke="${BL}" stroke-width="2" stroke-dasharray="4 8"/>
<circle cx="${C}" cy="${C}" r="160" fill="#EAF1FB" stroke="${B3}" stroke-width="2"/>
<text x="${C}" y="186" text-anchor="middle" font-size="14" fill="#6A7482" font-weight="600">your ~150</text>
<text x="${C}" y="44" text-anchor="middle" font-size="14" fill="#6A7482" font-weight="600">friends of friends</text>
<g>${edgesOut}${edgesIn}</g>
<path id="wn-sweep" d="M320 320 L620 320 A300 300 0 0 0 579.8 170 Z" fill="url(#wn-sw)" opacity="0"/>
<g id="wn-out">${outer.map(o => `<circle cx="${o.x}" cy="${o.y}" r="4.5" fill="${B3}" opacity=".3"/>`).join('')}</g>
<g id="wn-in">${inner.map(n => `<circle cx="${n.x}" cy="${n.y}" r="5.5" fill="${B3}"/>`).join('')}</g>
<g id="wn-pk"></g>
<path id="wn-hl" fill="none" stroke="${G}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
<g id="wn-t">${T.map(t => `<g><circle cx="${t.x}" cy="${t.y}" r="26" fill="none" stroke="${G}" stroke-width="3" opacity="0"/><circle cx="${t.x}" cy="${t.y}" r="24" fill="${t.fill}"/><text x="${t.x}" y="${t.y + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="${t.col}">${t.id}</text><g opacity="0"><rect x="${t.x - 96}" y="${t.y + 32}" width="192" height="30" rx="15" fill="#fff" stroke="rgba(11,24,40,.09)"/><text x="${t.x}" y="${t.y + 52}" text-anchor="middle" font-size="13" fill="#3D4A5C"><tspan font-weight="700" fill="${INK}">${t.name}</tspan> · ${t.note}</text></g></g>`).join('')}</g>
<circle id="wn-ping" cx="${C}" cy="${C}" r="34" fill="${BD}" opacity="0"/>
<circle cx="${C}" cy="${C}" r="34" fill="${BD}"/>
<text x="${C}" y="${C + 6}" text-anchor="middle" font-size="17" fill="#fff" font-weight="700">You</text>
<g id="wn-q" opacity="0"><rect x="${C - 128}" y="${C - 104}" width="256" height="42" rx="21" fill="${BD}"/><path d="M${C - 8} ${C - 63} l8 10 l8 -10z" fill="${BD}"/><text id="wn-qt" x="${C}" y="${C - 77}" text-anchor="middle" font-size="15" font-weight="600" fill="#fff"></text></g>
<g id="wn-b" opacity="0"><rect x="${C - 112}" y="${C + 50}" width="224" height="38" rx="19" fill="${G}"/><text id="wn-bt" x="${C}" y="${C + 74}" text-anchor="middle" font-size="14" font-weight="700" fill="${INK}"></text></g>
</svg>`;
      const $ = id => this.querySelector('#' + id);
      this.el = { sweep: $('wn-sweep'), pk: $('wn-pk'), hl: $('wn-hl'), ping: $('wn-ping'), q: $('wn-q'), qt: $('wn-qt'), b: $('wn-b'), bt: $('wn-bt'),
        inD: [...$('wn-in').children], outD: [...$('wn-out').children], tg: [...$('wn-t').children] };
      this.pkts = inner.map(() => { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', '3.5'); c.setAttribute('fill', B); c.setAttribute('opacity', '0'); this.el.pk.appendChild(c); return c; });
      this.big = [0, 1].map(() => { const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('r', '6'); c.setAttribute('fill', G); c.setAttribute('opacity', '0'); this.el.pk.appendChild(c); return c; });
      this.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.visible = false; this.start = performance.now();
      this.io = new IntersectionObserver(es => es.forEach(e => { this.visible = e.isIntersecting; if (this.visible) this.tick(); }), { threshold: .15 });
      this.io.observe(this);
      if (this.reduce) this.draw(6.5, 0);
    }
    disconnectedCallback() { this.io && this.io.disconnect(); cancelAnimationFrame(this.raf); this._init = false; }
    tick = () => {
      if (!this.visible || this.reduce) return;
      const s = (performance.now() - this.start) / 1000;
      this.draw(s % LOOP, Math.floor(s / LOOP) % T.length);
      this.raf = requestAnimationFrame(this.tick);
    };
    draw(t, ti) {
      const E = this.el, tgt = T[ti], out = t > 8.2 ? 1 - ease((t - 8.2) / .7) : 1;
      if (E.qt.textContent !== tgt.q) { E.qt.textContent = tgt.q; E.bt.textContent = `Found ${tgt.name} · 2 hops away`; }
      E.q.setAttribute('opacity', (ease((t - .2) / .4) * out).toFixed(3));
      const pg = ((t % 1.6) / 1.6); E.ping.setAttribute('r', 34 + pg * 40); E.ping.setAttribute('opacity', ((1 - pg) * .35 * (t < 3.4 ? 1 : .4)).toFixed(3));
      // sweep 1.2 → 3.2
      const sk = (t - 1.2) / 2, sa = sk * 360;
      E.sweep.setAttribute('opacity', (sk > 0 && sk < 1.05 ? 1 : 0));
      E.sweep.setAttribute('transform', `rotate(${sa} ${C} ${C})`);
      inner.forEach((n, i) => {
        const hit = 1.2 + (n.a / (Math.PI * 2)) * 2, k = clamp((t - hit) / .35);
        const lit = k * out, isVia = n === tgt.via && t > 3.3;
        E.inD[i].setAttribute('fill', isVia ? G : k > 0 ? B : B3);
        E.inD[i].setAttribute('r', (5.5 + (isVia ? 2.5 : k * 1.5 * (1 - clamp((t - hit - .6) / .8)))).toFixed(2));
        E.inD[i].setAttribute('opacity', (t > 8.2 ? .5 + .5 * out : 1).toFixed(3));
        const pk = clamp((t - (hit - .45)) / .45), p = this.pkts[i];
        if (pk > 0 && pk < 1) { p.setAttribute('cx', C + (n.x - C) * pk); p.setAttribute('cy', C + (n.y - C) * pk); p.setAttribute('opacity', .9); } else p.setAttribute('opacity', 0);
        void lit;
      });
      outer.forEach((o, i) => { const k = clamp((t - o.t) / .4); E.outD[i].setAttribute('opacity', ((.3 + .55 * k * (0.6 + .4 * Math.sin(t * 6 + i))) * out).toFixed(3)); E.outD[i].setAttribute('fill', k > 0 ? B : B3); });
      // big packet: You → via (3.3–4.0) → target (4.0–4.8)
      const v = tgt.via, [p1, p2] = this.big;
      const k1 = clamp((t - 3.3) / .7), k2 = clamp((t - 4.0) / .8);
      if (k1 > 0 && k1 < 1) { p1.setAttribute('cx', C + (v.x - C) * ease(k1)); p1.setAttribute('cy', C + (v.y - C) * ease(k1)); p1.setAttribute('opacity', 1); } else p1.setAttribute('opacity', 0);
      if (k2 > 0 && k2 < 1) { p2.setAttribute('cx', v.x + (tgt.x - v.x) * ease(k2)); p2.setAttribute('cy', v.y + (tgt.y - v.y) * ease(k2)); p2.setAttribute('opacity', 1); } else p2.setAttribute('opacity', 0);
      E.hl.setAttribute('d', `M${C} ${C} L${v.x} ${v.y} L${tgt.x} ${tgt.y}`);
      E.hl.setAttribute('stroke-dashoffset', (1 - ease((t - 4.8) / .7)).toFixed(3));
      E.hl.setAttribute('opacity', out.toFixed(3));
      T.forEach((tt, i) => {
        const g = E.tg[i].children, on = i === ti, k = on ? ease((t - 4.8) / .5) * out : 0;
        const rp = on && t > 4.8 ? ((t - 4.8) % 1.4) / 1.4 : 0;
        g[0].setAttribute('r', 26 + rp * 26); g[0].setAttribute('opacity', (on && t > 4.8 ? (1 - rp) * .8 * out : 0).toFixed(3));
        g[1].setAttribute('fill', k > .5 ? G : tt.fill); g[1].setAttribute('r', (24 + k * 4).toFixed(2));
        g[2].setAttribute('fill', k > .5 ? INK : tt.col);
        g[3].setAttribute('opacity', (on ? k : .0).toFixed(3));
        E.tg[i].setAttribute('opacity', on ? 1 : .55);
      });
      E.b.setAttribute('opacity', (ease((t - 5.5) / .5) * out).toFixed(3));
    }
  }
  customElements.define('wi-network', WiNetwork);
})();
