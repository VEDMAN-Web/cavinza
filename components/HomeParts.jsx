'use client';
import Link from 'next/link';
import { useState } from 'react';
import { cloud, DAY_SPOTS, FAMILY, inFamily, tint } from '@/lib/scent';
import Card from './Card';
import { altOf, Bottle } from './Pic';
import { useStore } from './Store';

export function Families() {
  const { products } = useStore(), [f, setF] = useState('Warm'), [turn, setTurn] = useState('');
  return (
    <>
      <div className="row sp" style={{ marginBottom: 18 }}>
        <div className="row chs" style={{ gap: 8 }}>{Object.entries(FAMILY).map(([k, v]) => <button key={k} className={'chip' + (k === f ? ' on' : '')} aria-pressed={k === f} onClick={() => { setF(k); setTurn(turn === 'fa' ? 'fb' : 'fa'); }}>{v[0]}</button>)}</div>
        <Link className="tl" href="/perfumes">See all {products.length} perfumes</Link>
      </div>
      <div className={'grid one ' + turn}>{inFamily(products, f).slice(0, 5).map((p, i) => <Card key={p.slug} p={p} i={i} />)}</div>
    </>
  );
}

// stops: three moments of the day, each with a name, a text, the notes and their ingredient pictures.
export function Day({ p, stops, intro }) {
  const [t, setT] = useState(50), n = t < 34 ? 0 : t < 67 ? 1 : 2, s = stops[n];
  return (
    <div className="day">
      {stops.map((x, i) => <i key={x.name} className={i === n ? 'sky on' : 'sky'} style={tint(x.tint)} aria-hidden="true" />)}
      <div className="dst"><div className="orb2">{stops.map((x, i) => <div key={x.name} className={i === n ? 'cl on' : 'cl'}>{cloud(x.keys, DAY_SPOTS).map((k, j) => <i key={j} className="ing" style={k.style}><b><u className={k.cls} /></b></i>)}</div>)}
        <Bottle className="bt0" p={p} alt={altOf(p)} sizes="155px" loading="lazy" /></div></div>
      <div className="stack" style={{ gap: 13 }}><h2>{p.name}, note by note</h2><p className="j">{intro}</p>
        <div className={'glass ' + (n % 2 ? 'swb' : 'swa')} style={{ borderRadius: 18, padding: '15px 18px', minHeight: 148 }} aria-live="polite"><p key={n + 'a'} style={{ color: 'var(--ac)', fontWeight: 600, fontSize: 14 }}>{s.name}</p><p key={n + 'b'} className="dsp" style={{ '--n': 1, fontSize: 20, lineHeight: 1.35, margin: '2px 0 5px' }}>{s.notes}</p><p key={n + 'c'} className="j" style={{ '--n': 2 }}>{s.text}</p></div>
        <div className="row"><Link className="btn bg" href={'/perfumes/' + p.slug}>Shop {p.name}</Link></div></div>
      <div className="scr"><input type="range" min="0" max="100" value={t} aria-label="Time since you sprayed the perfume" aria-valuetext={s.name} onChange={(e) => setT(+e.target.value)} />
        <div className="lb">{stops.map((x, i) => <button key={x.name} className={i === n ? 'on' : ''} onClick={() => setT(i * 50)}>{x.name}</button>)}</div></div>
    </div>
  );
}
