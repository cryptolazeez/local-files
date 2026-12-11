/* Wi — investor pitch, 66s, card-table cut.
   Everything on screen is a physical card: dealt, stamped, tumbled into a pile,
   flipped, fanned, stacked, flicked away. One navy table, no background flips.
   Same story spine as the first cut: pain → turn → Wi → how → why → end. */
const {CompositionStage, useComposition, Easing, animate, clamp} = window;

const NAVY = '#13314F', DEEP = '#0B1D2E', GREEN = '#8FC31F', BLUE = '#1A6BA8',
      OFF = '#F7F8F3', SLATE = '#3A4A5A', HAIR = '#E6E8E0', RED = '#C0492F';
const DISP = "'Bricolage Grotesque', system-ui, sans-serif";
const BODY = "'Hanken Grotesk', system-ui, sans-serif";

const L = (a, b, p) => a + (b - a) * p;
function draw(T, start, end, ease) {
  return animate({from: 0, to: 1, start, end, ease: ease || Easing.easeInOutCubic})(T);
}
const seg = (T, at, dur, ease) => draw(T, at, at + (dur || 0.8), ease || Easing.easeOutCubic);
function enter(T, start, o) {
  o = o || {};
  const p = seg(T, start, o.dur == null ? 0.8 : o.dur);
  const q = o.out == null ? 1 : 1 - draw(T, o.out, o.out + (o.outDur || 0.45), Easing.easeInOutSine);
  return {opacity: p * q, transform: `translateY(${(1 - p) * (o.y == null ? 24 : o.y)}px)`};
}

/* ---------- act scaffolding ---------- */
const FADE = 0.28;
function Layer({T, from, to, children}) {
  const op = Math.min(draw(T, from - FADE, from, Easing.easeInOutSine),
                      1 - draw(T, to, to + FADE, Easing.easeInOutSine));
  return (
    <div style={{
      position: 'absolute', inset: 0, opacity: op,
      visibility: op < 0.004 ? 'hidden' : 'visible'
    }}>{children}</div>
  );
}
const Eyebrow = ({children, color}) => (
  <div style={{
    font: `600 24px/1 ${BODY}`, letterSpacing: '.22em', textTransform: 'uppercase',
    color: color || 'rgba(255,255,255,.45)'
  }}>{children}</div>
);

/* ---------- the card primitive ---------- */
function Card({w, h, x, y, rot, sc, op, z, bg, pad, radius, ring, dim, children}) {
  return (
    <div style={{
      position: 'absolute', left: 960 - w / 2, top: 540 - h / 2, width: w, height: h,
      transform: `translate3d(${x || 0}px,${y || 0}px,0) rotate(${rot || 0}deg) scale(${sc == null ? 1 : sc})`,
      opacity: op == null ? 1 : op, zIndex: z == null ? 1 : z,
      visibility: (op != null && op < 0.004) ? 'hidden' : 'visible', willChange: 'transform'
    }}>
      <div style={{
        position: 'absolute', inset: 0, background: bg || '#fff',
        borderRadius: radius == null ? 26 : radius,
        border: ring ? `3px solid ${ring}` : '1px solid rgba(255,255,255,.05)',
        boxShadow: ring
          ? `0 44px 90px -30px rgba(0,0,0,.72), 0 0 60px -14px rgba(143,195,31,.45)`
          : '0 40px 80px -34px rgba(0,0,0,.62)',
        padding: pad == null ? 34 : pad, boxSizing: 'border-box', overflow: 'hidden'
      }}>
        {children}
        {dim ? <div style={{
          position: 'absolute', inset: 0, background: NAVY, opacity: dim, pointerEvents: 'none'
        }}></div> : null}
      </div>
    </div>
  );
}

