import Link from "next/link";

export default function ProdukTidakDitemukan() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xs">
      <h1 className="text-xl font-bold text-slate-900">
        Barang Referensi Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        ID barang tidak valid atau tidak tersedia di API publik DummyJSON.
      </p>
      <Link
        href="/katalog-pengadaan"
        className="mt-5 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
      >
        Kembali ke Katalog Pengadaan
      </Link>
    </div>
  );
}
