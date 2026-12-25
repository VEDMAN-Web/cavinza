import Link from 'next/link';
import { help } from '@/content/admin';
import { pages } from '@/content/pages';
import { signedIn } from '@/lib/admin';
import { allNotes, allPosts, getAll, getCollections } from '@/lib/content';
import { getSettings } from '@/lib/settings';
import Icon from '@/components/admin/Icon';
import ItemList from '@/components/admin/ItemList';
import { Title } from '@/components/admin/Parts';

export const metadata = { title: 'Website' };
const TABS = [['pages', 'Pages'], ['journal', 'Guides'], ['collections', 'Collections'], ['notes', 'Notes'], ['help', 'Questions and rules']];
const ABOUT = { questions: 'The answers people look for before they buy', 'delivery-and-returns': 'How parcels are sent, and what happens if something is wrong', privacy: 'What you do with the details of your customers', terms: 'The rules of buying from Cavinza' };
const ADD = { journal: 'Add a guide', notes: 'Add a note' };
const Row = ({ to, name, about }) => <li><Link className="glass" href={'/admin/pages/' + to}><b>{name}</b><span>{about}</span><Icon name="go" /></Link></li>;

async function List({ tab }) {
  if (tab === 'journal') return <ItemList kind={tab} sort items={(await allPosts()).map((p) => ({ slug: p.slug, name: p.title, about: p.topic, hidden: p.hidden }))} />;
  if (tab === 'notes') return <ItemList kind={tab} sort items={(await allNotes()).map((n) => ({ slug: n.slug, name: n.name, about: `Finds ${n.match} in the notes of a perfume`, icon: n.icon, hidden: n.hidden }))} />;
  if (tab === 'collections') return <ItemList kind={tab} items={[{ slug: 'all', name: (await getAll()).name, about: 'The page with every perfume' }, ...(await getCollections()).map((c) => ({ slug: c.slug, name: c.name, about: c.gender ? 'By person' : 'By scent' }))]} />;
  if (tab === 'help') { const { faqs, policies } = await getSettings(); return <ul className="pgl"><Row to="questions" name="Questions and answers" about={`${ABOUT.questions}. ${faqs.length} questions`} />{Object.entries(policies).map(([k, p]) => <Row key={k} to={k} name={p.name} about={ABOUT[k]} />)}</ul>; }
  return <ul className="pgl">{Object.entries(pages).map(([k, p]) => <Row key={k} to={k} name={p.name} about={p.about} />)}</ul>;
}
export default async function Page({ searchParams }) {
  await signedIn();
  const { show } = await searchParams, tab = TABS.some(([k]) => k === show) ? show : 'pages';
  return (
    <div className="in"><div className="top0"><Title as="h1" help={{ journal: help.journal, notes: help.noteList, collections: help.collections }[tab] || help.pages}>Website</Title>{ADD[tab] && <Link className="btn bg" href={`/admin/pages/${tab}/new`}><Icon name="more" />{ADD[tab]}</Link>}</div>
      <nav className="chs" aria-label="Kinds of text">{TABS.map(([k, name]) => <Link key={k} className={k === tab ? 'chip on' : 'chip'} aria-current={k === tab ? 'page' : undefined} href={k === 'pages' ? '/admin/pages' : '/admin/pages?show=' + k}>{name}</Link>)}</nav>
      <List tab={tab} />
    </div>
  );
}
