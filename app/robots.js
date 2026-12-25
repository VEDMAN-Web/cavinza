import { site } from '@/lib/site';

// Pages that should not be in Google carry a noindex tag. They stay crawlable so that Google can read the tag.
export default function robots() {
  return { rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/admin'] }, ...(site.indexable && { sitemap: site.url + '/sitemap.xml' }) };
}
