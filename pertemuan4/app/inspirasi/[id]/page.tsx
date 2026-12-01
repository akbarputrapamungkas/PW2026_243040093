import Link from "next/link";
import { notFound } from "next/navigation";

interface ResepDetail {
  id: number;
  name: string;
  cuisine: string;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  difficulty: string;
  rating: number;
  caloriesPerServing: number;
  servings: number;
  image: string;
  ingredients: string[];
  instructions: string[];
}

export default async function HalamanDetailResep({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    notFound();
  }

  const resep: ResepDetail & { message?: string } = await res.json();

  if (!resep.id || resep.message) {
    notFound();
  }

  return (
    <article className="space-y-6">
      <Link
        href="/inspirasi"
        className="inline-block text-sm font-semibold text-stone-700 underline"
      >
        Kembali ke Daftar Resep
      </Link>

      <header className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold text-stone-500">{resep.cuisine}</p>
        <h1 className="mt-1 text-3xl font-bold text-stone-900">{resep.name}</h1>
        <p className="mt-2 text-sm text-stone-600">
          Rating: {resep.rating} | Tingkat kesulitan: {resep.difficulty}
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {resep.image && (
          <img
            src={resep.image}
            alt={resep.name}
            className="h-80 w-full rounded-xl object-cover"
          />
        )}

        <div className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold">Informasi Resep</h2>
          <dl className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-stone-500">Persiapan</dt>
              <dd className="font-semibold">{resep.prepTimeMinutes} menit</dd>
            </div>
            <div>
              <dt className="text-stone-500">Memasak</dt>
              <dd className="font-semibold">{resep.cookTimeMinutes} menit</dd>
            </div>
            <div>
              <dt className="text-stone-500">Porsi</dt>
              <dd className="font-semibold">{resep.servings}</dd>
            </div>
            <div>
              <dt className="text-stone-500">Kalori</dt>
              <dd className="font-semibold">{resep.caloriesPerServing} kkal</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold">Bahan-bahan</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-stone-700">
            {resep.ingredients.map((bahan, index) => (
              <li key={index}>{bahan}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold">Cara Membuat</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-stone-700">
            {resep.instructions.map((langkah, index) => (
              <li key={index}>{langkah}</li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
