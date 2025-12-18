"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { isOpenNow } from "../lib/time";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

interface Highlight {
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
  highlights: Highlight[];
}

export default function HighlightsSection({ highlights }: Props) {
  const router = useRouter();
  const [visibleIndex, setVisibleIndex] = useState(0);

  // Only show first 12 highlights maximum
  const limitedHighlights = highlights.slice(0, 12);

  // visibleItems: exact 4 slots currently shown (may reuse previous items when next batch has fewer than 4)
  const [visibleItems, setVisibleItems] = useState<Array<Highlight | null>>(() => {
    const init = limitedHighlights.slice(0, 4);
    while (init.length < 4) init.push(init[init.length - 1] || null);
    return init;
  });

  // per-slot animating state so only slots that change will animate (slide)
  const [animatingSlots, setAnimatingSlots] = useState([false, false, false, false]);
  // When animating towards a nextIndex we keep it here so the incoming card
  // uses the intended next batch (handles wrap-to-zero behavior correctly).
  const [pendingNextIndex, setPendingNextIndex] = useState<number | null>(null);

  // when highlights change, reset visible items to start
  useEffect(() => {
    const init = limitedHighlights.slice(0, 4);
    while (init.length < 4) init.push(init[init.length - 1] || null);
    setVisibleItems(init);
    setVisibleIndex(0);
    setAnimatingSlots([false, false, false, false]);
  }, [limitedHighlights.length]);

  // helper to advance to nextIndex and flip only changed slots
  const advanceTo = (nextIndex: number) => {
    if (limitedHighlights.length === 0) return;

    const next = limitedHighlights.slice(nextIndex, nextIndex + 4);

    // determine which slots will change
    const willChange = [0, 1, 2, 3].map((i) => {
      const nextItem = next[i] ?? null;
      const curItem = visibleItems[i] ?? null;
      return !!(nextItem && (!curItem || String(nextItem.id) !== String(curItem.id)));
    });

    // if no slot changes, just update index
    if (!willChange.some(Boolean)) {
      setVisibleIndex(nextIndex);
      return;
    }

    // set animating for only changing slots
    setAnimatingSlots(willChange);
    setPendingNextIndex(nextIndex);

    // after animation duration, update visibleItems and clear animating slots
    setTimeout(() => {
      setVisibleItems((prev) =>
        [0, 1, 2, 3].map((i) => (next[i] ?? prev[i] ?? null))
      );
      setAnimatingSlots([false, false, false, false]);
      setVisibleIndex(nextIndex);
      setPendingNextIndex(null);
    }, 700);
  };

  // Auto-flip animation every 5 seconds
  useEffect(() => {
    if (limitedHighlights.length === 0) return;
    const flipInterval = setInterval(() => {
      const nextIndex = visibleIndex + 4;
      const wrapped = nextIndex >= limitedHighlights.length ? 0 : nextIndex;
      advanceTo(wrapped);
    }, 5000);
    return () => clearInterval(flipInterval);
  }, [limitedHighlights.length, visibleIndex, visibleItems]);

  // Using centralized `isOpenNow` from app/lib/time

  // Current visible items (always 4 slots, may contain nulls)
  const visibleHighlights = visibleItems;

  // If we don't have 5 highlights in current view, this means we're at the end
  // Don't wrap around, just show what we have
  if (limitedHighlights.length === 0) {
    return null;
  }

  return (
    <div className="mt-15 text-black md:text-start text-center">
      {/* Title and Navigation Arrows */}
      <div className="md:flex items-center justify-between px-5 mb-4 flex">
        <div className="flex items-center gap-4">
            <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-black to-gray-700" />
            <h2 className="text-2xl text-black font-extrabold bg-gradient-to-r from-black via-gray-800 to-gray-600 bg-clip-text text-transparent leading-tight">
              Highlighted Places
            </h2>
        </div>
        <div className="flex md:justify-end space-x-3" style={{ marginLeft: 'auto' }}>
          <button
            onClick={() => {
              if (limitedHighlights.length === 0) return;
              const next = (visibleIndex - 4 + limitedHighlights.length) % limitedHighlights.length;
              advanceTo(next);
            }}
            className="bg-black p-2 rounded-full shadow-md hover:bg-gray-900 transition-colors"
            aria-label="Previous"
          >
            <FaChevronLeft className="text-white" />
          </button>
          <button
            onClick={() => {
              if (limitedHighlights.length === 0) return;
              const next = (visibleIndex + 4) % limitedHighlights.length;
              advanceTo(next);
            }}
            className="bg-black p-2 rounded-full shadow-md hover:bg-gray-900 transition-colors"
            aria-label="Next"
          >
            <FaChevronRight className="text-white" />
          </button>
        </div>
      </div>

      {/* Grid of flip cards */}
      <div
        className="
          grid 
          md:grid-cols-3 gap-2 md:gap-3
          grid-cols-2 max-sm:grid-cols-2
          overflow-x-auto md:overflow-visible 
          snap-x snap-mandatory
          scrollbar-hide
        "
      >
        {visibleHighlights.map((highlight, index) => {
          const pairIndex = Math.floor(index / 2);
          const isEvenRow = pairIndex % 2 === 0;
          const isWideDesktop =
            (isEvenRow && index % 2 === 0) || (!isEvenRow && index % 2 === 1);
          const isWideMobile = index % 3 === 0;

          // backHighlight = the item that will appear after flip (if any), otherwise reuse current
          // Use pendingNextIndex when animating towards a specific nextIndex so the
          // incoming slide shows the intended batch (handles wrap-to-zero correctly).
          const targetStart = pendingNextIndex !== null ? pendingNextIndex : (visibleIndex + 4) % limitedHighlights.length;
          const backHighlight = limitedHighlights[(targetStart + index) % limitedHighlights.length] ?? null;

          const isFirstOrLast = index === 0 || index === visibleHighlights.length - 1;
          const isMiddle = index === 1 || index === 2;

          return (
            <div
              key={`highlight-${highlight ? highlight.id : 'slot'}-${index}`}
                onClick={() => { if (highlight && highlight.slug) router.push(highlight.place_type === 'attraction' ? `/attractions/${highlight.slug}` : `/${highlight.slug}`); }}
              className={`
                cursor-pointer
                perspective-1000 relative border border-gray-200 rounded-2xl snap-center
                ${isWideDesktop ? "md:col-span-2" : "md:col-span-1"}
                ${isWideMobile ? "col-span-2" : "col-span-1"}
              `}
            >
              <div className={`relative w-full ${isMiddle ? 'aspect-square md:h-[45vh]' : (isFirstOrLast ? 'h-[21vh] md:h-[45vh]' : 'h-[35vh] md:h-[45vh]')} rounded-2xl overflow-hidden`}>
                {/* Current card */}
                <motion.div
                  initial={false}
                  animate={animatingSlots[index] ? { x: "-100%", opacity: 0 } : { x: 0, opacity: 1 }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={(highlight && highlight.images && Array.isArray(highlight.images) && highlight.images[0]) || "https://dummyimage.com/720x540"}
                    alt={highlight ? highlight.name : ""}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover w-full h-full rounded-2xl"
                  />
                  {highlight && highlight.working_hours && (
                    <span className={`absolute top-2 right-3 text-xs md:text-sm font-semibold px-2 py-0.5 rounded border bg-gray-800/30 ${isOpenNow(highlight.working_hours) ? 'text-green-400' : 'text-red-500'} border-gray-300/50`}>
                      {isOpenNow(highlight.working_hours) ? 'Open Now' : 'Closed Now'}
                    </span>
                  )}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent px-4 py-2 flex flex-col justify-end gap-2 text-white rounded-b-2xl">
                    <h3 className="text-[2vh] font-semibold">{highlight ? highlight.name : ""}</h3>
                    {highlight && highlight.categoryId && (
                      <div className="hidden md:flex items-center gap-2 text-[1.3vh] opacity-90">{highlight.categoryId}</div>
                    )}
                    <div className="flex items-center justify-between">
                      {highlight && highlight.address && (
                        <div className="hidden md:flex items-center gap-2 text-[1.3vh] opacity-90">
                          <MapPin className="w-4 h-4" />
                          <span>{highlight.address}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>

                {/* Incoming card (slides in) */}
                {backHighlight && (
                  <motion.div
                    initial={{ x: "100%", opacity: 0 }}
                    animate={animatingSlots[index] ? { x: 0, opacity: 1 } : { x: "100%", opacity: 0 }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={(backHighlight && backHighlight.images && Array.isArray(backHighlight.images) && backHighlight.images[0]) || "https://dummyimage.com/720x540"}
                      alt={backHighlight ? backHighlight.name : ""}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-cover w-full h-full rounded-2xl"
                    />
                    {backHighlight && backHighlight.working_hours && (
                      <span className={`absolute top-2 right-3 text-xs md:text-sm font-semibold px-2 py-0.5 rounded border bg-gray-800/30 ${isOpenNow(backHighlight.working_hours) ? 'text-green-400' : 'text-red-500'} border-gray-300/50`}>
                        {isOpenNow(backHighlight.working_hours) ? 'Open Now' : 'Closed Now'}
                      </span>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent px-4 py-2 flex flex-col justify-end gap-2 text-white rounded-b-2xl">
                      <h3 className="text-[2vh] font-semibold">{backHighlight ? backHighlight.name : ""}</h3>
                      {backHighlight && backHighlight.categoryId && (
                        <div className="hidden md:flex items-center gap-2 text-[1.3vh] opacity-90">{backHighlight.categoryId}</div>
                      )}
                      <div className="flex items-center justify-between">
                        {backHighlight && backHighlight.address && (
                          <div className="hidden md:flex items-center gap-2 text-[1.3vh] opacity-90">
                            <MapPin className="w-4 h-4" />
                            <span>{backHighlight.address}</span>
                          </div>
                        )}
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
