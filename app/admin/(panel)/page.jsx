import Link from 'next/link';
import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { db } from '@/lib/db';
import { NAME } from '@/lib/desk';
import { rupees } from '@/lib/site';
import { byCity, byVisit, countingSince, online, perfumeReport, rangeOf, series, totals } from '@/lib/stats';
import Chart from '@/components/admin/Chart';
import Fresh from '@/components/admin/Fresh';
import Icon from '@/components/admin/Icon';
import { OrderRow, Title } from '@/components/admin/Parts';
import PerfumeTable from '@/components/admin/PerfumeTable';
import { Bars, Card, COLOUR, count, Nothing, Panel, Ranges, Ring, Steps, time } from '@/components/admin/Stats';

export const metadata = { title: 'Dashboard' };
const TODO = [['placed', 'To confirm'], ['confirmed', 'To pack'], ['packed', 'To send'], ['shipped', 'With the courier']];

export default async function Page({ searchParams }) {
  await signedIn();
  const days = rangeOf((await searchParams).days), orders = db().collection('orders');
  const [here, { now: t, before: b }, line, perfumes, from, devices, cities, latest, since, ...todo] = await Promise.all([online(), totals(days), series(days), perfumeReport(days), byVisit('from', days, 6), byVisit('device', days), byCity(days, 5),
    orders.find().sort({ createdAt: -1 }).limit(5).toArray(), countingSince(), ...TODO.map(([status]) => orders.countDocuments({ status }))]);
  const labels = line.map((x) => x.label), rate = (x) => (x.people ? (x.orders / x.people) * 100 : 0), out = perfumes.filter((p) => !p.inStock && !p.hidden), stay = (x) => (x.visits ? x.secs / x.visits : 0), when = days === 1 ? 'per hour' : 'per day';
  const best = [...perfumes].sort((x, y) => y.sales - x.sales || y.people - x.people).filter((p) => p.people || p.bottles).slice(0, 6);
  return (
    <div className="in"><Fresh />
      <div className="top0"><Title as="h1" help={help.dashboard}>Dashboard</Title><Ranges days={days} to="/admin" /></div>
      {!since && <p className="tell glass">Visitor counting starts with the first visit from now on. Open the website on your phone, and you will see yourself here within a few seconds.</p>}
      <section className="kpis" aria-label="Numbers">
        <Card icon="pulse" name="Online now" value={count(here)} live="Last 5 minutes" about={help.online} />
        <Card icon="eye" name="Visitors" value={count(t.people)} now={t.people} before={b.people} about={help.visitors} />
        <Card icon="pages" name="Page views" value={count(t.pages)} now={t.pages} before={b.pages} about={help.views} />
        <Card icon="clock" name="Time per visit" value={time(stay(t))} now={stay(t)} before={stay(b)} about={help.stay} />
        <Card icon="parcel" name="Orders" value={count(t.orders)} now={t.orders} before={b.orders} about={help.ordersIn} />
        <Card icon="rupee" name="Sales" value={rupees(t.sales)} now={t.sales} before={b.sales} about={help.sales} />
        <Card icon="bag" name="Added to bag" value={count(t.bag)} now={t.bag} before={b.bag} about={help.bagged} />
        <Card icon="bars" name="Orders per 100 visitors" value={rate(t).toFixed(1)} now={rate(t)} before={rate(b)} about={help.rate} />
      </section>
      <div className="g21"><Panel title={`Visitors and page views ${when}`} more={`/admin/visitors?days=${days}`}><Chart about={`Visitors and page views ${when}`} labels={labels} lines={[{ name: 'Page views', colour: COLOUR.blue, values: line.map((x) => x.pages) }, { name: 'Visitors', colour: COLOUR.wine, values: line.map((x) => x.people) }]} /></Panel>
        <Panel title="From visit to order" about={help.funnel}><Steps t={t} /></Panel></div>
      <div className="g21"><Panel title={`Sales ${when}`} about={help.sales} more="/admin/orders"><Chart about={`Sales ${when}`} bars money labels={labels} lines={[{ name: 'Sales', colour: COLOUR.wine, values: line.map((x) => x.sales) }]} /></Panel>
        <Panel title="Work waiting" about={help.today}><ul className="todo">{TODO.map(([step, name], i) => <li key={step}><Link href={'/admin/orders?step=' + step}><span className={'pill s-' + step}>{NAME[step]}</span>{name}<b className={todo[i] ? 'num on' : 'num'}>{todo[i]}</b></Link></li>)}
          <li><Link href="/admin/perfumes"><span className="pill s-cancelled">Sold out</span>{out.length ? out.slice(0, 2).map((p) => p.name).join(', ') + (out.length > 2 ? ' and more' : '') : 'Everything is in stock'}<b className={out.length ? 'num on' : 'num'}>{out.length}</b></Link></li></ul></Panel></div>
      <Panel title="Best perfumes" about={help.report} more={`/admin/report?days=${days}`}>{best.length ? <PerfumeTable list={best} /> : <Nothing>Nobody has opened a perfume page in this time yet.</Nothing>}</Panel>
      <div className="g3"><Panel title="Where visitors come from" about={help.from}><Bars list={from} none="No visits in this time yet." /></Panel>
        <Panel title="Phones and computers"><Ring list={devices} /></Panel>
        <Panel title="Orders by city"><Bars list={cities} none="No orders in this time yet." /></Panel></div>
      <Panel title="Latest orders" more="/admin/orders">{latest.length ? <ul className="ors all">{latest.map((o) => <OrderRow key={o.number} o={o} />)}</ul> : <p className="none"><Icon name="parcel" />The first order will show up here by itself.</p>}</Panel>
    </div>
  );
}
