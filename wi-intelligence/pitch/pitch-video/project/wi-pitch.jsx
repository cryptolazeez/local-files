/* Wi — investor pitch, 66s. One continuous composition, all sections mounted,
   everything keyed to authored time T and the cue table from OM_SCENES.
   Arc: pain (moment → what you do today → what it costs) → turn → Wi → how → why → end. */
const {CompositionStage, useComposition, Easing, animate, clamp} = window;

const NAVY = '#13314F', DEEP = '#0E2438', GREEN = '#8FC31F', BLUE = '#1A6BA8',
      OFF = '#F7F8F3', MUTE = '#9AA6B0', SLATE = '#3A4A5A', HAIR = '#E6E8E0';
const DISP = "'Bricolage Grotesque', system-ui, sans-serif";
const BODY = "'Hanken Grotesk', system-ui, sans-serif";

/* ---------- the only three motion helpers ---------- */
function enter(T, start, o) {
  o = o || {};
  const dur = o.dur == null ? 0.8 : o.dur, y = o.y == null ? 26 : o.y;
  const p = animate({from: 0, to: 1, start, end: start + dur, ease: Easing.easeOutCubic})(T);
  const q = o.out == null ? 1
    : animate({from: 1, to: 0, start: o.out, end: o.out + (o.outDur || 0.5), ease: Easing.easeInOutSine})(T);
  return {opacity: p * q, transform: `translateY(${(1 - p) * y}px)`};
}
function draw(T, start, end, ease) {
  return animate({from: 0, to: 1, start, end, ease: ease || Easing.easeInOutCubic})(T);
}
function pop(T, start, dur) {
  const p = animate({from: 0, to: 1, start, end: start + (dur || 0.62), ease: Easing.easeOutBack})(T);
  return {opacity: clamp(p * 1.9, 0, 1), transform: `scale(${0.82 + 0.18 * p})`};
}

/* ---------- scaffolding ---------- */
const FADE = 0.3;
function Layer({T, from, to, drift, children, style}) {
  const d = drift == null ? 0.05 : drift;
  const op = Math.min(draw(T, from - FADE, from, Easing.easeInOutSine),
                      1 - draw(T, to, to + FADE, Easing.easeInOutSine));
  const s = 1 + d * draw(T, from - FADE, to + FADE, Easing.linear);
  return (
    <div style={Object.assign({
      position: 'absolute', inset: 0, opacity: op, transform: `scale(${s})`,
      transformOrigin: '50% 52%', visibility: op < 0.004 ? 'hidden' : 'visible'
    }, style || {})}>{children}</div>
  );
}
const Eyebrow = ({children, color, style}) => (
  <div style={Object.assign({
    font: `600 24px/1 ${BODY}`, letterSpacing: '.22em', textTransform: 'uppercase',
    color: color || BLUE
  }, style || {})}>{children}</div>
);

