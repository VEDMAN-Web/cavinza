import { meta } from '@/lib/seo';
import { Bag } from '@/components/BagPages';

export const metadata = meta({ path: '/bag', title: 'Your Bag | Cavinza', description: 'The perfumes in your bag.', noindex: true });
export default function Page() {
  return <div className="in"><section className="top dk bl"><div className="w"><h1>Your bag</h1></div></section><section className="sec lt" style={{ minHeight: 380 }}><div className="w"><Bag /></div></section></div>;
}
