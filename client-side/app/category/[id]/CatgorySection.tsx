"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Business, Category } from "../../lib/types";
import { isOpenNow } from "../../lib/time";
import { MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface Props {
  businesses: Business[];
  categoryId: string;
  categories: Category[];
  highlightedBusinesses?: Business[];
}

export default function CatgorySection({ businesses, categoryId, categories, highlightedBusinesses }: Props) {
  const router = useRouter();
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  const currentCategory = categories.find((cat) => cat.slug === categoryId);
  const filteredBusinesses = Array.isArray(highlightedBusinesses) && highlightedBusinesses.length > 0
    ? highlightedBusinesses.filter((b) => b.categories?.some((cat) => cat.id === currentCategory?.id))
    : businesses.filter(
        (b) =>
          b.categories?.some((cat) => cat.id === currentCategory?.id) &&
          b.featuredBusiness === true
      );

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(interval);
  }, []);

  const minVisible = 4;
  const limited = filteredBusinesses.slice(0, 12);

  // If there are no items, don't render this whole section
  if (!limited || limited.length === 0) return null;

  const visibleCount = Math.min(minVisible, limited.length);

  const [visibleIndex, setVisibleIndex] = useState(0);
  const [visibleItems, setVisibleItems] = useState<Array<Business | null>>(() => {
    const init = limited.slice(0, visibleCount);
    return init;
  });

  const [animatingSlots, setAnimatingSlots] = useState(new Array(visibleCount).fill(false));

  useEffect(() => {
    const init = limited.slice(0, visibleCount);
    setVisibleItems(init);
    setVisibleIndex(0);
    setAnimatingSlots(new Array(visibleCount).fill(false));
  }, [limited.length]);

  const advanceTo = (nextIndex: number) => {
    if (limited.length === 0) return;
    const next = limited.slice(nextIndex, nextIndex + visibleCount);
    const willChange = Array.from({ length: visibleCount }).map((_, i) => {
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
      setVisibleItems((prev) => Array.from({ length: visibleCount }).map((_, i) => next[i] ?? prev[i] ?? null));
      setAnimatingSlots(new Array(visibleCount).fill(false));
      setVisibleIndex(nextIndex);
    }, 700);
  };

  useEffect(() => {
    if (limited.length <= visibleCount) return;
    const t = setInterval(() => {
      const next = (visibleIndex + visibleCount) % limited.length;
      advanceTo(next);
    }, 5000);
    return () => clearInterval(t);
  }, [limited.length, visibleIndex, visibleItems]);

  // Using centralized `isOpenNow` from app/lib/time

  const visible = visibleItems;

  return (
    <div className="mt-0 text-black md:text-start text-center">
      {/* Naslov i strelice */}
      <div className="md:flex items-center justify-between px-5 mb-4 flex">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-black to-gray-700" />
          <h2 className="text-2xl text-black font-extrabold bg-gradient-to-r from-black via-gray-800 to-gray-600 bg-clip-text text-transparent leading-tight">Preporučeno</h2>
        </div>
        <div className="flex md:justify-end space-x-3" style={{ marginLeft: 'auto' }}>
          <button
            onClick={() => {
              if (limited.length === 0) return;
              advanceTo((visibleIndex - minVisible + limited.length) % limited.length);
            }}
            className="bg-black p-2 rounded-full shadow-md hover:bg-gray-900 transition-colors"
            aria-label="Previous"
          >
            <FaChevronLeft className="text-white" />
          </button>
          <button
            onClick={() => {
              if (limited.length === 0) return;
              advanceTo((visibleIndex + minVisible) % limited.length);
            }}
            className="bg-black p-2 rounded-full shadow-md hover:bg-gray-900 transition-colors"
            aria-label="Next"
          >
            <FaChevronRight className="text-white" />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-2 md:gap-3 grid-cols-2 max-sm:grid-cols-2 overflow-x-auto md:overflow-visible snap-x snap-mandatory scrollbar-hide">
        {visible.map((b, index) => {
          const pairIndex = Math.floor(index / 2);
          const isEvenRow = pairIndex % 2 === 0;
          const isWideDesktop =
            (isEvenRow && index % 2 === 0) || (!isEvenRow && index % 2 === 1);
          const isWideMobile = index % 3 === 0;

          const back = limited[(visibleIndex + index + visibleCount) % limited.length] ?? null;

          return (
            <div
              key={b && b.id ? `${b.id}-${index}` : `slot-${index}`}
              onClick={() => {
                const getHref = (item: any) => {
                  if (!item) return "/";

                  if (
                    item.featuredBusiness !== undefined ||
                    item.workingHours !== undefined ||
                    item.brandName !== undefined ||
                    item.brandId !== undefined
                  ) {
                    return item.slug ? `/${item.slug}` : `/${item.id}`;
                  }

                  if (item.place_type === 'attraction' || item.media !== undefined || item.working_hours !== undefined) {
                    return `/attractions/${item.slug || item.id}`;
                  }

                  return item.slug ? `/${item.slug}` : `/${item.id}`;
                };
                router.push(getHref(b));
              }}
              className={`perspective-1000 relative border border-gray-200 rounded-2xl snap-center cursor-pointer ${isWideDesktop ? "md:col-span-2" : "md:col-span-1"} ${isWideMobile ? "col-span-2" : "col-span-1"}`}
            >
              <div className="relative w-full h-[35vh] md:h-[45vh] rounded-2xl overflow-hidden">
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
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent p-4 flex flex-col gap-2 text-white rounded-b-2xl">
                    <h3 className="text-[2vh] font-semibold">{b ? b.name : ""}</h3>
                    <div className="flex items-center gap-2 text-[1.3vh] opacity-90">{b ? b.categoryId : ""}</div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[1.3vh] opacity-90">
                        <MapPin className="w-4 h-4" />
                        <span>{b ? b.address : ""}</span>
                      </div>
                      <span className={`text-[1.3vh] font-semibold ${isOpenNow(b && b.workingHours ? b.workingHours : undefined) ? "text-green-400" : "text-red-500"}`}>
                        {b && isOpenNow(b.workingHours) ? "Open Now" : "Closed Now"}
                      </span>
                    </div>
                  </div>
                </motion.div>

                {back && (
                  <motion.div
                    initial={{ x: "100%", opacity: 0 }}
                    animate={animatingSlots[index] ? { x: 0, opacity: 1 } : { x: "100%", opacity: 0 }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={(back && back.images && Array.isArray(back.images) && back.images[0]) || "https://dummyimage.com/720x540"}
                      alt={back ? back.name : ""}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover w-full h-full rounded-2xl"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent p-4 flex flex-col gap-2 text-white rounded-b-2xl">
                      <h3 className="text-[2vh] font-semibold">{back ? back.name : ""}</h3>
                      <div className="flex items-center gap-2 text-[1.3vh] opacity-90">{back ? back.categoryId : ""}</div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[1.3vh] opacity-90">
                          <MapPin className="w-4 h-4" />
                          <span>{back ? back.address : ""}</span>
                        </div>
                        <span className={`text-[1.3vh] font-semibold ${isOpenNow(back && back.workingHours ? back.workingHours : undefined) ? "text-green-400" : "text-red-500"}`}>
                          {back && isOpenNow(back.workingHours) ? "Open Now" : "Closed Now"}
                        </span>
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
