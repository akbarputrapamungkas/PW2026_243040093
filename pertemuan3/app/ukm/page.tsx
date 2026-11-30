import { daftarUkm } from '@/data/item';
import UkmFilterList from '@/components/UkmFilterList';

export default function UkmCatalogPage() {
  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Katalog Unit Kegiatan Mahasiswa
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Temukan informasi lengkap 3 pilar UKM resmi kampus: <strong>PMI</strong> (Kemanusiaan),{' '}
          <strong>Olahraga</strong> (Kebugaran &amp; Prestasi), dan <strong>Mapak Alam</strong> (Pencinta Alam).
        </p>
      </div>

      {/* Client Component untuk Filter & Pencarian */}
      <UkmFilterList initialData={daftarUkm} />
    </div>
  );
}
