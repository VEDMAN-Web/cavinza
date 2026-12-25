import { run } from '@/lib/admin';
import { saveBottle, saveScene } from '@/lib/media';
import { OrderError } from '@/lib/order';

const MAX = 8 * 1024 * 1024, TOO_BIG = 'This picture is larger than 8 MB. Please choose a smaller one.';

// The picture is read only after the session has been checked.
export async function POST(req) {
  const out = await run('staff', async () => {
    if (Number(req.headers.get('content-length')) > MAX) throw new OrderError(TOO_BIG);
    const parts = [];
    let size = 0;
    for await (const part of req.body ?? []) { size += part.length; if (size > MAX) throw new OrderError(TOO_BIG); parts.push(part); }
    const save = new URL(req.url).searchParams.get('for') === 'page' ? saveScene : saveBottle;
    return { id: await save(Buffer.concat(parts)) };
  });
  return Response.json(out, { status: out.error ? 400 : 201 });
}
