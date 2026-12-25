'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef } from 'react';
import Icon from './Icon';
import { useStore } from './Store';

const LINKS = [['/perfumes', 'Perfumes'], ['/perfumes/men', 'For him'], ['/perfumes/women', 'For her'], ['/gifts', 'Gifts'], ['/scent-finder', 'Scent finder'], ['/our-story', 'Our story'], ['/journal', 'Journal']];

export default function Header() {
  const path = usePathname(), { count, wish, setOpen, products, collections } = useStore(), nav = useRef(), families = collections.filter((c) => c.family), people = collections.filter((c) => c.gender);
  const slide = (e) => {
    const a = e.target.closest('.nav > li > a'), s = nav.current.style;
    if (!a) return;
    s.setProperty('--nx', a.parentNode.offsetLeft + 'px'); s.setProperty('--nw', a.offsetWidth + 'px'); s.setProperty('--no', 1);
  };
  const on = (href) => (path === href || (href === '/journal' && path.startsWith('/journal/')) ? 'on' : undefined);
  return (
    <header className="hdr glass">
      <Link className="logo" href="/" aria-label="Cavinza home"><img src="/img/logo-h.svg" width="150" height="40" alt="Cavinza Parfum and Cosmetics" /></Link>
      <nav aria-label="Main">
        <ul className="nav" ref={nav} onPointerOver={slide} onPointerLeave={() => nav.current.style.setProperty('--no', 0)}>
          <li className="ind" aria-hidden="true" />
          {LINKS.map(([href, name], i) => (
            <li key={href}><Link className={on(href)} href={href} aria-current={path === href ? 'page' : undefined}>{name}</Link>
              {i === 0 && <div className="mega glass">
                <div><b>Shop by scent</b>{families.map((c) => <Link key={c.slug} href={'/perfumes/' + c.slug}>{c.mood}</Link>)}</div>
                <div><b>Shop by person</b>{people.map((c) => <Link key={c.slug} href={'/perfumes/' + c.slug}>{c.name}</Link>)}<Link href="/perfume-notes">Shop by note</Link><Link href="/perfumes">All {products.length} perfumes</Link></div>
                <figure><img src="/img/scene-trio-760.webp" width="760" height="475" alt="" loading="lazy" /></figure>
              </div>}
            </li>
          ))}
        </ul>
      </nav>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button className="ic" aria-label="Search" onClick={() => setOpen('search')}><Icon name="search" /></button>
        <Link className="ic hid" aria-label="Saved perfumes" href="/saved"><Icon name="heart" />{wish.length > 0 && <span className="cnt">{wish.length}</span>}</Link>
        <Link className="ic hid" aria-label="Track your order" href="/track"><Icon name="parcel" /></Link>
        <button className="ic" data-bag aria-label={`Open bag, ${count} ${count === 1 ? 'perfume' : 'perfumes'}`} onClick={() => setOpen('bag')}><Icon name="bag" />{count > 0 && <span className="cnt" key={count}>{count}</span>}</button>
        <button className="ic mob" aria-label="Menu" onClick={() => setOpen('menu')}><Icon name="menu" /></button>
      </div>
    </header>
  );
}
