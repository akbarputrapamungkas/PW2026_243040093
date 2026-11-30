'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
  href: string;
  label: string;
}

const navItems: NavItem[] = [
  { href: '/', label: 'Beranda' },
  { href: '/ukm', label: 'Direktori UKM' },
  { href: '/tentang', label: 'Tentang' },
  { href: '/profil', label: 'Profil Layanan' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-lg text-white shadow-xs transition group-hover:bg-indigo-700">
            🏛️
          </div>
          <div>
            <span className="text-base font-bold text-slate-900 tracking-tight">
              UKM<span className="text-indigo-600">Kampus</span>
            </span>
            <span className="hidden sm:inline-block ml-1.5 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600 uppercase tracking-wider">
              Portal
            </span>
          </div>
        </Link>

        <nav>
          <ul className="flex items-center gap-1 sm:gap-2">
            {navItems.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`rounded-full px-3.5 py-1.5 text-xs sm:text-sm transition-all duration-150 ${
                      isActive
                        ? 'bg-indigo-50 font-semibold text-indigo-700 shadow-xs'
                        : 'font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
