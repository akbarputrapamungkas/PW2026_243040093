import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "AsetKu — Sistem Inventaris Barang & Pengadaan Organisasi",
  description:
    "Aplikasi Next.js 16 manajemen inventaris aset organisasi dengan Route Handlers CRUD & Server Component API Publik",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
          <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-3.5">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white shadow-xs">
                AK
              </span>
              <div>
                <span className="block text-sm font-bold tracking-tight text-slate-900">
                  AsetKu
                </span>
                <span className="block text-[11px] text-slate-500">
                  Inventaris & Pengadaan Organisasi
                </span>
              </div>
            </Link>

            <div className="flex flex-wrap items-center gap-5 text-sm font-semibold text-slate-700">
              <Link href="/" className="transition hover:text-indigo-600">
                Inventaris Barang
              </Link>
              <Link
                href="/katalog-pengadaan"
                className="transition hover:text-indigo-600"
              >
                Katalog Pengadaan (API Publik)
              </Link>
              <Link
                href="/api/inventaris"
                target="_blank"
                className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
              >
                JSON API
              </Link>
            </div>
          </nav>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">
          {children}
        </main>

        <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500">
          Modul 4 Praktikum Pemrograman Web • Next.js 16 Route Handlers & Server
          Components
        </footer>
      </body>
    </html>
  );
}
