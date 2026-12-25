import Link from 'next/link';
import { getPage, getPosts } from '@/lib/content';
import { getProducts, lite } from '@/lib/products';
import { ready, readyFaq } from '@/lib/text';
import { icon, tint, WHO } from '@/lib/scent';
import { Data, meta, orgData, website } from '@/lib/seo';
import { getSettings } from '@/lib/settings';
import Faq from '@/components/Faq';
import Hero from '@/components/Hero';
import { Day, Families } from '@/components/HomeParts';
import Icon from '@/components/Icon';
import P from '@/components/P';
import { altOf, Bottle, Scene } from '@/components/Pic';

export async function generateMetadata() {
  const { title, description } = await getPage('home');
  return meta({ path: '/', title, description });
}

const PAID = (s) => (s.cod && s.upi ? 'UPI or cash on delivery' : s.cod ? 'Cash on delivery' : 'Pay by UPI');
const TILES = [['men', 'bloodorange', 'lavender'], ['women', 'blossom', 'jasmine'], ['unisex', 'anise', 'cinnamon']];
const DRAWN = [['Fresh air and citrus', 'Fresh', 'lime'], ['Flowers in bloom', 'Floral', 'peony'], ['Spice and warmth', 'Warm', 'cinnamon'], ['Woods and oud', 'Woody', 'wood'], ['Something sweet', 'Sweet', 'marshmallow']];
const STOPS = [['top', 'butter'], ['heart', 'peach'], ['base', 'lilac']];
// The background of each section, and the ingredients that float beside it on wide screens.
const LOOK = {
  families: ['lt', ['rose', '46%'], ['cinnamon', '20%']], day: ['lt'], people: ['lt'], finder: ['dk bl', ['lavender', '26%'], ['orange', '54%']], gift: ['lt'],
  visit: ['dk sk', null, ['petalone', '30%']], journal: ['lt'], questions: ['dk pe', ['anise', '40%'], ['blossom', '62%']], news: ['dk bl'],
};
const sentence = (names) => names.slice(0, 3).map((n, i) => (i ? n.toLowerCase() : n)).join(', ');
const Drift = ({ side, at }) => at && <i className={'drift ' + side} style={{ '--t': at[1] }} aria-hidden="true"><b className={'g g-' + at[0]} /></i>;

