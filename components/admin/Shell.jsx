'use client';
import Link, { useLinkStatus } from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, useTransition } from 'react';
import { signOut } from '@/app/admin/actions';
import Icon from './Icon';

// Every screen, in groups. The last value is true for screens that only owners can open.
const MENU = [
  ['Overview', [['/admin', 'Dashboard', 'dash'], ['/admin/visitors', 'Visitors', 'eye'], ['/admin/report', 'Perfume report', 'bars']]],
  ['Shop', [['/admin/orders', 'Orders', 'parcel'], ['/admin/perfumes', 'Perfumes', 'bottle'], ['/admin/customers', 'Customers', 'people']]],
  ['Website', [['/admin/pages/home', 'Home page', 'today'], ['/admin/pages', 'Pages', 'pages'], ['/admin/pages?show=journal', 'Guides', 'book'], ['/admin/pages?show=collections', 'Collections', 'grid'], ['/admin/pages?show=notes', 'Notes', 'leaf'], ['/admin/pages?show=help', 'Questions and rules', 'chat']]],
  ['Admin', [['/admin/settings', 'Settings', 'settings', true], ['/admin/people', 'People', 'key', true]]],
];
const HELP_PAGES = ['questions', 'delivery-and-returns', 'privacy', 'terms'];
const small = () => matchMedia('(max-width:1023px)').matches;

// Which line of the menu belongs to the screen that is open.
function here(path, show) {
  const [, , area, kind] = path.split('/');
  if (area !== 'pages') return area ? '/admin/' + area : '/admin';
  if (kind === 'home') return '/admin/pages/home';
  const list = kind ? (HELP_PAGES.includes(kind) ? 'help' : ['journal', 'collections', 'notes'].includes(kind) && path.split('/')[4] ? kind : '') : show;
  return list && list !== 'pages' ? '/admin/pages?show=' + list : '/admin/pages';
}
const Item = ({ icon, name, n }) => <span className={useLinkStatus().pending ? 'it wait' : 'it'}><Icon name={icon} /><span className="nm">{name}</span>{n > 0 && <b className="bdg" aria-label={`${n} waiting`}>{n}</b>}</span>;

export default function Shell({ me, waiting, narrow, children }) {
  const path = usePathname(), at = here(path, useSearchParams().get('show')), [slim, setSlim] = useState(narrow), [open, setOpen] = useState(false), [user, setUser] = useState(false), [busy, go] = useTransition(), burger = useRef(), side = useRef();
  useEffect(() => { setOpen(false); setUser(false); }, [path, at]);
  useEffect(() => {
    if (!open && !user) return;
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); setUser(false); burger.current.focus(); } }, tap = (e) => { if (!e.target.closest('.usr')) setUser(false); };
    addEventListener('keydown', key); addEventListener('pointerdown', tap);
    if (open) side.current.querySelector('a')?.focus({ preventScroll: true });
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', tap); };
  }, [open, user]);
  const flip = () => { if (small()) { setOpen(!open); return; } setSlim(!slim); document.cookie = `cavinza-menu=${slim ? 'wide' : 'slim'}; path=/admin; max-age=31536000; samesite=lax`; };
  return (
    <div className={'shl' + (slim ? ' slim' : '') + (open ? ' open' : '')}>
      <aside className="sd" id="menu" ref={side}>
        <Link className="logo" href="/admin" aria-label="Cavinza admin, dashboard"><img src="/img/logo-h.svg" width="150" height="40" alt="" /></Link>
        <nav aria-label="Admin">{MENU.map(([group, links]) => { const list = links.filter((l) => !l[3] || me.role === 'owner'); return list.length > 0 && (
          <div key={group}><p>{group}</p><ul>{list.map(([to, name, icon]) => <li key={to}><Link href={to} title={slim ? name : undefined} className={to === at ? 'on' : undefined} aria-current={to === at ? 'page' : undefined} onClick={() => setOpen(false)}><Item icon={icon} name={name} n={icon === 'parcel' ? waiting : 0} /></Link></li>)}</ul></div>); })}</nav>
      </aside>
      <button type="button" className="shade" aria-label="Close the menu" tabIndex={-1} onClick={() => setOpen(false)} />
      <div className="bd">
        <header className="tb">
          <button type="button" className="ic bgr" ref={burger} aria-label="Menu" aria-controls="menu" aria-expanded={open} onClick={flip}><i /><i /><i /></button>
          <Link className="logo" href="/admin" aria-label="Cavinza admin, dashboard"><img src="/img/logo-h.svg" width="150" height="40" alt="" /></Link>
          <div className="tbr"><a className="btn bo sm" href="/" target="_blank"><Icon name="go2" />See website</a>
            <div className="usr"><button type="button" className="av" aria-label={'Signed in as ' + me.email} aria-expanded={user} onClick={() => setUser(!user)}>{me.email[0].toUpperCase()}</button>
              {user && <div className="um"><b>{me.email}</b><small>{me.role === 'owner' ? 'Owner' : 'Staff'}</small><button type="button" className="tl" disabled={busy} onClick={() => go(async () => { await signOut(); })}><Icon name="out" />Sign out</button></div>}</div></div>
        </header>
        <main id="main" className="w">{children}</main>
      </div>
    </div>
  );
}
