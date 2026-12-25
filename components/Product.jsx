'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { cloud, icon, keysOf } from '@/lib/scent';
import { rupees, whatsapp } from '@/lib/site';
import Icon from './Icon';
import { altOf, Bottle, Scene } from './Pic';
import { useStore } from './Store';
import { flyToBag } from './motion';

export function Ingredients({ p }) {
  return <div className="orb" aria-hidden="true"><div className="cl on">{cloud(keysOf(p)).map((k, i) => <i key={i} className="ing" style={k.style}><b><u className={k.cls} /></b></i>)}</div></div>;
}

export function Gallery({ p }) {
  const [view, setView] = useState(0), scene = p.slug === 'desert-angel' ? 'scene-story' : 'scene-collection';
  const thumbs = [['Front of the bottle', <Bottle key="f" p={p} sizes="27px" />], ...(p.photos && !p.photos.side ? [] : [['Side of the bottle', <Bottle key="q" p={p} side sizes="27px" />]]), ['In a setting', <Scene key="s" className="cv2" name={scene} sizes="48px" />]];
  return (
    <div><div className="gal"><Ingredients p={p} />
      {view === thumbs.length - 1 ? <Scene className="cover" name={scene} alt={p.name + ' with the Cavinza collection'} /> : <Bottle key={view} p={p} side={view === 1} alt={altOf(p)} sizes="213px" fetchPriority="high" />}</div>
      <div className="th glass">{thumbs.map(([l, img], i) => <button key={l} className={i === view ? 'on' : ''} aria-label={l} aria-pressed={i === view} onClick={() => setView(i)}>{img}</button>)}</div>
    </div>
  );
}

export function Buy({ p, url }) {
  const { add, setOpen, wish, toggleWish, shop } = useStore(), [q, setQ] = useState(1), saved = wish.includes(p.slug), main = useRef(), [bar, setBar] = useState(false);
  useEffect(() => { const eye = new IntersectionObserver(([e]) => setBar(!e.isIntersecting && e.boundingClientRect.top < 0)); eye.observe(main.current); return () => eye.disconnect(); }, []);
  const put = (e) => { flyToBag(e.currentTarget); add({ slugs: [p.slug] }, q); setTimeout(() => setOpen('bag'), 650); };
  return (
    <>
      <div className="row" style={{ alignItems: 'baseline' }}><span style={{ fontSize: 24, fontWeight: 600, lineHeight: 1 }}>{rupees(p.price)}</span><span style={{ color: 'var(--mu)' }}>50 ml eau de parfum, inclusive of all taxes</span></div>
      <div className="row" style={{ flexWrap: 'nowrap' }}>
        <div className="qty glass"><button className="ic" aria-label="One less" disabled={q < 2} onClick={() => setQ(q - 1)}><Icon name="less" /></button><span aria-live="polite">{q}</span><button className="ic" aria-label="One more" disabled={q > 9} onClick={() => setQ(q + 1)}><Icon name="more" /></button></div>
        <button ref={main} className="btn bg full" disabled={!p.inStock} onClick={put}>{p.inStock ? 'Add to bag' : 'Sold out'}</button>
      </div>
      <div className="row"><button className="btn bo" style={{ flex: 1 }} aria-pressed={saved} onClick={() => toggleWish(p.slug)}>{saved ? 'Saved' : 'Save for later'}</button><a className="btn bo" style={{ flex: 1 }} href={whatsapp(shop.whatsapp, `Hello Cavinza, I would like to order ${q} x ${p.name} (50 ml).\n${url}`)}>Order on WhatsApp</a></div>
      {bar && p.inStock && createPortal(<div className="buybar glass"><Bottle p={p} sizes="27px" /><div><b>{p.name}</b>{rupees(p.price)}</div><button className="btn bg" onClick={() => { add({ slugs: [p.slug] }, q); setOpen('bag'); }}>Add to bag</button></div>, document.getElementById('top'))}
    </>
  );
}
export const NoteIcons = ({ keys }) => <div className="gs" aria-hidden="true">{keys.map((k) => <i key={k} className={icon(k)} />)}</div>;
