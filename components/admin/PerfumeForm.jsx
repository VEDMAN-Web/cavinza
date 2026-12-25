'use client';
import { savePerfume } from '@/app/admin/actions';
import { MAX } from '@/lib/clean';
import { FAMILY, tint, WHEN, WHO } from '@/lib/scent';
import { Bottle } from '../Pic';
import { Choice, Field, SaveBar, Switch, useDraft } from './Form';
import Help from './Help';
import { Title } from './Parts';

const GOOD = { title: 60, about: 160 }; // Google usually cuts longer text
const families = Object.entries(FAMILY).map(([k, v]) => [k, v[0]]), who = Object.entries(WHO).map(([k, v]) => [k, v[0]]);
const options = (list) => list.map(([k, name]) => <option key={k} value={k}>{name}</option>);

export default function PerfumeForm({ slug, look, start, others, help, host }) {
  const form = useDraft(start, (d) => savePerfume(slug, d)), { draft, set, bind, out } = form;
  const count = (k) => { const n = draft[k].length, best = GOOD[k] || MAX[k]; return <span className={n > best ? 'over' : undefined}>{n} of {best}</span>; };
  const text = (k, label, rows) => <Field label={label} id={k} help={help[k]} error={out} note={count(k)}>{rows ? <textarea {...bind(k)} rows={rows} /> : <input {...bind(k)} type="text" />}</Field>;
  const notes = (k, label) => <Field label={label} id={k} error={out}><input {...bind(k)} type="text" /></Field>;
  return (
    <form className="in" onSubmit={form.save} noValidate>
      <SaveBar form={form} title={draft.name || 'Perfume'} back={['/admin/perfumes', 'Back to all perfumes']} />
      <div className="duo wide">
        <div className="col">
          <section className="glass pn"><div className="hd"><Title>Words on the website</Title></div>
            <div className="f2">{text('name', 'Name')}{text('short', 'Short line')}</div>
            {text('line', 'Tagline')}{text('description', 'Description', 4)}{text('story', 'Longer story', 5)}{text('wearIt', 'How to wear it', 3)}
          </section>
          <section className="glass pn"><div className="hd"><Title help={help.google}>In Google</Title></div>
            <div className="ggl" aria-label="How it looks in Google"><span>{host} › perfumes › {slug}</span><b>{draft.title}</b><p>{draft.about}</p></div>
            {text('title', 'Google title')}{text('about', 'Google description', 3)}
          </section>
        </div>
        <div className="col first">
          <section className="glass pn"><div className="hd"><Title>In the shop</Title></div>
            <div className="shp"><span className="im" style={tint(look)}><Bottle slug={slug} sizes="60px" alt={draft.name} /></span>
              <div className="stack"><Field label="Price in rupees" id="price" help={help.price} error={out}><input {...bind('price')} type="text" inputMode="numeric" /></Field>
                <div className="lb"><Switch on={draft.inStock} label="In stock" words={['In stock', 'Sold out']} onFlip={(inStock) => set({ inStock })} /><Help about="In stock">{help.stock}</Help></div></div></div>
            <dl className="spec one1"><div><dt className="lb">Web address<Help about="Web address">{help.address}</Help></dt><dd><a className="nl" href={'/perfumes/' + slug} target="_blank">/perfumes/{slug}</a></dd></div></dl>
          </section>
          <section className="glass pn"><div className="hd"><Title>Who and when</Title></div>
            <div className="f2">
              <Field label="Main scent family" id="family" help={help.family} error={out}><select {...bind('family')} onChange={(e) => set({ family: e.target.value, second: draft.second === e.target.value ? '' : draft.second })}>{options(families)}</select></Field>
              <Field label="Second family" id="second" error={out}><select {...bind('second')}>{options([['', 'None'], ...families.filter(([k]) => k !== draft.family)])}</select></Field></div>
            <Choice label="Made for" id="gender" help={help.gender} error={out} options={who} value={draft.gender} onPick={(gender) => set({ gender })} />
            <Choice label="Best worn" id="wear" help={help.wear} error={out} options={Object.entries(WHEN)} value={draft.wear} onPick={(wear) => set({ wear })} />
          </section>
          <section className="glass pn"><div className="hd"><Title help={help.notes}>Notes</Title></div>{notes('top', 'Top notes, smelled first')}{notes('heart', 'Heart notes, smelled next')}{notes('base', 'Base notes, smelled last')}</section>
          <section className="glass pn"><div className="hd"><Title help={help.pair}>Pairs with</Title></div>
            <Field label="Perfume" id="pair" error={out}><select {...bind('pair')}>{options(others)}</select></Field>{text('why', 'Reason', 3)}</section>
        </div>
      </div>
    </form>
  );
}
