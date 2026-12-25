'use client';
import { useState, useTransition } from 'react';
import { moveOrder, saveOrder } from '@/app/admin/actions';
import { DO, messageFor, NAME, nextStep, stepBack } from '@/lib/desk';
import { PAY, STEPS } from '@/lib/order';
import { rupees } from '@/lib/site';
import { Bottle } from '../Pic';
import Ask from './Ask';
import { Copy, Field, offline, SaveBar, useDraft } from './Form';
import Help from './Help';
import Icon from './Icon';
import { Pill, Title } from './Parts';

export default function OrderDesk({ o, help, siteUrl }) {
  const form = useDraft({ delivery: o.delivery == null ? '' : String(o.delivery), note: o.privateNote || '' }, (d) => saveOrder(o.number, d)), { draft, bind, out } = form;
  const [busy, go] = useTransition(), [problem, setProblem] = useState(''), [asking, setAsking] = useState(false);
  const c = o.customer, next = nextStep(o), back = stepBack(o), off = o.status === 'cancelled', at = STEPS.findIndex((s) => s[0] === o.status);
  const charge = /^\d{1,4}$/.test(draft.delivery.trim()) ? Number(draft.delivery) : null;
  const move = (to) => { setAsking(false); go(async () => { const r = await moveOrder({ number: o.number, from: o.status, to }).catch(offline); setProblem(r.error || ''); }); };
  const address = `${c.name}\n${c.address}\n${c.city} ${c.pincode}\n+91 ${c.phone}`;
  return (
    <form className="in" onSubmit={form.save} noValidate>
      <SaveBar form={form} title={'Order ' + o.number} back={['/admin/orders', 'Back to all orders']} />
      <section className="glass pn">
        <div className="hd"><Title help={help.step}>Where it is now</Title><Pill step={o.status} /></div>
        {!off && <ol className="way" style={{ '--at': at / (STEPS.length - 1) }}>{STEPS.map(([k], i) => <li key={k} className={i <= at ? 'on' : undefined} aria-current={i === at ? 'step' : undefined}>{NAME[k]}</li>)}</ol>}
        <div className="row acts">
          {next && <button type="button" className="btn bg" disabled={busy} onClick={() => move(next)}>{DO[next]}</button>}
          <span className="msg"><a className="btn bo" href={`https://wa.me/91${c.phone}?text=${encodeURIComponent(messageFor(o, charge, siteUrl))}`} target="_blank" rel="noreferrer" onClick={() => form.save()}><Icon name="chat" />Message on WhatsApp</a><Help about="Message on WhatsApp">{help.message}</Help></span>
          <span className="less">{back && <button type="button" className="tl" disabled={busy} onClick={() => move(back)}>{off ? 'Open it again' : `Back to ${NAME[back]}`}</button>}
            {!off && next && <button type="button" className="tl" disabled={busy} onClick={() => setAsking(true)}>Cancel order</button>}</span>
        </div>
        <div role="alert">{problem && <p className="err">{problem}</p>}</div>
      </section>
      <div className="duo wide mix">
        <div className="col">
          <section className="glass pn o2"><div className="hd"><Title>What to pack</Title></div>
            <ul className="its">{o.items.map((l, i) => (
              <li key={i}><span className="pics">{l.slugs.map((s, j) => <Bottle key={j} slug={s} sizes="26px" />)}</span>
                <span className="wh"><b>{l.q} x {l.box ? 'Gift box' : l.names[0]}</b>{l.box && <small>{l.names.join(', ')}</small>}{l.note && <small className="nte">Card says: {l.note}</small>}</span><b>{rupees(l.amount)}</b></li>))}</ul>
            <dl className="spec one1"><div><dt>Perfumes</dt><dd>{rupees(o.total)}</dd></div><div><dt>Delivery charge</dt><dd>{charge === null ? 'Not decided yet' : charge ? rupees(charge) : 'Free'}</dd></div><div><dt>{o.pay === 'cod' ? 'To collect in cash' : 'To receive by UPI'}</dt><dd className="big1">{rupees(o.total + (charge || 0))}</dd></div></dl>
          </section>
          <section className="glass pn o4"><div className="hd"><Title>What happened so far</Title></div>
            <ol className="hst">{o.history.toReversed().map((h, i) => <li key={o.history.length - i}><span>{NAME[h.status]}</span><small>{h.at}</small></li>)}</ol>
          </section>
        </div>
        <div className="col">
          <section className="glass pn o1"><div className="hd"><Title>Your notes</Title></div>
            <Field label="Delivery charge in rupees" id="delivery" help={help.delivery} error={out}><input {...bind('delivery')} type="text" inputMode="numeric" placeholder="For example 80" /></Field>
            <Field label="Private note" id="note" help={help.note} error={out}><textarea {...bind('note')} rows={2} placeholder="For example: call after 6 pm" /></Field>
          </section>
          <section className="glass pn o3"><div className="hd"><Title>Send it to</Title><Copy text={address} label="Copy address" /></div>
            <address><b>{c.name}</b>{c.address}<br />{c.city} {c.pincode}</address>
            <dl className="spec one1"><div><dt>Phone</dt><dd><a className="nl" href={'tel:+91' + c.phone}>+91 {c.phone.slice(0, 5)} {c.phone.slice(5)}</a></dd></div><div><dt>Payment</dt><dd>{PAY[o.pay][0]}</dd></div><div><dt>Placed</dt><dd>{o.placed}</dd></div></dl>
          </section>
        </div>
      </div>
      <Ask open={asking} title={`Cancel order ${o.number}?`} text="The customer sees on the website that it was cancelled. You can open the order again later." yes="Cancel the order" no="Keep the order" onYes={() => move('cancelled')} onClose={() => setAsking(false)} />
    </form>
  );
}
