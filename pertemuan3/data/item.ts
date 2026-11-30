export type KategoriUkm =
  | 'Kemanusiaan & Kesehatan'
  | 'Olahraga'
  | 'Pencinta Alam & Lingkungan';

export interface UkmItem {
  id: string;
  nama: string;
  singkatan?: string;
  kategori: KategoriUkm;
  ikon: string;
  deskripsiSingkat: string;
  deskripsiLengkap: string;
  jadwal: string;
  lokasiSekretariat: string;
  prestasi: string[];
  kontak: {
    narahubung: string;
    nomorHp: string;
    instagram: string;
    email: string;
  };
  jumlahAnggota: number;
  unggulan: boolean;
}

export const daftarKategori: KategoriUkm[] = [
  'Kemanusiaan & Kesehatan',
  'Olahraga',
  'Pencinta Alam & Lingkungan',
];

export const daftarUkm: UkmItem[] = [
  {
    id: 'pmi',
    nama: 'Korps Sukarela Palang Merah Indonesia (KSR-PMI)',
    singkatan: 'KSR PMI',
    kategori: 'Kemanusiaan & Kesehatan',
    ikon: '🩸',
    deskripsiSingkat:
      'Unit pertolongan pertama, donor darah rutin kampus, mitigasi kedaruratan medis, dan aksi relawan kemanusiaan.',
    deskripsiLengkap:
      'KSR-PMI Unit Perguruan Tinggi membina mahasiswa dalam keahlian Pertolongan Pertama (PP), Perawatan Keluarga (PK), evakuasi medis darurat bencana, serta pengelolaan posko kesehatan pada seluruh kegiatan resmi kampus. Anggota tersertifikasi langsung oleh Palang Merah Indonesia tingkat kota/kabupaten.',
    jadwal: 'Selasa & Sabtu, 15.30 - 18.00 WIB',
    lokasiSekretariat: 'Gedung Student Center Lantai 1, Ruang 103 (Posko Medis)',
    prestasi: [
      'Penyelenggara Donor Darah Terbanyak Tingkat Kampus (1.200 Kantong) 2024',
      'Juara 1 Lomba Cepat Tepat Pertolongan Pertama Temu Karya Relawan 2023',
      'Tim Medis Utama Pekan Olahraga Mahasiswa Nasional 2023',
    ],
    kontak: {
      narahubung: 'Siti Nurhaliza',
      nomorHp: '+62 812-3456-7890',
      instagram: '@ksrpmi_kampus',
      email: 'ksrpmi@kampus.ac.id',
    },
    jumlahAnggota: 85,
    unggulan: true,
  },
  {
    id: 'olahraga',
    nama: 'Unit Kegiatan Mahasiswa Olahraga Terpadu',
    singkatan: 'UKM OLAHRAGA',
    kategori: 'Olahraga',
    ikon: '🏆',
    deskripsiSingkat:
      'Pusat pembinaan kebugaran, turnamen antarfakultas, dan atlet cabang olahraga basket, futsal, bulutangkis, serta voli.',
    deskripsiLengkap:
      'UKM Olahraga menaungi berbagai divisi cabang olahraga prestasi dan rekreasi (Futsal, Bola Basket, Bulutangkis, Tenis Meja, dan Bola Voli). Berfokus pada pembinaan fisik rutin, penyelenggaraan Liga Olahraga Rektor Cup tahunan, serta pengiriman kontingen resmi atlet mahasiswa pada Pekan Olahraga Mahasiswa Daerah (POMDA) dan Nasional (POMNAS).',
    jadwal: 'Senin, Rabu & Jumat, 16.00 - 19.30 WIB',
    lokasiSekretariat: 'Gelanggang Olahraga (GOR) Kampus, Ruang Sekretariat Olahraga',
    prestasi: [
      'Juara Umum Pekan Olahraga Mahasiswa Daerah (POMDA) 2024',
      'Juara 1 Kejuaraan Futsal Antar-Perguruan Tinggi Jawa Barat 2024',
      'Medali Emas Ganda Putra Bulutangkis Liga Mahasiswa (LIMA) 2023',
    ],
    kontak: {
      narahubung: 'Reza Firmansyah',
      nomorHp: '+62 821-9876-5432',
      instagram: '@ukm_olahragakampus',
      email: 'olahraga@kampus.ac.id',
    },
    jumlahAnggota: 140,
    unggulan: true,
  },
  {
    id: 'mapak-alam',
    nama: 'Mahasiswa Pencinta Kelestarian Alam (Mapak Alam)',
    singkatan: 'MAPAK ALAM',
    kategori: 'Pencinta Alam & Lingkungan',
    ikon: '🏕️',
    deskripsiSingkat:
      'Eksplorasi alam bebas, navigasi darat, panjat tebing, susur gua, serta aksi konservasi lingkungan hidup.',
    deskripsiLengkap:
      'Mapak Alam mendedikasikan diri pada pembentukan karakter ketangguhan mental, kepedulian ekologi, dan survival di alam bebas. Meliputi 4 divisi keahlian teknis: Gunung Hutan (Mountaineering), Panjat Tebing Alami & Buatan (Rock Climbing), Susur Gua (Speleologi), dan Arung Jeram (Rafting), didukung unit khusus penanaman pohon reboisasi pesisir.',
    jadwal: 'Kamis (Materi Teori) & Minggu (Latihan Lapangan), 08.00 - 15.00 WIB',
    lokasiSekretariat: 'Gedung Student Center Sayap Barat, Ruang Logistik Mapak Alam',
    prestasi: [
      'Ekspedisi Pendakian Konservasi Puncak Carstensz Pyramid & Kerinci 2024',
      'Penghargaan Wahana Lingkungan Hidup atas Aksi Restorasi 5.000 Mangrove 2023',
      'Tim Rescue Relawan Terdepan Bencana Longsor BPBD 2023',
    ],
    kontak: {
      narahubung: 'Bima Satria',
      nomorHp: '+62 857-1122-3344',
      instagram: '@mapakalam_official',
      email: 'mapakalam@kampus.ac.id',
    },
    jumlahAnggota: 68,
    unggulan: true,
  },
];
