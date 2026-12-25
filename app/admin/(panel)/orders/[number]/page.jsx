import { notFound } from 'next/navigation';
import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { db } from '@/lib/db';
import { when } from '@/lib/desk';
import { allPerfumes, picOf } from '@/lib/perfumes';
import { site } from '@/lib/site';
import OrderDesk from '@/components/admin/OrderDesk';

export const metadata = { title: 'Order' };
export default async function Page({ params }) {
  await signedIn();
  const { number } = await params, o = await db().collection('orders').findOne({ number }, { projection: { _id: 0, ref: 0, key: 0 } });
  if (!o) notFound();
  const { createdAt, history, ...rest } = o;
  const pics = Object.fromEntries((await allPerfumes()).map((p) => [p.slug, picOf(p)]));
  return <OrderDesk pics={pics} o={{ ...rest, placed: when(createdAt), history: history.map((h) => ({ status: h.status, at: when(h.at) })) }} help={help} siteUrl={site.url} />;
}
