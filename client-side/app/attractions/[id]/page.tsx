import { getAttractions, getCategories } from "../../lib/api";
import AttractionDetails from "./AttractionDetails";
import Hero from "./Hero";
import AttractionMap from "./Map";
import SimilarAttractions from "./SimilarAttractions";

interface AttractionPageProps {
  params: Promise<{ id: string }>;
}

export default async function AttractionPage({ params }: AttractionPageProps) {
  const { id } = await params;

  const [attractions, categories] = await Promise.all([getAttractions(), getCategories()]);

  return (
    <div className="bg-white pt-20 md:pt-24 px-5">
      <Hero id={id} attractions={attractions} />
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-1 bg-white overflow-hidden">
        <AttractionDetails id={id} attractions={attractions} />
        <AttractionMap id={id} attractions={attractions} />
        <SimilarAttractions id={id} attractions={attractions} />
      </section>
    </div>
  );
}
