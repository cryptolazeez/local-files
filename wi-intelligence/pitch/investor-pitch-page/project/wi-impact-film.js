(() => {
if (customElements.get('wi-impact-film')) return;
const DUR = 15;
const Q = 'which health plan is best for my family?';
const CAPS = [[0,2.8,'Ask Wi.','right inside your chats'],[2.8,6.2,'Wi checks your circle.','who has been here before?'],[6.2,9.6,'Someone who lived it.','not a guess'],[9.6,13.2,'Answered in minutes.','by a person you can trust']];
const NODES = [[17,46,'RK','Ravi','#CCDEF5','#134586'],[10,68,'SA','Sara','#EDEAE2','#3D4A5C'],[26,84,'JM','Jonas','#CCDEF5','#134586'],[84,18,'PS','Priya','#DAF0D0','#3B7920'],[89,42,'AK','Aisha','#EDEAE2','#3D4A5C'],[69,12,'DO','Daniel','#CCDEF5','#134586']];
const cl = (x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const ez = x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;};
const seg = (t,a,b)=>ez((t-a)/(b-a));
const pop = (t,a)=>{const p=cl((t-a)/.35);return p===0?0:1+Math.sin(p*Math.PI)*.12*(1-p)+(p<1?-(1-p)*.3:0);};
class F extends HTMLElement {
  connectedCallback(){
    if (this._r) return; this._r = true;
    const s = this.attachShadow({mode:'open'});
    const nodes = NODES.map((n,i)=>`<div class="nd nd${i}" style="left:${n[0]}%;top:${n[1]}%"><span class="av" style="background:${n[4]};color:${n[5]}">${n[2]}</span><em>${n[3]}</em></div>`).join('');
    const lines = NODES.map(n=>`<line x1="50" y1="50" x2="${n[0]}" y2="${n[1]}"></line>`).join('');
    s.innerHTML = `<style>
:host{display:block;text-align:left;container-type:inline-size;font-family:"Bricolage Grotesque",ui-sans-serif,system-ui,sans-serif}
.st{position:relative;width:100%;aspect-ratio:16/9;min-height:440px;border-radius:32px;overflow:hidden;background:radial-gradient(110% 90% at 50% 55%,#2778E1 0%,#195CB3 55%,#134586 100%);color:#fff;box-shadow:0 40px 80px -40px rgba(19,69,134,.7)}
svg.ln{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
svg.ln line{stroke:rgba(255,255,255,.28);stroke-width:.25;stroke-dasharray:1 1.2;vector-effect:non-scaling-stroke}
svg.ln line.win{stroke:#7CD256;stroke-width:3;stroke-dasharray:none}
.nd{position:absolute;translate:-50% -50%;display:grid;justify-items:center;gap:6px;opacity:0}
.nd .av{width:max(40px,4.4cqi);aspect-ratio:1;border-radius:32%;display:grid;place-items:center;font-weight:700;font-size:max(13px,1.3cqi);border:3px solid #fff;box-shadow:0 10px 20px -10px rgba(0,0,0,.4)}
.nd em{font-style:normal;font-weight:700;font-size:max(12px,1.1cqi);background:rgba(11,24,40,.35);padding:2px 8px;border-radius:99px;white-space:nowrap}
.nd.on .av{border-color:#7CD256;box-shadow:0 0 0 6px rgba(124,210,86,.35),0 10px 20px -10px rgba(0,0,0,.4)}
.nd.on em{background:#7CD256;color:#0B1828}
.nd.off{filter:grayscale(1) opacity(.45)}
.ring{position:absolute;left:50%;top:50%;width:30%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;border:2px solid rgba(124,210,86,.7);opacity:0;pointer-events:none}
.ph{position:absolute;left:50%;top:50%;height:86%;aspect-ratio:9/19;translate:-50% -50%;border-radius:clamp(22px,3.4cqi,40px);background:#0B1828;padding:clamp(6px,.7cqi,10px);box-shadow:0 0 0 2px #0f2f5c,0 30px 60px -20px rgba(0,0,0,.6);z-index:2}
.scr{position:relative;width:100%;height:100%;border-radius:clamp(17px,2.8cqi,32px);overflow:hidden;background:#F6F4EF;color:#0B1828;font-size:max(10px,1cqi);display:flex;flex-direction:column}
.isl{position:absolute;left:50%;top:1.6%;width:30%;height:3.6%;translate:-50% 0;border-radius:99px;background:#0B1828;z-index:9}
.hd{padding:14% 6% 4%;display:flex;align-items:center;gap:8px;border-bottom:1px solid rgba(11,24,40,.08);background:#fff}
.wl{flex:none;width:max(28px,2.8cqi);height:max(28px,2.8cqi);border-radius:50%;object-fit:cover;display:block;box-shadow:0 0 0 2px #fff,0 4px 10px -4px rgba(11,24,40,.35)}
.hd b{display:block;font-size:max(12px,1.2cqi);line-height:1.2}.hd small{display:block;font-size:max(8px,.8cqi);color:#3B7920;font-weight:600}
.bd{flex:1;padding:5% 5%;display:flex;flex-direction:column;gap:8px;justify-content:flex-end;overflow:hidden}
.m{max-width:86%;padding:7px 10px;border-radius:14px;line-height:1.35;opacity:0;transform-origin:bottom}
.me{align-self:flex-end;background:#DAF0D0;border-radius:14px 14px 4px 14px}
.wi{align-self:flex-start;background:#fff;border-radius:14px 14px 14px 4px;box-shadow:0 2px 6px -3px rgba(11,24,40,.15)}
.wi small,.pr small{display:block;font-weight:700;font-size:max(8px,.75cqi);margin-bottom:2px}
.wi small{color:#195CB3}.pr small{color:#3B7920}
.pr{align-self:flex-start;background:#fff;border-radius:14px 14px 14px 4px;box-shadow:inset 0 0 0 2px #7CD256}
.dots{display:inline-flex;gap:4px}.dots span{width:6px;height:6px;border-radius:50%;background:#6A7482;animation:dt 1s infinite}.dots span:nth-child(2){animation-delay:.15s}.dots span:nth-child(3){animation-delay:.3s}
@keyframes dt{50%{opacity:.25}}
.in{margin:0 5% 6%;min-height:max(28px,3cqi);border-radius:99px;background:#fff;box-shadow:inset 0 0 0 1px rgba(11,24,40,.12);display:flex;align-items:center;padding:4px 7%;line-height:1.3}
.cur{display:inline-block;width:2px;height:1.1em;background:#2778E1;margin-left:1px;vertical-align:middle;animation:bl 1s steps(2) infinite}
@keyframes bl{50%{opacity:0}}
.chips{position:absolute;right:5%;bottom:10%;display:grid;gap:10px;z-index:3}
.cp{display:flex;align-items:center;gap:10px;background:#fff;color:#0B1828;border-radius:99px;padding:8px 16px 8px 8px;font-weight:700;font-size:max(13px,1.2cqi);box-shadow:0 14px 28px -14px rgba(0,0,0,.45);opacity:0}
.cp i{width:max(22px,2cqi);aspect-ratio:1;border-radius:50%;background:#7CD256;display:grid;place-items:center;font-style:normal;font-size:max(12px,1cqi)}
.cap{position:absolute;left:5%;top:9%;width:28%;text-align:left;z-index:3}
.cap b{display:block;font-size:max(22px,2.9cqi);line-height:1.08;font-weight:800;letter-spacing:-.025em;text-wrap:balance}
.cap span{display:block;margin-top:8px;font-family:'Caveat',cursive;font-weight:600;font-size:max(20px,2.3cqi);color:#7CD256}
.dim{position:absolute;inset:0;background:#134586;opacity:0;pointer-events:none;z-index:6}
.end{position:absolute;inset:0;display:grid;place-items:center;align-content:center;gap:14px;text-align:center;z-index:7;opacity:0;pointer-events:none;padding:0 8%}
.end b{font-size:max(30px,5.2cqi);font-weight:800;letter-spacing:-.03em;line-height:1.05}
.end b em{font-style:normal;color:#7CD256}
.end small{font-size:max(15px,1.5cqi);font-weight:600;color:#CCDEF5}
.bar{position:absolute;left:0;bottom:0;height:4px;background:#7CD256;width:0;z-index:9}
@container (max-width:640px){svg.ln{display:none}.nd0{left:10%!important;top:30%!important}.nd1{left:10%!important;top:50%!important}.nd2{left:10%!important;top:70%!important}.nd3{left:90%!important;top:30%!important}.nd4{left:90%!important;top:50%!important}.nd5{left:90%!important;top:70%!important}.st{aspect-ratio:auto;height:660px}.ph{top:50%;height:62%}.cap{left:6%;right:6%;top:4%;width:auto;text-align:center}.cap b{font-size:22px}.cap span{font-size:20px;margin-top:2px}.nd em{display:none}.nd .av{width:34px;font-size:12px}.chips{left:6%;right:6%;bottom:3%;grid-template-columns:repeat(3,auto);justify-content:center;gap:6px}.cp{font-size:11px;padding:6px 10px 6px 6px;gap:6px}.scr{font-size:11px}}
</style>
<div class="st">
  <svg class="ln" viewBox="0 0 100 100" preserveAspectRatio="none">${lines}</svg>
  <div class="ring"></div>
  ${nodes}
  <div class="ph"><div class="scr"><div class="isl"></div>
    <div class="hd"><img class="wl" src="assets/wi-logo-v2.webp" alt=""><div><small>your intelligence circle</small></div></div>
    <div class="bd">
      <div class="m me m0">${Q}</div>
      <div class="m wi m1"><small>Wi</small><span class="w1"><span class="dots"><span></span><span></span><span></span></span> checking your circle…</span></div>
      <div class="m wi m2"><small>Wi</small>Priya switched family plans in March. She's happy to help.</div>
      <div class="m pr m3"><small>Priya</small>We went with Plan B. Check the dental waiting period first, that one caught us.</div>
      <div class="m me m4">Thank you!! Going with B 🙏</div>
    </div>
    <div class="in"><span class="ty"></span><span class="cur"></span></div>
  </div></div>
  <div class="chips"><div class="cp"><i>✓</i>Been there</div><div class="cp"><i>✓</i>Known through Sara</div><div class="cp"><i>✓</i>Can ask again</div></div>
  <div class="cap"><b></b><span></span></div>
  <div class="dim"></div>
  <div class="end"><b>Answered by someone<br><em>who's been there.</em></b><small>11:52 PM · 4 minutes after asking</small></div>
  <div class="bar"></div>
</div>`;
    const q = x=>s.querySelector(x), qa = x=>[...s.querySelectorAll(x)];
    this.$ = {m:[0,1,2,3,4].map(i=>q('.m'+i)),ty:q('.ty'),nd:qa('.nd'),ln:qa('svg.ln line'),ring:q('.ring'),cp:qa('.cp'),capB:q('.cap b'),capS:q('.cap span'),cap:q('.cap'),dim:q('.dim'),end:q('.end'),bar:q('.bar')};
    this.draw(0);
    this._io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting) this.play(); else cancelAnimationFrame(this._raf); }),{threshold:.35});
    this._io.observe(this);
  }
  disconnectedCallback(){cancelAnimationFrame(this._raf); this._io&&this._io.disconnect();}
  play(){
    cancelAnimationFrame(this._raf);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { this.draw(12.5); return; }
    const t0 = performance.now();
    const step = now=>{const t=(now-t0)/1000; this.draw(Math.min(t,DUR)); if(t<DUR+1.2) this._raf=requestAnimationFrame(step); else this.play();};
    this._raf = requestAnimationFrame(step);
  }
  draw(t){
    const $ = this.$;
    const typed = t<.4?0: t<2? Math.round((t-.4)/1.6*Q.length) : t<2.3? Q.length : 0;
    $.ty.textContent = Q.slice(0,typed);
    const show=[2.3,2.8,6.3,7.4,11.6];
    $.m.forEach((el,i)=>{const p=cl((t-show[i])/.3); el.style.opacity=p; el.style.transform=`scale(${.85+.15*ez(p)})`; el.style.display = (i===1 && t>=6.3) ? 'none' : '';});
    // circle scan
    $.nd.forEach((el,i)=>{const a=3+i*.35, p=cl((t-a)/.35); el.style.opacity=p*(1-seg(t,13.4,13.9))*(i!==3?1-seg(t,9.2,9.7):1); el.style.transform=`scale(${.6+.4*ez(p)})`;
      el.classList.toggle('on', i===3 && t>=5.6); el.classList.toggle('off', i!==3 && t>=5.6);});
    $.ln.forEach((el,i)=>{el.style.opacity = cl((t-(3+i*.35))/.35)*(1-seg(t,13.4,13.9)); el.classList.toggle('win', i===3 && t>=5.6); if(i!==3) el.style.opacity *= (t>=5.6?.35:1)*(1-seg(t,9.2,9.7));});
    const rp=((t-3)%1.1)/1.1; $.ring.style.opacity = t>3&&t<5.6 ? (1-rp)*.9 : 0; $.ring.style.transform=`scale(${1+rp*1.6})`;
    const ct=[9.8,10.3,10.8];
    $.cp.forEach((el,i)=>{const p=cl((t-ct[i])/.35); el.style.opacity=p; el.style.transform=`translateX(${(1-ez(p))*24}px)`;});
    const cp = CAPS.find(c=>t>=c[0]&&t<c[1]) || CAPS[CAPS.length-1];
    if ($.capB.textContent!==cp[2]) { $.capB.textContent=cp[2]; $.capS.textContent=cp[3]; }
    $.cap.style.opacity = t===0 ? 1 : t>=13.2 ? 0 : cl((t-cp[0])/.35)*cl((cp[1]-t)/.35);
    $.dim.style.opacity = seg(t,13.3,13.9)*.9;
    $.end.style.opacity = seg(t,13.6,14.2);
    $.bar.style.width = (t/DUR*100)+'%';
  }
}
customElements.define('wi-impact-film', F);
})();
