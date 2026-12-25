import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { db } from '@/lib/db';
import People from '@/components/admin/People';

export const metadata = { title: 'People' };
export default async function Page() {
  const me = await signedIn('owner'), list = await db().collection('people').find().sort({ role: 1, createdAt: 1 }).toArray();
  return <People me={me.email} help={help} list={list.map((p) => ({ email: p._id, role: p.role, state: p.pass ? 'Can sign in' : p.link?.until > new Date() ? 'Has not chosen a password yet' : 'The link is too old, make a new one' }))} />;
}
