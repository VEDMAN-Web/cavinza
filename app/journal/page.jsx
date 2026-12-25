import Link from 'next/link';
import { posts, readingMinutes } from '@/content/journal';
import { crumbs, Data, meta } from '@/lib/seo';
import P from '@/components/P';

export const metadata = meta({ path: '/journal', title: 'Perfume Guides and Tips in Plain Words | Cavinza', description: 'Simple guides on making perfume last, reading notes, choosing gifts, layering scents and what to wear to work and weddings, written for Indian weather.' });
export default function Page() {
  return (
    <div className="in"><Data items={[crumbs([['Journal', '/journal']])]} />
      <section className="top dk pe"><div className="w topg"><h1>The Cavinza journal</h1><P>Honest, practical reading about perfume. How to pick one, how to wear it in the heat, how to read a label, and how to choose a scent for somebody you love.</P></div></section>
      <section className="sec lt"><div className="w"><ul className="jl" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px, 100%), 1fr))', gap: '30px 44px' }}>{posts.map((a) => <li key={a.slug}><h2 style={{ fontSize: 21 }}><Link href={'/journal/' + a.slug}>{a.title}</Link></h2><p style={{ color: 'var(--mu)', fontSize: 14.5 }}>{a.topic}, {readingMinutes(a)} minute read</p><P>{a.lead}</P><Link className="tl" style={{ alignSelf: 'flex-start' }} href={'/journal/' + a.slug} aria-label={'Read: ' + a.title}>Read the guide</Link></li>)}</ul></div></section>
    </div>
  );
}
