import Link from 'next/link';
import P from '@/components/P';

export const metadata = { title: 'Page not found | Cavinza', robots: { index: false } };
export default function NotFound() {
  return <div className="in"><section className="top dk bl" style={{ minHeight: 480 }}><div className="w topg"><div className="stack"><h1>This page has drifted away</h1><div className="row"><Link className="btn bg" href="/perfumes">See all perfumes</Link><Link className="btn bo" href="/scent-finder">Find my scent</Link></div></div><P>The address may have changed, or the perfume may no longer be made. Everything we have today is one tap away.</P></div></section></div>;
}
