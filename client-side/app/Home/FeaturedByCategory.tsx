"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { MapPin } from "lucide-react";
import { isOpenNow } from "../lib/time";
import { useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface FeaturedItem {
  id: string | number;
  name: string;
  slug: string;
  place_type: string;
  description?: string;
  address?: string;
  images?: string[] | null;
  categoryId?: string;
  working_hours?: string;
}

interface Props {
  items: FeaturedItem[];
}

export default function FeaturedByCategory({ items }: Props) {
  const router = useRouter();

  // Using centralized `isOpenNow` from app/lib/time

  // Group items by category
  const groupedByCategory: Record<string, FeaturedItem[]> = {};
  items.forEach((item) => {
    const category = item.categoryId || "Other";
    if (!groupedByCategory[category]) {
      groupedByCategory[category] = [];
    }
    groupedByCategory[category].push(item);
  });

  const scrollContainerRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const scroll = (categoryName: string, direction: "left" | "right") => {
    const container = scrollContainerRefs.current[categoryName];
    if (container) {
      const scrollAmount = 400;
      container.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="mt-15 text-black">
      {/* Title */}
      <div className="px-5 mb-4">
        <h2 className="text-2xl font-bold">📍 Featured by Category</h2>
      </div>

      {/* Categories with horizontal scroll */}
      <div className="space-y-8">
        {Object.entries(groupedByCategory).map(([categoryName, categoryItems]) => (
          <div key={categoryName} className="px-5">
            {/* Category Title and Navigation */}
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xl font-semibold">{categoryName}</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => scroll(categoryName, "left")}
                  className="bg-black p-2 rounded-full shadow-md hover:bg-gray-900 transition-colors"
                  aria-label={`Scroll ${categoryName} left`}
                >
                  <FaChevronLeft className="text-white text-sm" />
                </button>
                <button
                  onClick={() => scroll(categoryName, "right")}
                  className="bg-black p-2 rounded-full shadow-md hover:bg-gray-900 transition-colors"
                  aria-label={`Scroll ${categoryName} right`}
                >
                  <FaChevronRight className="text-white text-sm" />
                </button>
              </div>
            </div>

            {/* Horizontal Scroll Container */}
            <div
              ref={(el) => {
                scrollContainerRefs.current[categoryName] = el;
              }}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {categoryItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => router.push(item.place_type === 'attraction' ? `/attractions/${item.slug}` : `/${item.slug}`)}
                  className="
                    relative flex-shrink-0 w-[280px] h-[320px] 
                    md:w-[320px] md:h-[360px] 
                    rounded-2xl border border-gray-200 overflow-hidden 
                    shadow-md transition hover:shadow-xl cursor-pointer snap-center
                  "
                >
                  {/* Background Image */}
                  <Image
                    src={
                      (item.images && Array.isArray(item.images) && item.images[0]) ||
                      "https://dummyimage.com/720x540"
                    }
                    alt={item.name}
                    fill
                    sizes="320px"
                    className="object-cover w-full h-full"
                  />

                  {/* Overlay with Details */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-4 flex flex-col gap-2 text-white">
                    <h4 className="text-lg font-semibold line-clamp-1">{item.name}</h4>
                    
                    {item.description && (
                      <p className="text-xs opacity-80 line-clamp-2">{item.description}</p>
                    )}

                    <div className="flex items-center justify-between mt-1">
                      {item.address && (
                        <div className="flex items-center gap-1 text-xs opacity-90">
                          <MapPin className="w-3 h-3" />
                          <span className="line-clamp-1">{item.address}</span>
                        </div>
                      )}
                      {item.working_hours && (
                        <span
                          className={`text-xs font-semibold ${
                            isOpenNow(item.working_hours) ? "text-green-400" : "text-red-400"
                          }`}
                        >
                          {isOpenNow(item.working_hours) ? "Open" : "Closed"}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
