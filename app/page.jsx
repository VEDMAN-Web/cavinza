import Link from 'next/link';
import { posts } from '@/content/journal';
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

export const metadata = meta({ path: '/', title: 'Cavinza | Luxury Eau de Parfum Made to Be Remembered', description: 'Shop Cavinza perfumes for men and women, from warm spice to clean citrus. 50 ml eau de parfum, gift boxes and a shop to visit in Vapi, Gujarat.' });

const FACTS = [['bottle', 'Eau de parfum, 50 ml bottles'], ['pin', 'Try before you buy in Vapi'], ['chat', 'Order help on WhatsApp']];
const PAID = (s) => (s.cod && s.upi ? 'UPI or cash on delivery' : s.cod ? 'Cash on delivery' : 'Pay by UPI');
const TILES = [['Perfume for men', 'Woods, spice and bright citrus', 'midnight-reign', 'men', 'bloodorange', 'lavender'], ['Perfume for women', 'Flowers, fruit and soft vanilla', 'twilight-kiss', 'women', 'blossom', 'jasmine'], ['Unisex perfume', 'Scents that suit absolutely anyone', 'vermillion', 'unisex', 'anise', 'cinnamon']];
const DRAWN = [['Fresh air and citrus', 'Fresh', 'lime'], ['Flowers in bloom', 'Floral', 'peony'], ['Spice and warmth', 'Warm', 'cinnamon'], ['Woods and oud', 'Woody', 'wood'], ['Something sweet', 'Sweet', 'marshmallow']];
const DAY = [
  'The first few minutes. Bright, dry spice that catches attention without shouting, like opening a tin of whole cinnamon.',
  'The main character. Sticky dates and praline turn soft and creamy as tuberose blooms, and this is the part people lean in for.',
  'The memory. Vanilla and tonka bean wrap around myrrh and amberwood, and stay close to the skin long after the evening ends.',
];

