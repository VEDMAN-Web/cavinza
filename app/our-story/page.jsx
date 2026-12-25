import Link from 'next/link';
import { crumbs, Data, meta, orgData } from '@/lib/seo';
import { getSettings } from '@/lib/settings';
import P from '@/components/P';
import { Scene } from '@/components/Pic';

export const metadata = meta({ path: '/our-story', title: 'Our Story: The Goldfish Queen of Perfume | Cavinza', description: 'Meet the crowned goldfish on every Cavinza bottle, and read what guides our perfumes, made in Vapi for people who like to leave an impression.' });
const CARE = [
  ['A mood, before a formula', 'Each scent starts with a moment, such as a desert evening, a flower stall or the first rain. The notes are chosen to bring that moment back. If it does not feel like anything, it does not go into a bottle.'],
  ['Plain words', 'Perfume is full of language that makes people feel left out. We tell you what a scent smells like, when it works best and who tends to enjoy it, in the way we would explain it to a friend. Our [note guides](/perfume-notes) are a good example.'],
  ['Try it first', 'Nobody should have to guess. [Our counter in Vapi](/perfume-shop-vapi) is open for you to smell every perfume on paper and on skin, take a walk, come back and decide. There is no pressure to buy anything.'],
];
export default async function Page() {
  const s = await getSettings();
  return (
    <div className="in"><Data items={[{ '@type': 'AboutPage', name: 'The story of Cavinza', mainEntity: orgData(s) }, crumbs([['Our story', '/our-story']])]} />
      <section className="top dk" style={{ paddingBottom: 56 }}><div className="w two"><div className="stack" style={{ gap: 15 }}><h1>The goldfish who became a queen</h1><P>Every Cavinza bottle carries the same face: a goldfish with a crown, a string of pearls and a perfume bottle of her own. She is graceful, a little proud, and she never enters a room unnoticed. She is also exactly how we want you to feel when you wear one of our perfumes.</P><P>A goldfish is a small creature that looks as though it was dipped in gold. We liked that idea. You do not need a big occasion or a big budget to carry yourself like royalty. Sometimes it takes nothing more than two sprays before you leave the house.</P></div><div className="seal"><i /><i /><i /><i /><img src="/img/fish.svg" width="218" height="218" alt="The Cavinza goldfish queen wearing a crown and pearls" /></div></div></section>
      <section className="sec lt"><div className="w"><div className="head"><h2>What we care about</h2><P>We are a young perfume house from Vapi, in the south of Gujarat, and we like to keep things simple. Three ideas guide every perfume that we put our name on.</P></div><ul className="jl">{CARE.map(([h, t]) => <li key={h}><h3>{h}</h3><P>{t}</P></li>)}</ul></div></section>
      <section className="sec dk bl"><div className="w two"><div className="pic rv" style={{ height: 340 }}><Scene className="px" name="scene-trio" alt="Midnight Reign, Desert Angel and Sweet Reveria by Cavinza" loading="lazy" /></div><div className="stack" style={{ gap: 15 }}><h2>One family, two bottles</h2><P>{'Some of our perfumes live in a square glass bottle with a cream and gold cap, like [Desert Angel](/perfumes/desert-angel) and [Midnight Reign](/perfumes/midnight-reign). The others stand in a slim round bottle, topped with a glossy black sphere like a pearl from the deep, like [Sweet Reveria](/perfumes/sweet-reveria). Each label has its own colour, so you can find your favourite on the shelf without reading a word.'}</P><div className="row"><Link className="btn bg" href="/perfumes">See all perfumes</Link><Link className="tl" href="/perfume-shop-vapi">Visit the shop</Link></div></div></div></section>
    </div>
  );
}
