import { collectionBySlug } from '@/content/collections';
import { db } from '@/lib/db';
import { tooMany } from '@/lib/limit';
import { cleanVisit, deviceOf, isRobot, sourceOf } from '@/lib/visits';

// Always answers the same, so a visitor never notices a problem with counting.
const done = () => new Response(null, { status: 204 });
export async function POST(req) {
  try {
    const ua = req.headers.get('user-agent') || '', host = req.headers.get('x-forwarded-host') || req.headers.get('host'), origin = req.headers.get('origin');
    if (isRobot(ua) || !URL.canParse(origin) || new URL(origin).host !== host || tooMany(req, 240, 60_000, 'count')) return done();
    const raw = await req.text(), c = raw.length < 1500 && cleanVisit(JSON.parse(raw));
    if (!c) return done();
    const now = new Date(), view = c.kind === 'view', perfume = view && c.path.match(/^\/perfumes\/([\w-]+)$/)?.[1], seen = perfume && !collectionBySlug[perfume];
    const step = seen ? 'perfume' : view && c.path === '/checkout' ? 'checkout' : c.kind === 'on' || view ? '' : c.kind;
    const first = { v: c.v, at: now, from: sourceOf(c, ua, host.split(':')[0].replace(/^www\./, '')), device: deviceOf(ua), landing: c.path, again: c.again };
    await db().collection('visits').updateOne({ _id: c.s }, { ...(view && { $setOnInsert: first }), $set: { last: now, now: c.path, ...(step && { [step]: true }) }, $inc: { secs: c.secs, pages: view ? 1 : 0 } }, { upsert: view });
    const rows = view ? [{ at: now, v: c.v, kind: 'view', path: c.path, ...(seen && { slug: perfume }) }] : c.slugs.map((slug) => ({ at: now, v: c.v, kind: 'bag', slug }));
    if (rows.length) await db().collection('views').insertMany(rows);
  } catch (e) {
    if (!(e instanceof SyntaxError)) console.error('visit not counted', e.message);
  }
  return done();
}
