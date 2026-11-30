import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto my-12 max-w-lg rounded-2xl border border-slate-200 bg-white p-8 sm:p-12 text-center shadow-xs">
      <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-3xl font-bold text-indigo-600">
        404
      </div>
      <h1 className="mt-5 text-2xl font-bold text-slate-900">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">
        Maaf, rute atau Unit Kegiatan Mahasiswa yang Anda cari tidak tersedia di
        dalam pangkalan data kami atau telah dipindahkan.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/ukm"
          className="rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-700"
        >
          Lihat Direktori UKM
        </Link>
        <Link
          href="/"
          className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
