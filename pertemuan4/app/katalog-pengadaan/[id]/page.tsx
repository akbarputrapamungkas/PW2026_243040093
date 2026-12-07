import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

interface ProdukDetail {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  sku?: string;
  warrantyInformation?: string;
  shippingInformation?: string;
  availabilityStatus?: string;
  thumbnail: string;
  images?: string[];
  tags?: string[];
  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };
}

async function DetailProdukServer({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    notFound();
  }

  const produk: ProdukDetail & { message?: string } = await res.json();

  if (!produk.id || produk.message) {
    notFound();
  }

  return (
    <article className="space-y-6">
      <Link
        href="/katalog-pengadaan"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800"
      >
        &larr; Kembali ke Katalog Pengadaan
      </Link>

      <header className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase text-indigo-700">
            {produk.category}
          </span>
          <span className="text-xs font-semibold text-slate-500">
            SKU: {produk.sku || `DJ-${produk.id}`}
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-bold text-slate-900">
          {produk.title}
        </h1>
        <p className="mt-2 text-sm text-slate-600">{produk.description}</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <Image
            src={produk.images?.[0] || produk.thumbnail}
            alt={produk.title}
            width={600}
            height={400}
            unoptimized
            className="h-80 w-full rounded-xl object-contain bg-slate-50"
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Spesifikasi & Estimasi Pengadaan
          </h2>
          <dl className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-slate-500">Harga Referensi</dt>
              <dd className="font-bold text-slate-900">USD ${produk.price}</dd>
            </div>
            <div>
              <dt className="text-slate-500">Merek</dt>
              <dd className="font-semibold text-slate-900">
                {produk.brand || "Standar"}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Stok Supplier</dt>
              <dd className="font-semibold text-slate-900">
                {produk.stock} unit ({produk.availabilityStatus || "Tersedia"})
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Rating Produk</dt>
              <dd className="font-semibold text-slate-900">
                {produk.rating} / 5
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Garansi</dt>
              <dd className="font-semibold text-slate-900">
                {produk.warrantyInformation || "-"}
              </dd>
            </div>
            <div>
              <dt className="text-slate-500">Estimasi Pengiriman</dt>
              <dd className="font-semibold text-slate-900">
                {produk.shippingInformation || "-"}
              </dd>
            </div>
          </dl>

          {produk.dimensions && (
            <div className="rounded-xl bg-slate-50 p-3.5 text-xs text-slate-600">
              <span className="font-semibold text-slate-800">Dimensi:</span>{" "}
              {produk.dimensions.width} × {produk.dimensions.height} ×{" "}
              {produk.dimensions.depth} cm
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function HalamanDetailKatalog({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="space-y-4">
          <div className="h-32 animate-pulse rounded-2xl bg-white border border-slate-200" />
          <div className="h-80 animate-pulse rounded-2xl bg-white border border-slate-200" />
        </div>
      }
    >
      <DetailProdukServer params={params} />
    </Suspense>
  );
}
