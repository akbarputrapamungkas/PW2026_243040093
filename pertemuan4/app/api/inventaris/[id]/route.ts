import { NextResponse } from "next/server";
import {
  getSemuaBarang,
  isKategoriValid,
  isKondisiValid,
  KATEGORI_VALID,
  KONDISI_VALID,
  setSemuaBarang,
} from "@/lib/inventarisStore";

type RouteContext = {
  params: Promise<{ id: string }>;
};

function parseIdBarang(rawId: string): number | null {
  if (!/^\d+$/.test(rawId)) return null;
  const num = Number(rawId);
  return Number.isSafeInteger(num) && num > 0 ? num : null;
}

// GET /api/inventaris/[id]
export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const numId = parseIdBarang(id);

  if (numId === null) {
    return NextResponse.json(
      { pesan: `ID "${id}" tidak valid. ID harus berupa angka positif.` },
      { status: 400 }
    );
  }

  const barang = getSemuaBarang().find((b) => b.id === numId);
  if (!barang) {
    return NextResponse.json(
      { pesan: `Barang inventaris dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: barang }, { status: 200 });
}

// PATCH /api/inventaris/[id] - Update stok, kondisi, lokasi, atau detail barang
export async function PATCH(request: Request, { params }: RouteContext) {
  const { id } = await params;
  const numId = parseIdBarang(id);

  if (numId === null) {
    return NextResponse.json(
      { pesan: `ID "${id}" tidak valid. ID harus berupa angka positif.` },
      { status: 400 }
    );
  }

  const daftarBarang = getSemuaBarang();
  const barang = daftarBarang.find((b) => b.id === numId);

  if (!barang) {
    return NextResponse.json(
      { pesan: `Barang inventaris dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { pesan: "Body request harus berupa objek JSON." },
        { status: 400 }
      );
    }

    const fieldYangDikirim = [
      "kodeBarang",
      "nama",
      "kategori",
      "lokasi",
      "stok",
      "kondisi",
      "penanggungJawab",
    ].filter((key) => key in body);

    if (fieldYangDikirim.length === 0) {
      return NextResponse.json(
        {
          pesan:
            "Minimal satu field valid (nama, kodeBarang, kategori, lokasi, stok, kondisi, penanggungJawab) harus dikirim.",
        },
        { status: 400 }
      );
    }

    if ("nama" in body) {
      if (typeof body.nama !== "string" || !body.nama.trim()) {
        return NextResponse.json(
          { pesan: "Nama barang tidak boleh kosong." },
          { status: 400 }
        );
      }
      barang.nama = body.nama.trim();
    }

    if ("kodeBarang" in body) {
      if (typeof body.kodeBarang !== "string" || !body.kodeBarang.trim()) {
        return NextResponse.json(
          { pesan: "Kode barang tidak boleh kosong." },
          { status: 400 }
        );
      }
      const kodeBaru = body.kodeBarang.trim().toUpperCase();
      const duplikat = daftarBarang.some(
        (b) => b.id !== numId && b.kodeBarang.toUpperCase() === kodeBaru
      );
      if (duplikat) {
        return NextResponse.json(
          { pesan: `Kode barang "${kodeBaru}" sudah digunakan barang lain.` },
          { status: 400 }
        );
      }
      barang.kodeBarang = kodeBaru;
    }

    if ("kategori" in body) {
      if (!isKategoriValid(body.kategori)) {
        return NextResponse.json(
          {
            pesan: `Kategori tidak valid. Pilih salah satu: ${KATEGORI_VALID.join(", ")}.`,
          },
          { status: 400 }
        );
      }
      barang.kategori = body.kategori;
    }

    if ("lokasi" in body) {
      if (typeof body.lokasi !== "string" || !body.lokasi.trim()) {
        return NextResponse.json(
          { pesan: "Lokasi penyimpanan tidak boleh kosong." },
          { status: 400 }
        );
      }
      barang.lokasi = body.lokasi.trim();
    }

    if ("stok" in body) {
      const stokBaru = Number(body.stok);
      if (
        body.stok === null ||
        body.stok === "" ||
        typeof body.stok === "boolean" ||
        !Number.isInteger(stokBaru) ||
        stokBaru < 0
      ) {
        return NextResponse.json(
          { pesan: "Stok harus berupa bilangan bulat minimal 0." },
          { status: 400 }
        );
      }
      barang.stok = stokBaru;
    }

    if ("kondisi" in body) {
      if (!isKondisiValid(body.kondisi)) {
        return NextResponse.json(
          {
            pesan: `Kondisi tidak valid. Pilih salah satu: ${KONDISI_VALID.join(", ")}.`,
          },
          { status: 400 }
        );
      }
      barang.kondisi = body.kondisi;
    }

    if ("penanggungJawab" in body) {
      if (
        typeof body.penanggungJawab !== "string" ||
        !body.penanggungJawab.trim()
      ) {
        return NextResponse.json(
          { pesan: "Penanggung jawab tidak boleh kosong." },
          { status: 400 }
        );
      }
      barang.penanggungJawab = body.penanggungJawab.trim();
    }

    barang.diperbaruiPada = new Date().toISOString();

    return NextResponse.json(
      { pesan: "Data barang inventaris berhasil diperbarui.", data: barang },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON tidak valid." },
      { status: 400 }
    );
  }
}

// DELETE /api/inventaris/[id]
export async function DELETE(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const numId = parseIdBarang(id);

  if (numId === null) {
    return NextResponse.json(
      { pesan: `ID "${id}" tidak valid. ID harus berupa angka positif.` },
      { status: 400 }
    );
  }

  const daftarBarang = getSemuaBarang();
  const target = daftarBarang.find((b) => b.id === numId);

  if (!target) {
    return NextResponse.json(
      { pesan: `Barang inventaris dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaBarang(daftarBarang.filter((b) => b.id !== numId));

  return NextResponse.json(
    { pesan: `Barang "${target.nama}" (ID ${id}) berhasil dihapus.`, data: target },
    { status: 200 }
  );
}
