import { redirect } from 'next/navigation';
import { whoIsIt } from '@/lib/admin';
import { SignIn } from '@/components/admin/Door';

export const metadata = { title: 'Sign in' };
export default async function Page() {
  if (await whoIsIt()) redirect('/admin');
  return <main className="door"><div className="glass stack"><img src="/img/logo-h.svg" width="150" height="40" alt="Cavinza" /><SignIn /></div></main>;
}
