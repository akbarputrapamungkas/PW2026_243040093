'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { UkmItem, daftarKategori } from '@/data/item';

interface UkmFilterListProps {
  initialData: UkmItem[];
}

export default function UkmFilterList({ initialData }: UkmFilterListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredUkm = useMemo(() => {
    return initialData.filter((ukm) => {
      const matchCategory =
        selectedCategory === 'Semua' || ukm.kategori === selectedCategory;

      const query = searchQuery.trim().toLowerCase();
      const matchSearch =
        query === '' ||
        ukm.nama.toLowerCase().includes(query) ||
        (ukm.singkatan && ukm.singkatan.toLowerCase().includes(query)) ||
        ukm.deskripsiSingkat.toLowerCase().includes(query);

      return matchCategory && matchSearch;
    });
  }, [initialData, selectedCategory, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Search Bar & Category Filter */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs space-y-4">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari UKM (PMI, Olahraga, Mapak Alam)..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200 transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-400 hover:text-slate-700"
            >
              Hapus
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedCategory('Semua')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
              selectedCategory === 'Semua'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
            }`}
          >
            Semua ({initialData.length})
          </button>
          {daftarKategori.map((kategori) => {
            const count = initialData.filter((i) => i.kategori === kategori).length;
            const isSelected = selectedCategory === kategori;

            return (
              <button
                key={kategori}
                onClick={() => setSelectedCategory(kategori)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {kategori} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Counter */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          Menampilkan <strong>{filteredUkm.length}</strong> UKM
          {selectedCategory !== 'Semua' && ` pada kategori "${selectedCategory}"`}
          {searchQuery && ` dengan pencarian "${searchQuery}"`}
        </span>
        {(selectedCategory !== 'Semua' || searchQuery) && (
          <button
            onClick={() => {
              setSelectedCategory('Semua');
              setSearchQuery('');
            }}
            className="text-indigo-600 hover:underline cursor-pointer font-medium"
          >
            Reset Filter
          </button>
        )}
      </div>

      {/* Grid List */}
      {filteredUkm.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredUkm.map((ukm) => (
            <div
              key={ukm.id}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-slate-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-3xl group-hover:scale-105 transition">
                    {ukm.ikon}
                  </span>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
                    {ukm.kategori}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold text-slate-900 group-hover:text-indigo-600 transition">
                  {ukm.nama}
                </h3>
                {ukm.singkatan && (
                  <p className="text-xs font-semibold text-indigo-600 mt-0.5">
                    ({ukm.singkatan})
                  </p>
                )}

                <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-slate-600">
                  {ukm.deskripsiSingkat}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <div className="mb-3 flex items-center justify-between text-[11px] text-slate-500">
                  <span>📅 {ukm.jadwal.split(',')[0]}</span>
                  <span>👥 {ukm.jumlahAnggota} Anggota</span>
                </div>
                <Link
                  href={`/ukm/${ukm.id}`}
                  className="flex w-full items-center justify-center rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-600"
                >
                  Detail UKM &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-3xl">🔍</p>
          <h4 className="mt-3 text-base font-bold text-slate-900">
            Tidak Ada UKM yang Sesuai
          </h4>
          <p className="mt-1 text-xs text-slate-500 max-w-sm mx-auto">
            Tidak ditemukan UKM dengan kata kunci atau filter kategori yang Anda
            pilih.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('Semua');
              setSearchQuery('');
            }}
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 transition cursor-pointer"
          >
            Lihat Semua UKM
          </button>
        </div>
      )}
    </div>
  );
}
