"use client";

import MapBusinessCard from "../category/[id]/BusinessCard";
import { Business } from "../lib/types";
import { useRouter } from "next/navigation";

interface Props {
  businesses: Business[];
}

export default function AttractiveBusinesses({ businesses }: Props) {
  const router = useRouter();
  const attractive = (businesses || []).filter((b: any) => {
    const secs = Array.isArray(b.sections) ? b.sections : [];
    // must have at least one section AND none of the section relationships
    // should be marked as premium or highlight
    if (secs.length === 0) return false;
    return !secs.some((s: any) => s.is_premium === true || s.is_highlight === true);
  });

  return (
    <div className="text-black md:text-start text-center">
      <div className="md:flex items-center justify-between px-5 mb-4 flex">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-black to-gray-700" />
          <h2 className="text-2xl text-black font-extrabold leading-tight">All Businesses</h2>
        </div>
      </div>

      <div
        className="
          grid
          md:grid-cols-3 gap-4 md:gap-8
          grid-cols-2
        "
      >
        {attractive && attractive.length > 0 ? (
          attractive.map((b) => (
            <div
              key={String(b.id)}
              className="cursor-pointer"
              onClick={() => {
                  if (!b) return;
                  const item: any = b;
                  // prefer business routing, fallback to attraction detection
                  if (
                    item.featuredBusiness !== undefined ||
                    item.workingHours !== undefined ||
                    item.brandName !== undefined ||
                    item.brandId !== undefined
                  ) {
                    router.push(item.slug ? `/${item.slug}` : `/${item.id}`);
                    return;
                  }
                  if (item.place_type === 'attraction' || item.media !== undefined || item.working_hours !== undefined) {
                    router.push(`/attractions/${item.slug || item.id}`);
                    return;
                  }
                  router.push(item.slug ? `/${item.slug}` : `/${item.id}`);
                }}
            >
              <MapBusinessCard business={b as any} mobileSquare showMeta statusAtTop titleDown />
            </div>
          ))
        ) : (
          <div className="p-6 text-gray-500">No businesses found.</div>
        )}
      </div>
    </div>
  );
}
