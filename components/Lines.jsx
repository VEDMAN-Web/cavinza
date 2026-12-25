'use client';
import Link from 'next/link';
import { rupees } from '@/lib/site';
import { tint } from '@/lib/scent';
import { altOf, Bottle } from './Pic';
import Icon from './Icon';
import { useStore } from './Store';

export const lineName = (l) => (l.box ? 'Gift box of three' : l.items[0].name);

// The list of perfumes in the bag: in the side panel, on the bag page and at checkout.
export default function Lines({ fixed = false, sub }) {
  const { lines, add } = useStore();
  return (
    <ul className="bagl">{lines.map((l) => {
      const p = l.items[0], step = (n) => add({ slugs: l.slugs, note: l.note }, n), name = lineName(l), img = <Bottle className="f" slug={p.slug} alt={altOf(p)} />;
      return (
        <li key={l.slugs.join() + l.note} style={tint(p.look.tint)}>
          {fixed ? <span className="im">{img}</span> : <Link className="im" href={l.box ? '/gifts' : '/perfumes/' + p.slug} aria-label={name}>{img}</Link>}
          <div><h3>{name}</h3>
            {l.box ? <p style={{ color: 'var(--mu)', fontSize: 14.5, lineHeight: 1.4 }}>{l.items.map((x) => x.name).join(', ')}{l.note && <><br />Note: {l.note}</>}</p> : sub && <p style={{ color: 'var(--mu)', fontSize: 14.5 }}>{sub}</p>}
            {fixed ? <p style={{ color: 'var(--mu)', fontSize: 14.5 }}>Quantity {l.q}</p> : (
              <div className="row" style={{ gap: 2, marginLeft: -12 }}>
                <button className="ic" aria-label={`One less ${name}`} onClick={() => step(-1)}><Icon name="less" /></button><span style={{ minWidth: 18, textAlign: 'center' }}>{l.q}</span>
                <button className="ic" aria-label={`One more ${name}`} disabled={l.q >= 10} onClick={() => step(1)}><Icon name="more" /></button>
              </div>)}
          </div>
          <span style={{ fontWeight: 500 }}>{rupees(l.amount)}</span>
        </li>);
    })}</ul>
  );
}
export const orderText = (lines, total) => ['Hello Cavinza, I would like to order:', ...lines.map((l) => `${l.q} x ${l.box ? `Gift box (${l.items.map((p) => p.name).join(', ')})${l.note ? `, note: ${l.note}` : ''}` : l.items[0].name}`), `Total before delivery: ${rupees(total)}`].join('\n');
