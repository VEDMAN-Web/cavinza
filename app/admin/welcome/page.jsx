import { Welcome } from '@/components/admin/Door';

export const metadata = { title: 'Welcome' };
export default function Page() {
  return <main className="door"><div className="glass stack"><img src="/img/logo-h.svg" width="150" height="40" alt="Cavinza" /><Welcome /></div></main>;
}
