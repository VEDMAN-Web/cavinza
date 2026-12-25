'use client';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { cloud, keysOf, tint } from '@/lib/scent';
import { altOf, Bottle } from './Pic';
import { still } from './motion';

const STAY = 3000; // how long each perfume stays, in milliseconds
const DUST = { pink: ['#F59DB6', '#FFD3C2', '#D9B4F2'], lilac: ['#B79BEE', '#F3AED0', '#A9C1F7'], sky: ['#93BCF2', '#BBA9F0', '#F6B3C6'], butter: ['#F3C75F', '#F9B08E', '#F6AFC8'], peach: ['#F5B07E', '#F2CB72', '#EE9FB0'] };

export default function Hero({ list }) {
  const [now, setNow] = useState(0), [moved, setMoved] = useState(false), p = list[now], [first, ...rest] = p.name.split(' ');
  const clouds = useMemo(() => list.map((x) => cloud(keysOf(x)).map((k, n) => <i key={n} className="ing" style={k.style}><b><u className={k.cls} /></b></i>)), [list]);
  const root = useRef(), orb = useRef(), dust = useRef(), live = useRef({});

  const pick = (i) => { const s = live.current; i %= list.length; s.time = 0; s.burst = 24; s.wait = 12; setNow(i); setMoved(true); };
  useEffect(() => { live.current.next = () => pick(now + 1); live.current.colours = DUST[p.look.tint]; });

  useEffect(() => {
    if (still()) return;
    const s = Object.assign(live.current, { time: 0, free: 0, tx: 0, ty: 0, cx: 0, cy: 0, dots: [], burst: 0, wait: 0, seen: true }), el = root.current;
    const controls = (e) => !!e.target.closest('.dots');
    const on = {
      pointermove: (e) => { if (e.pointerType === 'touch') return; const r = el.getBoundingClientRect(); s.tx = ((e.clientX - r.left) / r.width) * 2 - 1; s.ty = ((e.clientY - r.top) / r.height) * 2 - 1; },
      pointerleave: () => { s.over = false; s.tx = s.ty = 0; },
      pointerover: (e) => { if (e.pointerType !== 'touch') s.over = controls(e); },
      pointerdown: (e) => { if (controls(e)) s.free = performance.now() + 5000; },
      focusin: (e) => { s.focus = e.target.matches(':focus-visible'); }, focusout: () => { s.focus = false; },
    };
    for (const k in on) el.addEventListener(k, on[k]);
    const eye = new IntersectionObserver((e) => { s.seen = e.at(-1).isIntersecting; });
    eye.observe(el);
    const size = new ResizeObserver(([e]) => { s.w = Math.round(e.contentRect.width); s.h = Math.round(e.contentRect.height); });
    size.observe(dust.current);
    let frame, last;
    const tick = (t) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(400, t - (last ?? t)); last = t;
      if (!s.seen || !dust.current) return;
      drift(s, orb.current, dust.current);
      const hold = !!(s.over || s.focus || t < s.free); // wait while someone is choosing
      if (hold !== s.held) { s.held = hold; el.toggleAttribute('data-hold', hold); }
      if (!hold && (s.time += dt) >= STAY) { s.time = 0; s.next(); }
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); eye.disconnect(); size.disconnect(); for (const k in on) el.removeEventListener(k, on[k]); };
  }, []);

  const on = (i) => (i === now ? ' on' : i === (now + 1) % list.length ? ' next' : ''); // the next one is drawn ahead, so the change does not stutter
  const word = !moved ? '' : now % 2 ? 'swb' : 'swa'; // the first name is simply there
  return (
    <section className="hero hbig" ref={root}>
      {list.map((x, i) => <div key={x.slug} className={`mesh sky-${x.look.tint}${on(i)}`} aria-hidden="true" />)}
      <canvas ref={dust} aria-hidden="true" />
      <div className="w">
        <h1>Luxury perfume for those who leave an impression</h1>
        <div className="big">
          <Link className="hit" href={'/perfumes/' + p.slug} aria-label={'See ' + p.name} />
          <p className={'dsp bl ' + word} aria-hidden="true"><span key={p.slug}>{first}</span></p>
          <div className="stage"><div className="orb" ref={orb}>
            {list.map((x, i) => <div key={x.slug} className={'bed' + on(i)} style={tint(x.look.tint)}><div className="halo" /><div className="disc" /></div>)}
            {list.map((x, i) => <div key={x.slug} className={i === now ? 'cl on' : 'cl'} aria-hidden="true">{clouds[i]}</div>)}
            <div className="hb">{list.map((x, i) => <span key={x.slug} className={on(i).trim()}><Bottle p={x} alt={altOf(x)} sizes="213px" fetchPriority={i ? 'low' : 'high'} /></span>)}</div>
          </div></div>
          <p className={'dsp br ' + word} aria-hidden="true"><span key={p.slug}>{rest.join(' ')}</span></p>
        </div>
        <div className="row"><Link className="btn bg" href="/perfumes">Shop all perfumes</Link><Link className="btn bo" href="/scent-finder">Find my scent</Link></div>
        <div className="dots">{list.map((x, i) => <button key={x.slug} className={i === now ? 'on' : ''} aria-label={'Show ' + x.name} aria-current={i === now} onClick={() => i !== now && pick(i)}><i /></button>)}</div>
      </div>
    </section>
  );
}

