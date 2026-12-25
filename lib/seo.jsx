import { site } from './site';

// Title, description, address and share preview for one page.
export function meta({ title, description, path, image = '/og/cavinza.jpg', noindex = false, type = 'website' }) {
  return {
    title: { absolute: title }, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: 'en_IN', type, images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

const abs = (path) => site.url + path;
export const org = {
  '@type': 'Store', '@id': abs('/#store'), name: 'Cavinza', alternateName: 'Cavinza Parfum and Cosmetics', url: site.url, logo: abs('/icon.png'), image: abs('/og/cavinza.jpg'),
  description: 'Perfume and cosmetics brand from Vapi, Gujarat, making eau de parfum in 50 ml bottles.', telephone: site.phone, currenciesAccepted: 'INR', sameAs: [site.instagram],
  address: { '@type': 'PostalAddress', streetAddress: 'Shop 22, Royal Millenium, near Royal Village, Kunta', addressLocality: 'Vapi', addressRegion: 'Gujarat', addressCountry: 'IN' },
};
export const website = { '@type': 'WebSite', '@id': abs('/#website'), name: 'Cavinza', url: site.url, publisher: { '@id': abs('/#store') } };
export const crumbs = (list) => ({ '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...list].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })) });
export const itemList = (name, products) => ({ '@type': 'ItemList', name, numberOfItems: products.length, itemListElement: products.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: abs('/perfumes/' + p.slug) })) });
export const productData = (p) => ({
  '@type': 'Product', '@id': abs(`/perfumes/${p.slug}#product`), name: `${p.name} Eau de Parfum`, description: p.description, sku: p.slug, category: 'Perfume', size: '50 ml', url: abs('/perfumes/' + p.slug),
  image: [abs(`/og/${p.slug}.jpg`), abs(`/img/${p.slug}.webp`)], brand: { '@type': 'Brand', name: 'Cavinza' },
  audience: { '@type': 'PeopleAudience', suggestedGender: { him: 'male', her: 'female', any: 'unisex' }[p.gender] },
  additionalProperty: [['Top notes', p.notes.top], ['Heart notes', p.notes.heart], ['Base notes', p.notes.base], ['Scent family', p.families]].map(([name, v]) => ({ '@type': 'PropertyValue', name, value: v.join(', ') })),
  offers: { '@type': 'Offer', url: abs('/perfumes/' + p.slug), price: p.price, priceCurrency: 'INR', itemCondition: 'https://schema.org/NewCondition', availability: 'https://schema.org/' + (p.inStock ? 'InStock' : 'OutOfStock'), seller: { '@id': abs('/#store') } },
});
export const plain = (t) => t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
export function Data({ items }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': items }).replace(/</g, '\\u003c') }} />;
}
