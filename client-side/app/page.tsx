import CategorySection from "./Home/CategorySection";
import FeaturedSection from "./Home/FeaturedSection";
import OurMission from "./Home/OurMission";
import DistrictSection from "./Home/DistricSection";
import OurPlace from "./Home/OurPlace";
import AttractiveLocations from "./Home/AttractiveLocations";
import AttractiveBusinesses from "./Home/AttractiveBusinesses";
import MapSectionClient from "./Home/MapSectionClient";
import PremiumHighlightsSection from "./Home/PremiumHighlightsSection";
import HighlightsSection from "./Home/HighlightsSection";
import { getBusinesses, getCategories, getAttractions, getHighlights } from "./lib/api";

export default async function HomePage() {
  // Fetch data from Express backend API
  const [businesses, categories, attractive_locations] = await Promise.all([
    getBusinesses(),
    getCategories(),
    getAttractions(),
  ]);

  // prikazuj samo featured biznise
  const featured = businesses.filter((b: { featuredBusiness: any; }) => b.featuredBusiness);

  // Prefer businesses explicitly flagged as premium in any section
  const premiumFromSections = businesses.filter((b: any) => (b.sections || []).some((s: any) => s.is_premium === true));

  // Also include attractions that are flagged as premium in any section
  const premiumAttractions = (attractive_locations || []).filter((a: any) => (a.sections || []).some((s: any) => s.is_premium === true));
  // Map attractions into the expected highlight shape so the PremiumHighlightsSection can render them
  const premiumAttractionHighlights = premiumAttractions.map((a: any) => ({
    id: a.id,
    name: a.name,
    slug: a.slug,
    place_type: 'attraction',
    description: a.description,
    address: a.address,
    images: (() => {
      try {
        const v = a.images ?? a.media;
        if (Array.isArray(v)) return v;
        if (typeof v === 'string') {
          const p = JSON.parse(v || '[]');
          return Array.isArray(p) ? p : [];
        }
        return [];
      } catch {
        return [];
      }
    })(),
    working_hours: a.working_hours,
  }));

  // Build regular highlights from businesses that are marked as highlight (but not premium) in any section
  const regularFromSections = businesses.filter((b: any) => (b.sections || []).some((s: any) => s.is_highlight === true && !s.is_premium));

  // Also include attractions marked as highlight (but not premium) in any section
  const highlightedAttractions = (attractive_locations || []).filter((a: any) => (a.sections || []).some((s: any) => s.is_highlight === true && !s.is_premium));
  const highlightedAttractionHighlights = highlightedAttractions.map((a: any) => ({
    id: a.id,
    name: a.name,
    slug: a.slug,
    place_type: 'attraction',
    description: a.description,
    address: a.address,
    images: (() => {
      try {
        const v = a.images ?? a.media;
        if (Array.isArray(v)) return v;
        if (typeof v === 'string') {
          const p = JSON.parse(v || '[]');
          return Array.isArray(p) ? p : [];
        }
        return [];
      } catch {
        return [];
      }
    })(),
    working_hours: a.working_hours,
  }));

  // build set of highlighted IDs (premium from sections + regularFromSections) to exclude from the all-businesses list
  const highlightedIds = new Set<string>();
  // include section-marked premium business ids
  premiumFromSections.forEach((b: any) => highlightedIds.add(String(b.id)));
  // include section-marked premium attraction ids (so they are not shown elsewhere if needed)
  premiumAttractions.forEach((a: any) => highlightedIds.add(`attraction-${String(a.id)}`));
  // include section-marked highlighted attraction ids
  highlightedAttractions.forEach((a: any) => highlightedIds.add(`attraction-${String(a.id)}`));
  // include section-marked regular highlights
  regularFromSections.forEach((h: any) => highlightedIds.add(String(h.id)));

  const allBusinesses = businesses.filter((b: any) => !highlightedIds.has(String(b.id)));

  // Combine premium businesses and premium attractions for the hero section
  const combinedPremiumHighlights = [
    // businesses are passed as-is (PremiumHighlightsSection tolerates missing place_type)
    ...premiumFromSections,
    // attractions mapped to highlight-like objects
    ...premiumAttractionHighlights,
  ];

  // Combine regular business highlights and attraction highlights for the HighlightsSection
  const combinedRegularHighlights = [
    ...regularFromSections,
    ...highlightedAttractionHighlights,
  ];

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen">
      {/* Hero Section */}
      <section>
        <PremiumHighlightsSection highlights={combinedPremiumHighlights.length > 0 ? combinedPremiumHighlights : []} />
      </section>

      {/* Categories & Highlights */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <CategorySection categories={categories} />
        <HighlightsSection highlights={combinedRegularHighlights} />
      </section>

      {/* Attractive Locations */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
        <AttractiveLocations attractive_locations={attractive_locations} />
      </section>

      {/* All Businesses */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-16">
        <AttractiveBusinesses businesses={allBusinesses} />
      </section>

      {/* Our Mission - Full width dark section */}
      <OurMission />

      {/* Our Place - Full width light section */}
      <OurPlace />

      {/* Map Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <MapSectionClient businesses={businesses} />
      </section>
    </div>
  );
}
