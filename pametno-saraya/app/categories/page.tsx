import { getCollectionData } from "../lib/data";
import CategoriesGrid from "../components/CategoriesGrid";

export const metadata = {
  title: "Kategorije | Saraya",
  description: "Istraži naše kategorije proizvoda",
};

export default async function CategoriesPage() {
  const data = await getCollectionData();
  const categories = data.categories?.[0] || [];

  return (
    <div className="pt-20 lg:pt-28">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-600 to-indigo-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Kategorije
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Pronađi savršen proizvod u jednoj od naših pažljivo kuriranih kategorija
          </p>
        </div>
      </section>

      {/* Categories */}
      <CategoriesGrid categories={categories} />
    </div>
  );
}