// Follows the pointer gently and draws the fine perfume mist.
function drift(s, orb, canvas) {
  s.cx += (s.tx - s.cx) * 0.06; s.cy += (s.ty - s.cy) * 0.06;
  const cl = orb.querySelector('.cl.on'); // only the ingredients on show follow the pointer
  if (cl && (cl !== s.cl || Math.abs(s.cx - (s.lx || 0)) + Math.abs(s.cy - (s.ly || 0)) > 0.002)) {
    s.cl = cl; s.lx = s.cx; s.ly = s.cy;
    for (const el of [cl, orb.lastElementChild]) { el.style.setProperty('--px', s.cx.toFixed(3)); el.style.setProperty('--py', s.cy.toFixed(3)); }
  }
  const { w, h } = s;
  if (!w) return;
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  const g = canvas.getContext('2d');
  if (s.wait > 0) s.wait--;
  else if (s.burst > 0 || Math.random() < 0.12) {
    const r = canvas.getBoundingClientRect(), q = orb.getBoundingClientRect(), x = q.left - r.left, y = q.top - r.top + q.height * 0.16, big = s.burst > 0;
    if (big) s.burst--;
    for (let i = 0; i < (big ? 5 : 1); i++) {
      const a = big ? Math.random() * 6.283 : -1.57 + (Math.random() - 0.5), v = big ? 1.5 + Math.random() * 5.5 : 0.5 + Math.random() * 0.6;
      s.dots.push({ x: x + (big ? 0 : (Math.random() - 0.5) * 300), y: y + (big ? 0 : 60 + Math.random() * 240), a: Math.cos(a) * v, b: Math.sin(a) * v - (big ? 1 : 0), life: 1, fade: 0.008 + Math.random() * 0.012, r: 1.2 + Math.random() * 3.4, c: s.colours[i % 3] });
    }
  }
  if (!s.dots.length) return;
  g.clearRect(0, 0, w, h);
  s.dots = s.dots.filter((d) => d.life > 0);
  for (const d of s.dots) {
    d.x += d.a; d.y += d.b; d.a *= 0.972; d.b = d.b * 0.972 - 0.008; d.life -= d.fade;
    g.globalAlpha = Math.max(0, Math.min(1, d.life * 1.4)) * 0.7; g.fillStyle = d.c; g.beginPath(); g.arc(d.x, d.y, d.r * (0.5 + d.life * 0.5), 0, 6.3); g.fill();
  }
  g.globalAlpha = 1;
}
