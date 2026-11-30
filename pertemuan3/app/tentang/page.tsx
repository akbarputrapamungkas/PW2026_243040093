import Link from 'next/link';

export default function TentangPage() {
  const alurPendaftaran = [
    {
      langkah: '01',
      judul: 'Pilih UKM Sesuai Minat',
      deskripsi:
        'Telusuri direktori UKM (PMI, Olahraga, atau Mapak Alam), pelajari program kerja dan jadwal kegiatan.',
    },
    {
      langkah: '02',
      judul: 'Ikuti Masa Pengenalan / Demo',
      deskripsi:
        'Hadir pada expo UKM tahunan atau open house untuk menyaksikan demonstrasi kegiatan dan berbincang dengan pengurus.',
    },
    {
      langkah: '03',
      judul: 'Isi Formulir Pendaftaran',
      deskripsi:
        'Hubungi narahubung resmi yang tertera pada profil UKM dan lengkapi berkas formulir registrasi anggota baru.',
    },
    {
      langkah: '04',
      judul: 'Orientasi & Latihan Rutin',
      deskripsi:
        'Ikuti agenda orientasi dasar (Diklat) dan mulailah aktif dalam sesi latihan rutin atau proyek kerja pertama Anda.',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="max-w-2xl">
        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          Tentang Direktori
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Membangun Ekosistem Kemahasiswaan yang Berkarakter
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Direktori UKM Kampus didirikan sebagai portal informasi terpadu untuk
          memudahkan seluruh mahasiswa aktif menemukan wadah pengembangan minat,
          bakat, aksi sosial kemanusiaan, olahraga, dan konservasi alam.
        </p>
      </div>

      {/* Nilai Utama */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="text-3xl">🩸</div>
          <h3 className="mt-3 font-bold text-slate-900">Kemanusiaan &amp; Medis</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Kesiapsiagaan donor darah, pertolongan pertama, dan tanggap bencana
            bersama KSR-PMI.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="text-3xl">🏆</div>
          <h3 className="mt-3 font-bold text-slate-900">Prestasi Olahraga</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Menumbuhkan sportivitas, daya tahan fisik, serta kejuaraan kompetisi
            liga mahasiswa.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="text-3xl">🏕️</div>
          <h3 className="mt-3 font-bold text-slate-900">Konservasi &amp; Survival</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Kecintaan lingkungan hidup, navigasi alam bebas, dan kepedulian
            ekosistem bersama Mapak Alam.
          </p>
        </div>
      </div>

      {/* Alur Pendaftaran */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Alur Pendaftaran Menjadi Anggota UKM
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Empat tahapan umum bagi mahasiswa baru maupun mahasiswa aktif yang
            ingin bergabung.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {alurPendaftaran.map((item) => (
            <div key={item.langkah} className="relative space-y-2">
              <span className="text-3xl font-black text-indigo-200">
                {item.langkah}
              </span>
              <h4 className="text-sm font-bold text-slate-900">
                {item.judul}
              </h4>
              <p className="text-xs leading-relaxed text-slate-600">
                {item.deskripsi}
              </p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Siap untuk memulai perjalanan organisasi Anda?
          </span>
          <Link
            href="/ukm"
            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition"
          >
            Buka Direktori UKM &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
