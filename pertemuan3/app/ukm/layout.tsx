import type { ReactNode } from 'react';
import Link from 'next/link';

export default function UkmNestedLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="space-y-6">
      {/* Nested Layout Banner & Breadcrumb */}
      <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <Link href="/" className="hover:text-slate-900 transition">
              Beranda
            </Link>
            <span>/</span>
            <span className="font-semibold text-indigo-700">Direktori UKM</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] font-medium text-slate-600">
              Status Registrasi: <strong>Terbuka (Open Recruitment)</strong>
            </span>
          </div>
        </div>
      </div>

      {/* Render children */}
      <div>{children}</div>
    </div>
  );
}
