import Link from 'next/link';
import { notFound } from 'next/navigation';
import { collectionBySlug, collections, inCollection } from '@/content/collections';
import { posts } from '@/content/journal';
import { noteFor } from '@/content/notes';
import { getProducts, lite } from '@/lib/products';
import { readyFaq } from '@/lib/text';
import { FAMILY, inFamily, tint, WHEN, WHO } from '@/lib/scent';
import { crumbs, Data, meta, orgData, productData, shareImage } from '@/lib/seo';
import { getSettings } from '@/lib/settings';
import { site } from '@/lib/site';
import Card from '@/components/Card';
import Collection, { Crumbs } from '@/components/Collection';
import Faq from '@/components/Faq';
import P from '@/components/P';
import { Buy, Gallery, NoteIcons } from '@/components/Product';

// /perfumes/men is a collection, /perfumes/desert-angel is a perfume.
const load = async (params) => {
  const { slug } = await params, products = await getProducts(), c = collectionBySlug[slug], p = products.find((x) => x.slug === slug);
  if (!c && !p) notFound();
  return { slug, products, c, p };
};
export async function generateStaticParams() {
  return [...collections, ...(await getProducts())].map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug, c, p } = await load(params);
  return c ? meta({ path: '/perfumes/' + slug, title: c.title, description: c.description }) : meta({ path: '/perfumes/' + slug, title: p.seo.title, description: p.seo.description, image: shareImage(p) });
}
export default async function Page({ params }) {
  const { slug, products, c, p } = await load(params);
  return c ? <Collection c={c} slug={slug} products={products.filter((x) => inCollection(x, c))} /> : <Perfume p={p} products={products} />;
}

const STAGES = [['Top notes', 'top', '#FBF1D3'], ['Heart notes', 'heart', '#FBDDE6'], ['Base notes', 'base', '#E9E0FA']];

async function Perfume({ p, products }) {
  const [famName, famMood, famSlug] = FAMILY[p.families[0]], [who, whoSlug] = WHO[p.gender], path = '/perfumes/' + p.slug;
  const s = await getSettings(), pair = products.find((x) => x.slug === p.pair?.slug);
  const like = [pair, ...inFamily(products, p.families[0]), ...products.filter((x) => x.gender === p.gender)].filter((x, i, a) => x && x.slug !== p.slug && a.indexOf(x) === i).slice(0, 5);
  const guide = posts.find((a) => a.perfumes.includes(p.slug));
  const trail = [['Perfumes', '/perfumes'], [collectionBySlug[whoSlug].name, '/perfumes/' + whoSlug], [p.name, path]];
  const linked = (names) => names.map((n, i) => { const g = noteFor(n), t = i ? n.toLowerCase() : n; return <span key={n}>{i > 0 && ', '}{g ? <Link className="nl" href={'/perfume-notes/' + g.slug}>{t}</Link> : t}</span>; });
  const qa = [
    [`Who tends to love ${p.name}?`, `People who enjoy ${famMood}. If that sounds like you, or like the person you are shopping for, this is a comfortable place to begin. You can also see every [${famName.toLowerCase()} perfume](/perfumes/${famSlug}).`],
    ['Delivery and returns', 'Order with your PIN code and we confirm the delivery charge and date with you on WhatsApp before we pack. If your bottle arrives damaged, send us a photo and we will put it right. Read more about [delivery and returns](/delivery-and-returns).'],
    ['How to store it', 'Keep the bottle upright with its cap on, in a cupboard or a drawer. Heat, sunlight and damp bathrooms change the way a perfume smells over time.'],
  ];
  return (
    <div className="in" style={tint(p.look.tint)}>
      <Data items={[productData(p), crumbs(trail), orgData(s)]} />
      <section className="top dk pe"><div className="w" style={{ position: 'relative' }}>
        <Crumbs list={trail} />
        <div className="pdp"><Gallery key={p.slug} p={lite(p)} />
          <div className="stack" style={{ gap: 15 }}>
            <div className="stack" style={{ gap: 8 }}><h1>{p.name}</h1><p className="dsp foil" style={{ fontSize: 18.5, lineHeight: 1.35 }}>{p.line}</p></div>
            <P>{p.description}</P>
            <Buy key={p.slug} p={lite(p)} url={site.url + path} />
            <dl className="spec"><div><dt>Scent family</dt><dd><Link className="nl" href={'/perfumes/' + famSlug}>{famName}</Link></dd></div><div><dt>Made for</dt><dd><Link className="nl" href={'/perfumes/' + whoSlug}>{who}</Link></dd></div><div><dt>Best worn</dt><dd>{WHEN[p.wear]}</dd></div><div><dt>Size</dt><dd>50 ml</dd></div></dl>
          </div>
        </div>
      </div></section>
      <section className="sec lt"><div className="w"><div className="head"><h2>What {p.name} smells like</h2>{p.story && <P>{p.story}</P>}</div>
        <ul className="pyr">{STAGES.map(([name, k, colour]) => <li key={k} className="rv" style={{ '--pc': colour }}><NoteIcons keys={p.look[k]} /><span style={{ color: 'var(--ac)', fontWeight: 600, fontSize: 14 }}>{name}</span><span className="dsp" style={{ fontSize: 18.5, lineHeight: 1.35 }}>{linked(p.notes[k])}</span></li>)}</ul></div></section>
      <section className="sec dk"><div className="w two" style={{ alignItems: 'start' }}>
        <div className="stack"><h2>When and how to wear it</h2>{p.wearIt && <P>{p.wearIt}</P>}{pair && <P>{`If you like ${p.name}, try [${pair.name}](/perfumes/${pair.slug}) next. ${p.pair.why || ''}`}</P>}{guide && <P>{`From the journal: [${guide.title}](/journal/${guide.slug}).`}</P>}</div>
        <Faq items={await readyFaq(qa)} /></div></section>
      <section className="sec lt"><div className="w"><div className="row sp" style={{ marginBottom: 18 }}><h2>You may also like</h2><Link className="tl" href="/perfumes">See all perfumes</Link></div><div className="grid one">{like.map((x, i) => <Card key={x.slug} p={lite(x)} i={i} />)}</div></div></section>
    </div>
  );
}