/* ---------- 01 THE MOMENT (pain, made personal) ---------- */
function Moment({T, C}) {
  const a = C.Moment;
  const ghosts = [
    {t: 'which school for my daughter?', x: 700, y: 150, s: 62},
    {t: 'a plumber I can actually trust?', x: 60, y: 800, s: 70},
    {t: 'is this neighbourhood safe to rent in?', x: 830, y: 918, s: 54},
    {t: 'anyone have a contact at this company?', x: 900, y: 262, s: 48}
  ];
  const rise = draw(T, a, a + 6.6, Easing.linear);
  return (
    <Layer T={T} from={a} to={a + 6.4} drift={0.07}>
      {ghosts.map((g, i) => (
        <div key={i} style={{
          position: 'absolute', left: g.x, top: g.y, font: `500 ${g.s}px/1 ${DISP}`,
          color: 'rgba(255,255,255,.055)', whiteSpace: 'nowrap',
          transform: `translateY(${-34 * rise - i * 4}px)`,
          opacity: draw(T, a + 1.9 + i * 0.22, a + 3.1 + i * 0.22)
        }}>{g.t}</div>
      ))}
      <div style={{position: 'absolute', left: 150, top: 330, width: 1560}}>
        <div style={enter(T, a + 0.05, {y: 18})}>
          <Eyebrow color="rgba(255,255,255,.5)">Wi Intelligence</Eyebrow>
        </div>
        <div style={Object.assign({
          font: `500 62px/1.25 ${DISP}`, letterSpacing: '-0.022em',
          color: 'rgba(255,255,255,.5)', marginTop: 36
        }, enter(T, a + 0.2, {y: 26, dur: 0.9}))}>
          Your mother needs knee surgery.
        </div>
        <div style={Object.assign({
          font: `700 146px/1.02 ${DISP}`, letterSpacing: '-0.035em', color: '#fff', marginTop: 22
        }, enter(T, a + 1.5, {y: 44, dur: 1.05}))}>
          Who do you ask<span style={Object.assign({color: GREEN, display: 'inline-block'}, pop(T, a + 2.7, 0.8))}>?</span>
        </div>
        <div style={Object.assign({
          font: `500 40px/1.4 ${BODY}`, color: 'rgba(255,255,255,.62)', marginTop: 34, maxWidth: 1150
        }, enter(T, a + 3.5, {y: 20, dur: 0.9}))}>
          Every day, millions of people face a question that only one person can really answer — and no way to reach them.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- 02 WHAT YOU DO TODAY ---------- */
function Bars({T, s}) {
  const rows = [0.94, 0.86, 0.72, 0.64, 0.58, 0.5, 0.46, 0.4, 0.34, 0.3];
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
      {rows.map((w, i) => {
        const p = draw(T, s + 0.15 + i * 0.075, s + 0.75 + i * 0.075);
        const ad = i < 2;
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, height: 18}}>
            <div style={{
              height: 14, width: `${w * 100 * p}%`, borderRadius: 7,
              background: ad ? '#D8A99E' : '#DDE1DA'
            }}></div>
            {ad ? <span style={{
              font: `700 20px/1 ${BODY}`, letterSpacing: '.14em', color: '#C0492F', opacity: p
            }}>AD</span> : null}
          </div>
        );
      })}
    </div>
  );
}
function Paragraph({T, s}) {
  const rows = [1, 0.96, 0.99, 0.9, 0.62];
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 17, paddingTop: 4}}>
      {rows.map((w, i) => (
        <div key={i} style={{
          height: 20, borderRadius: 10, background: '#DDE1DA',
          width: `${w * 100 * draw(T, s + 0.2 + i * 0.42, s + 0.62 + i * 0.42, Easing.easeOutQuad)}%`
        }}></div>
      ))}
      <div style={Object.assign({
        font: `600 26px/1.2 ${BODY}`, color: SLATE, letterSpacing: '.02em'
      }, enter(T, s + 2.5, {y: 10}))}>never been to your street</div>
    </div>
  );
}
function Bubbles({T, s}) {
  const n = 40;
  return (
    <div>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 12}}>
        {Array.from({length: n}).map((_, i) => (
          <div key={i} style={Object.assign({
            height: 30, borderRadius: '14px 14px 14px 4px',
            background: i % 3 === 0 ? '#D6E6F2' : '#DDE1DA'
          }, pop(T, s + 0.2 + i * 0.045, 0.4))}></div>
        ))}
      </div>
      <div style={Object.assign({
        font: `600 26px/1.2 ${BODY}`, color: SLATE, letterSpacing: '.02em', marginTop: 22
      }, enter(T, s + 2.5, {y: 10}))}>40 replies · 9 minutes · 0 names</div>
    </div>
  );
}
function Today({T, C}) {
  const a = C.Today;
  const cards = [
    {k: 'Google', at: a + 0.5, why: 'Ten ranked pages. The top ones are bought.', g: Bars},
    {k: 'ChatGPT', at: a + 4.2, why: 'Fluent, confident, and never been to your city.', g: Paragraph},
    {k: 'WhatsApp group', at: a + 7.6, why: 'Everyone answers. Nobody is accountable.', g: Bubbles}
  ];
  return (
    <Layer T={T} from={a} to={a + 11.6} drift={0.06}>
      <div style={{position: 'absolute', left: 150, top: 132}}>
        <div style={enter(T, a - 0.35, {y: 16})}><Eyebrow>What you do today</Eyebrow></div>
        <div style={Object.assign({
          font: `700 74px/1.04 ${DISP}`, letterSpacing: '-0.028em', color: NAVY, marginTop: 24
        }, enter(T, a - 0.2, {y: 26, dur: 1}))}>
          So you do what everyone does.
        </div>
      </div>
      <div style={{
        position: 'absolute', left: 150, right: 150, top: 366,
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 44
      }}>
        {cards.map((c, i) => {
          const G = c.g;
          return (
            <div key={i} style={Object.assign({
              background: '#fff', border: `1px solid ${HAIR}`, borderRadius: 30,
              padding: '36px 38px 38px', minHeight: 450
            }, enter(T, c.at, {y: 34, dur: 0.85}))}>
              <div style={{font: `700 36px/1 ${DISP}`, color: NAVY, letterSpacing: '-0.01em'}}>{c.k}</div>
              <div style={{height: 1, background: HAIR, margin: '24px 0 26px'}}></div>
              <div style={{minHeight: 226}}><G T={T} s={c.at + 0.45} /></div>
              <div style={Object.assign({
                font: `500 30px/1.36 ${BODY}`, color: SLATE, marginTop: 26
              }, enter(T, c.at + 1.5, {y: 14}))}>{c.why}</div>
            </div>
          );
        })}
      </div>
    </Layer>
  );
}

