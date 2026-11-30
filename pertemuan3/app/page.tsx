import Link from 'next/link';
import { daftarUkm } from '@/data/item';

export default function HomePage() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-6 py-12 sm:px-12 sm:py-16 text-white shadow-md">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-medium text-indigo-300">
            <span>✨</span> Portal Direktori Resmi UKM Kampus
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl leading-tight">
            Eksplorasi Potensi Bersama UKM Kampus
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-slate-300">
            Kembangkan dedikasi kemanusiaan bersama <strong>PMI</strong>, raih
            prestasi kebugaran di <strong>UKM Olahraga</strong>, atau taklukkan
            tantangan alam bebas bersama <strong>Mapak Alam</strong>.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/ukm"
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-500"
            >
              Lihat 3 UKM Kampus &rarr;
            </Link>
            <Link
              href="/tentang"
              className="rounded-xl border border-slate-700 bg-slate-800/60 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-slate-800 hover:text-white"
            >
              Panduan Pendaftaran
            </Link>
          </div>
        </div>

        <div className="absolute right-0 top-0 -mt-8 -mr-8 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />
      </section>

      {/* Ringkasan Statistik */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { label: 'Pilar UKM Aktif', val: '3 UKM', icon: '🏛️' },
          { label: 'Bidang Peminatan', val: '3 Kategori', icon: '🎯' },
          { label: 'Total Relawan & Atlet', val: '290+ Orang', icon: '👥' },
          { label: 'Penghargaan Resmi', val: '15+ Trofi', icon: '🏆' },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-xs"
          >
            <div className="text-2xl">{stat.icon}</div>
            <div className="mt-2 text-xl font-extrabold text-slate-900">
              {stat.val}
            </div>
            <div className="mt-0.5 text-xs text-slate-500">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Daftar 3 UKM Utama */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              Daftar UKM Kampus
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Pilihan organisasi kemahasiswaan aktif di bidang kemanusiaan,
              olahraga kompetitif, dan eksplorasi alam.
            </p>
          </div>
          <Link
            href="/ukm"
            className="text-xs sm:text-sm font-semibold text-indigo-600 hover:text-indigo-800"
          >
            Buka Katalog Lengkap &rarr;
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {daftarUkm.map((ukm) => (
            <Link
              key={ukm.id}
              href={`/ukm/${ukm.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-indigo-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-3xl group-hover:scale-110 transition">
                    {ukm.ikon}
                  </div>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                    {ukm.kategori}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition">
                  {ukm.nama}
                </h3>
                {ukm.singkatan && (
                  <p className="text-xs font-bold text-indigo-600 mt-0.5">
                    ({ukm.singkatan})
                  </p>
                )}

                <p className="mt-3 text-xs leading-relaxed text-slate-600 line-clamp-3">
                  {ukm.deskripsiSingkat}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4 flex items-center justify-between text-xs font-medium text-slate-500">
                <span>👥 {ukm.jumlahAnggota} Anggota</span>
                <span className="text-indigo-600 font-semibold group-hover:translate-x-1 transition">
                  Detail &rarr;
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
