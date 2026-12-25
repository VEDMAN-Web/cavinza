import { meta } from '@/lib/seo';
import { Saved } from '@/components/BagPages';
import P from '@/components/P';

export const metadata = meta({ path: '/saved', title: 'Saved Perfumes | Cavinza', description: 'The perfumes you have saved.', noindex: true });
export default function Page() {
  return <div className="in"><section className="top dk"><div className="w topg"><h1>Saved perfumes</h1><P>The scents you are still thinking about. They will wait here on this phone or computer until you are ready, and you can move any of them to your bag with one tap.</P></div></section><section className="sec lt" style={{ minHeight: 380 }}><div className="w"><Saved /></div></section></div>;
}
