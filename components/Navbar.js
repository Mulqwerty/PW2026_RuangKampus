'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Building2, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [menuTerbuka, setMenuTerbuka] = useState(false);

  const daftarMenu = [
    { nama: 'Beranda', href: '/' },
    { nama: 'Daftar Ruangan', href: '/ruangan' },
    { nama: 'Booking Saya', href: '/booking-saya' },
    { nama: 'Tentang', href: '/tentang' },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Building2 className="h-5 w-5" />
          </div>
          <span className="text-lg tracking-tight">
            Ruang<span className="text-blue-600">Kampus</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {daftarMenu.map((item) => {
            const aktif = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition ${
                  aktif
                    ? 'text-blue-600 underline decoration-2 underline-offset-8'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.nama}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/dashboard"
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Dashboard Admin
          </Link>
          <Link
            href="/login"
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Daftar
          </Link>
        </div>

        <button
          onClick={() => setMenuTerbuka(!menuTerbuka)}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Toggle Menu"
        >
          {menuTerbuka ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {menuTerbuka && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {daftarMenu.map((item) => {
              const aktif = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuTerbuka(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    aktif ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.nama}
                </Link>
              );
            })}
            <Link
              href="/dashboard"
              onClick={() => setMenuTerbuka(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Dashboard Admin
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
