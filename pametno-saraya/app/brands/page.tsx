import { getCollectionData } from "../lib/data";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Brendovi | Saraya",
  description: "Istraži brendove na Saraya platformi",
};

export default async function BrandsPage() {
  const data = await getCollectionData();
  
  // Get unique brands from products
  const brandsMap = new Map<string, { name: string; logo?: string; count: number }>();
  
  data.items.forEach((item) => {
    const existing = brandsMap.get(item.company.name);
    if (existing) {
      existing.count++;
    } else {
      brandsMap.set(item.company.name, {
        name: item.company.name,
        logo: item.company.logo,
        count: 1,
      });
    }
  });

  const brands = Array.from(brandsMap.values());

  return (
    <div className="pt-20 lg:pt-28">
      {/* Hero */}
      <section className="bg-gradient-to-br from-violet-600 to-indigo-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Brendovi
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Brendovi vrhunskog kvaliteta kojima možete vjerovati
          </p>
        </div>
      </section>

      {/* Brands Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {brands.map((brand) => (
              <Link
                key={brand.name}
                href={`/products?brand=${encodeURIComponent(brand.name)}`}
                className="group block"
              >
                <div className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-violet-200 hover:shadow-xl transition-all text-center">
                  <div className="relative w-20 h-20 mx-auto mb-4 rounded-2xl overflow-hidden bg-gray-50 flex items-center justify-center">
                    {brand.logo ? (
                      <Image
                        src={brand.logo}
                        alt={brand.name}
                        fill
                        loading="eager"
                        className="object-contain p-2"
                      />
                    ) : (
                      <span className="text-3xl font-bold text-gray-300">
                        {brand.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-violet-600 transition-colors">
                    {brand.name}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {brand.count} {brand.count === 1 ? "proizvod" : "proizvoda"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Brand */}
      {data.brands && data.brands.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Istaknuti brend</h2>
            {data.brands.map((brand) => (
              <div key={brand.id} className="bg-white rounded-3xl p-8 md:p-12 shadow-sm">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      {brand.logo && (
                        <Image
                          src={brand.logo}
                          alt={brand.name}
                          width={64}
                          height={64}
                          loading="eager"
                          className="rounded-xl"
                        />
                      )}
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900">{brand.name}</h3>
                        {brand.headquarters && (
                          <p className="text-gray-500">{brand.headquarters}</p>
                        )}
                      </div>
                    </div>
                    <p className="text-gray-600 mb-6">{brand.description}</p>
                    
                    {brand.values && brand.values.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {brand.values.map((value) => (
                          <span
                            key={value}
                            className="px-4 py-2 bg-violet-100 text-violet-700 text-sm font-medium rounded-full"
                          >
                            {value}
                          </span>
                        ))}
                      </div>
                    )}
                    
                    <Link
                      href={`/products?brand=${encodeURIComponent(brand.name)}`}
                      className="inline-flex items-center gap-2 text-violet-600 font-semibold hover:gap-3 transition-all"
                    >
                      Pogledaj proizvode
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-violet-100 to-indigo-100 flex items-center justify-center">
                    {brand.logo && (
                      <Image
                        src={brand.logo}
                        alt={brand.name}
                        width={200}
                        height={200}
                        loading="eager"
                        className="object-contain opacity-80"
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
