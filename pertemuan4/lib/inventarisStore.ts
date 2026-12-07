export const KATEGORI_VALID = [
  "Elektronik",
  "Audio Visual",
  "Furnitur",
  "Jaringan",
  "Perlengkapan",
] as const;

export const KONDISI_VALID = [
  "Baik",
  "Perlu Perbaikan",
  "Rusak",
] as const;

export type KategoriBarang = (typeof KATEGORI_VALID)[number];
export type KondisiBarang = (typeof KONDISI_VALID)[number];

export interface BarangInventaris {
  id: number;
  kodeBarang: string;
  nama: string;
  kategori: KategoriBarang;
  lokasi: string;
  stok: number;
  kondisi: KondisiBarang;
  penanggungJawab: string;
  diperbaruiPada: string;
}

const dataAwal: BarangInventaris[] = [
  {
    id: 1,
    kodeBarang: "AST-001",
    nama: "Proyektor Epson EB-X500",
    kategori: "Audio Visual",
    lokasi: "Ruang Rapat Utama",
    stok: 3,
    kondisi: "Baik",
    penanggungJawab: "Divisi Perlengkapan",
    diperbaruiPada: "2026-12-01T09:00:00.000Z",
  },
  {
    id: 2,
    kodeBarang: "AST-002",
    nama: "Laptop Asus Vivobook Pro 14",
    kategori: "Elektronik",
    lokasi: "Sekretariat Pusat",
    stok: 4,
    kondisi: "Baik",
    penanggungJawab: "Sekretaris Umum",
    diperbaruiPada: "2026-12-02T10:30:00.000Z",
  },
  {
    id: 3,
    kodeBarang: "AST-003",
    nama: "Microphone Wireless Shure BLX",
    kategori: "Audio Visual",
    lokasi: "Gudang Logistik",
    stok: 6,
    kondisi: "Perlu Perbaikan",
    penanggungJawab: "Divisi Acara",
    diperbaruiPada: "2026-12-03T14:15:00.000Z",
  },
  {
    id: 4,
    kodeBarang: "AST-004",
    nama: "Router MikroTik RB750Gr3",
    kategori: "Jaringan",
    lokasi: "Ruang IT & Media",
    stok: 2,
    kondisi: "Baik",
    penanggungJawab: "Divisi Kominfo",
    diperbaruiPada: "2026-12-04T08:45:00.000Z",
  },
  {
    id: 5,
    kodeBarang: "AST-005",
    nama: "Kursi Lipat Futura",
    kategori: "Furnitur",
    lokasi: "Aula Serbaguna",
    stok: 24,
    kondisi: "Baik",
    penanggungJawab: "Divisi Rumah Tangga",
    diperbaruiPada: "2026-12-05T11:20:00.000Z",
  },
  {
    id: 6,
    kodeBarang: "AST-006",
    nama: "Tripod Kamera Takara Rover",
    kategori: "Perlengkapan",
    lokasi: "Studio Dokumentasi",
    stok: 1,
    kondisi: "Rusak",
    penanggungJawab: "Divisi Kominfo",
    diperbaruiPada: "2026-12-06T16:00:00.000Z",
  },
];

declare global {
  var daftarInventarisStore: BarangInventaris[] | undefined;
}

if (!globalThis.daftarInventarisStore) {
  globalThis.daftarInventarisStore = dataAwal.map((item) => ({ ...item }));
}

export function getSemuaBarang(): BarangInventaris[] {
  return globalThis.daftarInventarisStore!;
}

export function setSemuaBarang(daftarBaru: BarangInventaris[]): void {
  globalThis.daftarInventarisStore = daftarBaru;
}

export function isKategoriValid(value: unknown): value is KategoriBarang {
  return (
    typeof value === "string" &&
    (KATEGORI_VALID as readonly string[]).includes(value)
  );
}

export function isKondisiValid(value: unknown): value is KondisiBarang {
  return (
    typeof value === "string" &&
    (KONDISI_VALID as readonly string[]).includes(value)
  );
}
