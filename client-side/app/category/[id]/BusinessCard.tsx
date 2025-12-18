"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { Business } from "../../lib/types";
import { isOpenNow } from "../../lib/time";

export default function MapBusinessCard({ business, mobileSquare = false, showMeta = true, statusAtTop = false, titleDown = false }: { business: Business; mobileSquare?: boolean; showMeta?: boolean; statusAtTop?: boolean; titleDown?: boolean }) {
  // Using centralized `isOpenNow` from app/lib/time

  return (
    <div className={`relative w-full ${mobileSquare ? 'aspect-square md:h-[45vh]' : 'h-[45vh]'} rounded-2xl border border-gray-200 overflow-hidden shadow-md transition hover:shadow-xl`}>
      {statusAtTop && business && business.workingHours && (
        <span className={`hidden md:inline absolute top-2 right-3 text-xs md:text-sm font-semibold px-2 py-0.5 rounded border bg-gray-800/30 ${isOpenNow(business.workingHours) ? 'text-green-400' : 'text-red-500'} border-gray-300/50`}>
          {isOpenNow(business.workingHours) ? 'Open Now' : 'Closed Now'}
        </span>
      )}
      {/* Slika */}
      <Image
        src={(business.images && Array.isArray(business.images) && business.images[0]) || "https://dummyimage.com/720x540"}
        alt={business.name}
        fill
        className="object-cover w-full h-full rounded-2xl"
      />

      {/* Overlay sa detaljima */}
      <div className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent px-4 ${titleDown ? 'py-1 md:py-2' : 'py-2'} flex flex-col justify-end ${titleDown ? 'gap-1 md:gap-3' : 'gap-3'} text-white rounded-b-2xl`}>
        <h3 className={`${titleDown ? 'text-[2vh] md:text-[2.5vh]' : 'text-[2.5vh]'} font-semibold`}>{business.name}</h3>
        {showMeta && (
          <div className="hidden md:flex items-center gap-2 text-[1.4vh] opacity-90">
            {business.categoryId}
          </div>
        )}

        <div className="flex items-center justify-between">
          {showMeta ? (
            <div className="hidden md:flex items-center gap-2 text-[1.4vh] opacity-90">
              <MapPin className="w-4 h-4 text-purple-400" />
              <span>{business.address}</span>
            </div>
          ) : (
            <div />
          )}

          {!statusAtTop && (
            <span
              className={`hidden md:inline text-[1.3vh] font-semibold ${isOpenNow(business.workingHours)
                ? "text-green-400"
                : "text-red-400"
              }`}
            >
              {isOpenNow(business.workingHours) ? "Open Now" : "Closed Now"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
