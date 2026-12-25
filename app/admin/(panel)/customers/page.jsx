import Link from 'next/link';
import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { when } from '@/lib/desk';
import { rupees, whatsapp } from '@/lib/site';
import { customers } from '@/lib/stats';
import Icon from '@/components/admin/Icon';
import { Title } from '@/components/admin/Parts';
import Save from '@/components/admin/Save';

export const metadata = { title: 'Customers' };
export default async function Page({ searchParams }) {
  await signedIn();
  const { find } = await searchParams, q = typeof find === 'string' ? find : '', list = await customers(q);
  return (
    <div className="in">
      <div className="top0"><Title as="h1" help={help.customers}>Customers</Title><div className="row"><form className="find" action="/admin/customers"><input type="search" name="find" defaultValue={q} placeholder="Name, phone or city" aria-label="Find a customer" /><button className="btn bo"><Icon name="search" />Search</button></form>
        <Save name="cavinza-customers" head={['Name', 'Mobile number', 'City', 'Orders', 'Spent in rupees', 'Last order']} rows={list.map((c) => [c.name, c._id, c.city, c.orders, c.spent, when(c.last)])} /></div></div>
      {list.length ? <section className="glass pn"><div className="scr"><table className="ptb cus"><thead><tr><th scope="col">Customer</th><th scope="col">City</th><th scope="col">Orders</th><th scope="col">Spent</th><th scope="col">Last order</th><th scope="col"><span className="sr">WhatsApp</span></th></tr></thead>
        <tbody>{list.map((c) => <tr key={c._id}><th scope="row"><span className="wh"><b>{c.name}</b><small>+91 {c._id.slice(0, 5)} {c._id.slice(5)}</small></span></th><td data-l="City">{c.city}</td><td data-l="Orders">{c.orders}</td><td data-l="Spent"><b>{rupees(c.spent)}</b></td><td data-l="Last order"><Link className="tl" href={'/admin/orders/' + c.number}>{when(c.last)}</Link></td><td><a className="ic" target="_blank" href={whatsapp('91' + c._id, `Hello ${c.name.split(' ')[0]}, this is Cavinza. `)} aria-label={'WhatsApp to ' + c.name}><Icon name="chat" /></a></td></tr>)}</tbody></table></div></section>
        : <p className="none glass pn"><Icon name="people" />{q ? `Nobody found for “${q}”.` : 'Everybody who orders will show up here by themselves.'}</p>}
    </div>
  );
}
