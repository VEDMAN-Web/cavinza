'use client';
import Link, { useLinkStatus } from 'next/link';
import { usePathname } from 'next/navigation';
import { useTransition } from 'react';
import { signOut } from '@/app/admin/actions';
import Icon from './Icon';

const LINKS = [['/admin', 'Today', 'today'], ['/admin/orders', 'Orders', 'parcel'], ['/admin/perfumes', 'Perfumes', 'bottle'], ['/admin/pages', 'Website', 'pages'], ['/admin/settings', 'Settings', 'settings', true], ['/admin/people', 'People', 'people', true]];
function Item({ icon, name }) {
  return <span className={useLinkStatus().pending ? 'it wait' : 'it'}><Icon name={icon} />{name}</span>;
}

export default function Nav({ me }) {
  const path = usePathname(), [busy, go] = useTransition();
  return (
    <header className="ah">
      <Link className="logo" href="/admin" aria-label="Cavinza admin, today"><img src="/img/logo-h.svg" width="150" height="40" alt="Cavinza" /></Link>
      <nav aria-label="Admin"><ul>{LINKS.filter((l) => !l[3] || me.role === 'owner').map(([href, name, icon]) => {
        const on = href === '/admin' ? path === href : path.startsWith(href);
        return <li key={href}><Link href={href} className={on ? 'on' : undefined} aria-current={on ? 'page' : undefined}><Item icon={icon} name={name} /></Link></li>;
      })}</ul></nav>
      <div className="who"><span>{me.email}</span><button className="tl" disabled={busy} onClick={() => go(async () => { await signOut(); })}><Icon name="out" />Sign out</button></div>
    </header>
  );
}
