import Link from 'next/link';
import { help } from '@/content/admin';
import { signedIn } from '@/lib/admin';
import { getSettings } from '@/lib/settings';
import Icon from '@/components/admin/Icon';
import { Title } from '@/components/admin/Parts';

export const metadata = { title: 'Pages' };
const ABOUT = { questions: 'The answers people look for before they buy', 'delivery-and-returns': 'How parcels are sent, and what happens if something is wrong', privacy: 'What you do with the details of your customers', terms: 'The rules of buying from Cavinza' };
export default async function Page() {
  await signedIn();
  const { faqs, policies } = await getSettings(), list = [['questions', 'Questions and answers', faqs.length], ...Object.entries(policies).map(([k, p]) => [k, p.name, p.body.length])];
  return (
    <div className="in"><div className="top0"><Title as="h1" help={help.pages}>Pages</Title></div>
      <ul className="pgl">{list.map(([k, name, n]) => <li key={k}><Link className="glass" href={'/admin/pages/' + k}><b>{name}</b><span>{ABOUT[k]}</span><small>{k === 'questions' ? `${n} questions` : `${n} parts`}</small><Icon name="go" /></Link></li>)}</ul>
    </div>
  );
}
