import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { perfumeReport, rangeOf } from '@/lib/stats';
import Fresh from '@/components/admin/Fresh';
import { Title } from '@/components/admin/Parts';
import PerfumeTable from '@/components/admin/PerfumeTable';
import Save from '@/components/admin/Save';
import { Bars, Panel, Ranges } from '@/components/admin/Stats';

export const metadata = { title: 'Perfume report' };
const SORTS = ['people', 'bag', 'orders', 'bottles', 'sales'];
export default async function Page({ searchParams }) {
  await signedIn();
  const q = await searchParams, days = rangeOf(q.days), sort = SORTS.includes(q.sort) ? q.sort : 'people', all = (await perfumeReport(days)).sort((a, b) => b[sort] - a[sort]), top = (k) => [...all].sort((a, b) => b[k] - a[k]).filter((p) => p[k]).slice(0, 6).map((p) => ({ name: p.name, n: p[k] }));
  return (
    <div className="in"><Fresh />
      <div className="top0"><Title as="h1" help={help.report}>Perfume report</Title><Ranges days={days} to="/admin/report" /></div>
      <div className="g3"><Panel title="Most looked at"><Bars list={top('people')} none="No perfume pages opened yet." /></Panel><Panel title="Most added to bag"><Bars list={top('bag')} none="Nothing added to a bag yet." /></Panel><Panel title="Most bottles sold"><Bars list={top('bottles')} none="No bottles sold in this time yet." /></Panel></div>
      <Panel title="All perfumes" side={<Save name={`cavinza-perfumes-${days}-days`} head={['Perfume', 'Page views', 'Visitors', 'Added to bag', 'Orders', 'Bottles sold', 'Sales in rupees']} rows={all.map((p) => [p.name, p.views, p.people, p.bag, p.orders, p.bottles, p.sales])} />}><PerfumeTable list={all} sort={sort} link={`/admin/report?days=${days}&sort=`} /></Panel>
    </div>
  );
}
