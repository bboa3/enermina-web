'use client';
import LogoImg from '@/assets/images/Logo';
import { site } from '@/config/site';
import { cx } from '@/styles/cx';
import { navigation } from '@/utils/navigation';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const Navbar = ({ overHero }: { overHero: boolean }) => {
  const pathname = usePathname().replace(/(.)\/$/, '$1');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = !overHero || scrolled || open;

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-40 text-white transition-colors duration-200',
        solid ? 'bg-primary-950 shadow-md' : 'bg-transparent'
      )}
    >
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <LogoImg className="h-9 w-9" />
          {site.name}
        </Link>

        <ul className="hidden items-center gap-2 md:flex">
          {navigation.map(({ name, href }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={pathname === href ? 'page' : undefined}
                className={cx('rounded-lg px-3 py-2 hover:bg-white/10', pathname === href && 'bg-white/15 font-medium')}
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-lg p-2 hover:bg-white/10 md:hidden"
          aria-expanded={open}
          aria-controls="menu-movel"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <XMarkIcon className="h-7 w-7" /> : <Bars3Icon className="h-7 w-7" />}
        </button>
      </nav>

      <ul id="menu-movel" hidden={!open} className="space-y-1 border-t border-white/10 px-4 py-3 md:hidden">
        {navigation.map(({ name, href }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={() => setOpen(false)}
              aria-current={pathname === href ? 'page' : undefined}
              className={cx('block rounded-lg px-3 py-3 hover:bg-white/10', pathname === href && 'bg-white/15 font-medium')}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </header>
  );
};

export default Navbar;
