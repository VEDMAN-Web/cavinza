import Link from 'next/link';
import Icon from './Icon';
import { Title } from './Parts';
import { RANGES } from '@/lib/stats';

// Pieces of the dashboard that need no script in the browser.
export const COLOUR = { wine: '#A83A66', blue: '#5B8BD9', gold: '#D08A3E' };
export const time = (s) => (s < 60 ? `${Math.round(s)} s` : `${Math.floor(s / 60)} min ${Math.round(s % 60)} s`);
export const count = (n) => n.toLocaleString('en-IN');

export const Ranges = ({ days, to }) => <nav className="rng" aria-label="Time">{RANGES.map(([n, name]) => <Link key={n} href={`${to}?days=${n}`} scroll={false} className={n === days ? 'on' : undefined} aria-current={n === days ? 'true' : undefined}>{name}</Link>)}</nav>;

// now and before are numbers for this time and the time before it.
export function Card({ icon, name, value, now, before, about, live }) {
  const by = before ? Math.round(((now - before) / before) * 100) : null;
  return (
    <div className={live ? 'glass kpi live' : 'glass kpi'}><span className="ki"><Icon name={icon} /></span><Title as="h2" help={about}>{name}</Title><b>{value}</b>
      <small>{live ? <><i className="dot" />{live}</> : by === null ? 'No earlier numbers yet' : by === 0 ? 'Same as before' : <><span className={by > 0 ? 'up' : 'dn'}><Icon name={by > 0 ? 'up' : 'down'} />{Math.abs(by)}%</span> than before</>}</small></div>
  );
}
export function Panel({ title, about, more, side, className = '', children }) {
  return <section className={'glass pn ' + className}><div className="hd"><Title help={about}>{title}</Title>{side}{more && <Link className="tl" href={more}>See all</Link>}</div>{children}</section>;
}
export const Nothing = ({ children }) => <p className="none"><Icon name="pulse" />{children}</p>;

// link: gives the plain name of a page and makes it open that page.
// Names with a number and a bar behind it. All bars share one colour, because they show one thing.
export function Bars({ list, none, link }) {
  if (!list.length) return <Nothing>{none}</Nothing>;
  const most = Math.max(...list.map((x) => x.n)), all = list.reduce((a, x) => a + x.n, 0);
  return <ul className="brs">{list.map((x) => <li key={x.name}><span>{link ? <a href={x.name} target="_blank">{link(x.name)}</a> : x.name}</span><b>{count(x.n)}<small>{Math.round((x.n / all) * 100)}%</small></b><i style={{ '--v': x.n / most }} /></li>)}</ul>;
}
export function Ring({ list }) {
  const all = list.reduce((a, x) => a + x.n, 0), colours = { Phone: COLOUR.wine, Computer: COLOUR.blue, Tablet: COLOUR.gold };
  if (!all) return <Nothing>No visits in this time yet.</Nothing>;
  let at = 0;
  return (
    <div className="ring"><svg viewBox="0 0 120 120" role="img" aria-label={list.map((x) => `${x.name} ${Math.round((x.n / all) * 100)}%`).join(', ')}>{list.map((x) => { const part = x.n / all, from = at; at += part; return <circle key={x.name} cx="60" cy="60" r="48" pathLength="100" stroke={colours[x.name]} strokeDasharray={`${Math.max(0.5, part * 100 - (list.length > 1 ? 1.4 : 0))} 100`} strokeDashoffset={-from * 100} />; })}</svg>
      <ul>{list.map((x) => <li key={x.name}><i style={{ background: colours[x.name] }} />{x.name}<b>{Math.round((x.n / all) * 100)}%</b><small>{count(x.n)}</small></li>)}</ul></div>
  );
}
// From a visit to an order. Each step is a part of the first one.
export function Steps({ t }) {
  const steps = [['Came to the website', t.people], ['Looked at a perfume', t.perfume], ['Put one in the bag', t.bag], ['Went to checkout', t.checkout], ['Placed an order', t.order]];
  return <ol className="fnl">{steps.map(([name, n]) => <li key={name} style={{ '--v': t.people ? n / t.people : 0 }}><span>{name}</span><b>{count(n)}</b><small>{t.people ? Math.round((n / t.people) * 100) : 0}%</small></li>)}</ol>;
}
