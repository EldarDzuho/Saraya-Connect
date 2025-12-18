"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { Business } from "../lib/types";
import { MapPin } from "lucide-react";
// ReactCardFlip removed in favor of framer-motion slides
import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useRouter } from "next/navigation";

interface Props {
  businesses: Business[];
  brandName: string;
}

export default function DistrictSection({ businesses, brandName }: Props) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const [visibleIndex, setVisibleIndex] = useState(0);
  // per-slot animating state for slide animation
  const [animatingSlots, setAnimatingSlots] = useState([false, false, false, false]);

  const minVisible = 4; // minimalno 4 kartice

  // visibleItems holds minVisible slots displayed
  const [visibleItems, setVisibleItems] = useState<Array<Business | null>>(() => {
    const init = businesses.slice(0, minVisible);
    while (init.length < minVisible) init.push(init[init.length - 1] || null);
    return init;
  });

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const filteredByBrand = businesses.filter((b) => {
    if (b.brandSlug) return b.brandSlug.toLowerCase() === brandName.toLowerCase();
    if (b.brandName) return b.brandName.toLowerCase() === brandName.toLowerCase();
    if (typeof b.brandId === "string") return b.brandId.toLowerCase() === brandName.toLowerCase();
    return false;
  });

  const filteredBusinesses = selectedCategory
    ? filteredByBrand.filter((b) => b.slug === selectedCategory)
    : filteredByBrand;

  // create visible slice from state
  const visibleBusinesses = visibleItems;

  // ensure visibleItems reset when filteredBusinesses changes
  useEffect(() => {
    const init = filteredBusinesses.slice(0, minVisible);
    while (init.length < minVisible && filteredBusinesses.length > 0) init.push(init[init.length % filteredBusinesses.length]);
    setVisibleItems(init);
    setVisibleIndex(0);
    setAnimatingSlots([false, false, false, false]);
  }, [filteredBusinesses.length]);

  // Using centralized `isOpenNow` from app/lib/time

  // Auto-advance with per-slot slide animation
  const advanceTo = (nextIndex: number) => {
    if (filteredBusinesses.length === 0) return;
    const next = filteredBusinesses.slice(nextIndex, nextIndex + minVisible);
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
    if (filteredBusinesses.length <= minVisible) return;
    const flipInterval = setInterval(() => {
      const next = (visibleIndex + minVisible) % filteredBusinesses.length;
      advanceTo(next);
    }, 5000);
    return () => clearInterval(flipInterval);
  }, [filteredBusinesses.length, visibleIndex, visibleItems]);

  return (
    <div className="mt-2 text-black md:text-start text-center">
      {/* Header: logo on left, arrows on right (aligned on same line) */}
      <div className="flex items-center justify-between px-5 mb-4">
        <div className="flex items-center">
          <Image
            src="/assets/visitBjelasnicaLogo.png"
            width={300}
            height={30}
            alt=""
            className="object-contain"
          />
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() =>
              advanceTo((visibleIndex - minVisible + filteredBusinesses.length) % filteredBusinesses.length)
            }
            className="bg-black p-2 rounded-full shadow-md hover:bg-gray-900 transition-colors"
            aria-label="Previous"
          >
            <FaChevronLeft className="text-white" />
          </button>
          <button
            onClick={() =>
              advanceTo((visibleIndex + minVisible) % filteredBusinesses.length)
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
        {visibleBusinesses.map((b, index) => {
          const pairIndex = Math.floor(index / 2);
          const isEvenRow = pairIndex % 2 === 0;
          const isWideDesktop =
            (isEvenRow && index % 2 === 0) || (!isEvenRow && index % 2 === 1);
          const isWideMobile = index % 3 === 0;
          const isFirstOrLast = index === 0 || index === visibleBusinesses.length - 1;
          const isMiddle = index === 1 || index === 2;

          const backIndex = (visibleIndex + index + minVisible) % filteredBusinesses.length;
          const backBiz = filteredBusinesses[backIndex];

          return (
            <div
              key={`${b && b.id ? b.id : `slot-${index}`}-${index}`}
              onClick={() => b && router.push(`/${b.slug}`)}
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
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover w-full h-full rounded-2xl"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent px-4 py-2 flex flex-col justify-end gap-2 text-white rounded-b-2xl">
                    <h3 className="text-[2vh] font-semibold">{b ? b.name : ""}</h3>
                    <div className="hidden md:flex items-center gap-2 text-[1.3vh] opacity-90">{b ? b.categoryId : ""}</div>
                    <div className="flex items-center justify-between">
                      <div className="hidden md:flex items-center gap-2 text-[1.3vh] opacity-90">
                        <MapPin className="w-4 h-4" />
                        <span>{b ? b.address : ""}</span>
                      </div>
                      <div />
                    </div>
                  </div>
                </motion.div>

                {backBiz && (
                  <motion.div
                    initial={{ x: "100%", opacity: 0 }}
                    animate={animatingSlots[index] ? { x: 0, opacity: 1 } : { x: "100%", opacity: 0 }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={(backBiz && backBiz.images && Array.isArray(backBiz.images) && backBiz.images[0]) || "https://dummyimage.com/720x540"}
                      alt={backBiz ? backBiz.name : ""}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover w-full h-full rounded-2xl"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent px-4 py-2 flex flex-col justify-end gap-2 text-white rounded-b-2xl">
                      <h3 className="text-[2vh] font-semibold">{backBiz ? backBiz.name : ""}</h3>
                      <div className="hidden md:flex items-center gap-2 text-[1.3vh] opacity-90">{backBiz ? backBiz.categoryId : ""}</div>
                      <div className="flex items-center justify-between">
                        <div className="hidden md:flex items-center gap-2 text-[1.3vh] opacity-90">
                          <MapPin className="w-4 h-4" />
                          <span>{backBiz ? backBiz.address : ""}</span>
                        </div>
                        <div />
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
