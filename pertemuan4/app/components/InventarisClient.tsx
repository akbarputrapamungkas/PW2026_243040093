"use client";

import { useEffect, useState } from "react";
import {
  type BarangInventaris,
  type KategoriBarang,
  type KondisiBarang,
  KATEGORI_VALID,
  KONDISI_VALID,
} from "@/lib/inventarisStore";

interface RingkasanInventaris {
  totalJenis: number;
  totalUnit: number;
  kondisiBaik: number;
  perluPerbaikan: number;
  rusak: number;
}

const BADGE_KONDISI: Record<KondisiBarang, string> = {
  Baik: "bg-emerald-100 text-emerald-800 border-emerald-200",
  "Perlu Perbaikan": "bg-amber-100 text-amber-800 border-amber-200",
  Rusak: "bg-rose-100 text-rose-800 border-rose-200",
};

export default function InventarisClient() {
  const [daftarBarang, setDaftarBarang] = useState<BarangInventaris[]>([]);
  const [ringkasan, setRingkasan] = useState<RingkasanInventaris>({
    totalJenis: 0,
    totalUnit: 0,
    kondisiBaik: 0,
    perluPerbaikan: 0,
    rusak: 0,
  });

  const [cari, setCari] = useState("");
  const [filterKategori, setFilterKategori] = useState("Semua");
  const [filterKondisi, setFilterKondisi] = useState("Semua");

  // State form tambah
  const [kodeBarang, setKodeBarang] = useState("");
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState<KategoriBarang>("Elektronik");
  const [lokasi, setLokasi] = useState("");
  const [stok, setStok] = useState("1");
  const [kondisi, setKondisi] = useState<KondisiBarang>("Baik");
  const [penanggungJawab, setPenanggungJawab] = useState("");

  // State edit item
  const [editId, setEditId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({
    kodeBarang: "",
    nama: "",
    kategori: "Elektronik" as KategoriBarang,
    lokasi: "",
    stok: "0",
    kondisi: "Baik" as KondisiBarang,
    penanggungJawab: "",
  });

  const [loading, setLoading] = useState(true);
  const [sedangProses, setSedangProses] = useState(false);
  const [pesanError, setPesanError] = useState("");
  const [pesanSukses, setPesanSukses] = useState("");

  async function muatInventaris(
    kata = cari,
    kat = filterKategori,
    kond = filterKondisi
  ) {
    setLoading(true);
    setPesanError("");
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set("cari", kata.trim());
      if (kat !== "Semua") params.set("kategori", kat);
      if (kond !== "Semua") params.set("kondisi", kond);

      const queryString = params.toString();
      const res = await fetch(
        `/api/inventaris${queryString ? `?${queryString}` : ""}`
      );
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.pesan || "Gagal memuat data inventaris.");
      }

      setDaftarBarang(json.data);
      if (json.ringkasan) {
        setRingkasan(json.ringkasan);
      }
    } catch (err) {
      setPesanError(
        err instanceof Error ? err.message : "Terjadi kesalahan saat memuat data."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let aktif = true;
    async function ambilAwal() {
      try {
        const res = await fetch("/api/inventaris");
        const json = await res.json();
        if (!res.ok) {
          throw new Error(json.pesan || "Gagal memuat data inventaris.");
        }
        if (aktif) {
          setDaftarBarang(json.data);
          if (json.ringkasan) {
            setRingkasan(json.ringkasan);
          }
        }
      } catch (err) {
        if (aktif) {
          setPesanError(
            err instanceof Error
              ? err.message
              : "Terjadi kesalahan saat memuat data."
          );
        }
      } finally {
        if (aktif) {
          setLoading(false);
        }
      }
    }
    ambilAwal();
    return () => {
      aktif = false;
    };
  }, []);

  async function handleTambah(e: React.FormEvent) {
    e.preventDefault();
    setPesanError("");
    setPesanSukses("");
    setSedangProses(true);

    try {
      const res = await fetch("/api/inventaris", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kodeBarang: kodeBarang.trim() || undefined,
          nama,
          kategori,
          lokasi,
          stok: stok === "" ? -1 : Number(stok),
          kondisi,
          penanggungJawab: penanggungJawab.trim() || "Divisi Perlengkapan",
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || "Gagal menambahkan barang.");
        return;
      }

      setKodeBarang("");
      setNama("");
      setLokasi("");
      setStok("1");
      setKondisi("Baik");
      setPenanggungJawab("");
      setPesanSukses(json.pesan || "Barang baru berhasil ditambahkan.");
      await muatInventaris(cari, filterKategori, filterKondisi);
    } finally {
      setSedangProses(false);
    }
  }

  async function handleUpdateCepat(
    id: number,
    payload: Partial<Pick<BarangInventaris, "stok" | "kondisi">>
  ) {
    setPesanError("");
    setPesanSukses("");
    const res = await fetch(`/api/inventaris/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || "Gagal memperbarui barang.");
      return;
    }
    setPesanSukses(json.pesan || "Data barang berhasil diperbarui.");
    await muatInventaris(cari, filterKategori, filterKondisi);
  }

  function mulaiEdit(item: BarangInventaris) {
    setEditId(item.id);
    setEditForm({
      kodeBarang: item.kodeBarang,
      nama: item.nama,
      kategori: item.kategori,
      lokasi: item.lokasi,
      stok: String(item.stok),
      kondisi: item.kondisi,
      penanggungJawab: item.penanggungJawab,
    });
    setPesanError("");
    setPesanSukses("");
  }

  async function handleSimpanEdit(e: React.FormEvent, id: number) {
    e.preventDefault();
    setPesanError("");
    setPesanSukses("");
    setSedangProses(true);

    try {
      const res = await fetch(`/api/inventaris/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kodeBarang: editForm.kodeBarang,
          nama: editForm.nama,
          kategori: editForm.kategori,
          lokasi: editForm.lokasi,
          stok: editForm.stok === "" ? -1 : Number(editForm.stok),
          kondisi: editForm.kondisi,
          penanggungJawab: editForm.penanggungJawab,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || "Gagal menyimpan perubahan.");
        return;
      }

      setEditId(null);
      setPesanSukses(json.pesan || "Perubahan barang berhasil disimpan.");
      await muatInventaris(cari, filterKategori, filterKondisi);
    } finally {
      setSedangProses(false);
    }
  }

  async function handleHapus(item: BarangInventaris) {
    if (
      !window.confirm(
        `Yakin ingin menghapus "${item.nama}" (${item.kodeBarang}) dari inventaris?`
      )
    ) {
      return;
    }
    setPesanError("");
    setPesanSukses("");

    const res = await fetch(`/api/inventaris/${item.id}`, {
      method: "DELETE",
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || "Gagal menghapus barang.");
      return;
    }

    if (editId === item.id) setEditId(null);
    setPesanSukses(json.pesan || "Barang berhasil dihapus.");
    await muatInventaris(cari, filterKategori, filterKondisi);
  }

  return (
    <div className="space-y-6">
      {/* Header & Ringkasan KPI */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              Client Component • /api/inventaris
            </span>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">
              Manajemen Inventaris & Aset Organisasi
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Pantau jumlah stok, lokasi penyimpanan, dan kondisi barang melalui
              Route Handlers CRUD lengkap.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-center">
              <div className="text-xl font-bold text-slate-900">
                {ringkasan.totalJenis}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                Jenis Aset
              </div>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-center">
              <div className="text-xl font-bold text-indigo-700">
                {ringkasan.totalUnit}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600">
                Total Unit
              </div>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-center">
              <div className="text-xl font-bold text-emerald-700">
                {ringkasan.kondisiBaik}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-emerald-600">
                Kondisi Baik
              </div>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-center">
              <div className="text-xl font-bold text-amber-700">
                {ringkasan.perluPerbaikan + ringkasan.rusak}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-amber-600">
                Perlu Tindakan
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Tambah Barang Baru */}
      <form
        onSubmit={handleTambah}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900">
            Tambah Aset Baru (POST /api/inventaris)
          </h2>
          <span className="text-xs text-slate-500">
            Kode barang otomatis dibuat jika dikosongkan
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input
            type="text"
            placeholder="Nama barang (mis. Printer Epson L3210)"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
          <input
            type="text"
            placeholder="Kode barang (opsional, mis. AST-007)"
            value={kodeBarang}
            onChange={(e) => setKodeBarang(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value as KategoriBarang)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          >
            {KATEGORI_VALID.map((kat) => (
              <option key={kat} value={kat}>
                {kat}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Lokasi (mis. Ruang Sekretaris)"
            value={lokasi}
            onChange={(e) => setLokasi(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
          <input
            type="number"
            min={0}
            placeholder="Jumlah stok"
            value={stok}
            onChange={(e) => setStok(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
          <select
            value={kondisi}
            onChange={(e) => setKondisi(e.target.value as KondisiBarang)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          >
            {KONDISI_VALID.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <input
            type="text"
            placeholder="Penanggung jawab (mis. Divisi Kominfo)"
            value={penanggungJawab}
            onChange={(e) => setPenanggungJawab(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            disabled={sedangProses}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-50"
          >
            {sedangProses ? "Menyimpan..." : "+ Simpan Barang"}
          </button>
        </div>
      </form>

      {/* Filter & Pencarian */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-1 min-w-[240px] gap-2">
            <input
              type="text"
              placeholder="Cari nama, kode AST, lokasi, atau penanggung jawab..."
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  muatInventaris(cari, filterKategori, filterKondisi);
                }
              }}
              className="flex-1 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => muatInventaris(cari, filterKategori, filterKondisi)}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Cari
            </button>
          </div>

          <select
            aria-label="Filter Kondisi"
            value={filterKondisi}
            onChange={(e) => {
              const val = e.target.value;
              setFilterKondisi(val);
              muatInventaris(cari, filterKategori, val);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700"
          >
            <option value="Semua">Semua Kondisi</option>
            {KONDISI_VALID.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>

          {(cari || filterKategori !== "Semua" || filterKondisi !== "Semua") && (
            <button
              type="button"
              onClick={() => {
                setCari("");
                setFilterKategori("Semua");
                setFilterKondisi("Semua");
                muatInventaris("", "Semua", "Semua");
              }}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
            >
              Reset Filter
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {["Semua", ...KATEGORI_VALID].map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => {
                setFilterKategori(kat);
                muatInventaris(cari, kat, filterKondisi);
              }}
              className={`rounded-full border px-3.5 py-1 text-xs font-semibold transition ${
                filterKategori === kat
                  ? "border-indigo-600 bg-indigo-600 text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </section>

      {/* Notifikasi */}
      {pesanError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800">
          {pesanError}
        </div>
      )}
      {pesanSukses && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {pesanSukses}
        </div>
      )}

      {/* Daftar Inventaris */}
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-44 animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
            />
          ))}
        </div>
      ) : daftarBarang.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Tidak ada barang inventaris yang sesuai dengan filter.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Coba ubah kata kunci pencarian atau tambahkan barang baru di atas.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarBarang.map((item) => {
            const sedangDiedit = editId === item.id;

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300"
              >
                {sedangDiedit ? (
                  <form
                    onSubmit={(e) => handleSimpanEdit(e, item.id)}
                    className="space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase text-indigo-600">
                        Edit Barang ID #{item.id}
                      </span>
                      <button
                        type="button"
                        onClick={() => setEditId(null)}
                        className="text-xs font-semibold text-slate-500 hover:text-slate-800"
                      >
                        Batal
                      </button>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      <input
                        type="text"
                        value={editForm.nama}
                        onChange={(e) =>
                          setEditForm({ ...editForm, nama: e.target.value })
                        }
                        placeholder="Nama barang"
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                      />
                      <input
                        type="text"
                        value={editForm.kodeBarang}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            kodeBarang: e.target.value,
                          })
                        }
                        placeholder="Kode barang"
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                      />
                      <select
                        value={editForm.kategori}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            kategori: e.target.value as KategoriBarang,
                          })
                        }
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                      >
                        {KATEGORI_VALID.map((kat) => (
                          <option key={kat} value={kat}>
                            {kat}
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={editForm.lokasi}
                        onChange={(e) =>
                          setEditForm({ ...editForm, lokasi: e.target.value })
                        }
                        placeholder="Lokasi"
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                      />
                      <input
                        type="number"
                        min={0}
                        value={editForm.stok}
                        onChange={(e) =>
                          setEditForm({ ...editForm, stok: e.target.value })
                        }
                        placeholder="Stok"
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                      />
                      <select
                        value={editForm.kondisi}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            kondisi: e.target.value as KondisiBarang,
                          })
                        }
                        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                      >
                        {KONDISI_VALID.map((k) => (
                          <option key={k} value={k}>
                            {k}
                          </option>
                        ))}
                      </select>
                    </div>
                    <input
                      type="text"
                      value={editForm.penanggungJawab}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          penanggungJawab: e.target.value,
                        })
                      }
                      placeholder="Penanggung jawab"
                      className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="submit"
                        disabled={sedangProses}
                        className="rounded-lg bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-indigo-700"
                      >
                        Simpan Perubahan (PATCH)
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-bold text-slate-700">
                            {item.kodeBarang}
                          </span>
                          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                            {item.kategori}
                          </span>
                        </div>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            BADGE_KONDISI[item.kondisi]
                          }`}
                        >
                          {item.kondisi}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-base font-bold text-slate-900">
                          {item.nama}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600">
                          Lokasi:{" "}
                          <span className="font-semibold text-slate-800">
                            {item.lokasi}
                          </span>{" "}
                          • PJ:{" "}
                          <span className="font-semibold text-slate-800">
                            {item.penanggungJawab}
                          </span>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-3.5 py-2.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-slate-600">
                            Stok:
                          </span>
                          <button
                            type="button"
                            disabled={item.stok <= 0}
                            onClick={() =>
                              handleUpdateCepat(item.id, {
                                stok: Math.max(0, item.stok - 1),
                              })
                            }
                            className="flex h-6 w-6 items-center justify-center rounded border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                            title="Kurangi stok"
                          >
                            -
                          </button>
                          <span className="min-w-[2.5rem] text-center text-sm font-bold text-slate-900">
                            {item.stok} unit
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateCepat(item.id, {
                                stok: item.stok + 1,
                              })
                            }
                            className="flex h-6 w-6 items-center justify-center rounded border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100"
                            title="Tambah stok"
                          >
                            +
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-semibold text-slate-600">
                            Kondisi:
                          </span>
                          <select
                            aria-label={`Ubah kondisi ${item.nama}`}
                            value={item.kondisi}
                            onChange={(e) =>
                              handleUpdateCepat(item.id, {
                                kondisi: e.target.value as KondisiBarang,
                              })
                            }
                            className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-semibold text-slate-700"
                          >
                            {KONDISI_VALID.map((k) => (
                              <option key={k} value={k}>
                                {k}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                      <span className="text-[11px] text-slate-400">
                        ID #{item.id}
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => mulaiEdit(item)}
                          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                          Edit Detail
                        </button>
                        <button
                          type="button"
                          onClick={() => handleHapus(item)}
                          className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                        >
                          Hapus (DELETE)
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