/* ---------- 01 MOMENT — one question card on an empty table ---------- */
const GHOSTS = [
  {t: 'which school for my daughter?', x: -760, y: -300, r: -9},
  {t: 'a plumber I can actually trust?', x: 770, y: -330, r: 11},
  {t: 'is this area safe to rent in?', x: -830, y: 90, r: 6},
  {t: 'anyone have a contact here?', x: 840, y: 60, r: -8},
  {t: 'is this builder reliable?', x: -700, y: 420, r: -5},
  {t: 'which used car, honestly?', x: 730, y: 410, r: 9}
];
function Moment({T, C}) {
  const a = C.Moment;
  const rise = draw(T, a, a + 7.2, Easing.linear);
  const hero = seg(T, a + 0.15, 1.15);
  return (
    <Layer T={T} from={a} to={a + 6.5}>
      {GHOSTS.map((g, i) => {
        const p = seg(T, a + 1.7 + i * 0.2, 1);
        return (
          <Card key={i} w={330} h={210} x={g.x} y={g.y - 26 * rise - 16 * (1 - p)} rot={g.r}
                bg="rgba(255,255,255,.045)" op={p * 0.9} z={0} pad={26} radius={20}>
            <div style={{font: `500 27px/1.35 ${DISP}`, color: 'rgba(255,255,255,.3)'}}>{g.t}</div>
          </Card>
        );
      })}
      <Card w={780} h={300} y={L(560, -150, hero)} rot={L(13, 0, hero)} sc={L(0.9, 1, hero)} op={hero} z={5}
            pad={46}>
        <Eyebrow color={BLUE}>Tonight, in a group chat</Eyebrow>
        <div style={{font: `600 48px/1.28 ${DISP}`, letterSpacing: '-0.02em', color: NAVY, marginTop: 26}}>
          “My mother needs knee surgery. Who do you ask?”
        </div>
      </Card>
      <div style={{position: 'absolute', left: 0, right: 0, top: 596, textAlign: 'center'}}>
        <div style={Object.assign({
          font: `700 128px/1 ${DISP}`, letterSpacing: '-0.038em', color: '#fff'
        }, enter(T, a + 2.5, {y: 38, dur: 1}))}>
          Nobody actually knows.
        </div>
        <div style={Object.assign({
          font: `500 38px/1.4 ${BODY}`, color: 'rgba(255,255,255,.6)',
          maxWidth: 1120, margin: '32px auto 0'
        }, enter(T, a + 4.0, {y: 20, dur: 0.9}))}>
          Millions of these are asked every day. Only one person can really answer each of them — and there is no way to reach them.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- card faces used by act 02 ---------- */
function RankRows({T, s}) {
  const rows = [0.92, 0.84, 0.7, 0.62, 0.55, 0.48, 0.42];
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 13}}>
      {rows.map((w, i) => {
        const p = seg(T, s + i * 0.08, 0.5, Easing.easeOutQuad);
        const ad = i < 2;
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 11, height: 22, opacity: p}}>
            <span style={{font: `700 18px/1 ${BODY}`, color: '#B9C0B4', minWidth: 18}}>{i + 1}</span>
            <div style={{height: 13, borderRadius: 7, width: `${w * 100 * p}%`, background: ad ? '#E8C4B8' : '#E1E5DE'}}></div>
            {ad ? <span style={{
              font: `700 15px/1 ${BODY}`, letterSpacing: '.14em', color: RED,
              border: `1.5px solid ${RED}`, borderRadius: 5, padding: '3px 6px'
            }}>AD</span> : null}
          </div>
        );
      })}
    </div>
  );
}
function TypedLines({T, s}) {
  const rows = [1, 0.95, 0.99, 0.88, 0.66, 0.5];
  const caret = Math.sin(T * 9) > 0 ? 1 : 0.15;
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 16}}>
      {rows.map((w, i) => {
        const p = seg(T, s + i * 0.34, 0.5, Easing.easeOutQuad);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 6}}>
            <div style={{height: 17, borderRadius: 9, width: `${w * 100 * p}%`, background: '#E1E5DE'}}></div>
            {p > 0.02 && p < 1 ? <div style={{width: 3, height: 22, background: SLATE, opacity: caret}}></div> : null}
          </div>
        );
      })}
    </div>
  );
}
function ChatBubbles({T, s}) {
  const rows = Array.from({length: 7}).map((_, i) => ({
    me: i % 3 === 2, w: 0.4 + ((i * 37) % 45) / 100
  }));
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: 11}}>
      {rows.map((r, i) => {
        const p = seg(T, s + i * 0.18, 0.35, Easing.easeOutBack);
        return (
          <div key={i} style={{display: 'flex', justifyContent: r.me ? 'flex-end' : 'flex-start'}}>
            <div style={{
              height: 26, width: `${r.w * 100}%`, background: r.me ? '#D6E6F2' : '#E1E5DE',
              borderRadius: r.me ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
              opacity: clamp(p * 1.6, 0, 1), transform: `scale(${L(0.8, 1, p)})`,
              transformOrigin: r.me ? '100% 50%' : '0 50%'
            }}></div>
          </div>
        );
      })}
    </div>
  );
}
function Stamp({T, at, label}) {
  const p = seg(T, at, 0.5, Easing.easeOutBack);
  return (
    <div style={{
      position: 'absolute', right: 26, bottom: 24,
      font: `700 26px/1 ${DISP}`, letterSpacing: '.1em', color: RED,
      border: `3px solid ${RED}`, borderRadius: 8, padding: '10px 14px',
      opacity: clamp(p * 1.8, 0, 1) * 0.88,
      transform: `rotate(-7deg) scale(${L(1.7, 1, p)})`
    }}>{label}</div>
  );
}

