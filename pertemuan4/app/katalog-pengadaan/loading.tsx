export default function LoadingKatalogPengadaan() {
  return (
    <div className="space-y-6">
      <div className="h-28 animate-pulse rounded-2xl border border-slate-200 bg-white p-6" />
      <p className="text-sm font-semibold text-slate-600 animate-pulse">
        Sedang mengambil katalog referensi pengadaan dari API publik...
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-slate-200/70"
          />
        ))}
      </div>
    </div>
  );
}
