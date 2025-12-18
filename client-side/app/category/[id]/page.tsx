import CatgorySection from "./CatgorySection";
import Map from "./Map";
import { getBusinesses, getCategories, getAttractions } from "../../lib/api";
import Hero from "./Hero";
import FilteredBusinesses from "./FilteredBusinesses";

// app/[id]/page.tsx
interface CategoryPageProps {
  params: Promise<{ id: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { id } = await params;

  // Fetch data from Express backend API
  const [businesses, categories, attractive_locations] = await Promise.all([
    getBusinesses(),
    getCategories(),
    getAttractions()
  ]);

  console.log("Server params:", id, businesses);

  // Determine current category and split businesses by relationship flags
  const currentCategory = categories.find((t: any) => t.slug === id);
  const currentCategoryId = currentCategory?.id;

  const premiumBusinesses = businesses.filter((b: any) =>
    b.categories?.some((t: any) => t.id === currentCategoryId && t.is_premium === true)
  );

  // Also include attractions that are premium for this category
  const premiumAttractions = (attractive_locations || []).filter((a: any) =>
    a.categories?.some((t: any) => t.id === currentCategoryId && t.is_premium === true)
  );

  // Merge premium businesses and premium attractions so both appear in Hero cards
  const mergedPremium = [...premiumBusinesses, ...premiumAttractions];

  const highlightBusinesses = businesses.filter((b: any) =>
    b.categories?.some((t: any) => t.id === currentCategoryId && t.is_highlight === true && t.is_premium !== true)
  );

  // Include attractions that are highlighted for this category (and not premium)
  const highlightAttractions = (attractive_locations || []).filter((a: any) =>
    a.categories?.some((t: any) => t.id === currentCategoryId && t.is_highlight === true && t.is_premium !== true)
  );

  const mergedHighlights = [...highlightBusinesses, ...highlightAttractions];

  const otherBusinesses = businesses.filter((b: any) =>
    b.categories?.some((t: any) => t.id === currentCategoryId) &&
    !b.categories?.some((t: any) => t.id === currentCategoryId && (t.is_premium === true || t.is_highlight === true))
  );

  // Merge all businesses and attractions so FilteredBusinesses shows both
  const mergedAll = [...businesses, ...(attractive_locations || [])];

  return (
    <div className="bg-white">
      {/* Keep white padding so category content sits below fixed navbar */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-5 md:pt-9 py-1 bg-white overflow-hidden rounded-2xl">
        <Hero categories={categories} categoryId={id} businesses={businesses} premiumBusinesses={mergedPremium} />
        <Map businesses={businesses} categoryId={id} categories={categories} />
        <CatgorySection businesses={businesses} categoryId={id} categories={categories} highlightedBusinesses={mergedHighlights} />
        <FilteredBusinesses businesses={mergedAll} categoryId={id} categories={categories} />
      </section>
    </div>
  );
}
