import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: 'Direktori UKM Kampus — Portal Kegiatan Mahasiswa',
  description:
    'Temukan, jelajahi, dan bergabunglah dengan Unit Kegiatan Mahasiswa (UKM) resmi di kampus.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-800">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
          <div className="mx-auto max-w-6xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p>
              &copy; 2026 <strong>Direktori UKM Kampus</strong>. Hak Cipta Dilindungi.
            </p>
            <p className="text-slate-400">
              Pengembangan Web Modern — Next.js 16 App Router
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
