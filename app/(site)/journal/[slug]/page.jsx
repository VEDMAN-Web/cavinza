import Link from 'next/link';
import { notFound } from 'next/navigation';
import { readingMinutes } from '@/content/journal';
import { getPosts } from '@/lib/content';
import { getProducts, lite } from '@/lib/products';
import { crumbs, Data, meta, shareImage } from '@/lib/seo';
import { site } from '@/lib/site';
import Card, { Nudge } from '@/components/Card';
import { Crumbs } from '@/components/Collection';
import P from '@/components/P';

export const generateStaticParams = async () => (await getPosts()).map(({ slug }) => ({ slug }));
const find = async (params) => { const { slug } = await params; return (await getPosts()).find((p) => p.slug === slug) || notFound(); };
const cover = async (a) => { const list = (await getProducts()).filter((p) => a.perfumes.includes(p.slug)); return list.length ? shareImage(list.find((p) => p.slug === a.perfumes[0]) || list[0]) : '/og/cavinza.jpg'; };
export async function generateMetadata({ params }) {
  const a = await find(params);
  return meta({ path: '/journal/' + a.slug, ...a.seo, type: 'article', image: await cover(a) });
}
export default async function Page({ params }) {
  const a = await find(params), products = await getProducts(), list = a.perfumes.map((s) => products.find((p) => p.slug === s)).filter(Boolean), path = '/journal/' + a.slug, trail = [['Journal', '/journal'], [a.title, path]];
  const posts = await getPosts(), i = posts.indexOf(a), more = [...posts.slice(i + 1), ...posts.slice(0, i)].slice(0, 3);
  return (
    <div className="in">
      <Data items={[{ '@type': 'Article', headline: a.title, description: a.seo.description, datePublished: a.date, dateModified: a.updated || a.date, image: site.url + (await cover(a)), mainEntityOfPage: site.url + path, author: { '@type': 'Organization', name: 'Cavinza', url: site.url }, publisher: { '@id': site.url + '/#store' } }, crumbs(trail)]} />
      <section className="top dk"><div className="w" style={{ maxWidth: 728 }}><Crumbs list={[['Journal', '/journal'], [a.topic, path]]} /><h1>{a.title}</h1><p style={{ color: 'var(--mu)', marginTop: 16 }}>{a.topic}, {readingMinutes(a)} minute read</p></div></section>
      <section className="sec lt"><div className="w"><article className="art"><P style={{ fontSize: 18, color: 'var(--tx)' }}>{a.lead}</P>{a.body.map(([h, t]) => <div key={h} className="stack" style={{ gap: 10 }}><h2>{h}</h2><P>{t}</P></div>)}</article></div></section>
      <section className="sec dk bl"><div className="w"><h2 style={{ marginBottom: 18 }}>Perfumes from this guide</h2><div className="grid">{list.map((p) => <Card key={p.slug} p={lite(p)} />)}<Nudge n={list.length} title="Need a hand?" text="Three questions will find a match." /></div></div></section>
      {more.length > 0 && <section className="sec lt"><div className="w"><h2 style={{ marginBottom: 18 }}>Keep reading</h2><ul className="jl">{more.map((x) => <li key={x.slug}><h3><Link href={'/journal/' + x.slug}>{x.title}</Link></h3><P>{x.lead}</P></li>)}</ul></div></section>}
    </div>
  );
}
