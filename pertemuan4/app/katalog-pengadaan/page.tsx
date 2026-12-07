import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

interface ProdukPublik {
  id: number;
  title: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  availabilityStatus?: string;
}

async function ambilKatalogPublik(): Promise<ProdukPublik[]> {
  const [resLaptop, resFurnitur] = await Promise.all([
    fetch("https://dummyjson.com/products/category/laptops", {
      cache: "no-store",
    }),
    fetch("https://dummyjson.com/products/category/furniture", {
      cache: "no-store",
    }),
  ]);

  if (!resLaptop.ok || !resFurnitur.ok) {
    throw new Error(
      "Gagal mengambil data katalog pengadaan dari API publik DummyJSON."
    );
  }

  const [dataLaptop, dataFurnitur] = await Promise.all([
    resLaptop.json(),
    resFurnitur.json(),
  ]);

  return [...(dataLaptop.products ?? []), ...(dataFurnitur.products ?? [])];
}

async function DaftarKatalogServer() {
  const daftarProduk = await ambilKatalogPublik();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {daftarProduk.map((produk) => (
        <Link
          key={produk.id}
          href={`/katalog-pengadaan/${produk.id}`}
          className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition hover:border-indigo-300 hover:shadow-md"
        >
          <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
            <Image
              src={produk.thumbnail}
              alt={produk.title}
              width={400}
              height={300}
              unoptimized
              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col justify-between p-4">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wide text-indigo-600">
                <span>{produk.category}</span>
                <span className="text-slate-500">Rating {produk.rating}</span>
              </div>
              <h2 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-indigo-700">
                {produk.title}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Merek: {produk.brand || "Standar"} • Stok supplier:{" "}
                {produk.stock}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <span className="text-sm font-bold text-slate-900">
                USD ${produk.price}
              </span>
              <span className="text-xs font-semibold text-indigo-600">
                Lihat Detail &rarr;
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

export default function HalamanKatalogPengadaan() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div>
          <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Server Component • API Publik DummyJSON
          </span>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Referensi Katalog Pengadaan Aset
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Data diambil langsung di Server Component dari API publik gratis{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
              dummyjson.com/products
            </code>{" "}
            untuk referensi pengadaan laptop dan furnitur kantor.
          </p>
        </div>

        <Link
          href="/"
          className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          &larr; Kembali ke Inventaris
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        }
      >
        <DaftarKatalogServer />
      </Suspense>
    </section>
  );
}
