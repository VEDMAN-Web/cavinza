import Link from 'next/link';
import { itemsText, NAME, when } from '@/lib/desk';
import { rupees } from '@/lib/site';
import Help from './Help';
import Icon from './Icon';

// Small parts shared by several admin screens.
export const Pill = ({ step }) => <span className={'pill s-' + step}>{NAME[step]}</span>;

export function Title({ children, help, as: H = 'h2', id }) {
  return <div className="ttl"><H id={id}>{children}</H>{help && <Help about={typeof children === 'string' ? children : ''}>{help}</Help>}</div>;
}

export function OrderRow({ o, brief }) {
  return (
    <li><Link className={brief ? 'or brief' : 'or'} href={'/admin/orders/' + o.number}>
      <span className="n"><b>{o.number}</b></span>
      <span className="d">{when(o.createdAt)}</span>
      <span className="c">{o.customer.name}<small>{o.customer.city}</small></span>
      <span className="t">{itemsText(o)}</span>
      <span className="a"><b>{rupees(o.total + (o.delivery || 0))}</b><small>{o.pay === 'cod' ? 'Cash' : 'UPI'}</small></span>
      {!brief && <span className="s"><Pill step={o.status} /></span>}
      <Icon name="go" />
    </Link></li>
  );
}
