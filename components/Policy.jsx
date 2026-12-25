import Link from 'next/link';
import { getSettings } from '@/lib/settings';
import { crumbs, Data, meta } from '@/lib/seo';
import P from './P';

export const policyMeta = async (slug) => { const { policies } = await getSettings(); return meta({ path: '/' + slug, title: policies[slug].title, description: policies[slug].description }); };
export default async function Policy({ slug }) {
  const { policies } = await getSettings(), c = policies[slug];
  return (
    <div className="in"><Data items={[crumbs([[c.name, '/' + slug]])]} /><section className="top dk sk"><div className="w"><h1>{c.name}</h1></div></section>
      <section className="sec lt"><div className="w side"><ul className="stack" style={{ gap: 6 }}>{Object.entries(policies).map(([s, p]) => <li key={s}><Link className={'chip' + (s === slug ? ' on' : '')} aria-current={s === slug ? 'page' : undefined} href={'/' + s}>{p.name}</Link></li>)}</ul><div className="art" style={{ margin: 0 }}>{c.body.map(([h, t]) => <div key={h} className="stack" style={{ gap: 8 }}><h2>{h}</h2><P>{t}</P></div>)}</div></div></section></div>
  );
}
