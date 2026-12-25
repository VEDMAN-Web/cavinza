import { Suspense } from 'react';
import { hy } from '@/lib/hy';
import { meta } from '@/lib/seo';
import { Track, TrackWithNumber } from '@/components/Track';

export const metadata = meta({ path: '/track', title: 'Track Your Order | Cavinza', description: 'See where your Cavinza order is.', noindex: true });
const intro = hy('Enter your order number and the mobile number you used at checkout. You will see if your parcel is confirmed, packed, on its way or already delivered.');
export default function Page() {
  return <div className="in"><section className="top dk" style={{ minHeight: 520, paddingBottom: 60 }}><Suspense fallback={<Track intro={intro} />}><TrackWithNumber intro={intro} /></Suspense></section></div>;
}
