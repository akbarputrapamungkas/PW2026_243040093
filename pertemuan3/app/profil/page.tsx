import Link from 'next/link';

export default function ProfilPage() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Profil Pengelola &amp; Layanan Kemahasiswaan
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Pusat koordinasi pembinaan organisasi kemahasiswaan (PMI, Olahraga,
          dan Mapak Alam), perizinan fasilitas, dan layanan administrasi terpadu.
        </p>
      </div>

      {/* Informasi Biro Kemahasiswaan */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl text-indigo-600 font-bold">
              🏢
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Biro Kemahasiswaan &amp; Alumni
              </h2>
              <p className="text-xs text-slate-500">Divisi Pembinaan UKM</p>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-slate-600">
            Bertanggung jawab dalam memverifikasi legalitas organisasi,
            mengelola alokasi anggaran operasional dan dana delegasi lomba,
            serta memfasilitasi penggunaan sarana prasarana kampus.
          </p>
          <div className="border-t border-slate-100 pt-3 space-y-2 text-xs text-slate-600">
            <div className="flex justify-between">
              <span className="text-slate-400">Lokasi:</span>
              <span className="font-medium text-slate-800">
                Gedung Rektorat Lt. 2, Sayap Barat
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Kontak Resmi:</span>
              <span className="font-medium text-slate-800">
                (022) 201-3754 ext. 104
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Email:</span>
              <span className="font-medium text-slate-800">
                kemahasiswaan@kampus.ac.id
              </span>
            </div>
          </div>
        </div>

        {/* Jadwal Layanan */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl text-emerald-600 font-bold">
              🕒
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">
                Jam Layanan Administrasi
              </h2>
              <p className="text-xs text-slate-500">
                Konsultasi &amp; Penyerahan Berkas
              </p>
            </div>
          </div>
          <ul className="space-y-2 text-xs text-slate-600">
            <li className="flex justify-between py-1 border-b border-slate-100">
              <span>Senin — Kamis:</span>
              <span className="font-semibold text-slate-800">
                08.00 - 15.30 WIB
              </span>
            </li>
            <li className="flex justify-between py-1 border-b border-slate-100">
              <span>Istirahat Siang:</span>
              <span className="font-semibold text-slate-800">
                12.00 - 13.00 WIB
              </span>
            </li>
            <li className="flex justify-between py-1 border-b border-slate-100">
              <span>Jumat:</span>
              <span className="font-semibold text-slate-800">
                08.30 - 15.00 WIB
              </span>
            </li>
            <li className="flex justify-between py-1 text-rose-600 font-medium">
              <span>Sabtu, Minggu &amp; Libur:</span>
              <span>Tutup Layanan Fisik</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Profil Pengembang Platform */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">
          Tentang Platform Direktori UKM
        </h3>
        <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
          Aplikasi web ini dibangun dengan standar arsitektur modern menggunakan{' '}
          <strong>Next.js 16 (App Router)</strong>, <strong>TypeScript</strong>, dan{' '}
          <strong>Tailwind CSS</strong>. Dirancang untuk memberikan pengalaman navigasi
          yang cepat, responsif, dan mudah diakses dari perangkat desktop maupun telepon pintar.
        </p>
        <div className="flex flex-wrap gap-2 pt-2">
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-mono font-medium text-slate-700">
            Next.js 16 App Router
          </span>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-mono font-medium text-slate-700">
            TypeScript 5
          </span>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-mono font-medium text-slate-700">
            Tailwind CSS
          </span>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-mono font-medium text-slate-700">
            Client &amp; Server Components
          </span>
        </div>
        <div className="pt-4">
          <Link
            href="/ukm"
            className="inline-block rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 transition"
          >
            Buka Katalog UKM
          </Link>
        </div>
      </div>
    </div>
  );
}
