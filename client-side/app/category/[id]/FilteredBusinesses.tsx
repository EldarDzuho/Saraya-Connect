"use client";

import Image from "next/image";
import { useState } from "react";
import { Business } from "../../lib/types";
import { isOpenNow } from "../../lib/time";
import { MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Category } from "../../lib/types";

interface Props {
  // Can contain both Business and Attraction objects; keep as any for flexibility
  businesses: any[];
  categoryId: string; // <— PRIMAŠ SLUG ILI ID
  categories: Category[];
}

export default function FilteredBusinesses({ businesses, categoryId, categories }: Props) {
  const router = useRouter();

  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [visibleIndex, setVisibleIndex] = useState(0);

  // -----------------------------------------------------
  // 🔍 1) LOGOVI ZA PROVJERU
  // -----------------------------------------------------
  console.log("➡️ ALL BUSINESSES:", businesses);

  // -----------------------------------------------------
  // 🔍 2) Filtriraj biznise samo iz te kategorije (slug -> id)
  // -----------------------------------------------------
  const currentCategory = categories.find((c: Category) => c.slug === categoryId);
  const categoryBusinesses = businesses.filter((b) =>
    b.categories?.some((c: any) => c.id === currentCategory?.id)
  );

  console.log("➡️ BUSINESSES FROM CATEGORY:", categoryBusinesses);

  // -----------------------------------------------------
  // 🔍 3) Jedinstveni tipovi iz biznisa u kategoriji
  // -----------------------------------------------------
  const uniqueTypes = Array.from(
      new Set(
      categoryBusinesses.flatMap((b) =>
        b.types ? b.types.map((t: any) => t.name) : []
      )
    )
  );

  console.log("➡️ UNIQUE TYPES IN THIS CATEGORY:", uniqueTypes);

  // -----------------------------------------------------
  // 🔍 4) Filtriranje po tipu
  // -----------------------------------------------------
  const filteredBusinesses = selectedType
    ? categoryBusinesses.filter((b) =>
        b.types?.some((t: any) => t.name === selectedType)
      )
    : categoryBusinesses;

  console.log("➡️ FILTERED BUSINESSES BY TYPE:", filteredBusinesses);

  // Using centralized `isOpenNow` from app/lib/time

  const visibleCards = filteredBusinesses.slice(visibleIndex, visibleIndex + 100);

  const total = filteredBusinesses.length;

  return (
    <div className="mt-10 text-black md:text-start text-center">

      {/* ————————————————————— */}
      {/* HEADER + STREVICE   */}
      {/* ————————————————————— */}
      <div className="md:flex items-center justify-between px-5 mb-4 flex">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-black to-gray-700" />
          <h2 className="text-2xl text-black font-extrabold bg-gradient-to-r from-black via-gray-800 to-gray-600 bg-clip-text text-transparent leading-tight">Sve lokacije</h2>
        </div>

        <div className="flex space-x-3" style={{ marginLeft: "auto" }}>
          <button
            onClick={() => {
              if (total === 0) return;
              setVisibleIndex((prev) => (prev - 4 + total) % total);
            }}
            className="bg-black p-2 rounded-full shadow-md hover:bg-gray-900 transition"
            disabled={total === 0}
          >
            <FaChevronLeft className="text-white" />
          </button>

          <button
            onClick={() => {
              if (total === 0) return;
              setVisibleIndex((prev) => (prev + 4) % total);
            }}
            className="bg-black p-2 rounded-full shadow-md hover:bg-gray-900 transition"
            disabled={total === 0}
          >
            <FaChevronRight className="text-white" />
          </button>
        </div>
      </div>

      {/* ————————————————————— */}
      {/* FILTER TIPOVA        */}
      {/* ————————————————————— */}
      {uniqueTypes.length > 0 && (
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          <button
            onClick={() => {
              setSelectedType(null);
              setVisibleIndex(0);
            }}
            className={`px-3 py-1 rounded-full text-sm font-medium border ${
              selectedType === null
                ? "bg-purple-600 text-white border-purple-600"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            } transition`}
          >
            Sve
          </button>

          {uniqueTypes.map((type) => (
            <button
              key={type}
              onClick={() => {
                setSelectedType(type);
                setVisibleIndex(0);
              }}
              className={`px-3 py-1 rounded-full text-sm font-medium border ${
                selectedType === type
                  ? "bg-purple-600 text-white border-purple-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              } transition`}
            >
              {type}
            </button>
          ))}
        </div>
      )}

      {/* ————————————————————— */}
      {/* GRID KARTICA (bez flip animacije) */}
      {/* ————————————————————— */}
      <div
        className="
          grid 
          md:grid-cols-3 gap-2 md:gap-3
          grid-cols-2
          overflow-x-auto md:overflow-visible 
          snap-x snap-mandatory
          scrollbar-hide
        "
      >
        {visibleCards.map((b) => {
          const getHref = (item: any) => {
            if (!item) return "/";

            // Prefer detecting businesses first (they commonly have these fields)
            if (
              item.featuredBusiness !== undefined ||
              item.workingHours !== undefined ||
              item.brandName !== undefined ||
              item.brandId !== undefined
            ) {
              return item.slug ? `/${item.slug}` : `/${item.id}`;
            }

            // Then detect attractions explicitly
            if (item.place_type === 'attraction' || item.media !== undefined || item.working_hours !== undefined) {
              return `/attractions/${item.slug || item.id}`;
            }

            // Final fallback to slug or id
            return item.slug ? `/${item.slug}` : `/${item.id}`;
          };

          return (
            <div
              key={b.id}
              onClick={() => router.push(getHref(b))}
              className="cursor-pointer relative border border-gray-200 rounded-2xl snap-center"
            >
              <div className="relative w-full h-[35vh] md:h-[45vh] rounded-2xl overflow-hidden">
                <Image
                  src={
                    b.images?.[0] ??
                    "https://dummyimage.com/720x540"
                  }
                  alt={b.name}
                  fill
                  className="object-cover rounded-2xl"
                />

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 p-4 text-white rounded-b-2xl">
                  <h3 className="text-[2vh] font-semibold">{b.name}</h3>

                  <div className="flex flex-wrap gap-1 text-[1.3vh] opacity-90">
                    {b.types?.map((t: any) => (
                      <span key={t.id} className="bg-white/20 px-2 py-0.5 rounded-full">
                        {t.name}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center mt-1">
                    <div className="flex items-center gap-2 text-[1.3vh] opacity-90">
                      <MapPin className="w-4 h-4" />
                      {b.address}
                    </div>

                    <span
                      className={`text-[1.3vh] font-semibold ${
                        isOpenNow(b.workingHours)
                          ? "text-green-400"
                          : "text-red-500"
                      }`}
                    >
                      {isOpenNow(b.workingHours) ? "Open Now" : "Closed"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
