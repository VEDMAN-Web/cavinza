'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { icon, ranked, tint } from '@/lib/scent';
import { rupees } from '@/lib/site';
import Card from './Card';
import { altOf, Bottle } from './Pic';
import { Ingredients } from './Product';
import Rich from './Rich';
import { useStore } from './Store';
import { flyToBag } from './motion';

const ASK = [
  ['g', 'Who is this perfume for?', [['him', 'For him', 'Woods, citrus and spice', 'wood'], ['her', 'For her', 'Florals, fruit and vanilla', 'peony'], ['any', 'For anyone', 'Scents that suit everybody', 'jasmine'], ['', 'Not sure yet', 'Show me everything', 'petalone']]],
  ['w', 'When will you wear it?', [['day', 'Every day', 'Work, college and errands', 'lemon'], ['eve', 'Evenings out', 'Dinners, dates and parties', 'berry'], ['occ', 'Big occasions', 'Weddings and festivals', 'rose'], ['', 'All of these', 'One perfume for everything', 'amber']]],
  ['f', 'What are you drawn to?', [['Fresh', 'Fresh air and citrus', 'Bergamot, sea salt, sage', 'lime'], ['Floral', 'Flowers in bloom', 'Rose, jasmine, neroli', 'blossom'], ['Warm', 'Spice and warmth', 'Cinnamon, amber, dates', 'cinnamon'], ['Woody', 'Woods and oud', 'Cedar, oud, sandalwood', 'wood'], ['Sweet', 'Something sweet', 'Marshmallow, praline, vanilla', 'marshmallow']]],
];

// `help` is the line beside each question and `about` holds the descriptions, both prepared on the server.
export function Finder({ help, about }) {
  const love = useSearchParams().get('love');
  return <Quiz help={help} about={about} love={ASK[2][2].some((o) => o[0] === love) ? love : undefined} />;
}

export function Quiz({ help, about, love }) {
  const { products, add, say } = useStore();
  const start = love ? { f: love } : {}, [step, setStep] = useState(0), [ans, setAns] = useState(start);
  const last = love ? 2 : 3; // someone who already picked a scent on the home page skips that question
  if (step < last) {
    const [key, q, options] = ASK[step];
    return (
      <div className="stack" style={{ gap: 24 }}>
        <div className="topg"><div className="stack"><div className="steps" role="img" aria-label={`Question ${step + 1} of ${last}`}>{ASK.slice(0, last).map((a, i) => <i key={a[0]} className={i <= step ? 'on' : ''} />)}</div><h1 key={q}>{q}</h1></div><p className="j">{help[step]}</p></div>
        <div className={'qz ' + (step % 2 ? 'qb' : 'qa')} key={step}>{options.map(([v, n, d, k], i) => (
          <button key={n} className="glass" style={{ '--i': i }} onClick={() => { setAns({ ...ans, [key]: v }); setStep(step + 1); }}><i className={icon(k)} /><span className="dsp" style={{ fontSize: 18.5, lineHeight: 1.25 }}>{n}</span><span style={{ color: 'var(--mu)', fontSize: 14, lineHeight: 1.4 }}>{d}</span></button>))}</div>
        {step > 0 && <p><button className="tl" onClick={() => setStep(step - 1)}>Go back one question</button></p>}
      </div>);
  }
  const [best, ...rest] = ranked(products.filter((p) => p.inStock), ans);
  const why = ASK.map(([k, , o]) => ans[k] && o.find((x) => x[0] === ans[k])[1]).filter(Boolean).join(', ').toLowerCase() || 'a little of everything';
  return (
    <div className="stack" style={{ gap: 30 }}>
      <div className="pdp" style={tint(best.look.tint)}><div className="gal" style={{ height: 430 }}><Ingredients p={best} /><Bottle slug={best.slug} alt={altOf(best)} sizes="190px" style={{ height: 330 }} /></div>
        <div className="stack" style={{ gap: 15 }}><h1>{best.name} is your match</h1><p className="dsp foil" style={{ fontSize: 18.5, lineHeight: 1.35 }}>{best.line}</p><p className="j"><Rich>{about[best.slug]}</Rich></p><p style={{ color: 'var(--mu)' }}>Matched on: {why}</p>
          <div className="row"><button className="btn bg" onClick={(e) => { flyToBag(e.currentTarget); add({ slugs: [best.slug] }); say(best.name + ' added to your bag'); }}>Add to bag, {rupees(best.price)}</button><Link className="btn bo" href={'/perfumes/' + best.slug}>See the full notes</Link></div>
          <p><button className="tl" onClick={() => { setAns(start); setStep(0); }}>Start again</button></p></div></div>
      <div><h2 style={{ marginBottom: 24 }}>More you could love</h2><div className="grid one">{rest.slice(0, 5).map((p, i) => <Card key={p.slug} p={p} i={i} />)}</div></div>
    </div>
  );
}
