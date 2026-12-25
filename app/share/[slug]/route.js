import path from 'node:path';
import sharp from 'sharp';
import { getProduct } from '@/lib/products';
import { tint } from '@/lib/scent';

// Share picture for a perfume that was added, renamed or given a new bottle picture in the admin panel.
export async function GET(req, { params }) {
  const p = await getProduct((await params).slug);
  if (!p) return new Response('Not found', { status: 404 });
  const t = tint(p.look.tint), W = 1200, H = 630;
  const back = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="a" x2="1" y2="1"><stop stop-color="${t['--h3']}"/><stop offset=".5" stop-color="${t['--h2']}"/><stop offset="1" stop-color="${t['--h1']}"/></linearGradient><radialGradient id="b"><stop stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity=".25"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#a)"/><circle cx="600" cy="315" r="240" fill="url(#b)"/></svg>`;
  const file = p.photos ? path.join(process.env.MEDIA_DIR || './media', p.photos.front + '.webp') : path.join(process.cwd(), 'public/img', p.slug + '.webp');
  const bottle = await sharp(file).resize({ height: 530, width: 700, fit: 'inside' }).toBuffer();
  const jpg = await sharp(Buffer.from(back)).composite([{ input: bottle }]).jpeg({ quality: 84 }).toBuffer();
  return new Response(jpg, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=3600' } });
}
