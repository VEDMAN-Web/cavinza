import Link from 'next/link';
import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { db } from '@/lib/db';
import { dayStart } from '@/lib/desk';
import { allPerfumes, picOf } from '@/lib/perfumes';
import { tint } from '@/lib/scent';
import { rupees } from '@/lib/site';
import Fresh from '@/components/admin/Fresh';
import Icon from '@/components/admin/Icon';
import { OrderRow, Title } from '@/components/admin/Parts';
import Photo from '@/components/admin/Photo';

export const metadata = { title: 'Today' };
const LISTS = [
  ['placed', 'Waiting to be confirmed', help.toConfirm, 'No new orders to confirm.'],
  ['confirmed', 'To pack', help.toPack, 'Nothing to pack just now.'],
  ['packed', 'To send with the courier', help.toSend, 'No parcels are waiting for the courier.'],
  ['shipped', 'On the way', help.onWay, 'No parcels are on the way.'],
];
const SHOWN = 4;

async function load() {
  const orders = db().collection('orders');
  const sold = async (since) => (await orders.aggregate([{ $match: { createdAt: { $gte: since }, status: { $ne: 'cancelled' } } }, { $group: { _id: null, n: { $sum: 1 }, sum: { $sum: '$total' } } }]).toArray())[0] || { n: 0, sum: 0 };
  // Oldest first, because the customer who has waited longest comes first.
  const list = async (status) => ({ n: await orders.countDocuments({ status }), rows: await orders.find({ status }).sort({ createdAt: 1 }).limit(SHOWN).toArray() });
  const [today, week, products, ...lists] = await Promise.all([sold(dayStart()), sold(dayStart(6)), allPerfumes(), ...LISTS.map((l) => list(l[0]))]);
  return { today, week, lists, out: products.filter((p) => !p.inStock && !p.hidden) };
}

export default async function Page() {
  await signedIn();
  const { today, week, lists, out } = await load(), count = (n) => (n === 1 ? '1 order' : `${n} orders`);
  return (
    <div className="in"><Fresh />
      <div className="top0"><Title as="h1" help={help.today}>Today</Title><p className="date">{new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long' })}</p></div>
      <section className="glass figs" aria-label="Sales">
        <div><Title as="h2" help={help.sales}>Sales today</Title><p><b>{rupees(today.sum)}</b>{count(today.n)}</p></div>
        <div><Title as="h2" help={help.sales}>Last 7 days</Title><p><b>{rupees(week.sum)}</b>{count(week.n)}</p></div>
      </section>
      <div className="duo start">{[[0, 1], [2, 3]].map((side) => <div key={side} className="col">{side.map((i) => { const [step, name, about, none] = LISTS[i], { n, rows } = lists[i]; return (
        <section key={step} className="glass pn"><div className="hd"><Title help={about}>{name}</Title><span className={n ? 'num on' : 'num'}>{n}</span></div>
          {n ? <ul className="ors">{rows.map((o) => <OrderRow key={o.number} o={o} brief />)}</ul> : <p className="none"><Icon name="tick" />{none}</p>}
          {n > SHOWN && <Link className="tl" href={'/admin/orders?step=' + step}>See all {n}</Link>}
        </section>); })}
        {side[0] === 2 && <section className="glass pn"><div className="hd"><Title help={help.soldOut}>Sold out</Title><span className={out.length ? 'num on' : 'num'}>{out.length}</span></div>
        {out.length ? <ul className="outs">{out.map((p) => <li key={p.slug}><Link className="chip" style={tint(p.look.tint)} href={'/admin/perfumes/' + p.slug}><Photo src={picOf(p)} />{p.name}</Link></li>)}</ul> : <p className="none"><Icon name="tick" />Every perfume is in stock.</p>}
        </section>}</div>)}
      </div>
    </div>
  );
}
