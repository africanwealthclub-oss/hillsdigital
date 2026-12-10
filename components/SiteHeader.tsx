'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LOGO_SRC } from '../lib/logo';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/courses', label: 'Courses' },
  { href: '/instructors', label: 'Instructors' },
  { href: '/bookstore', label: 'Bookstore' },
  { href: '/contact', label: 'Contact' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <img src={LOGO_SRC} alt="Hills Digital Institute logo" />
          <span className="brand-name">
            Hills Digital Institute
            <small>Practical Learning · Professional Growth</small>
          </span>
        </Link>
        <button className="menu-toggle" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
          <span />
          <span />
          <span />
        </button>
        <nav className={`primary-nav${open ? ' open' : ''}`}>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? 'nav-active' : ''} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link href="/enrol" className="nav-cta" onClick={() => setOpen(false)}>
            Enrol now
          </Link>
        </nav>
      </div>
    </header>
  );
}
