import { crumbs, Data, meta } from '@/lib/seo';
import { Crumbs } from '@/components/Collection';
import GiftBox from '@/components/GiftBox';
import P from '@/components/P';
import { Scene } from '@/components/Pic';

export const metadata = meta({ path: '/gifts', title: 'Perfume Gift Box: Choose Any Three | Cavinza', description: 'Build a perfume gift box with any three Cavinza eau de parfums and your own note. A lovely present for birthdays, weddings and festivals.', image: '/og/gifts.jpg' });
const trail = [['Gifts', '/gifts']];
const TIPS = [
  ['Look at their clothes', 'People who love bright colours usually enjoy [floral](/perfumes/floral) and [sweet](/perfumes/sweet) scents. People who live in navy, black and grey tend to be happier with [woods](/perfumes/woody), spice and amber.'],
  ['Think about their day', 'Someone in meetings from nine to six will get more use out of a fresh perfume such as [Blue Velvet](/perfumes/blue-velvet). Someone who goes out every weekend will thank you for something deeper and warmer.'],
  ['Mix the box', 'One fresh, one floral and one warm perfume will cover almost any taste. Try [Salt & Solace](/perfumes/salt-and-solace), [Floreille](/perfumes/floreille) and [Desert Angel](/perfumes/desert-angel) together.'],
];
export default function Page() {
  return (
    <div className="in"><Data items={[crumbs(trail)]} />
      <section className="top dk sk"><div className="w"><Crumbs list={trail} /><div className="two"><div className="stack" style={{ gap: 15 }}><h1>Perfume gift box, chosen by you</h1><P>Three perfumes, one blush box and a note in your own words. Mix scents for a couple, choose three moods for one person, or build a small collection for somebody who has just moved into a new home.</P><P>There are no fixed sets here. Pick any three bottles below, and the box fills up as you go. You pay for the perfumes you choose, and you can change your mind at any point before you check out.</P></div><div className="pic" style={{ width: '100%', maxWidth: 450, aspectRatio: '15 / 11', marginInline: 'auto' }}><Scene name="scene-gift" alt="Blush Cavinza gift box holding three perfumes" fetchPriority="high" /></div></div></div></section>
      <section className="sec lt"><GiftBox /></section>
      <section className="sec dk pe"><div className="w"><div className="head"><h2>Choosing perfume for someone else</h2><P>{'It is easier than it sounds. You do not need to know their favourite brand, only a little about how they live. These pointers will take you most of the way, and our [gift guide](/journal/choose-perfume-as-a-gift) covers the rest.'}</P></div><ul className="jl">{TIPS.map(([h, t]) => <li key={h}><h3>{h}</h3><P>{t}</P></li>)}</ul></div></section>
    </div>
  );
}
