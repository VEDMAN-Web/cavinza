'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { rupees, whatsapp } from '@/lib/site';
import { tint } from '@/lib/scent';
import { Bottle } from './Pic';
import Icon from './Icon';
import Lines from './Lines';
import { useStore } from './Store';

const MENU = [['All perfumes', '/perfumes'], ['Perfume for men', '/perfumes/men'], ['Perfume for women', '/perfumes/women'], ['Unisex perfume', '/perfumes/unisex'], ['Scent finder', '/scent-finder'], ['Gift boxes', '/gifts'], ['Perfume notes', '/perfume-notes'], ['Our story', '/our-story'], ['Our shop in Vapi', '/perfume-shop-vapi'], ['Journal', '/journal'], ['Saved perfumes', '/saved'], ['Track an order', '/track']];
const MOOD = { day: 'every day morning work office', eve: 'evening night date', occ: 'wedding festival occasion' };
const START = ['sweet-reveria', 'purple-euphoria', 'blue-velvet', 'rose-mist', 'desert-angel'];
const Close = ({ shut }) => <button className="ic" aria-label="Close" onClick={shut}><Icon name="close" /></button>;

export default function Panels() {
  const { open, setOpen, toast, shop } = useStore(), path = usePathname(), box = useRef(), back = useRef();
  const shut = () => setOpen('');
  useEffect(() => { setOpen(''); }, [path, setOpen]);
  useEffect(() => {
    if (!open) return;
    back.current = document.activeElement;
    box.current?.querySelector('input,button')?.focus();
    const key = (e) => {
      if (e.key === 'Escape') setOpen('');
      if (e.key !== 'Tab' || !box.current) return;
      const f = [...box.current.querySelectorAll('a[href],button:not([disabled]),input')], first = f[0], last = f.at(-1);
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', key);
    document.documentElement.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', key); document.documentElement.style.overflow = ''; back.current?.focus?.(); };
  }, [open, setOpen]);
  return (
    <>
      {open && <button className="ov" aria-label="Close" tabIndex={-1} onClick={shut} />}
      {open === 'bag' && <aside ref={box} className="drw glass" role="dialog" aria-modal="true" aria-label="Your bag"><BagPanel shut={shut} /></aside>}
      {open === 'menu' && (
        <aside ref={box} className="drw glass" role="dialog" aria-modal="true" aria-label="Menu" style={{ gap: 6 }}>
          <div className="row sp" style={{ marginBottom: 8 }}><img src="/img/word.svg" width="120" height="24" alt="Cavinza" style={{ height: 24, width: 'auto' }} /><Close shut={shut} /></div>
          <ul style={{ flex: 1, overflow: 'auto' }}>{MENU.map(([n, href]) => <li key={href} style={{ borderTop: '1px solid var(--ln)' }}><Link className="dsp" style={{ display: 'flex', alignItems: 'center', minHeight: 46, fontSize: 18 }} href={href} onClick={shut}>{n}</Link></li>)}</ul>
          <a className="btn bg" href={whatsapp(shop.whatsapp)}>Chat on WhatsApp</a>
        </aside>)}
      {open === 'search' && <div ref={box} className="srch glass stack" role="dialog" aria-modal="true" aria-label="Search"><Search shut={shut} /></div>}
      <div role="status">{toast && <div className="tst glass">{toast}</div>}</div>
    </>
  );
}

function BagPanel({ shut }) {
  const { lines, total } = useStore();
  return (
    <>
      <div className="row sp"><h2 style={{ fontSize: 21 }}>Your bag</h2><Close shut={shut} /></div>
      {lines.length > 0 ? (
        <>
          <Lines />
          <div className="row sp" style={{ borderTop: '1px solid var(--ln)', paddingTop: 14 }}><span>Total before delivery</span><span className="price">{rupees(total)}</span></div>
          <Link className="btn bg" href="/checkout">Go to checkout</Link><Link className="btn bo" href="/bag">View bag</Link>
        </>
      ) : (
        <div className="stack" style={{ flex: 1, justifyContent: 'center' }}>
          <h3>Your bag is empty</h3><p className="j">Not sure where to begin? Three quick questions will find the perfume that suits you.</p>
          <Link className="btn bg" href="/scent-finder">Find my scent</Link><Link className="btn bo" href="/perfumes">Browse perfumes</Link>
        </div>)}
    </>
  );
}

function Search({ shut }) {
  const { products, by } = useStore(), [q, setQ] = useState(''), t = q.trim().toLowerCase();
  const text = (p) => [p.name, p.families.join(' '), ...p.notes.top, ...p.notes.heart, ...p.notes.base, p.short, MOOD[p.wear]].join(' ').toLowerCase();
  const hits = (t ? products.filter((p) => t.split(/\s+/).every((w) => text(p).includes(w))) : START.map(by).filter(Boolean)).slice(0, 5);
  return (
    <>
      <div className="row" style={{ flexWrap: 'nowrap' }}>
        <label className="fld" style={{ flex: 1 }}><span style={{ color: 'var(--mu)' }}>Search by name, note or mood</span><input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try rose, oud or evening" /></label>
        <span style={{ alignSelf: 'flex-end', marginBottom: 4 }}><Close shut={shut} /></span>
      </div>
      <ul className="bagl">{hits.map((p) => (
        <li key={p.slug} style={tint(p.look.tint)}>
          <Link className="im" href={'/perfumes/' + p.slug} tabIndex={-1} aria-hidden="true" style={{ height: 70 }}><Bottle className="f" p={p} style={{ height: 62 }} /></Link>
          <div><h3><Link href={'/perfumes/' + p.slug} onClick={shut}>{p.name}</Link></h3><p style={{ color: 'var(--mu)', fontSize: 14.5 }}>{p.short}</p></div><span>{rupees(p.price)}</span>
        </li>))}</ul>
      {!hits.length && <p>No perfume matches that. Try a note such as vanilla, rose or sage.</p>}
    </>
  );
}
