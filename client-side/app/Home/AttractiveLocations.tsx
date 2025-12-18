"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { AttractiveLocation } from "../lib/types";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useRouter } from "next/navigation";

interface Props {
  attractive_locations: AttractiveLocation[];
}

export default function AttractiveLocations({ attractive_locations }: Props) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [visibleIndex, setVisibleIndex] = useState(0);
  // per-slot animating state for slide animation
  const [animatingSlots, setAnimatingSlots] = useState([false, false, false, false]);

  // visibleItems holds 4 slots displayed
  const [visibleItems, setVisibleItems] = useState<Array<AttractiveLocation | null>>(() => {
    const init = attractive_locations.slice(0, 4);
    while (init.length < 4) init.push(init[init.length - 1] || null);
    return init;
  });

  // Ažuriranje vremena svake minute
  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const filteredLocations = selectedCategory
    ? attractive_locations.filter((b) => b.slug === selectedCategory)
    : attractive_locations;

  // when filteredLocations change, reset visibleItems
  useEffect(() => {
    const init = filteredLocations.slice(0, 4);
    while (init.length < 4) init.push(init[init.length - 1] || null);
    setVisibleItems(init);
    setVisibleIndex(0);
    setAnimatingSlots([false, false, false, false]);
  }, [filteredLocations.length]);

  // Auto-advance with per-slot slide animation
  const advanceTo = (nextIndex: number) => {
    if (filteredLocations.length === 0) return;
    const next = filteredLocations.slice(nextIndex, nextIndex + 4);
    const willChange = [0, 1, 2, 3].map((i) => {
      const nextItem = next[i] ?? null;
      const curItem = visibleItems[i] ?? null;
      return !!(nextItem && (!curItem || String(nextItem.id) !== String(curItem.id)));
    });

    if (!willChange.some(Boolean)) {
      setVisibleIndex(nextIndex);
      return;
    }

    setAnimatingSlots(willChange);
    setTimeout(() => {
      setVisibleItems((prev) => [0, 1, 2, 3].map((i) => next[i] ?? prev[i] ?? null));
      setAnimatingSlots([false, false, false, false]);
      setVisibleIndex(nextIndex);
    }, 700);
  };

  useEffect(() => {
    if (filteredLocations.length === 0) return;
    const flipInterval = setInterval(() => {
      const next = (visibleIndex + 4) % filteredLocations.length;
      advanceTo(next);
    }, 5000);
    return () => clearInterval(flipInterval);
  }, [filteredLocations.length, visibleIndex, visibleItems]);

  const visibleLocations = visibleItems;

  return (
    <div className="mt-4 text-black md:text-start text-center">
      {/* Naslov i strelice */}
      <div className="md:flex items-center justify-between px-5 mb-4 flex">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-black to-gray-700" />
          <h2 className="text-2xl text-black font-extrabold bg-gradient-to-r from-black via-gray-800 to-gray-600 bg-clip-text text-transparent leading-tight">
            Atraktivne lokacije
          </h2>
        </div>
        <div className="flex md:justify-end space-x-3" style={{ marginLeft: "auto" }}>
          <button
            onClick={() =>
              advanceTo((visibleIndex - 4 + filteredLocations.length) % filteredLocations.length)
            }
            className="bg-black p-2 rounded-full shadow-md hover:bg-gray-900 transition-colors"
            aria-label="Previous"
          >
            <FaChevronLeft className="text-white" />
          </button>
          <button
            onClick={() =>
              advanceTo((visibleIndex + 4) % filteredLocations.length)
            }
            className="bg-black p-2 rounded-full shadow-md hover:bg-gray-900 transition-colors"
            aria-label="Next"
          >
            <FaChevronRight className="text-white" />
          </button>
        </div>
      </div>

      {/* Grid kartica */}
      <div
        className="
          grid 
          md:grid-cols-3 gap-2 md:gap-10
          grid-cols-2 max-sm:grid-cols-2
          overflow-x-auto md:overflow-visible 
          snap-x snap-mandatory
          scrollbar-hide
        "
      >
        {visibleLocations.map((b, index) => {
          const pairIndex = Math.floor(index / 2);
          const isEvenRow = pairIndex % 2 === 0;
          const isWideDesktop =
            (isEvenRow && index % 2 === 0) || (!isEvenRow && index % 2 === 1);
          const isWideMobile = index % 3 === 0;
          const isFirstOrLast = index === 0 || index === visibleLocations.length - 1;
          const isMiddle = index === 1 || index === 2;

          const backLoc = filteredLocations[(visibleIndex + index + 4) % filteredLocations.length] ?? null;

          return (
            <div
              key={b ? b.id : `slot-${index}`}
              onClick={() => b && router.push(`/attractions/${b.slug}`)}
              className={`relative border border-gray-200 rounded-2xl snap-center cursor-pointer
                ${isWideDesktop ? "md:col-span-2" : "md:col-span-1"}
                ${isWideMobile ? "col-span-2" : "col-span-1"}
              `}
            >
              <div className={`relative w-full ${isMiddle ? 'aspect-square md:h-[45vh]' : (isFirstOrLast ? 'h-[21vh] md:h-[45vh]' : 'h-[35vh] md:h-[45vh]')} rounded-2xl overflow-hidden`}>
                <motion.div
                  initial={false}
                  animate={animatingSlots[index] ? { x: "-100%", opacity: 0 } : { x: 0, opacity: 1 }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={(b && b.images && Array.isArray(b.images) && b.images[0]) || "https://dummyimage.com/720x540"}
                    alt={b ? b.name : ""}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover w-full h-full rounded-2xl"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent px-4 py-2 flex flex-col justify-end gap-2 text-white rounded-b-2xl">
                    <h3 className="text-[2vh] font-semibold">{b ? b.name : ""}</h3>
                    {b && b.categories && b.categories.length > 0 && (
                      <div className="hidden md:flex flex-wrap gap-1">
                        {b.categories.map((cat) => (
                          <span key={cat.id} className="px-2 py-0.5 text-[1.1vh] bg-white/20 backdrop-blur-sm rounded-full">{cat.name}</span>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <div className="hidden md:flex items-center gap-2 text-[1.3vh] opacity-90">
                        <MapPin className="w-4 h-4" />
                        <span>{b ? b.address : ""}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {backLoc && (
                  <motion.div
                    initial={{ x: "100%", opacity: 0 }}
                    animate={animatingSlots[index] ? { x: 0, opacity: 1 } : { x: "100%", opacity: 0 }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={(backLoc && backLoc.images && Array.isArray(backLoc.images) && backLoc.images[0]) || "https://dummyimage.com/720x540"}
                      alt={backLoc ? backLoc.name : ""}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-cover w-full h-full rounded-2xl"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent px-4 py-2 flex flex-col justify-end gap-2 text-white rounded-b-2xl">
                      <h3 className="text-[2vh] font-semibold">{backLoc ? backLoc.name : ""}</h3>
                      {backLoc && backLoc.categories && backLoc.categories.length > 0 && (
                        <div className="hidden md:flex flex-wrap gap-1">
                          {backLoc.categories.map((cat) => (
                            <span key={cat.id} className="px-2 py-0.5 text-[1.1vh] bg-white/20 backdrop-blur-sm rounded-full">{cat.name}</span>
                          ))}
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="hidden md:flex items-center gap-2 text-[1.3vh] opacity-90">
                          <MapPin className="w-4 h-4" />
                          <span>{backLoc ? backLoc.address : ""}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
