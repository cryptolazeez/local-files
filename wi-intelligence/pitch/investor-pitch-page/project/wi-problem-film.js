(() => {
if (customElements.get('wi-problem-film')) return;
const DUR = 15;
const Q = 'which health plan is best for my family?';
const CAPS = [[0,3.2,'11:48 PM.','One real question.'],[3.2,6.2,'Google it.','Ads, lists, forums.'],[6.2,9.2,'Ask an AI.','Sounds sure. Is it right?'],[9.2,12,'Ask another one.','Different answer.'],[12,14,'Still no answer','you can trust.']];
const cl = (x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const ez = x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;};
const seg = (t,a,b)=>ez((t-a)/(b-a));
const win = (t,a,b,f=.35)=>cl((t-a)/f)*cl((b-t)/f);
class F extends HTMLElement {
  connectedCallback(){
    if (this._r) return; this._r = true;
    const s = this.attachShadow({mode:'open'});
    const res = [['Sponsored','Top 10 Family Plans of 2026','#2778E1'],['Sponsored','Compare 40+ plans in 60 seconds','#2778E1'],['Forum','Anyone else confused by this?','#6A7482'],['Blog','The ONLY plan you need (not ad)','#6A7482'],['Sponsored','Best rates — apply today','#2778E1'],['Forum','Depends on your situation tbh','#6A7482']].map(r=>`<div class="rs"><em style="color:${r[2]}">${r[0]}</em><b>${r[1]}</b><i></i><i style="width:70%"></i></div>`).join('');
    s.innerHTML = `<style>
:host{display:block;text-align:left;container-type:inline-size;font-family:"Bricolage Grotesque",ui-sans-serif,system-ui,sans-serif}
.st{position:relative;width:100%;aspect-ratio:16/9;min-height:440px;border-radius:32px;overflow:hidden;background:radial-gradient(120% 90% at 50% 60%,#16304f 0%,#0B1828 60%,#07111d 100%);color:#fff;box-shadow:0 40px 80px -40px rgba(11,24,40,.6)}
.clock{position:absolute;left:5%;top:9%;font-weight:800;letter-spacing:-.03em;font-size:max(34px,5.4cqi);line-height:1;font-variant-numeric:tabular-nums;color:#CCDEF5}
.clock small{display:block;font-size:max(13px,1.3cqi);letter-spacing:.06em;font-weight:600;text-transform:uppercase;color:rgba(204,222,245,.6);margin-bottom:6px}
.tabs{position:absolute;left:5%;bottom:10%;display:grid;gap:8px;width:22%}
.tb{display:flex;align-items:center;gap:8px;background:rgba(204,222,245,.1);border:1px solid rgba(204,222,245,.18);border-radius:10px;padding:7px 10px;font-size:max(11px,1.05cqi);font-weight:600;color:#CCDEF5;opacity:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tb s{flex:none;width:8px;height:8px;border-radius:50%;text-decoration:none}
.glow{position:absolute;left:50%;top:50%;width:52%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;background:radial-gradient(circle,rgba(39,120,225,.35),transparent 65%);pointer-events:none}
.ph{position:absolute;left:50%;top:50%;height:86%;aspect-ratio:9/19;translate:-50% -50%;border-radius:clamp(22px,3.4cqi,40px);background:#0B1828;padding:clamp(6px,.7cqi,10px);box-shadow:0 0 0 2px #2a3d55,0 30px 60px -20px rgba(0,0,0,.7)}
.scr{position:relative;width:100%;height:100%;border-radius:clamp(17px,2.8cqi,32px);overflow:hidden;background:#F6F4EF;color:#0B1828;font-size:max(10px,1cqi)}
.isl{position:absolute;left:50%;top:1.6%;width:30%;height:3.6%;translate:-50% 0;border-radius:99px;background:#0B1828;z-index:9}
.sc{position:absolute;inset:0;padding:14% 6% 6%;display:flex;flex-direction:column;gap:5%;opacity:0}
.ttl{font-weight:800;font-size:max(14px,1.7cqi);letter-spacing:-.02em}
.sb{min-height:max(28px,3cqi);border-radius:99px;background:#fff;box-shadow:inset 0 0 0 1px rgba(11,24,40,.12);display:flex;align-items:center;padding:4px 7%;font-size:max(10px,1cqi);line-height:1.3}
.cur{display:inline-block;width:2px;height:1.1em;background:#2778E1;margin-left:1px;vertical-align:middle;animation:bl 1s steps(2) infinite}
@keyframes bl{50%{opacity:0}}
.cnt{font-size:max(9px,.85cqi);color:#6A7482}
.rl{display:grid;gap:10px;will-change:transform}
.rs{background:#fff;border-radius:12px;padding:8px 10px;display:grid;gap:4px;box-shadow:0 2px 6px -3px rgba(11,24,40,.15)}
.rs em{font-style:normal;font-weight:700;font-size:max(8px,.75cqi);text-transform:uppercase;letter-spacing:.04em}
.rs b{font-size:max(10px,1cqi);line-height:1.25}
.rs i{display:block;height:5px;border-radius:3px;background:#EDEAE2}
.me{align-self:flex-end;max-width:82%;background:#195CB3;color:#fff;border-radius:16px 16px 4px 16px;padding:8px 11px;line-height:1.3}
.ai{align-self:flex-start;max-width:88%;background:#fff;border-radius:16px 16px 16px 4px;padding:8px 11px;line-height:1.35;box-shadow:0 2px 6px -3px rgba(11,24,40,.15)}
.ai small{display:block;font-weight:700;font-size:max(8px,.75cqi);color:#6A7482;margin-bottom:3px;text-transform:uppercase;letter-spacing:.04em}
.dots{display:inline-flex;gap:4px}.dots span{width:6px;height:6px;border-radius:50%;background:#6A7482;animation:dt 1s infinite}.dots span:nth-child(2){animation-delay:.15s}.dots span:nth-child(3){animation-delay:.3s}
@keyframes dt{50%{opacity:.25}}
.hl{background:#DAF0D0;border-radius:3px;padding:0 2px}
.hr{background:#FDE2E0;border-radius:3px;padding:0 2px}
.stamp{align-self:center;margin-top:auto;font-weight:800;font-size:max(12px,1.2cqi);color:#C0392B;border:2px solid #C0392B;border-radius:8px;padding:4px 10px;rotate:-6deg;opacity:0}
.cap{position:absolute;right:5%;top:50%;translate:0 -50%;width:26%;text-align:left}
.cap b{display:block;font-size:max(22px,2.9cqi);line-height:1.08;font-weight:800;letter-spacing:-.025em;text-wrap:balance}
.cap span{display:block;margin-top:10px;font-family:'Caveat',cursive;font-weight:600;font-size:max(20px,2.3cqi);color:#7CD256}
.dim{position:absolute;inset:0;background:#07111d;opacity:0;pointer-events:none;z-index:6}
.end{position:absolute;inset:0;display:grid;place-items:center;text-align:center;z-index:7;opacity:0;pointer-events:none;padding:0 8%}
.end b{font-size:max(30px,5.2cqi);font-weight:800;letter-spacing:-.03em;line-height:1.05}
.end b em{font-style:normal;color:#7CD256}
.bar{position:absolute;left:0;bottom:0;height:4px;background:#7CD256;width:0;z-index:9}
.ov{position:absolute;inset:0;z-index:10;display:grid;place-items:center;background:rgba(7,17,29,.45);border:0;cursor:pointer;padding:0;font:inherit;color:#fff;transition:opacity .3s}
.ov span{display:flex;align-items:center;gap:14px;background:#195CB3;padding:14px 26px 14px 14px;border-radius:99px;font-weight:700;font-size:17px;box-shadow:0 20px 40px -16px rgba(0,0,0,.6);transition:transform .2s}
.ov:hover span{transform:scale(1.04)}
.ov i{width:40px;height:40px;border-radius:50%;background:#7CD256;display:grid;place-items:center}
.ov i:after{content:"";margin-left:4px;border-left:13px solid #0B1828;border-top:8px solid transparent;border-bottom:8px solid transparent}
.ov.hide{opacity:0;pointer-events:none}
@container (max-width:640px){.st{aspect-ratio:auto;height:640px}.clock small,.tabs{display:none}.clock{left:6%;top:5%;font-size:30px}.ph{top:47%;height:66%}.glow{width:90%}.cap{left:6%;right:6%;top:auto;bottom:4%;translate:none;width:auto;text-align:center}.cap b{font-size:22px}.cap span{font-size:20px;margin-top:4px}.scr{font-size:11px}}
</style>
<div class="st">
  <div class="clock"><small>Tuesday night</small><span class="tm">11:48</span> PM</div>
  <div class="tabs"><div class="tb"><s style="background:#2778E1"></s>Google — 1.2B results</div><div class="tb"><s style="background:#7CD256"></s>AI chat — "it depends"</div><div class="tb"><s style="background:#CCDEF5"></s>Another AI — "Plan B"</div><div class="tb"><s style="background:#EDEAE2"></s>Forum — 214 replies</div></div>
  <div class="glow"></div>
  <div class="ph"><div class="scr"><div class="isl"></div>
    <div class="sc s0"><div class="ttl">Search</div><div class="sb"><span class="ty"></span><span class="cur"></span></div></div>
    <div class="sc s1"><div class="sb">${Q}</div><div class="cnt">About 1,240,000,000 results</div><div class="rl">${res}</div></div>
    <div class="sc s2"><div class="ttl">AI chat</div><div class="me">${Q}</div><div class="ai a1"><small>AI</small><span class="dots"><span></span><span></span><span></span></span></div><div class="ai a2"><small>AI</small>Great question! It <span class="hl">depends on your needs</span>. Plan A is often a solid choice for most families.</div></div>
    <div class="sc s3"><div class="ttl">Another AI</div><div class="me">${Q}</div><div class="ai"><small>AI</small>For families, <span class="hr">Plan B is usually better</span> than Plan A. Always consult an expert.</div><div class="stamp">Which one is right?</div></div>
  </div></div>
  <div class="cap"><b></b><span></span></div>
  <div class="dim"></div>
  <div class="end"><b>Plenty of answers.<br><em>No one you trust.</em></b></div>
  <div class="bar"></div>
  <button class="ov" aria-label="Play the 15-second story"><span><i></i><em style="font-style:normal">Watch the 15-second story</em></span></button>
</div>`;
    const q = x=>s.querySelector(x);
    this.$ = {sc:[0,1,2,3].map(i=>q('.s'+i)),ty:q('.ty'),rl:q('.rl'),a1:q('.a1'),a2:q('.a2'),stamp:q('.stamp'),tabs:[...s.querySelectorAll('.tb')],capB:q('.cap b'),capS:q('.cap span'),cap:q('.cap'),dim:q('.dim'),end:q('.end'),bar:q('.bar'),ov:q('.ov'),ovT:q('.ov em'),tm:q('.tm'),glow:q('.glow')};
    this.draw(0); this.$.ov.classList.add('hide');
    this.$.ov.addEventListener('click',()=>this.play());
    this._io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) this.play(); else cancelAnimationFrame(this._raf); }),{threshold:.35});
    this._io.observe(this);
  }
  disconnectedCallback(){cancelAnimationFrame(this._raf); this._io&&this._io.disconnect();}
  play(){
    this.$.ov.classList.add('hide'); cancelAnimationFrame(this._raf);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now();
    const step = now=>{const t=reduce?DUR:(now-t0)/1000; this.draw(Math.min(t,DUR)); if(reduce){this.$.ovT.textContent='Replay';this.$.ov.classList.remove('hide');return;} if(t<DUR+1.2) this._raf=requestAnimationFrame(step); else this.play();};
    this._raf = requestAnimationFrame(step);
  }
  draw(t){
    const $ = this.$;
    const W=[[-1,3.3],[3.1,6.3],[6.1,9.3],[9.1,14.2]];
    $.sc.forEach((el,i)=>{el.style.opacity = t===0&&i===0 ? 1 : win(t,W[i][0],W[i][1],.3); el.style.transform=`translateX(${(1-cl((t-W[i][0])/.3))*16}px)`;});
    $.ty.textContent = Q.slice(0, Math.round(cl((t-.6)/2)*Q.length));
    $.rl.style.transform = `translateY(${-seg(t,3.6,6)*55}%)`;
    $.rl.style.filter = `blur(${t>4&&t<5.8?1.2:0}px)`;
    $.a1.style.display = t<7.4 ? '' : 'none'; $.a2.style.display = t>=7.4 ? '' : 'none';
    $.a2.style.opacity = cl((t-7.4)/.4);
    $.stamp.style.opacity = cl((t-10.6)/.3); $.stamp.style.transform = `scale(${1.4-.4*cl((t-10.6)/.3)})`;
    const tt=[5.2,8.4,11.2,12.4];
    $.tabs.forEach((el,i)=>{const p=cl((t-tt[i])/.4); el.style.opacity=p*(1-seg(t,13.8,14.2)*.6); el.style.transform=`translateY(${(1-p)*12}px)`;});
    $.tm.textContent = t<7 ? '11:48' : t<11 ? '11:52' : '11:58';
    $.glow.style.opacity = 1 - seg(t,13.4,14.2)*.8;
    const cp = CAPS.find(c=>t>=c[0]&&t<c[1]) || CAPS[CAPS.length-1];
    if ($.capB.textContent!==cp[2]) { $.capB.textContent=cp[2]; $.capS.textContent=cp[3]; }
    $.cap.style.opacity = t===0 ? 1 : t>=14 ? 0 : cl((t-cp[0])/.35)*cl((cp[1]-t)/.35);
    $.dim.style.opacity = seg(t,13.8,14.3)*.85;
    $.end.style.opacity = seg(t,14.1,14.6);
    $.bar.style.width = (t/DUR*100)+'%';
  }
}
customElements.define('wi-problem-film', F);
})();
