import { hy } from '@/lib/hy';
import { getSettings } from '@/lib/settings';
import { meta } from '@/lib/seo';
import Checkout from '@/components/Checkout';
import { Crumbs } from '@/components/Collection';

export const metadata = meta({ path: '/checkout', title: 'Checkout | Cavinza', description: 'Tell us where to send your perfume.', noindex: true });
export default async function Page() {
  const known = (await getSettings()).deliveryCharge !== null;
  return <div className="in"><section className="top dk sk"><div className="w"><Crumbs list={[['Bag', '/bag'], ['Checkout', '/checkout']]} /><h1>Checkout</h1></div></section><section className="sec lt" style={{ minHeight: 420 }}><Checkout promise={hy('By placing this order you agree to our [terms](/terms). We will confirm the ' + (known ? 'delivery date' : 'delivery charge and the date') + ' for your PIN code on WhatsApp, and you can still cancel at that point.')} /></section></div>;
}
