import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarUkm } from '@/data/item';

export function generateStaticParams() {
  return daftarUkm.map((ukm) => ({
    id: ukm.id,
  }));
}

interface DetailUkmPageProps {
  params: Promise<{ id: string }>;
}

export default async function DetailUkmPage({ params }: DetailUkmPageProps) {
  // Sesuai standar Next.js 16, params adalah Promise dan wajib di-await
  const { id } = await params;
  const ukm = daftarUkm.find((item) => item.id === id);

  if (!ukm) {
    notFound();
  }

  return (
    <div className="space-y-6">
      {/* Tombol Navigasi Kembali */}
      <Link
        href="/ukm"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition"
      >
        &larr; Kembali ke Direktori UKM
      </Link>

      {/* Card Utama */}
      <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-8">
        {/* Header Profil UKM */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 border-b border-slate-100 pb-6">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-5xl">
            {ukm.ikon}
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                {ukm.kategori}
              </span>
              {ukm.singkatan && (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                  {ukm.singkatan}
                </span>
              )}
              {ukm.unggulan && (
                <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                  ⭐ UKM Unggulan
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {ukm.nama}
            </h1>
            <p className="text-xs text-slate-500">
              Total Mahasiswa Terdaftar: <strong>{ukm.jumlahAnggota} Anggota Aktif</strong>
            </p>
          </div>
        </div>

        {/* Deskripsi Lengkap */}
        <div className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            Deskripsi &amp; Profil Kegiatan
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            {ukm.deskripsiLengkap}
          </p>
        </div>

        {/* Informasi Jadwal & Lokasi */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Jadwal Pertemuan / Latihan
            </span>
            <p className="text-sm font-semibold text-slate-900">
              📅 {ukm.jadwal}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4 border border-slate-100 space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Lokasi Sekretariat
            </span>
            <p className="text-sm font-semibold text-slate-900">
              📍 {ukm.lokasiSekretariat}
            </p>
          </div>
        </div>

        {/* Prestasi */}
        <div className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">
            Rekam Jejak Prestasi &amp; Kontribusi
          </h2>
          <ul className="space-y-2">
            {ukm.prestasi.map((prestasi, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
              >
                <span className="text-emerald-600 font-bold">✓</span>
                <span>{prestasi}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Kontak Narahubung & Informasi Pendaftaran */}
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-6 space-y-4">
          <h3 className="text-sm font-bold text-indigo-950">
            Informasi Pendaftaran &amp; Narahubung
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 text-xs">
            <div>
              <span className="text-slate-500">Narahubung (CP):</span>
              <p className="font-semibold text-slate-900">{ukm.kontak.narahubung}</p>
            </div>
            <div>
              <span className="text-slate-500">WhatsApp / No. HP:</span>
              <p className="font-semibold text-slate-900">{ukm.kontak.nomorHp}</p>
            </div>
            <div>
              <span className="text-slate-500">Instagram Resmi:</span>
              <p className="font-semibold text-slate-900">{ukm.kontak.instagram}</p>
            </div>
            <div>
              <span className="text-slate-500">Email Resmi:</span>
              <p className="font-semibold text-slate-900">{ukm.kontak.email}</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
