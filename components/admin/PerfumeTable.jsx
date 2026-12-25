import Link from 'next/link';
import { tint } from '@/lib/scent';
import { rupees } from '@/lib/site';
import Photo from './Photo';
import { count } from './Stats';

const COLS = [['people', 'Visitors'], ['bag', 'Added to bag'], ['orders', 'Orders'], ['bottles', 'Bottles sold'], ['sales', 'Sales']];
// link: makes the headings change the order of the list.
export default function PerfumeTable({ list, sort, link }) {
  const most = Math.max(1, ...list.map((p) => p.people));
  return (
    <div className="scr"><table className="ptb"><thead><tr><th scope="col">Perfume</th>{COLS.map(([k, name]) => <th key={k} scope="col" aria-sort={sort === k ? 'descending' : undefined}>{link ? <Link href={link + k} scroll={false}>{name}</Link> : name}</th>)}</tr></thead>
      <tbody>{list.map((p) => <tr key={p.slug}><th scope="row"><Link href={'/admin/perfumes/' + p.slug}><span className="im" style={tint(p.tint)}><Photo src={p.pic} /></span><span className="wh"><b>{p.name}</b>{(p.hidden || !p.inStock) && <small>{p.hidden ? 'Hidden' : 'Sold out'}</small>}</span></Link></th>
        <td data-l="Visitors"><span className="mb"><i style={{ '--v': p.people / most }} /></span><em>{count(p.people)}</em></td><td data-l="Added to bag">{count(p.bag)}</td><td data-l="Orders">{count(p.orders)}</td><td data-l="Bottles sold">{count(p.bottles)}</td><td data-l="Sales"><b>{rupees(p.sales)}</b></td></tr>)}</tbody></table></div>
  );
}
