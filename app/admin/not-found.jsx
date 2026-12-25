import Link from 'next/link';

export const metadata = { title: 'Not found' };
export default function NotFound() {
  return <main className="door"><div className="glass stack"><h1>We could not find that</h1><p>The order, perfume or page does not exist.</p><Link className="btn bg" href="/admin">Go to Today</Link></div></main>;
}
