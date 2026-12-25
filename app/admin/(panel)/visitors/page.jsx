import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { when } from '@/lib/desk';
import { byHour, byVisit, countingSince, namer, online, onlineList, rangeOf, series, topPages, totals } from '@/lib/stats';
import Chart from '@/components/admin/Chart';
import Fresh from '@/components/admin/Fresh';
import { Title } from '@/components/admin/Parts';
import Skip from '@/components/admin/Skip';
import { Bars, Card, COLOUR, count, Nothing, Panel, Ranges, Ring, time } from '@/components/admin/Stats';

export const metadata = { title: 'Visitors' };
export default async function Page({ searchParams }) {
  await signedIn();
  const days = rangeOf((await searchParams).days);
  const [here, live, { now: t, before: b }, line, hours, from, devices, pages, landing, since, name] = await Promise.all([online(), onlineList(), totals(days), series(days), byHour(days), byVisit('from', days, 10), byVisit('device', days), topPages(days, 10), byVisit('landing', days, 10), countingSince(), namer()]);
  const each = (x) => (x.visits ? x.pages / x.visits : 0), stay = (x) => (x.visits ? x.secs / x.visits : 0), per = days === 1 ? 'per hour' : 'per day';
  return (
    <div className="in"><Fresh every={10} />
      <div className="top0"><Title as="h1" help={help.counting}>Visitors</Title><Ranges days={days} to="/admin/visitors" /></div>
      <section className="kpis six" aria-label="Numbers">
        <Card icon="pulse" name="Online now" value={count(here)} live="Last 5 minutes" about={help.online} />
        <Card icon="eye" name="Visitors" value={count(t.people)} now={t.people} before={b.people} about={help.visitors} />
        <Card icon="people" name="Came back" value={count(t.again)} now={t.again} before={b.again} about={help.again} />
        <Card icon="today" name="Visits" value={count(t.visits)} now={t.visits} before={b.visits} about={help.visits} />
        <Card icon="pages" name="Pages per visit" value={each(t).toFixed(1)} now={each(t)} before={each(b)} />
        <Card icon="clock" name="Time per visit" value={time(stay(t))} now={stay(t)} before={stay(b)} about={help.stay} />
      </section>
      <div className="g21"><Panel title={`Visitors and page views ${per}`}><Chart about={`Visitors and page views ${per}`} labels={line.map((x) => x.label)} lines={[{ name: 'Page views', colour: COLOUR.blue, values: line.map((x) => x.pages) }, { name: 'Visitors', colour: COLOUR.wine, values: line.map((x) => x.people) }]} /></Panel>
        <Panel title="On the website now" side={<span className={here ? 'num on' : 'num'}>{here}</span>}>{live.length ? <ul className="lve">{live.map((v) => <li key={v._id}><i className="dot" /><span><b>{name(v.now)}</b><small>{v.device}, {v.from}</small></span></li>)}</ul> : <Nothing>Nobody is on the website just now.</Nothing>}</Panel></div>
      <div className="g3"><Panel title="Where they come from" about={help.from}><Bars list={from} none="No visits in this time yet." /></Panel><Panel title="Most opened pages"><Bars link={name} list={pages} none="No pages opened yet." /></Panel><Panel title="First page they see" about={help.landing}><Bars link={name} list={landing} none="No visits in this time yet." /></Panel></div>
      <div className="g21"><Panel title="Busiest hours of the day" about={help.hoursOfDay}><Chart about="Visits by hour of the day" bars labels={hours.map((h) => h.label)} lines={[{ name: 'Visits', colour: COLOUR.wine, values: hours.map((h) => h.visits) }]} /></Panel><Panel title="Phones and computers"><Ring list={devices} /></Panel></div>
      <Panel title="Your own visits" about={help.skip}><Skip />{since && <p className="j res">Visits have been counted since {when(since)}.</p>}</Panel>
    </div>
  );
}
