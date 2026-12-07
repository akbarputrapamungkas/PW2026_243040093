"use client";

export default function ErrorKatalogPengadaan({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-8 text-center">
      <h2 className="text-lg font-bold text-rose-800">
        Gagal Memuat Katalog Pengadaan
      </h2>
      <p className="mt-1 text-sm text-rose-600">
        {error.message || "Terjadi gangguan saat menghubungi API publik."}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 rounded-lg bg-rose-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-800"
      >
        Coba Muat Ulang
      </button>
    </div>
  );
}
