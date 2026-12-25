import { readMedia } from '@/lib/media';

// A picture never changes under the same name, so browsers may keep it for a year.
export async function GET(req, { params }) {
  const bytes = await readMedia((await params).file);
  if (!bytes) return new Response('Not found', { status: 404 });
  return new Response(bytes, { headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' } });
}
