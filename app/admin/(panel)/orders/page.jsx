import Form from 'next/form';
import Link from 'next/link';
import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { db } from '@/lib/db';
import { NAME } from '@/lib/desk';
import Fresh from '@/components/admin/Fresh';
import Icon from '@/components/admin/Icon';
import { OrderRow, Title } from '@/components/admin/Parts';

export const metadata = { title: 'Orders' };
const SIZE = 25, one = (v) => (typeof v === 'string' ? v.trim().slice(0, 80) : '');

function search(q) {
  if (!q) return {};
  const safe = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), digits = q.replace(/\D/g, '').replace(/^(?:0|91)(?=\d{10}$)/, '');
  return { $or: [{ number: { $regex: safe.replace(/\s/g, ''), $options: 'i' } }, { 'customer.name': { $regex: safe, $options: 'i' } }, ...(digits.length > 3 && /^[\d\s+-]+$/.test(q) ? [{ 'customer.phone': { $regex: digits } }] : [])] };
}

export default async function Page({ searchParams }) {
  await signedIn();
  const all = await searchParams, q = one(all.q), step = Object.hasOwn(NAME, one(all.step)) ? one(all.step) : '';
  const orders = db().collection('orders'), match = search(q);
  const by = Object.fromEntries((await orders.aggregate([{ $match: match }, { $group: { _id: '$status', n: { $sum: 1 } } }]).toArray()).map((g) => [g._id, g.n]));
  const every = Object.values(by).reduce((a, n) => a + n, 0), n = step ? by[step] || 0 : every;
  const pages = Math.max(1, Math.ceil(n / SIZE)), page = Math.min(pages, Math.max(1, parseInt(one(all.page), 10) || 1)), from = (page - 1) * SIZE;
  const rows = await orders.find({ ...match, ...(step && { status: step }) }).sort({ createdAt: -1 }).skip(from).limit(SIZE).toArray();
  const to = (change) => '/admin/orders?' + new URLSearchParams(Object.entries({ q, step, ...change }).filter(([, v]) => v));
  return (
    <div className="in"><Fresh />
      <div className="top0"><Title as="h1" help={help.orders}>Orders</Title>
        <Form action="/admin/orders" className="find" role="search">{step && <input type="hidden" name="step" value={step} />}
          <input key={q} type="search" name="q" defaultValue={q} placeholder="Order number, name or phone" aria-label="Search orders" enterKeyHint="search" /><button className="btn bo"><Icon name="search" />Search</button></Form></div>
      <nav className="stp" aria-label="Show orders by step">{[['', 'All', every], ...Object.entries(NAME).map(([k, name]) => [k, name, by[k] || 0])].map(([k, name, c]) => <Link key={k} className={k === step ? 'chip on' : 'chip'} aria-current={k === step ? 'true' : undefined} href={to({ step: k })}>{name}<b>{c}</b></Link>)}</nav>
      {q && <p className="res">{n === 1 ? '1 order' : `${n} orders`} for “{q}”. <Link className="nl" href={to({ q: '' })}>Clear the search</Link></p>}
      {n ? <ul className="ors all">{rows.map((o) => <OrderRow key={o.number} o={o} />)}</ul>
        : <p className="none glass pn"><Icon name="parcel" />{q ? 'No order matches this search. Try only the last digits of the phone number.' : step ? 'No orders are on this step.' : 'No orders yet. The first one will show up here by itself.'}</p>}
      {pages > 1 && <nav className="pgs" aria-label="Pages">{page > 1 ? <Link className="btn bo sm" href={to({ page: page - 1 })}><Icon name="back" />Newer</Link> : <span />}<span>{from + 1} to {from + rows.length} of {n}</span>{page < pages ? <Link className="btn bo sm" href={to({ page: page + 1 })}>Older<Icon name="go" /></Link> : <span />}</nav>}
    </div>
  );
}
