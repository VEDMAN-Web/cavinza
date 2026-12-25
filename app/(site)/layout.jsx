import '../globals.css';
import { getCollections } from '@/lib/content';
import { getProducts, lite } from '@/lib/products';
import { getSettings } from '@/lib/settings';
import { site } from '@/lib/site';
import Count from '@/components/Count';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Panels from '@/components/Panels';
import Reveal from '@/components/Reveal';
import Store from '@/components/Store';
import Transition from '@/components/Transition';

// Pages are kept ready and refreshed from the database at most once a minute.
export const revalidate = 60;
export const metadata = {
  metadataBase: new URL(site.url),
  title: 'Cavinza', description: 'Luxury eau de parfum from Vapi, Gujarat.',
  robots: site.indexable ? { index: true, follow: true, 'max-image-preview': 'large' } : { index: false, follow: false },
  formatDetection: { telephone: false },
};
export const viewport = { themeColor: '#FBDDE5' };

export default async function Layout({ children }) {
  const products = (await getProducts()).map(lite), { faqs, policies, hero, topBar, ...shop } = await getSettings();
  const collections = (await getCollections()).map(({ slug, gender, family, chip, name, mood }) => ({ slug, gender, family, chip, name, mood }));
  return (
    <html lang="en-IN">
      <head>
        <link rel="preload" href="/fonts/hanken-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/hedvig-letters-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <Store products={products} shop={shop} collections={collections}><Transition>
          <div className="cv" id="top" style={{ minHeight: '100vh' }}>
            <a className="skip" href="#main">Skip to content</a>
            <div className="pg">
              <p className="bar">{topBar}</p>
              <Header />
              <main id="main">{children}</main>
              <Footer />
            </div>
            <Panels />
            <Reveal /><Count />
          </div>
        </Transition></Store>
      </body>
    </html>
  );
}
