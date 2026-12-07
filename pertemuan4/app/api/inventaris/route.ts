import { NextResponse } from "next/server";
import {
  type BarangInventaris,
  getSemuaBarang,
  isKategoriValid,
  isKondisiValid,
  KATEGORI_VALID,
  KONDISI_VALID,
} from "@/lib/inventarisStore";

// GET /api/inventaris?cari=...&kategori=...&kondisi=...
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get("cari") || "").trim().toLowerCase();
  const kategori = (searchParams.get("kategori") || "").trim();
  const kondisi = (searchParams.get("kondisi") || "").trim();

  const semua = getSemuaBarang();
  let hasil = semua;

  if (kataKunci) {
    hasil = hasil.filter(
      (b) =>
        b.nama.toLowerCase().includes(kataKunci) ||
        b.kodeBarang.toLowerCase().includes(kataKunci) ||
        b.lokasi.toLowerCase().includes(kataKunci) ||
        b.penanggungJawab.toLowerCase().includes(kataKunci)
    );
  }

  if (kategori && kategori !== "Semua") {
    hasil = hasil.filter(
      (b) => b.kategori.toLowerCase() === kategori.toLowerCase()
    );
  }

  if (kondisi && kondisi !== "Semua") {
    hasil = hasil.filter(
      (b) => b.kondisi.toLowerCase() === kondisi.toLowerCase()
    );
  }

  const ringkasan = {
    totalJenis: semua.length,
    totalUnit: semua.reduce((acc, b) => acc + b.stok, 0),
    kondisiBaik: semua.filter((b) => b.kondisi === "Baik").length,
    perluPerbaikan: semua.filter((b) => b.kondisi === "Perlu Perbaikan").length,
    rusak: semua.filter((b) => b.kondisi === "Rusak").length,
  };

  return NextResponse.json(
    { total: hasil.length, ringkasan, data: hasil },
    { status: 200 }
  );
}

// POST /api/inventaris - Menambah barang inventaris baru
export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { pesan: "Body request harus berupa objek JSON." },
        { status: 400 }
      );
    }

    const nama = typeof body.nama === "string" ? body.nama.trim() : "";
    const lokasi = typeof body.lokasi === "string" ? body.lokasi.trim() : "";
    const penanggungJawab =
      typeof body.penanggungJawab === "string" && body.penanggungJawab.trim()
        ? body.penanggungJawab.trim()
        : "Divisi Perlengkapan";
    const kategori = body.kategori;
    const kondisi = body.kondisi ?? "Baik";
    const stok = Number(body.stok);

    if (!nama) {
      return NextResponse.json(
        { pesan: "Nama barang wajib diisi." },
        { status: 400 }
      );
    }

    if (!lokasi) {
      return NextResponse.json(
        { pesan: "Lokasi penyimpanan wajib diisi." },
        { status: 400 }
      );
    }

    if (!isKategoriValid(kategori)) {
      return NextResponse.json(
        {
          pesan: `Kategori tidak valid. Pilih salah satu: ${KATEGORI_VALID.join(", ")}.`,
        },
        { status: 400 }
      );
    }

    if (!isKondisiValid(kondisi)) {
      return NextResponse.json(
        {
          pesan: `Kondisi tidak valid. Pilih salah satu: ${KONDISI_VALID.join(", ")}.`,
        },
        { status: 400 }
      );
    }

    if (
      body.stok === undefined ||
      body.stok === null ||
      body.stok === "" ||
      typeof body.stok === "boolean" ||
      !Number.isInteger(stok) ||
      stok < 0
    ) {
      return NextResponse.json(
        { pesan: "Stok wajib berupa bilangan bulat minimal 0." },
        { status: 400 }
      );
    }

    const daftarBarang = getSemuaBarang();
    const idBaru =
      daftarBarang.length > 0
        ? Math.max(...daftarBarang.map((b) => b.id)) + 1
        : 1;

    const kodeInput =
      typeof body.kodeBarang === "string" ? body.kodeBarang.trim().toUpperCase() : "";
    const kodeBarang =
      kodeInput || `AST-${String(idBaru).padStart(3, "0")}`;

    const kodeDuplikat = daftarBarang.some(
      (b) => b.kodeBarang.toUpperCase() === kodeBarang.toUpperCase()
    );
    if (kodeDuplikat) {
      return NextResponse.json(
        { pesan: `Kode barang "${kodeBarang}" sudah terdaftar.` },
        { status: 400 }
      );
    }

    const barangBaru: BarangInventaris = {
      id: idBaru,
      kodeBarang,
      nama,
      kategori,
      lokasi,
      stok,
      kondisi,
      penanggungJawab,
      diperbaruiPada: new Date().toISOString(),
    };

    daftarBarang.push(barangBaru);

    return NextResponse.json(
      { pesan: "Barang inventaris berhasil ditambahkan.", data: barangBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON tidak valid." },
      { status: 400 }
    );
  }
}
