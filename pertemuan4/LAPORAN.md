# Laporan Tugas Terstruktur Modul 4 — Next.js 16 Data Fetching & Route Handlers API

## 1. Informasi Project
- **Nama Aplikasi:** AsetKu — Sistem Inventaris Barang & Pengadaan Organisasi
- **Folder Project:** `pertemuan4`
- **Teknologi:** Next.js `16.4.6` (App Router, TypeScript, Tailwind CSS)
- **Tema:** Manajemen Inventaris Barang / Aset Organisasi (stok & kondisi)

---

## 2. Pemenuhan Kriteria Tugas Terstruktur

### (a) Halaman Server Component dengan API Publik Gratis + `loading` & `error`
- **Halaman Daftar:** `app/katalog-pengadaan/page.tsx` mengambil data referensi barang kantor (kategori `laptops` dan `furniture`) secara langsung di Server Component dari API publik gratis **DummyJSON Products** (`https://dummyjson.com/products/category/laptops` dan `https://dummyjson.com/products/category/furniture`) dengan `cache: "no-store"` dan `<Suspense>`.
- **Halaman Detail & `notFound()`:** `app/katalog-pengadaan/[id]/page.tsx` mengambil detail 1 produk dari `https://dummyjson.com/products/[id]` dan memanggil `notFound()` (`app/katalog-pengadaan/[id]/not-found.tsx`) bila ID tidak valid atau produk tidak ditemukan.
- **Loading & Error Boundary:** Tersedia `app/katalog-pengadaan/loading.tsx` (skeleton UI) dan `app/katalog-pengadaan/error.tsx` (Client Component dengan tombol `Coba Muat Ulang` menggunakan `reset()`).

### (b) Route Handlers CRUD Lengkap (`GET`, `POST`, `PATCH`, `DELETE`)
- **Penyimpanan In-Memory:** `lib/inventarisStore.ts` menyimpan daftar barang inventaris awal (`AST-001` s.d. `AST-006`) berbasis `globalThis` dengan field `id`, `kodeBarang`, `nama`, `kategori`, `lokasi`, `stok`, `kondisi`, `penanggungJawab`, dan `diperbaruiPada`.
- **Endpoint Koleksi (`app/api/inventaris/route.ts`):**
  - `GET /api/inventaris`: Mendukung query `?cari=`, `?kategori=`, dan `?kondisi=`, mengembalikan `total`, `ringkasan`, dan `data` (`200 OK`).
  - `POST /api/inventaris`: Menambahkan barang baru dengan validasi input ketat (`400 Bad Request` jika nama/lokasi kosong, kategori/kondisi tidak valid, stok negatif/bukan bilangan bulat, kode barang duplikat, atau JSON tidak valid) dan mengembalikan `201 Created` jika berhasil.
- **Endpoint Item (`app/api/inventaris/[id]/route.ts`):**
  - `GET /api/inventaris/[id]`: Mengambil detail 1 barang (`200 OK`), validasi format ID (`400 Bad Request`), dan cek keberadaan ID (`404 Not Found`).
  - `PATCH /api/inventaris/[id]`: Memperbarui stok, kondisi, lokasi, atau detail barang (`200 OK`) dengan validasi input (`400 Bad Request`) dan cek ID (`404 Not Found`).
  - `DELETE /api/inventaris/[id]`: Menghapus barang berdasarkan ID (`200 OK`) dengan cek ID (`404 Not Found`).

### (c) Antarmuka Client Component Terhubung ke API Sendiri
- `app/components/InventarisClient.tsx` (`"use client"`) dirender di `app/page.tsx`, terhubung penuh ke `/api/inventaris` dan `/api/inventaris/[id]`:
  - Ringkasan KPI (Jenis Aset, Total Unit, Kondisi Baik, Perlu Tindakan).
  - Form Tambah Aset Baru (`POST /api/inventaris`) dengan tampilan pesan validasi.
  - Pencarian real-time & filter kategori/kondisi (`GET /api/inventaris?...`).
  - Tombol cepat `-` / `+` untuk ubah **stok** dan dropdown ubah **kondisi** (`PATCH /api/inventaris/[id]`).
  - Form Edit Detail barang (`PATCH /api/inventaris/[id]`) dan tombol Hapus dengan konfirmasi (`DELETE /api/inventaris/[id]`).