export default async function Home() {
  const s = await getSettings(), t = await getPage('home'), products = await getProducts(), posts = await getPosts(), by = (slug) => products.find((p) => p.slug === slug), star = by(t.star);
  const tiles = TILES.map(([to, a, b]) => [to, t[to], t[to + 'P'], a, b, by(t[to + 'Pic']) || products.find((p) => WHO[p.gender][1] === to)]).filter((x) => x[5]);
  const stops = star && (await Promise.all(STOPS.map(async ([stage, colour], i) => ({ name: t['day' + (i + 1)], text: await ready(t[`day${i + 1}P`]), notes: sentence(star.notes[stage]), keys: star.look[stage], tint: colour }))));
  const parts = {
    families: <div className="w">
      <div className="head"><h2>{t.famH}</h2><P>{t.famP}</P></div>
      <Families />
      <div style={{ marginTop: 26 }}><ul className="facts glass" style={{ borderRadius: 18 }}>{[['bottle', t.fact1], ['pin', t.fact2], ['chat', t.fact3], ['card', PAID(s)]].map(([i, x]) => <li key={i}><Icon name={i} />{x}</li>)}</ul></div>
    </div>,
    day: star && <div className="w"><Day p={lite(star)} stops={stops} intro={await ready(t.dayP)} /></div>,
    people: <div className="w">
      <div className="head"><h2>{t.whoH}</h2><P>{t.whoP}</P></div>
      <div className="tiles">{tiles.map(([to, n, d, a, b, p]) => (
        <Link key={to} className="tile" style={tint(p.look.tint)} href={'/perfumes/' + to}><div className="stack" style={{ gap: 3 }}><h3>{n}</h3><p style={{ color: 'var(--mu)', lineHeight: 1.4, fontSize: 14.5 }}>{d}</p></div><u className={icon(a)} /><u className={icon(b)} /><Bottle className="bx" p={p} alt={altOf(p)} loading="lazy" /></Link>))}</div>
    </div>,
    finder: <div className="w two">
      <div className="stack" style={{ gap: 15 }}><h2>{t.finH}</h2><P>{t.finP}</P><div className="row"><Link className="btn bg" href="/scent-finder">{t.finB}</Link></div></div>
      <div className="stack" style={{ gap: 12 }}><p className="dsp" style={{ fontSize: 19, textAlign: 'center' }}>{t.finQ}</p><div className="bub">{DRAWN.map(([n, f, k]) => <Link key={f} href={'/scent-finder?love=' + f}><i className={icon(k)} /><span>{n}</span></Link>)}</div></div>
    </div>,
    gift: <div className="w two">
      <div className="pic" style={{ width: '100%', maxWidth: 480, aspectRatio: '15 / 11', marginInline: 'auto' }}><Scene name={t.giftPic} alt={t.giftPicAlt} loading="lazy" /></div>
      <div className="stack" style={{ gap: 15 }}><h2>{t.giftH}</h2><P>{t.giftP}</P><div className="row"><Link className="btn bg" href="/gifts">{t.giftB}</Link></div></div>
    </div>,
    visit: <div className="w"><div className="visit"><div className="stack" style={{ gap: 12 }}><h2>{t.visH}</h2><P>{t.visP}</P><div className="row"><Link className="btn bg" href="/perfume-shop-vapi">{t.visB}</Link><a className="tl" href={`tel:${s.phone}`}>Call {s.phoneText}</a></div></div><div className="pic"><Scene name={t.visPic} sizes="(max-width: 760px) 160vw, 700px" alt={t.visPicAlt} loading="lazy" /></div></div></div>,
    journal: posts.length > 0 && <div className="w">
      <div className="head"><h2>{t.jouH}</h2><P>{t.jouP}</P></div>
      <ul className="jl">{posts.slice(0, 3).map((a) => <li key={a.slug}><h3><Link href={'/journal/' + a.slug}>{a.title}</Link></h3><P>{a.lead}</P><Link className="tl" style={{ alignSelf: 'flex-start' }} href={'/journal/' + a.slug} aria-label={'Read: ' + a.title}>Read the guide</Link></li>)}</ul>
    </div>,
    questions: <div className="w side s2"><div className="stack" style={{ gap: 12 }}><h2>{t.queH}</h2><P>{t.queP}</P><p><Link className="tl" href="/questions">See all questions</Link></p></div>
      <Faq items={await readyFaq(s.faqs.slice(0, 5))} /></div>,
    news: <div className="w"><div className="visit"><div className="stack" style={{ gap: 12 }}><h2>{t.newH}</h2><P>{t.newP}</P><div className="row"><Link className="btn bg" href={t.newTo}>{t.newB}</Link></div></div><div className="pic"><Scene name={t.newPic} sizes="(max-width: 760px) 160vw, 700px" alt={t.newPicAlt} loading="lazy" /></div></div></div>,
  };
  const shown = t.order.filter((id) => parts[id] && !t.off.includes(id)), light = (id) => id && LOOK[id][0] === 'lt';
  return (
    <div className="in">
      <Data items={[orgData(s), website]} />
      <Hero list={s.hero.map(by).filter(Boolean).map(lite)} />
      {shown.map((id, i) => (
        <section key={id} className={'sec ' + LOOK[id][0]} style={i === 0 ? { paddingTop: 34 } : light(id) && light(shown[i - 1]) ? { paddingTop: 0 } : undefined}><Drift side="l" at={LOOK[id][1]} /><Drift side="r" at={LOOK[id][2]} />{parts[id]}</section>))}
    </div>
  );
}