export default async function Home() {
  const s = await getSettings(), products = await getProducts(), by = (s) => products.find((p) => p.slug === s), star = by('desert-angel');
  const tiles = TILES.map((t) => [...t, by(t[2]) || products.find((p) => WHO[p.gender][1] === t[3])]).filter((t) => t[6]);
  return (
    <div className="in">
      <Data items={[orgData(s), website]} />
      <Hero list={s.hero.map(by).filter(Boolean).map(lite)} />
      <section className="sec lt" style={{ paddingTop: 34 }}><i className="drift l" style={{ '--t': '46%' }} aria-hidden="true"><b className="g g-rose" /></i><i className="drift r" style={{ '--t': '20%' }} aria-hidden="true"><b className="g g-cinnamon" /></i><div className="w">
        <div className="head"><h2>Which one is calling your name?</h2><P>Every Cavinza scent belongs to a family. Start with the one you already love, whether that is clean citrus, fresh flowers or warm spice, and you will find your next favourite sitting close by.</P></div>
        <Families />
        <div  style={{ marginTop: 26 }}><ul className="facts glass" style={{ borderRadius: 18 }}>{[...FACTS, ['card', PAID(s)]].map(([i, t]) => <li key={i}><Icon name={i} />{t}</li>)}</ul></div>
      </div></section>
      {star && <section className="sec lt" style={{ paddingTop: 0 }}><div className="w"><Day p={lite(star)} texts={await Promise.all(DAY.map(ready))} intro={await ready(`A perfume changes as you wear it. Drag the pearl to move through the evening, and watch how ${star.name} unfolds from the first spray to the next morning.`)} /></div></section>}
      <section className="sec lt" style={{ paddingTop: 0 }}><div className="w">
        <div className="head"><h2>Perfume for him, for her, for anyone</h2><P>We sort our perfumes to make choosing easier, never to set rules. If a scent makes you stand a little taller, it is yours. These three collections are simply a good place to begin.</P></div>
        <div className="tiles">{tiles.map(([n, d, , to, a, b, p]) => (
          <Link key={to} className="tile" style={tint(p.look.tint)} href={'/perfumes/' + to}><div className="stack" style={{ gap: 3 }}><h3>{n}</h3><p style={{ color: 'var(--mu)', lineHeight: 1.4, fontSize: 14.5 }}>{d}</p></div><u className={icon(a)} /><u className={icon(b)} /><Bottle className="bx" p={p} alt={altOf(p)} loading="lazy" /></Link>))}</div>
      </div></section>
      <section className="sec dk bl"><i className="drift l" style={{ '--t': '26%' }} aria-hidden="true"><b className="g g-lavender" /></i><i className="drift r" style={{ '--t': '54%' }} aria-hidden="true"><b className="g g-orange" /></i><div className="w two">
        <div className="stack" style={{ gap: 15 }}><h2>Not sure? Three questions, one perfume.</h2><P>Buying a fragrance online is hard when you cannot smell it. Tell us who it is for, when it will be worn and what you are drawn to, and we will match you with the Cavinza perfume that fits best.</P><div className="row"><Link className="btn bg" href="/scent-finder">Start the scent finder</Link></div></div>
        <div className="stack" style={{ gap: 12 }}><p className="dsp" style={{ fontSize: 19, textAlign: 'center' }}>What are you drawn to?</p><div className="bub">{DRAWN.map(([n, f, k]) => <Link key={f} href={'/scent-finder?love=' + f}><i className={icon(k)} /><span>{n}</span></Link>)}</div></div>
      </div></section>
      <section className="sec lt"><div className="w two">
        <div className="pic" style={{ width: '100%', maxWidth: 480, aspectRatio: '15 / 11', marginInline: 'auto' }}><Scene name="scene-gift" alt="Blush Cavinza gift box holding three perfumes" loading="lazy" /></div>
        <div className="stack" style={{ gap: 15 }}><h2>A perfume gift box, chosen by you</h2><P>Pick any three perfumes and we will place them together in a blush box with the goldfish queen on the lid. Add a few words of your own, and it is ready for a birthday, a wedding or a quiet thank you.</P><div className="row"><Link className="btn bg" href="/gifts">Build a gift box</Link></div></div>
      </div></section>
      <section className="sec dk sk"><i className="drift r" style={{ '--t': '30%' }} aria-hidden="true"><b className="g g-petalone" /></i><div className="w"><div className="visit"><div className="stack" style={{ gap: 12 }}><h2>Visit our perfume shop in Vapi</h2><P>Scent is personal, so come and try it on your own skin. Every perfume is on the counter at Shop 22, Royal Millenium, near Royal Village, Kunta, and there is no hurry to decide.</P><div className="row"><Link className="btn bg" href="/perfume-shop-vapi">Plan a visit</Link><a className="tl" href={`tel:${s.phone}`}>Call {s.phoneText}</a></div></div><div className="pic"><Scene name="scene-collection" sizes="(max-width: 760px) 160vw, 700px" alt="The Cavinza perfume collection" loading="lazy" /></div></div></div></section>
      <section className="sec lt"><div className="w">
        <div className="head"><h2>From the journal</h2><P>Short, useful reads on choosing perfume, wearing it well in Indian weather and making every bottle last. They are written in plain words, with no fragrance jargon left unexplained.</P></div>
        <ul className="jl">{posts.slice(0, 3).map((a) => <li key={a.slug} ><h3><Link href={'/journal/' + a.slug}>{a.title}</Link></h3><P>{a.lead}</P><Link className="tl" style={{ alignSelf: 'flex-start' }} href={'/journal/' + a.slug} aria-label={'Read: ' + a.title}>Read the guide</Link></li>)}</ul>
      </div></section>
      <section className="sec dk pe"><i className="drift l" style={{ '--t': '40%' }} aria-hidden="true"><b className="g g-anise" /></i><i className="drift r" style={{ '--t': '62%' }} aria-hidden="true"><b className="g g-blossom" /></i><div className="w side s2"><div className="stack" style={{ gap: 12 }}><h2>Good to know before you buy</h2><P>The questions people ask most before they choose a perfume. If yours is not here, send us a message and a real person will reply.</P><p><Link className="tl" href="/questions">See all questions</Link></p></div>
        <Faq items={await readyFaq(s.faqs.slice(0, 5))} /></div></section>
    </div>
  );
}