---

## 3. Hasil Pengujian Endpoint (API Test & Postman)

Koleksi Postman siap impor tersedia di:
`pertemuan4/postman/Inventaris_Organisasi.postman_collection.json`

| No | Skenario Uji | Method & Endpoint | Status Aktual | Ringkasan Respons |
|----|--------------|-------------------|---------------|-------------------|
| 1 | Ambil semua barang | `GET /api/inventaris` | `200 OK` | `total: 6`, `ringkasan` & `data` |
| 2 | Cari & filter kondisi | `GET /api/inventaris?cari=Proyektor&kondisi=Baik` | `200 OK` | `total: 1` (`AST-001`) |
| 3 | Detail barang ID 1 | `GET /api/inventaris/1` | `200 OK` | Data `Proyektor Epson EB-X500` |
| 4 | Detail ID tidak ada | `GET /api/inventaris/999` | `404 Not Found` | `Barang inventaris dengan ID 999 tidak ditemukan.` |
| 5 | Detail ID tidak valid | `GET /api/inventaris/abc` | `400 Bad Request` | `ID "abc" tidak valid. ID harus berupa angka positif.` |
| 6 | Tambah barang valid | `POST /api/inventaris` | `201 Created` | Data baru ID `7` (`AST-007`) tersimpan |
| 7 | Tambah barang invalid | `POST /api/inventaris` (`nama: ""`, `stok: -3`) | `400 Bad Request` | `Nama barang wajib diisi.` |
| 8 | Tambah kode duplikat | `POST /api/inventaris` (`kodeBarang: "AST-007"`) | `400 Bad Request` | `Kode barang "AST-007" sudah terdaftar.` |
| 9 | Update stok & kondisi | `PATCH /api/inventaris/7` | `200 OK` | `stok: 5`, `kondisi: "Perlu Perbaikan"` |
| 10 | Update kondisi invalid | `PATCH /api/inventaris/7` (`kondisi: "Hilang"`) | `400 Bad Request` | `Kondisi tidak valid. Pilih salah satu: Baik, Perlu Perbaikan, Rusak.` |
| 11 | Update ID tidak ada | `PATCH /api/inventaris/999` | `404 Not Found` | `Barang inventaris dengan ID 999 tidak ditemukan.` |
| 12 | Hapus barang ID 7 | `DELETE /api/inventaris/7` | `200 OK` | `Barang "Printer Epson EcoTank L3210" (ID 7) berhasil dihapus.` |
| 13 | Hapus ID tidak ada | `DELETE /api/inventaris/999` | `404 Not Found` | `Barang inventaris dengan ID 999 tidak ditemukan.` |

---

## 4. Checklist Tangkapan Layar untuk Laporan Akhir
Jalankan server lokal dengan `cd pertemuan4 && npm run dev`, lalu ambil tangkapan layar berikut untuk dimasukkan ke dokumen laporan Word:

1. **Halaman Utama (`http://localhost:3000`)**:
   - Tampilan daftar inventaris + ringkasan KPI.
   - Proses tambah barang baru, update stok/kondisi cepat, dan edit detail barang.
2. **Halaman API Publik (`http://localhost:3000/katalog-pengadaan` & `/katalog-pengadaan/78`)**:
   - Daftar katalog pengadaan dari DummyJSON + halaman detail produk.
3. **Pengujian di Postman**:
   - Impor `pertemuan4/postman/Inventaris_Organisasi.postman_collection.json`.
   - Screenshot setiap request `GET`, `POST`, `PATCH`, `DELETE` beserta status `200 OK`, `201 Created`, `400 Bad Request`, dan `404 Not Found`.
