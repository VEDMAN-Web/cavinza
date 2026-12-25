'use client';
import { saveSettings } from '@/app/admin/actions';
import { MAX } from '@/lib/clean';
import { PAY } from '@/lib/order';
import { tint } from '@/lib/scent';
import { Field, SaveBar, Switch, useDraft } from './Form';
import Icon from './Icon';
import { Title } from './Parts';
import Photo from './Photo';

export default function SettingsForm({ start, choices, help }) {
  const form = useDraft(start, saveSettings), { draft, set, bind, out } = form, { hero } = draft;
  // Choosing a perfume that is already on the list makes the two change places.
  const put = (i, slug) => { const next = [...hero], j = hero.indexOf(slug); if (j >= 0) next[j] = hero[i]; next[i] = slug; set({ hero: next }); };
  return (
    <form className="in" onSubmit={form.save} noValidate>
      <SaveBar form={form} title="Settings" />
      <div className="duo start">
        <div className="col">
          <section className="glass pn"><div className="hd"><Title help={help.contact}>Contact</Title></div>
            <div className="f2"><Field label="Shop phone" id="phone" error={out}><input {...bind('phone')} type="tel" inputMode="tel" /></Field>
            <Field label="WhatsApp number" id="whatsapp" error={out}><input {...bind('whatsapp')} type="tel" inputMode="tel" /></Field></div>
          </section>
          <section className="glass pn"><div className="hd"><Title help={help.place}>Shop address</Title></div>
            <Field label="Shop and street" id="street" error={out}><input {...bind('street')} type="text" /></Field>
            <div className="f2"><Field label="City" id="city" error={out}><input {...bind('city')} type="text" /></Field><Field label="State" id="state" error={out}><input {...bind('state')} type="text" /></Field></div>
            <Field label="Opening hours" id="hours" help={help.hours} error={out}><input {...bind('hours')} type="text" placeholder="For example every day, 10 am to 9 pm" /></Field>
            <Field label="Google Maps link" id="map" help={help.map} error={out}><input {...bind('map')} type="url" /></Field>
            <Field label="Instagram name" id="instagram" error={out}><input {...bind('instagram')} type="text" autoCapitalize="none" spellCheck={false} /></Field>
          </section>
          <section className="glass pn"><div className="hd"><Title help={help.topBar}>Top bar</Title></div>
            <Field label="Message" id="topBar" error={out} note={<span className={draft.topBar.length > MAX.topBar ? 'over' : undefined}>{draft.topBar.length} of {MAX.topBar}</span>}><input {...bind('topBar')} type="text" /></Field>
          </section>
          <section className="glass pn"><div className="hd"><Title help={help.charges}>Delivery</Title></div>
            <div className="f2"><Field label="Delivery charge" id="deliveryCharge" error={out}><input {...bind('deliveryCharge')} type="text" inputMode="numeric" placeholder="Agreed on WhatsApp" /></Field>
              <Field label="Free delivery from" id="freeDeliveryAbove" error={out}><input {...bind('freeDeliveryAbove')} type="text" inputMode="numeric" placeholder="No free delivery" /></Field></div>
          </section>
        </div>
        <div className="col">
        <section className="glass pn"><div className="hd"><Title help={help.hero}>Top of the home page</Title></div>
          <ol className="lst hro">{hero.map((slug, i) => { const p = choices.find((c) => c.slug === slug); return (
            <li key={i}><span className="im" style={p && tint(p.tint)}>{p && <Photo src={p.pic} />}</span>
              <select aria-label={`Perfume ${i + 1}`} value={slug} onChange={(e) => put(i, e.target.value)}>{!p && <option value={slug}>Choose a perfume</option>}{choices.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>
              <span className="mv"><button type="button" className="ic" aria-label={`Move perfume ${i + 1} up`} disabled={!i} onClick={() => put(i - 1, slug)}><Icon name="up" /></button><button type="button" className="ic" aria-label={`Move perfume ${i + 1} down`} disabled={i === hero.length - 1} onClick={() => put(i + 1, slug)}><Icon name="down" /></button></span></li>); })}</ol>
          {out.field === 'hero' && <p className="err">{out.error}</p>}
        </section>
          <section className="glass pn"><div className="hd"><Title help={help.pay}>Ways to pay</Title></div>
            <ul className="lst">{Object.entries(PAY).map(([k, [name]]) => <li key={k}><span>{name}</span><Switch on={draft[k]} label={name} disabled={draft[k] && !draft[k === 'cod' ? 'upi' : 'cod']} onFlip={(v) => set({ [k]: v })} /></li>)}</ul>
            {out.field === 'pay' && <p className="err">{out.error}</p>}
          </section>
        </div>
      </div>
    </form>
  );
}
