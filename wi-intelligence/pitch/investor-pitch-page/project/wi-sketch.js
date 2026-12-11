// <wi-sketch kind="phone-chat"> — hand-drawn ink line art (original), brand accents
(() => {
if (customElements.get('wi-sketch')) return;
const I = '#0B1828', G = '#7CD256', B = '#2778E1';
const st = (w = 4) => `fill="none" stroke="${I}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const K = {
  'phone-chat': [120,120,`<g transform="rotate(-16 60 62)"><rect x="36" y="18" width="50" height="88" rx="9" fill="#fff" ${st()}/><rect x="42" y="26" width="38" height="68" rx="4" fill="#3D4A5C" ${st(3)}/><circle cx="61" cy="100" r="2" fill="${I}"/></g>
    <path d="M10 56 c0 -11 11 -18 24 -18 s24 7 24 18 s-11 18 -24 18 c-3 0 -6 0 -9 -1 l-9 7 l2 -9 c-5 -3 -8 -9 -8 -15z" fill="#fff" ${st()}/><circle cx="24" cy="57" r="2.2" fill="${I}"/><circle cx="34" cy="57" r="2.2" fill="${I}"/><circle cx="44" cy="57" r="2.2" fill="${I}"/>
    <path d="M64 70 c0 -11 11 -18 24 -18 s24 7 24 18 s-11 18 -24 18 c-3 0 -6 0 -9 -1 l-7 8 l0 -10 c-5 -3 -8 -9 -8 -15z" fill="#fff" ${st()}/><circle cx="81" cy="66" r="2.2" fill="${I}"/><circle cx="95" cy="66" r="2.2" fill="${I}"/><path d="M79 74 q9 8 18 0" ${st(3.4)}/>
    <path d="M96 14 l6 -7 M100 24 l9 -2 M98 32 l8 3 M14 92 l-8 2 M18 100 l-6 6 M26 104 l-1 8" ${st(3)}/>`],
  laptop: [140,100,`<path d="M30 12 h80 q5 0 5 5 v52 h-90 v-52 q0 -5 5 -5z" fill="#fff" ${st()}/><path d="M34 20 h72 v44 h-72z" ${st(2.6)}/><circle cx="70" cy="16" r="1.6" fill="${I}"/>
    <path d="M25 69 l-14 18 q-2 5 4 5 h110 q6 0 4 -5 l-14 -18z" fill="#fff" ${st()}/><path d="M28 74 h84 M24 79 h92 M20 84 h100" ${st(1.8)}/><path d="M58 88 h24" ${st(2.4)}/>`],
  heart: [110,110,`<path d="M55 96 C 20 72, 8 52, 12 34 C 16 16, 40 10, 55 30 C 68 10, 94 14, 98 34 C 102 54, 88 72, 55 96z" fill="${G}" ${st(5)}/><path d="M26 34 q2 -8 9 -11 M24 44 q0 -3 1 -5 M82 34 q-3 8 -8 14 M86 40 q-2 6 -5 9" ${st(3.4)}/>`],
  thinker: [150,130,`<path d="M52 16 c0 -10 10 -14 17 -10 c8 4 7 14 0 18 c-5 3 -6 6 -6 12" ${st(4)}/><circle cx="63" cy="46" r="3" ${st(3)}/>
    <path d="M96 30 c0 -10 20 -12 22 2 c2 10 -2 18 -6 22 c-3 3 -10 3 -14 -2 c-4 -5 -3 -14 -2 -22z" fill="#fff" ${st()}/><path d="M98 32 q8 -10 20 -2" ${st(4)}/><path d="M104 42 q3 -2 5 0 M112 42 q2 -2 4 0 M107 50 q3 -2 6 0" ${st(2.4)}/>
    <path d="M80 110 c-6 -24 4 -44 22 -48 c16 -3 26 10 26 28 v20" fill="#fff" ${st()}/><path d="M104 62 c2 10 -4 18 -10 20 c-6 2 -10 -2 -8 -8" ${st(3.4)}/>
    <path d="M40 72 h56 l-10 38 h-56z" fill="#fff" ${st()}/><circle cx="64" cy="90" r="4" fill="${B}"/><path d="M6 112 h138" ${st(3.4)}/><path d="M128 96 h14 v16 h-14z M142 100 q6 0 6 5 q0 5 -6 5" fill="#fff" ${st(3)}/>`],
  magnifier: [120,120,`<circle cx="70" cy="46" r="32" fill="#fff" ${st(4.4)}/><circle cx="70" cy="46" r="24" ${st(3)}/><path d="M62 30 v12 M70 28 v8" ${st(3)}/>
    <path d="M48 70 l-30 32 q-6 7 1 13 q7 5 13 -1 l30 -32" fill="#fff" ${st(4.4)}/><path d="M24 98 l8 8 M30 91 l8 8 M36 85 l8 8 M42 78 l8 8" ${st(2.6)}/>`],
  'phone-typing': [140,120,`<rect x="16" y="20" width="52" height="92" rx="10" fill="#fff" ${st()}/><rect x="22" y="26" width="40" height="80" rx="6" ${st(2.6)}/><path d="M34 26 v4 h16 v-4" ${st(2.6)}/>
    <path d="M30 50 h10 M30 58 h24 M30 66 h10 M44 66 h12 M30 74 h24 M30 82 h10 M44 82 h12" ${st(2.6)}/>
    <path d="M78 36 c0 -14 12 -22 26 -22 s26 8 26 22 s-12 22 -26 22 c-5 0 -9 -1 -13 -3 l-14 8 l6 -12 c-3 -4 -5 -9 -5 -15z" fill="#fff" ${st()}/><circle class="d1" cx="93" cy="36" r="4.5" fill="${B}"/><circle class="d2" cx="105" cy="36" r="4.5" fill="${B}"/><circle class="d3" cx="117" cy="36" r="4.5" fill="${B}"/>`],
  'find-person': [180,100,`${[18,52,120].map(x=>`<g ${st(3.4)}><circle cx="${x}" cy="30" r="9" fill="#fff"/><path d="M${x-7} 42 h14 l8 14 l-6 3 l-5 -8 v28 h-5 l-2 -16 l-2 16 h-5 v-28 l-5 8 l-6 -3z" fill="#fff"/></g>`).join('')}
    <g ${st(3.4)}><circle cx="86" cy="30" r="9" fill="${G}"/><path d="M79 42 h14 l8 14 l-6 3 l-5 -8 v28 h-5 l-2 -16 l-2 16 h-5 v-28 l-5 8 l-6 -3z" fill="${G}"/></g>
    <circle cx="86" cy="44" r="26" ${st(4)}/><path d="M104 62 l14 16" ${st(6)}/><path d="M116 76 l14 14 q4 4 12 -2 l30 -12" fill="#fff" ${st(3.6)}/><path d="M104 12 l-2 -8 M112 14 l6 -6 M116 22 l8 -2" ${st(3)}/>`],
  plane: [160,110,`<path class="trail" d="M4 96 C 24 104, 36 100, 44 90 C 50 82, 42 76, 38 82 C 34 90, 48 94, 56 86 C 70 72, 84 62, 100 52" ${st(2.8)} stroke-dasharray="4 7"/>
    <g class="fly"><path d="M92 40 L154 12 L128 76 L112 58z" fill="#fff" ${st(3.6)}/><path d="M154 12 L112 58 L108 78 L120 64" fill="#fff" ${st(3.6)}/></g>`]
};
const css = `wi-sketch{display:block;pointer-events:none}wi-sketch svg{width:100%;height:100%;overflow:visible;display:block}
@keyframes wsk-in{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes wsk-bob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-6px) rotate(-2deg)}}
@keyframes wsk-dot{0%,60%,100%{opacity:.25}30%{opacity:1}}
@keyframes wsk-fly{0%,100%{transform:translate(0,0)}50%{transform:translate(5px,-5px)}}
@keyframes wsk-dash{to{stroke-dashoffset:-44}}
wi-sketch .b{animation:wsk-bob 5.5s ease-in-out infinite;transform-origin:50% 60%;transform-box:fill-box}
wi-sketch .d1,wi-sketch .d2,wi-sketch .d3{animation:wsk-dot 1.4s infinite}wi-sketch .d2{animation-delay:.2s}wi-sketch .d3{animation-delay:.4s}
wi-sketch .fly{animation:wsk-fly 3s ease-in-out infinite}wi-sketch .trail{animation:wsk-dash 2.4s linear infinite}
@media (prefers-reduced-motion:reduce){wi-sketch *{animation:none!important}}`;
const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
class WiSketch extends HTMLElement {
  connectedCallback(){ const k = K[this.getAttribute('kind')] || K.heart; const d = this.getAttribute('delay') || '0s';
    this.innerHTML = `<svg viewBox="0 0 ${k[0]} ${k[1]}" aria-hidden="true"><g class="b" style="animation-delay:${d}">${k[2]}</g></svg>`; }
}
customElements.define('wi-sketch', WiSketch);
})();
