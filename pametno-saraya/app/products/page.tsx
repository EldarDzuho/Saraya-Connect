import { getCollectionData } from "../lib/data";
import ProductsGrid from "./ProductsGrid";

export const metadata = {
  title: "Članci | Saraya",
  description: "Istraži naše recenzije i vodiče za tehnološke proizvode",
};

export default async function ProductsPage() {
  const data = await getCollectionData();
  
  // Get unique categories
  const categories = Array.from(new Set(data.items.map((item) => item.category)));

  return (
    <div className="pt-20 lg:pt-28">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-600 to-indigo-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Svi članci
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Detaljne recenzije i vodiči za najbolje tehnološke proizvode
          </p>
        </div>
      </section>

      {/* Products */}
      <ProductsGrid products={data.items} categories={categories} />
    </div>
  );
}
