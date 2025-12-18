import { getCollectionData } from "../../lib/data";
import ProductCard from "../../components/ProductCard";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoryName = decodeURIComponent(slug);

  return {
    title: `${categoryName} | Saraya`,
    description: `Istraži proizvode u kategoriji ${categoryName}`,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoryName = decodeURIComponent(slug);
  const data = await getCollectionData();

  const categoryProducts = data.items.filter(
    (item) => item.category.toLowerCase() === categoryName.toLowerCase()
  );

  const categoryInfo = data.categories?.[0]?.find(
    (cat) => cat.name.toLowerCase() === categoryName.toLowerCase()
  );

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-600 to-indigo-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Sve kategorije
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {categoryName}
          </h1>
          {categoryInfo && (
            <p className="text-xl text-white/80 max-w-2xl">
              {categoryInfo.text}
            </p>
          )}
        </div>
      </section>

      {/* Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {categoryProducts.length > 0 ? (
            <>
              <p className="text-gray-500 mb-8">
                Prikazano <span className="font-semibold text-gray-900">{categoryProducts.length}</span>{" "}
                {categoryProducts.length === 1 ? "proizvod" : "proizvoda"}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {categoryProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Nema proizvoda
              </h3>
              <p className="text-gray-500 mb-6">
                Trenutno nema proizvoda u ovoj kategoriji.
              </p>
              <Link
                href="/products"
                className="px-6 py-3 bg-violet-600 text-white font-medium rounded-xl hover:bg-violet-700 transition-colors"
              >
                Pogledaj sve proizvode
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
