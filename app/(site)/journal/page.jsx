import Link from 'next/link';
import { readingMinutes } from '@/content/journal';
import { getPage, getPosts } from '@/lib/content';
import { crumbs, Data, meta } from '@/lib/seo';
import P from '@/components/P';

export async function generateMetadata() {
  const { title, description } = await getPage('journal');
  return meta({ path: '/journal', title, description });
}
export default async function Page() {
  const posts = await getPosts(), t = await getPage('journal');
  return (
    <div className="in"><Data items={[crumbs([['Journal', '/journal']])]} />
      <section className="top dk pe"><div className="w topg"><h1>{t.h}</h1><P>{t.p1}</P></div></section>
      <section className="sec lt"><div className="w"><ul className="jl" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(420px, 100%), 1fr))', gap: '30px 44px' }}>{posts.map((a) => <li key={a.slug}><h2 style={{ fontSize: 21 }}><Link href={'/journal/' + a.slug}>{a.title}</Link></h2><p style={{ color: 'var(--mu)', fontSize: 14.5 }}>{a.topic}, {readingMinutes(a)} minute read</p><P>{a.lead}</P><Link className="tl" style={{ alignSelf: 'flex-start' }} href={'/journal/' + a.slug} aria-label={'Read: ' + a.title}>Read the guide</Link></li>)}</ul></div></section>
    </div>
  );
}
