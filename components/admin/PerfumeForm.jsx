'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { createPerfume, savePerfume } from '@/app/admin/actions';
import { MAX, missing, MOODS, webAddress } from '@/lib/clean';
import { FAMILY, tint, WHEN, WHO } from '@/lib/scent';
import { Choice, Field, SaveBar, Switch, useDraft } from './Form';
import Help from './Help';
import { Title } from './Parts';
import { Bottles, Ingredients } from './Pictures';

const GOOD = { title: 60, about: 160 }; // Google usually cuts longer text
const families = Object.entries(FAMILY).map(([k, v]) => [k, v[0]]), who = Object.entries(WHO).map(([k, v]) => [k, v[0]]);
const options = (list) => list.map(([k, name]) => <option key={k} value={k}>{name}</option>);
const listed = (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0]);

// slug is empty for a new perfume. usedBy: names of the perfumes that suggest this one.
export default function PerfumeForm({ slug, start, others, hero, original, usedBy, help, host }) {
  const router = useRouter(), [own, setOwn] = useState(false); // own: the web address was typed by hand
  const form = useDraft(start, async (d) => {
    if (slug) return savePerfume(slug, d);
    const r = await createPerfume(d);
    if (r.slug) router.replace('/admin/perfumes/' + r.slug);
    return r.error ? r : { saved: d };
  });
  const { draft, set, bind, out } = form, still = missing(draft, { slug, others, hero, original }), address = slug || draft.slug;
  const count = (k) => { const n = draft[k].length, best = GOOD[k] || MAX[k]; return <span className={n > best ? 'over' : undefined}>{n} of {best}</span>; };
  const text = (k, label, rows, more) => <Field label={label} id={k} help={help[k]} error={out} note={count(k)}>{rows ? <textarea {...bind(k)} rows={rows} /> : <input {...bind(k)} type="text" {...more} />}</Field>;
  const stage = (k, label, called) => <Field label={label} id={k} error={out}><div className="ntp"><input {...bind(k)} type="text" placeholder="For example Rose, Jasmine" /><Ingredients label={called} id={k + 'Pics'} value={draft[k + 'Pics']} error={out} onPick={(v) => set({ [k + 'Pics']: v })} /></div></Field>;
  const rename = (e) => set({ name: e.target.value, ...(!slug && !own && { slug: webAddress(e.target.value) }) });
  const pairs = (
    <section className="glass pn"><div className="hd"><Title help={help.pair}>Pairs with</Title></div>
      <Field label="Perfume" id="pair" error={out}><select {...bind('pair')}>{!draft.pair && <option value="">Choose one</option>}{others.filter((p) => !p.hidden || p.slug === start.pair).map((p) => <option key={p.slug} value={p.slug}>{p.name}{p.hidden ? ' (hidden)' : ''}</option>)}</select></Field>{text('why', 'Reason', 3)}</section>
  );
  return (
    <form className="in" onSubmit={form.save} noValidate>
      <SaveBar form={form} title={draft.name || 'New perfume'} back={['/admin/perfumes', 'Back to all perfumes']} />
      <div className="duo wide">
        <div className="col">
          <section className="glass pn"><div className="hd"><Title>Words on the website</Title></div>
            <div className="f2">{text('name', 'Name', 0, { onChange: rename })}{text('short', 'Short line')}</div>
            {text('line', 'Tagline')}{text('description', 'Description', 4)}{text('story', 'Longer story', 5)}{text('wearIt', 'How to wear it', 3)}
          </section>
          <section className="glass pn"><div className="hd"><Title help={help.notes}>Notes</Title></div>{stage('top', 'Top notes, smelled first', 'top notes')}{stage('heart', 'Heart notes, smelled next', 'heart notes')}{stage('base', 'Base notes, smelled last', 'base notes')}</section>
          <section className="glass pn"><div className="hd"><Title help={help.google}>In Google</Title></div>
            <div className="ggl" aria-label="How it looks in Google"><span>{host} › perfumes › {address || '...'}</span><b>{draft.title || 'Google title'}</b><p>{draft.about || 'Google description'}</p></div>
            {text('title', 'Google title')}{text('about', 'Google description', 3)}
          </section>
          {!slug && pairs}
        </div>
        <div className={slug ? 'col first' : 'col'}>
          <section className="glass pn"><div className="hd"><Title help={help.hidden}>On the website</Title>{slug && <Switch on={!draft.hidden} label="Shown on the website" words={['Shown', 'Hidden']} disabled={draft.hidden && still.length > 0} onFlip={(shown) => set({ hidden: !shown })} />}</div>
            {draft.hidden && still.length > 0 && <div className="tell" role="status"><b>{slug ? 'Before you can show it, please add:' : 'It starts hidden. Before you can show it, please add:'}</b><ul>{still.map((s) => <li key={s}>{s}</li>)}</ul></div>}
            {draft.hidden && !still.length && <p className="tell">{slug ? 'Everything is filled in. Switch it to Shown and save when you are ready.' : 'Everything is filled in. Save it first, then switch it to Shown.'}</p>}
            {out.field === 'hidden' && <p className="err">{out.error}</p>}
            {draft.hidden && slug && hero.includes(slug) && <p className="tell">This perfume is one of the five at the top of the home page. While it is hidden it is left out there, so an owner should choose another one in Settings.</p>}
            {draft.hidden && usedBy.length > 0 && <p className="tell">{listed(usedBy)} {usedBy.length > 1 ? 'suggest' : 'suggests'} this perfume under Pairs with. While it is hidden, that suggestion is left out.</p>}
            <div className="f2 both"><Field label="Price in rupees" id="price" help={help.price} error={out}><input {...bind('price')} type="text" inputMode="numeric" placeholder="For example 999" /></Field>
              <div className="fld"><div className="lb"><span>Stock</span><Help about="Stock">{help.stock}</Help></div><Switch on={draft.inStock} label="In stock" words={['In stock', 'Sold out']} onFlip={(inStock) => set({ inStock })} /></div></div>
            {slug ? <dl className="spec one1"><div><dt className="lb">Web address<Help about="Web address">{help.address}</Help></dt><dd><a className="nl" href={'/perfumes/' + slug} target="_blank">/perfumes/{slug}</a></dd></div></dl>
              : <Field label="Web address" id="slug" help={help.newAddress} error={out}><div className="pre"><span>/perfumes/</span><input {...bind('slug')} type="text" autoCapitalize="none" spellCheck={false} onChange={(e) => { setOwn(true); set({ slug: e.target.value.toLowerCase().replace(/\s/g, '-') }); }} /></div></Field>}
          </section>
          <section className="glass pn"><div className="hd"><Title help={help.photos}>Pictures and colour</Title></div>
            <Bottles slug={slug} original={original} draft={draft} set={set} tip={help.photoTip} />
            {out.field === 'front' && <p className="err">{out.error}</p>}
            <div className="fld" role="group" aria-label="Colour mood"><div className="lb"><span>Colour mood</span><Help about="Colour mood">{help.mood}</Help></div>
              <div className="moods">{Object.entries(MOODS).map(([k, name]) => <button key={k} type="button" style={tint(k)} aria-pressed={draft.tint === k} onClick={() => set({ tint: k })}><i />{name}</button>)}</div></div>
          </section>
          <section className="glass pn"><div className="hd"><Title>Who and when</Title></div>
            <div className="f2">
              <Field label="Main scent family" id="family" help={help.family} error={out}><select {...bind('family')} onChange={(e) => set({ family: e.target.value, second: draft.second === e.target.value ? '' : draft.second })}>{!draft.family && <option value="">Choose one</option>}{options(families)}</select></Field>
              <Field label="Second family" id="second" error={out}><select {...bind('second')}>{options([['', 'None'], ...families.filter(([k]) => k !== draft.family)])}</select></Field></div>
            <Choice label="Made for" id="gender" help={help.gender} error={out} options={who} value={draft.gender} onPick={(gender) => set({ gender })} />
            <Choice label="Best worn" id="wear" help={help.wear} error={out} options={Object.entries(WHEN)} value={draft.wear} onPick={(wear) => set({ wear })} />
          </section>
          {slug && pairs}
        </div>
      </div>
    </form>
  );
}