/* ---------- 03 WHAT IT COSTS ---------- */
function Cost({T, C}) {
  const a = C.Cost;
  const rows = [
    {t: 'You pick the name that ranked highest.', at: a + 0.8},
    {t: 'You trust a review written by a stranger.', at: a + 1.9},
    {t: 'You find out whether it was right six months later.', at: a + 3.0}
  ];
  return (
    <Layer T={T} from={a} to={a + 5.6} drift={0.05}>
      <div style={{position: 'absolute', left: 150, top: 268, width: 760}}>
        <div style={enter(T, a - 0.3, {y: 14})}><Eyebrow color="rgba(255,255,255,.5)">What that costs</Eyebrow></div>
        <div style={Object.assign({
          font: `700 88px/1.06 ${DISP}`, letterSpacing: '-0.034em', color: '#fff', marginTop: 34
        }, enter(T, a - 0.15, {y: 34, dur: 1}))}>
          So the decision gets made <span style={{color: GREEN}}>blind</span>.
        </div>
      </div>
      <div style={{position: 'absolute', left: 1030, right: 150, top: 292}}>
        {rows.map((r, i) => (
          <div key={i} style={Object.assign({
            display: 'flex', gap: 26, alignItems: 'flex-start', padding: '30px 0',
            borderTop: '1px solid rgba(255,255,255,.16)'
          }, enter(T, r.at, {y: 22, dur: 0.75}))}>
            <div style={{font: `700 24px/1.6 ${DISP}`, color: 'rgba(255,255,255,.38)', minWidth: 40}}>{'0' + (i + 1)}</div>
            <div style={{font: `500 40px/1.35 ${BODY}`, color: 'rgba(255,255,255,.9)'}}>{r.t}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 150, right: 150, top: 812}}>
        <div style={Object.assign({
          font: `700 56px/1.24 ${DISP}`, letterSpacing: '-0.024em', color: '#fff'
        }, enter(T, a + 4.0, {y: 24, dur: 0.9}))}>
          And the person who could have told you was one introduction away the whole time.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- 04 TURN ---------- */
function Turn({T, C}) {
  const a = C.Turn;
  return (
    <Layer T={T} from={a} to={a + 4.5} drift={0.05}>
      <div style={{position: 'absolute', left: 150, top: 386, width: 1620}}>
        <div style={Object.assign({
          font: `500 66px/1.2 ${DISP}`, color: 'rgba(255,255,255,.42)', letterSpacing: '-0.02em'
        }, enter(T, a - 0.3, {y: 22, dur: 0.8, out: a + 4.0}))}>
          You do not need more answers.
        </div>
        <div style={Object.assign({
          font: `700 118px/1.06 ${DISP}`, color: '#fff', letterSpacing: '-0.032em', marginTop: 26
        }, enter(T, a + 1.15, {y: 40, dur: 0.95}))}>
          You need the <span style={{color: GREEN}}>right person</span>.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- 05 MEET WI ---------- */
function Meet({T, C}) {
  const a = C.Meet;
  const m = draw(T, a + 0.1, a + 1.1, Easing.easeOutBack);
  const lines = [
    {t: 'Ask Wi anything.', c: '#fff', at: a + 1.9},
    {t: 'Wi doesn\u2019t search the internet \u2014', c: 'rgba(255,255,255,.55)', at: a + 3.2},
    {t: 'it searches your circle.', c: GREEN, at: a + 4.5}
  ];
  return (
    <Layer T={T} from={a} to={a + 7.5} drift={0.045}>
      <div style={{position: 'absolute', left: 150, top: 158}}>
        <div style={enter(T, a - 0.3, {y: 14})}><Eyebrow color={BLUE}>Introducing</Eyebrow></div>
        <div style={{marginTop: 18}}>
          <img src="assets/wi-wordmark.png" alt="Wi" style={{
            width: 240, height: 240, display: 'block', marginLeft: -20,
            opacity: clamp(m * 1.6, 0, 1),
            transform: `scale(${0.7 + 0.3 * m}) rotate(${(1 - m) * -8}deg)`,
            transformOrigin: '20% 50%'
          }} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 150, top: 458, display: 'flex', flexDirection: 'column', gap: 14}}>
        {lines.map((l, i) => (
          <div key={i} style={Object.assign({
            font: `700 86px/1.12 ${DISP}`, letterSpacing: '-0.032em', color: l.c
          }, enter(T, l.at, {y: 32, dur: 0.85}))}>{l.t}</div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 150, top: 826, width: 1240}}>
        <div style={Object.assign({
          font: `500 38px/1.5 ${BODY}`, color: 'rgba(255,255,255,.72)'
        }, enter(T, a + 5.9, {y: 22, dur: 0.9}))}>
          It brings back the person who already knows — a friend, a cousin, a colleague, or someone one step away.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- 06 MECHANIC ---------- */
const PEOPLE = [
  {n: 'Imran', r: 'cousin'}, {n: 'Ramesh', r: 'neighbour'}, {n: 'Sneha', r: 'colleague'},
  {n: 'Anjali', r: 'school parent'}, {n: 'Kiran', r: 'college senior'}, {n: 'Farhan', r: 'friend'},
  {n: 'Latha', r: 'aunt'}, {n: 'Vikram', r: 'gym friend'}
];
const HIT = 0;
function Mechanic({T, C}) {
  const a = C.Mechanic;
  const cx = 660, cy = 600, rx = 300, ry = 250;
  const found = draw(T, a + 4.0, a + 5.0);
  /* the answer card claims the middle band — the two pills at +-90 deg clear out with it */
  const cardIn = draw(T, a + 5.1, a + 5.9, Easing.easeInOutCubic);
  const steps = [
    {t: 'Wi reads the question — intent, not keywords.', at: a + 1.1},
    {t: 'Wi looks across your circle for who has been through this.', at: a + 2.6},
    {t: 'Wi asks them privately. No group, no broadcast.', at: a + 4.1}
  ];
  return (
    <Layer T={T} from={a} to={a + 9.5} drift={0.04}>
      {/* the question */}
      <div style={Object.assign({
        position: 'absolute', left: 150, top: 128, width: 900,
        font: `500 36px/1.38 ${BODY}`, color: '#fff', background: 'rgba(255,255,255,.07)',
        border: '1px solid rgba(255,255,255,.16)', borderRadius: '24px 24px 24px 8px',
        padding: '22px 30px'
      }, enter(T, a - 0.3, {y: 22, dur: 0.8}))}>
        “I need a good knee specialist for my mother — who knows one?”
      </div>
      {/* routing rings */}
      {[0, 1, 2].map(i => {
        const p = draw(T, a + 1.9 + i * 0.5, a + 3.9 + i * 0.5, Easing.easeOutQuad);
        return (
          <div key={i} style={{
            position: 'absolute', left: cx, top: cy, width: 2 * rx, height: 2 * ry,
            marginLeft: -rx, marginTop: -ry, borderRadius: '50%',
            border: '1px solid rgba(255,255,255,.28)',
            transform: `scale(${0.2 + 0.85 * p})`, opacity: (1 - p) * 0.9 * draw(T, a + 1.8, a + 2.1)
          }}></div>
        );
      })}
      {/* people */}
      {PEOPLE.map((p, i) => {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / PEOPLE.length;
        const st = a + 0.45 + ((i + 3) % PEOPLE.length) * 0.1;
        const x = cx + rx * Math.cos(ang), y = cy + ry * Math.sin(ang);
        const isHit = i === HIT;
        const behindCard = Math.abs(Math.cos(ang)) > 0.9;
        const clear = behindCard ? cardIn : 0;
        const dim = isHit ? 1 : (1 - 0.72 * found) * (1 - clear);
        const sc = isHit ? 1 + 0.22 * found : 1 - 0.06 * found;
        return (
          <div key={i} style={{
            position: 'absolute', left: x, top: y, opacity: dim,
            transform: `translate(-50%,-50%) translateX(${Math.sign(Math.cos(ang) || 1) * 120 * clear}px)`
          }}>
            <div style={Object.assign({
              display: 'flex', alignItems: 'center', gap: 14, padding: '14px 24px 14px 14px',
              borderRadius: 100, background: isHit ? '#fff' : 'rgba(255,255,255,.06)',
              border: isHit ? `3px solid ${GREEN}` : '1px solid rgba(255,255,255,.14)',
              transformOrigin: '50% 50%'
            }, pop(T, st, 0.55), {
              transform: `scale(${sc * (0.82 + 0.18 * clamp(draw(T, st, st + 0.55), 0, 1))})`
            })}>
              <div style={{
                width: 48, height: 48, borderRadius: '50%',
                background: isHit ? NAVY : 'rgba(255,255,255,.16)', color: '#fff',
                font: `700 24px/48px ${DISP}`, textAlign: 'center'
              }}>{p.n[0]}</div>
              <div>
                <div style={{font: `700 30px/1.1 ${DISP}`, color: isHit ? NAVY : '#fff'}}>{p.n}</div>
                <div style={{
                  font: `500 24px/1.2 ${BODY}`,
                  color: isHit ? SLATE : 'rgba(255,255,255,.5)', marginTop: 3
                }}>{p.r}</div>
              </div>
            </div>
          </div>
        );
      })}
      {/* the answer card */}
      <div style={Object.assign({
        position: 'absolute', left: cx, top: cy, width: 580, marginLeft: -290, marginTop: -56,
        background: '#fff', borderRadius: 26, padding: '30px 34px', textAlign: 'center',
        boxShadow: '0 30px 60px -20px rgba(0,0,0,.55)'
      }, enter(T, a + 5.1, {y: 26, dur: 0.8}))}>
        <div style={{font: `600 24px/1 ${BODY}`, letterSpacing: '.2em', textTransform: 'uppercase', color: BLUE}}>From your circle</div>
        <div style={{font: `700 40px/1.2 ${DISP}`, color: NAVY, marginTop: 14}}>Imran · cousin</div>
        <div style={{font: `500 28px/1.4 ${BODY}`, color: SLATE, marginTop: 10}}>His mother had the same surgery last year.</div>
      </div>
      {/* steps */}
      <div style={{position: 'absolute', left: 1150, top: 262, width: 630}}>
        <div style={enter(T, a + 0.2, {y: 14})}><Eyebrow color="rgba(255,255,255,.5)">How it works</Eyebrow></div>
        <div style={{marginTop: 38, display: 'flex', flexDirection: 'column', gap: 30}}>
          {steps.map((s, i) => (
            <div key={i} style={Object.assign({display: 'flex', gap: 20, alignItems: 'flex-start'}, enter(T, s.at, {y: 20, dur: 0.7}))}>
              <div style={{
                font: `700 24px/1 ${DISP}`, color: 'rgba(255,255,255,.4)', paddingTop: 8, minWidth: 40
              }}>{'0' + (i + 1)}</div>
              <div style={{font: `500 34px/1.42 ${BODY}`, color: '#fff'}}>{s.t}</div>
            </div>
          ))}
        </div>
        <div style={Object.assign({
          marginTop: 48, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,.16)',
          font: `700 44px/1.24 ${DISP}`, letterSpacing: '-0.02em', color: '#fff'
        }, enter(T, a + 6.2, {y: 24, dur: 0.9}))}>
          Wi doesn’t give you the answer. It gives you the person.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- 07 TRUST ---------- */
function Trust({T, C}) {
  const a = C.Trust;
  const items = [
    {k: 'Trusted', t: 'Every answer comes from inside your own network.', at: a - 0.15},
    {k: 'Local', t: 'Same city, same locality, same price bracket, same life.', at: a + 1.9},
    {k: 'Accountable', t: 'A name is attached. People answer differently then.', at: a + 3.3}
  ];
  const dotAt = items.reduce((acc, it, i) => acc + (T >= it.at ? 1 : 0), 0) - 1;
  return (
    <Layer T={T} from={a} to={a + 6.5} drift={0.05}>
      <div style={{position: 'absolute', left: 150, top: 140}}>
        <div style={enter(T, a - 0.35, {y: 14})}><Eyebrow>Why the answer holds</Eyebrow></div>
      </div>
      <div style={{position: 'absolute', left: 150, right: 150, top: 250}}>
        {items.map((it, i) => (
          <div key={i} style={Object.assign({
            display: 'flex', alignItems: 'baseline', gap: 40, padding: '26px 0',
            borderBottom: `1px solid ${HAIR}`
          }, enter(T, it.at, {y: 26, dur: 0.8}))}>
            <div style={{
              width: 22, height: 22, borderRadius: '50%', flex: '0 0 auto',
              background: i === Math.max(0, Math.min(2, dotAt)) ? GREEN : HAIR,
              transform: `translateY(-14px) scale(${i === dotAt ? 1 : 0.7})`
            }}></div>
            <div style={{font: `700 78px/1 ${DISP}`, letterSpacing: '-0.03em', color: NAVY, minWidth: 500}}>{it.k}</div>
            <div style={{font: `500 34px/1.4 ${BODY}`, color: SLATE, maxWidth: 720}}>{it.t}</div>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 150, top: 848}}>
        <div style={Object.assign({font: `700 60px/1.2 ${DISP}`, letterSpacing: '-0.024em', color: NAVY}, enter(T, a + 4.6, {y: 24, dur: 0.9}))}>
          Every answer, from your own people.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- 08 SUBTRACTION ---------- */
function Subtract({T, C}) {
  const a = C.Subtract;
  const gone = [
    {t: 'Strangers with opinions', at: a + 0.6},
    {t: 'Forty replies you have to read', at: a + 1.4},
    {t: 'Ranked pages, ads, paid listings', at: a + 2.1},
    {t: 'The work of figuring out who to ask', at: a + 2.8}
  ];
  return (
    <Layer T={T} from={a} to={a + 4.5} drift={0.04}>
      <div style={{position: 'absolute', left: 150, top: 300, width: 820}}>
        <div style={enter(T, a - 0.35, {y: 14})}><Eyebrow color="rgba(255,255,255,.5)">What Wi removes</Eyebrow></div>
        <div style={{marginTop: 44, display: 'flex', flexDirection: 'column', gap: 30}}>
          {gone.map((g, i) => {
            const p = draw(T, g.at, g.at + 0.5, Easing.easeInOutQuad);
            return (
              <div key={i} style={Object.assign({position: 'relative', display: 'inline-block'}, enter(T, g.at - 0.5, {y: 16, dur: 0.45}))}>
                <span style={{font: `500 46px/1.3 ${BODY}`, color: `rgba(255,255,255,${0.9 - 0.55 * p})`}}>{g.t}</span>
                <span style={{
                  position: 'absolute', left: 0, top: '52%', height: 3, width: `${100 * p}%`,
                  background: 'rgba(255,255,255,.55)'
                }}></span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: 1090, right: 150, top: 320}}>
        <div style={Object.assign({
          font: `700 88px/1.1 ${DISP}`, letterSpacing: '-0.032em', color: '#fff'
        }, enter(T, a - 0.2, {y: 34, dur: 1}))}>
          We add nothing to the phone. We <span style={{color: GREEN}}>subtract</span>.
        </div>
        <div style={Object.assign({
          font: `500 38px/1.45 ${BODY}`, color: 'rgba(255,255,255,.68)', marginTop: 44
        }, enter(T, a + 2.9, {y: 22, dur: 0.85}))}>
          What is left is one answer you can act on, from someone who has actually done it.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- 09 END CARD ---------- */
function EndCard({T, C, showMascot}) {
  const a = C.End;
  const m = draw(T, a - 0.3, a + 1.2, Easing.easeOutCubic);
  return (
    <Layer T={T} from={a} to={a + 6.4} drift={0.03}>
      {showMascot === false ? null : (
        <img src="assets/wi-mascot.png" alt="Wi" style={{
          position: 'absolute', right: 150, bottom: -12, width: 500, height: 'auto',
          filter: 'drop-shadow(0 30px 50px rgba(0,0,0,.4))',
          transform: `translateY(${(1 - m) * 240 - 7 * m * Math.sin((T - a) * 1.5)}px) rotate(${(1 - m) * 5}deg)`,
          opacity: m
        }} />
      )}
      <div style={{
        position: 'absolute', left: -180, bottom: -220, width: 560, height: 560,
        borderRadius: '50%', background: 'rgba(143,195,31,.09)',
        transform: `scale(${0.7 + 0.3 * draw(T, a, a + 2.4, Easing.easeOutCubic)})`
      }}></div>
      <div style={{position: 'absolute', left: 150, top: 356, width: 1100}}>
        <div style={Object.assign({
          font: `700 116px/1.04 ${DISP}`, letterSpacing: '-0.034em', color: '#fff'
        }, enter(T, a - 0.25, {y: 40, dur: 1.1}))}>
          Wi knows —<br />who knows.
        </div>
        <div style={Object.assign({
          font: `500 40px/1.35 ${BODY}`, color: 'rgba(255,255,255,.6)', marginTop: 30, maxWidth: 900
        }, enter(T, a + 1.3, {y: 20, dur: 0.9}))}>The answer layer built on the people you already trust.</div>
        <div style={Object.assign({
          font: `600 24px/1 ${BODY}`, letterSpacing: '.2em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,.4)', marginTop: 62
        }, enter(T, a + 2.4, {y: 16, dur: 0.8}))}>Wi Intelligence · Android-first</div>
      </div>
    </Layer>
  );
}

/* ---------- persistent wordmark ---------- */
function WiMark({T, C}) {
  const up = draw(T, C.End - 0.4, C.End + 1.0, Easing.easeInOutCubic);
  /* stand down while the Meet scene owns the logo */
  const away = clamp(draw(T, C.Meet - 0.5, C.Meet - 0.1) - draw(T, C.Mechanic - 0.5, C.Mechanic - 0.1), 0, 1);
  const light = clamp(draw(T, C.Today - 0.4, C.Today) - draw(T, C.Cost - 0.4, C.Cost)
    + draw(T, C.Trust - 0.4, C.Trust) - draw(T, C.Subtract - 0.4, C.Subtract), 0, 1);
  const col = `rgba(${255 - light * 236},${255 - light * 206},${255 - light * 176},${0.92 - 0.1 * light})`;
  return (
    <div style={{
      position: 'absolute', right: 150, top: 82, display: 'flex', alignItems: 'center', gap: 16,
      transform: `translateY(${-up * 34 - away * 26}px)`, opacity: (1 - up) * (1 - away)
    }}>
      <img src="assets/wi-wordmark.png" alt="Wi" style={{width: 92, height: 92, display: 'block'}} />
    </div>
  );
}

/* ---------- the piece ---------- */
function Piece(props) {
  const {T, CUES} = useComposition();
  const C = CUES;
  const flip = (at) => draw(T, at - 0.16, at + 0.04, Easing.easeInOutSine);
  const lightBg = clamp(flip(C.Today) - flip(C.Cost) + flip(C.Trust) - flip(C.Subtract), 0, 1);
  return (
    <div data-screen-label={`t=${T.toFixed(0)}s`} style={{
      position: 'absolute', inset: 0, background: NAVY, overflow: 'hidden', fontFamily: BODY
    }}>
      <div style={{position: 'absolute', inset: 0, background: OFF, opacity: lightBg}}></div>
      <Moment T={T} C={C} />
      <Today T={T} C={C} />
      <Cost T={T} C={C} />
      <Turn T={T} C={C} />
      <Meet T={T} C={C} />
      <Mechanic T={T} C={C} />
      <Trust T={T} C={C} />
      <Subtract T={T} C={C} />
      <EndCard T={T} C={C} showMascot={props.showMascot} />
      <WiMark T={T} C={C} />
    </div>
  );
}

function WiPitch(props) {
  return (
    <CompositionStage width={1920} height={1080} bg={NAVY}
      scenes={window.OM_SCENES} playback={window.OM_PLAYBACK}>
      <Piece showMascot={props.showMascot} />
    </CompositionStage>
  );
}
window.WiPitch = WiPitch;
if (typeof module !== 'undefined') module.exports = {WiPitch};