/* ---------- 02+03 the three answer cards: dealt, stamped, then tumbled into a pile ---------- */
const ANSWERS = [
  {k: 'Google', why: 'Ten ranked pages. The top ones are bought.', stamp: 'BOUGHT', g: RankRows, x: -600},
  {k: 'ChatGPT', why: 'Fluent, confident, never been to your city.', stamp: 'GENERIC', g: TypedLines, x: 0},
  {k: 'WhatsApp', why: 'Everyone answers. Nobody is accountable.', stamp: 'NO NAMES', g: ChatBubbles, x: 600}
];
const PILE = [{x: 236, y: 300, r: -13}, {x: 300, y: 318, r: 6}, {x: 356, y: 288, r: 17}];
function AnswerCards({T, C}) {
  const a = C.Today, c = C.Cost, t = C.Turn;
  return (
    <Layer T={T} from={a} to={t + 0.9}>
      {ANSWERS.map((d, i) => {
        const at = a + 0.4 + i * 3.7;
        const p = seg(T, at, 0.95);                       /* deal in            */
        const fall = seg(T, c + 0.25 + i * 0.28, 1.1);    /* tumble to the pile */
        const away = draw(T, t - 0.15, t + 0.55, Easing.easeOutQuad); /* swept off */
        const G = d.g;
        const pl = PILE[i];
        return (
          <Card key={i} w={470} h={600} z={10 + i}
                x={L(L(0, d.x, p), pl.x, fall) + 1500 * away}
                y={L(L(720, 90, p), pl.y, fall)}
                rot={L(L(16, 0, p), pl.r, fall) + 22 * away}
                sc={L(L(0.86, 1, p), 0.52, fall)}
                op={p} pad={36}
                dim={0.42 * fall}>
            <div style={{font: `700 38px/1 ${DISP}`, color: NAVY, letterSpacing: '-0.012em'}}>{d.k}</div>
            <div style={{height: 1, background: HAIR, margin: '24px 0 26px'}}></div>
            <div style={{height: 252, overflow: 'hidden'}}><G T={T} s={at + 0.75} /></div>
            <div style={Object.assign({
              font: `500 29px/1.34 ${BODY}`, color: SLATE, marginTop: 24
            }, enter(T, at + 1.6, {y: 12}))}>{d.why}</div>
            <Stamp T={T} at={at + 2.5} label={d.stamp} />
          </Card>
        );
      })}
    </Layer>
  );
}
function TodayHead({T, C}) {
  const a = C.Today;
  return (
    <Layer T={T} from={a} to={C.Cost - 0.4}>
      <div style={{position: 'absolute', left: 150, top: 122}}>
        <div style={enter(T, a - 0.3, {y: 16})}><Eyebrow>What you do today</Eyebrow></div>
        <div style={Object.assign({
          font: `700 70px/1.05 ${DISP}`, letterSpacing: '-0.03em', color: '#fff', marginTop: 24
        }, enter(T, a - 0.15, {y: 28, dur: 1}))}>
          So you do what everyone does.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- 03 COST — text over the discard pile ---------- */
function Cost({T, C}) {
  const a = C.Cost;
  const rows = [
    'You pick the name that ranked highest.',
    'You trust a review written by a stranger.',
    'You find out whether it was right six months later.'
  ];
  return (
    <Layer T={T} from={a} to={a + 5.6}>
      <div style={{position: 'absolute', left: 150, top: 150, width: 820}}>
        <div style={enter(T, a - 0.25, {y: 14})}><Eyebrow>What that costs</Eyebrow></div>
        <div style={Object.assign({
          font: `700 86px/1.06 ${DISP}`, letterSpacing: '-0.036em', color: '#fff', marginTop: 30
        }, enter(T, a - 0.1, {y: 32, dur: 1}))}>
          So the decision gets made <span style={{color: GREEN}}>blind</span>.
        </div>
        <div style={Object.assign({
          font: `500 40px/1.42 ${BODY}`, color: 'rgba(255,255,255,.66)', marginTop: 56
        }, enter(T, a + 3.9, {y: 22, dur: 0.9}))}>
          And the person who could have told you was one introduction away the whole time.
        </div>
      </div>
      <div style={{position: 'absolute', left: 1060, right: 150, top: 176}}>
        {rows.map((r, i) => (
          <div key={i} style={Object.assign({
            display: 'flex', gap: 24, alignItems: 'flex-start', padding: '28px 0',
            borderTop: '1px solid rgba(255,255,255,.16)'
          }, enter(T, a + 0.8 + i * 1.1, {y: 20, dur: 0.7}))}>
            <div style={{font: `700 22px/1.7 ${DISP}`, color: 'rgba(255,255,255,.34)', minWidth: 36}}>{'0' + (i + 1)}</div>
            <div style={{font: `500 37px/1.36 ${BODY}`, color: 'rgba(255,255,255,.9)'}}>{r}</div>
          </div>
        ))}
      </div>
    </Layer>
  );
}

/* ---------- 04 TURN — bare table ---------- */
function Turn({T, C}) {
  const a = C.Turn;
  return (
    <Layer T={T} from={a} to={a + 4.5}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center'}}>
        <div style={Object.assign({
          font: `500 62px/1.2 ${DISP}`, letterSpacing: '-0.02em', color: 'rgba(255,255,255,.4)'
        }, enter(T, a + 0.7, {y: 22, dur: 0.8, out: a + 4.0}))}>
          You do not need more answers.
        </div>
        <div style={Object.assign({
          font: `700 116px/1.06 ${DISP}`, letterSpacing: '-0.036em', color: '#fff', marginTop: 28
        }, enter(T, a + 1.9, {y: 42, dur: 0.95}))}>
          You need the <span style={{color: GREEN}}>right person</span>.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- 05 MEET — one card flies in face down and flips ---------- */
function Meet({T, C}) {
  const a = C.Meet;
  const fly = seg(T, a + 0.1, 1.15);
  const flip = seg(T, a + 1.5, 1.0, Easing.easeInOutCubic);
  const deg = 180 * flip;
  const w = 780, h = 400;
  const faceStyle = {
    position: 'absolute', inset: 0, borderRadius: 28, boxSizing: 'border-box',
    backfaceVisibility: 'hidden', overflow: 'hidden'
  };
  return (
    <Layer T={T} from={a} to={a + 7.6}>
      <div style={{
        position: 'absolute', left: 960 - w / 2, top: 540 - h / 2, width: w, height: h,
        perspective: 2000, opacity: fly,
        transform: `translate3d(0,${L(-780, -170, fly)}px,0) rotate(${L(-14, 0, fly)}deg) scale(${L(0.86, 1, fly)})`
      }}>
        <div style={{position: 'absolute', inset: 0, filter: 'drop-shadow(0 44px 70px rgba(0,0,0,.6))'}}>
        <div style={{
          position: 'absolute', inset: 0, transformStyle: 'preserve-3d',
          transform: `rotateY(${deg}deg)`
        }}>
          {/* back */}
          <div style={Object.assign({}, faceStyle, {
            background: DEEP, border: '1px solid rgba(255,255,255,.14)',
            display: 'grid', placeItems: 'center'
          })}>
            <img src="assets/wi-wordmark.png" alt="" style={{width: 200, height: 200, opacity: 0.3}} />
          </div>
          {/* front */}
          <div style={Object.assign({}, faceStyle, {
            background: '#fff', transform: 'rotateY(180deg)', padding: 46
          })}>
            <img src="assets/wi-wordmark.png" alt="Wi" style={{width: 170, height: 170, display: 'block', marginLeft: -14, marginTop: -26}} />
            <div style={{height: 1, background: HAIR, margin: '18px 0 28px'}}></div>
            <div style={{font: `500 33px/1.4 ${BODY}`, color: SLATE}}>
              The answer layer built on the people you already trust.
            </div>
          </div>
        </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center'}}>
        <div style={Object.assign({
          font: `500 60px/1.2 ${DISP}`, letterSpacing: '-0.024em', color: 'rgba(255,255,255,.48)'
        }, enter(T, a + 3.0, {y: 26, dur: 0.85}))}>
          Wi doesn’t search the internet.
        </div>
        <div style={Object.assign({
          font: `700 88px/1.1 ${DISP}`, letterSpacing: '-0.034em', color: '#fff', marginTop: 22
        }, enter(T, a + 4.4, {y: 34, dur: 0.9}))}>
          It searches <span style={{color: GREEN}}>your circle</span>.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- 06 MECHANIC — the circle as a fanned hand, one card lifts out ---------- */
const PEOPLE = [
  {n: 'Ramesh', r: 'neighbour'}, {n: 'Sneha', r: 'colleague'}, {n: 'Anjali', r: 'school parent'},
  {n: 'Imran', r: 'cousin'}, {n: 'Kiran', r: 'college senior'}, {n: 'Farhan', r: 'friend'},
  {n: 'Latha', r: 'aunt'}, {n: 'Vikram', r: 'gym friend'}
];
const HIT = 3;
function Mechanic({T, C}) {
  const a = C.Mechanic;
  const AR = 1600, ACX = 0, ACY = 1640;  /* arc centre, offsets from stage centre */
  const scan = draw(T, a + 2.2, a + 4.6, Easing.easeInOutSine);
  const lift = seg(T, a + 5.0, 1.1);
  const phases = [
    {t: 'Wi reads the question — intent, not keywords.', at: a + 1.0},
    {t: 'Wi looks for who has actually been through it.', at: a + 2.6},
    {t: 'Wi asks them privately. No group, no broadcast.', at: a + 4.0}
  ];
  return (
    <Layer T={T} from={a} to={a + 9.6}>
      <Card w={760} h={168} x={-540} y={-410} z={40} pad={30} radius={22}>
        <Eyebrow color={BLUE}>The question</Eyebrow>
        <div style={{font: `500 31px/1.3 ${DISP}`, color: NAVY, marginTop: 16}}>
          “A good knee specialist for my mother — who knows one?”
        </div>
      </Card>
      {phases.map((p, i) => (
        <div key={i} style={Object.assign({
          position: 'absolute', left: 0, right: 0, top: 316, textAlign: 'center',
          font: `500 50px/1.25 ${DISP}`, letterSpacing: '-0.02em', color: 'rgba(255,255,255,.82)'
        }, enter(T, p.at, {y: 20, dur: 0.6, out: p.at + 1.15, outDur: 0.35}))}>{p.t}</div>
      ))}
      {PEOPLE.map((p, i) => {
        const th = (-21.9 + (43.8 * i) / (PEOPLE.length - 1)) * Math.PI / 180;
        const fx = ACX + AR * Math.sin(th), fy = ACY - AR * Math.cos(th);
        const deal = seg(T, a + 0.5 + i * 0.11, 0.8);
        const isHit = i === HIT;
        const open = isHit && lift > 0.5;
        /* scan sweeps left to right across the fan */
        const near = clamp(1 - Math.abs(scan - i / (PEOPLE.length - 1)) * 5.5, 0, 1);
        const hl = isHit ? Math.max(near, lift) : near * (1 - lift);
        return (
          <Card key={i} w={165} h={226} z={isHit ? 30 : 10 + i}
                x={L(0, L(fx, 0, isHit ? lift : 0), deal)}
                y={L(700, L(fy, -60, isHit ? lift : 0), deal) - 26 * hl}
                rot={L(24, L(th * 180 / Math.PI, 0, isHit ? lift : 0), deal)}
                sc={L(0.8, 1, deal) * L(1, 2.02, isHit ? lift : 0)}
                op={deal * (isHit ? 1 : 1 - 0.75 * lift)}
                ring={isHit && lift > 0.15 ? GREEN : null}
                dim={isHit ? 0 : 0.5 * (1 - hl) * (1 - 0.4 * lift)}
                pad={open ? 15 : 18} radius={open ? 12 : 18}>
            <div style={{
              width: open ? 26 : 44, height: open ? 26 : 44,
              borderRadius: '50%', background: NAVY, color: '#fff',
              font: `700 ${open ? 13 : 22}px/${open ? 26 : 44}px ${DISP}`, textAlign: 'center'
            }}>{p.n[0]}</div>
            <div style={{
              font: `700 ${open ? 17 : 26}px/1.1 ${DISP}`, color: NAVY,
              marginTop: open ? 11 : 18, letterSpacing: '-0.012em'
            }}>{p.n}</div>
            {open ? (
              <div style={{opacity: clamp((lift - 0.55) * 3, 0, 1)}}>
                <div style={{font: `500 12px/1.2 ${BODY}`, color: SLATE, marginTop: 4}}>{p.r}</div>
                <div style={{height: 1, background: HAIR, margin: '12px 0'}}></div>
                <div style={{font: `500 13px/1.34 ${BODY}`, color: SLATE}}>
                  His mother had the same surgery last year. Same city, same budget.
                </div>
                <div style={{
                  font: `600 10px/1 ${BODY}`, letterSpacing: '.18em', textTransform: 'uppercase',
                  color: BLUE, marginTop: 12
                }}>From your circle</div>
              </div>
            ) : null}
          </Card>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center'}}>
        <div style={Object.assign({
          font: `700 62px/1.15 ${DISP}`, letterSpacing: '-0.028em', color: '#fff'
        }, enter(T, a + 6.7, {y: 26, dur: 0.9}))}>
          Wi doesn’t give you the answer. It gives you the <span style={{color: GREEN}}>person</span>.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- 07 TRUST — three cards land on the same stack ---------- */
const TRUST = [
  {k: 'Trusted', t: 'Every answer comes from inside your own network.'},
  {k: 'Local', t: 'Same city, same locality, same price bracket, same life.'},
  {k: 'Accountable', t: 'A name is attached. People answer differently then.'}
];
function Trust({T, C}) {
  const a = C.Trust;
  const at = i => a + 0.5 + i * 1.9;
  return (
    <Layer T={T} from={a} to={a + 6.6}>
      <div style={{position: 'absolute', left: 150, top: 268, width: 760}}>
        <div style={enter(T, a - 0.25, {y: 14})}><Eyebrow>Why the answer holds</Eyebrow></div>
        <div style={Object.assign({
          font: `700 82px/1.08 ${DISP}`, letterSpacing: '-0.036em', color: '#fff', marginTop: 30
        }, enter(T, a - 0.1, {y: 32, dur: 1}))}>
          Every answer, from your own people.
        </div>
        <div style={Object.assign({
          font: `500 38px/1.45 ${BODY}`, color: 'rgba(255,255,255,.6)', marginTop: 44
        }, enter(T, a + 4.4, {y: 20, dur: 0.9}))}>
          Not a marketplace of strangers. The network you already have, made answerable.
        </div>
      </div>
      {TRUST.map((d, i) => {
        const p = seg(T, at(i), 0.9);
        let behind = 0;
        for (let j = i + 1; j < TRUST.length; j++) behind += seg(T, at(j), 0.9);
        return (
          <Card key={i} w={520} h={620} z={10 + i}
                x={L(980, 430, p)} y={L(120, 30, p) - behind * 34}
                rot={L(13, 0, p) - behind * 3.4}
                sc={L(0.92, 1, p) * (1 - behind * 0.05)}
                op={p} dim={behind * 0.16} pad={44}>
            <div style={{
              width: 20, height: 20, borderRadius: '50%',
              background: behind > 0.5 ? HAIR : GREEN
            }}></div>
            <div style={{
              font: `700 68px/1.05 ${DISP}`, letterSpacing: '-0.034em', color: NAVY, marginTop: 32
            }}>{d.k}</div>
            <div style={{height: 1, background: HAIR, margin: '30px 0'}}></div>
            <div style={{font: `500 33px/1.42 ${BODY}`, color: SLATE}}>{d.t}</div>
          </Card>
        );
      })}
    </Layer>
  );
}

/* ---------- 08+09 SUBTRACT — four cards flicked off the table, one left ---------- */
const GONE = [
  {t: 'Strangers with opinions', x: -700},
  {t: 'Forty replies to read', x: -390},
  {t: 'Ranked pages and ads', x: -80},
  {t: 'Guessing who to ask', x: 230}
];
function Subtract({T, C}) {
  const a = C.Subtract, e = C.End;
  const settle = seg(T, e - 0.2, 1.1);
  return (
    <Layer T={T} from={a} to={e + 6.5}>
      {GONE.map((g, i) => {
        const inP = seg(T, a + 0.15 + i * 0.13, 0.7);
        const q = draw(T, a + 1.5 + i * 0.55, a + 2.1 + i * 0.55, Easing.linear);
        const out = q * q;
        return (
          <Card key={i} w={280} h={370} z={10 + i}
                x={g.x + 260 * out} y={L(560, 170, inP) - 1500 * out}
                rot={L(15, -3 + i * 2, inP) + 46 * out}
                sc={L(0.85, 1, inP)} op={inP * (1 - clamp(out * 1.6, 0, 1))}
                dim={0.3 * clamp(out * 2, 0, 1)} pad={30}>
            <div style={{
              font: `500 34px/1.28 ${BODY}`, color: SLATE, position: 'relative', display: 'inline'
            }}>{g.t}</div>
          </Card>
        );
      })}
      {/* the one card that stays */}
      <Card w={280} h={370} z={40}
            x={L(560, -430, settle)}
            y={L(560, 170, seg(T, a + 0.7, 0.8)) + L(0, 40, settle)}
            rot={L(15, 0, seg(T, a + 0.7, 0.8))}
            sc={L(0.85, 1, seg(T, a + 0.7, 0.8)) * L(1, 1.42, settle)}
            op={seg(T, a + 0.7, 0.8)} ring={GREEN} pad={26} radius={20}>
        <div style={{
          width: 40, height: 40, borderRadius: '50%', background: NAVY, color: '#fff',
          font: `700 20px/40px ${DISP}`, textAlign: 'center'
        }}>I</div>
        <div style={{font: `700 30px/1.1 ${DISP}`, color: NAVY, marginTop: 18, letterSpacing: '-0.01em'}}>Imran</div>
        <div style={{font: `500 22px/1.2 ${BODY}`, color: SLATE, marginTop: 4}}>cousin</div>
        <div style={{height: 1, background: HAIR, margin: '20px 0 16px'}}></div>
        <div style={{font: `500 19px/1.36 ${BODY}`, color: SLATE}}>
          His mother had the same surgery last year.
        </div>
        <div style={{
          font: `600 13px/1 ${BODY}`, letterSpacing: '.18em', textTransform: 'uppercase',
          color: BLUE, marginTop: 18
        }}>One answer you can act on</div>
      </Card>
      {/* subtract copy — leaves as the end card arrives */}
      <div style={{position: 'absolute', left: 150, top: 150, width: 860}}>
        <div style={Object.assign({}, enter(T, a - 0.25, {y: 14, out: e - 0.5, outDur: 0.4}))}>
          <Eyebrow>What Wi removes</Eyebrow>
        </div>
        <div style={Object.assign({
          font: `700 78px/1.08 ${DISP}`, letterSpacing: '-0.036em', color: '#fff', marginTop: 26
        }, enter(T, a - 0.1, {y: 30, dur: 1, out: e - 0.5, outDur: 0.4}))}>
          We add nothing. We <span style={{color: GREEN}}>subtract</span>.
        </div>
      </div>
      <div style={{position: 'absolute', left: 1080, right: 150, top: 178}}>
        <div style={Object.assign({
          font: `500 36px/1.45 ${BODY}`, color: 'rgba(255,255,255,.62)'
        }, enter(T, a + 2.6, {y: 20, dur: 0.85, out: e - 0.5, outDur: 0.4}))}>
          What is left is one answer, from someone who has actually done it.
        </div>
      </div>
    </Layer>
  );
}

/* ---------- 09 END ---------- */
function EndCard({T, C, showMascot}) {
  const a = C.End;
  const m = seg(T, a + 0.4, 1.3);
  return (
    <Layer T={T} from={a} to={a + 6.5}>
      {showMascot === false ? null : (
        <img src="assets/wi-mascot.png" alt="Wi" style={{
          position: 'absolute', right: 30, bottom: -10, width: 360, height: 'auto',
          filter: 'drop-shadow(0 30px 50px rgba(0,0,0,.45))',
          transform: `translateY(${(1 - m) * 260 - 7 * m * Math.sin((T - a) * 1.5)}px) rotate(${(1 - m) * 6}deg)`,
          opacity: m
        }} />
      )}
      <div style={{position: 'absolute', left: 760, top: 300, width: 740}}>
        <div style={Object.assign({
          font: `700 96px/1.05 ${DISP}`, letterSpacing: '-0.038em', color: '#fff'
        }, enter(T, a + 0.5, {y: 38, dur: 1.05}))}>
          Wi knows —<br />who knows.
        </div>
        <div style={Object.assign({
          font: `500 36px/1.38 ${BODY}`, color: 'rgba(255,255,255,.6)', marginTop: 28
        }, enter(T, a + 1.8, {y: 20, dur: 0.9}))}>
          The answer layer built on the people you already trust.
        </div>
        <div style={Object.assign({
          font: `600 22px/1 ${BODY}`, letterSpacing: '.2em', textTransform: 'uppercase',
          color: 'rgba(255,255,255,.38)', marginTop: 52
        }, enter(T, a + 2.9, {y: 16, dur: 0.8}))}>Wi Intelligence · Android-first</div>
      </div>
    </Layer>
  );
}

/* ---------- persistent mark, stands down while Wi's own card is on the table ---------- */
function WiMark({T, C}) {
  const r = (at) => draw(T, at - 0.4, at, Easing.easeInOutSine);
  const away = clamp(1 - r(C.Today - 0.2) + r(C.Meet - 0.1) - r(C.Mechanic - 0.1)
    + r(C.Mechanic + 6.5) - r(C.Trust - 0.1) + r(C.End - 0.2), 0, 1);
  return (
    <div style={{
      position: 'absolute', left: 150, bottom: 74, display: 'flex', alignItems: 'center', gap: 15,
      opacity: (1 - away) * 0.9, transform: `translateY(${away * 22}px)`
    }}>
      <img src="assets/wi-wordmark.png" alt="Wi" style={{width: 84, height: 84, display: 'block'}} />
    </div>
  );
}

/* ---------- the piece ---------- */
function Piece(props) {
  const {T, CUES} = useComposition();
  const C = CUES;
  return (
    <div data-screen-label={`t=${T.toFixed(0)}s`} style={{
      position: 'absolute', inset: 0, background: NAVY, overflow: 'hidden', fontFamily: BODY
    }}>
      {/* the table: a soft pool of light, so cards read as objects lying on it */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(115% 78% at 50% 34%, #1B4166 0%, ${NAVY} 46%, ${DEEP} 100%)`
      }}></div>
      <Moment T={T} C={C} />
      <TodayHead T={T} C={C} />
      <AnswerCards T={T} C={C} />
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

function WiPitchCards(props) {
  return (
    <CompositionStage width={1920} height={1080} bg={NAVY}
      scenes={window.OM_SCENES} playback={window.OM_PLAYBACK}>
      <Piece showMascot={props.showMascot} />
    </CompositionStage>
  );
}
window.WiPitchCards = WiPitchCards;
if (typeof module !== 'undefined') module.exports = {WiPitchCards};
