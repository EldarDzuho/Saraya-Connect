"use client";

import { useMemo, useEffect } from "react";
import Image from "next/image";
import { AttractiveLocation } from "../../lib/types";

interface Props {
  id: string; // slug
  attractions: AttractiveLocation[];
}

export default function Hero({ id, attractions }: Props) {
  const matched = useMemo(() => attractions.find((a) => a.slug === id), [attractions, id]);

  useEffect(() => {
    console.log("Matched attraction:", matched);
  }, [matched]);

  if (!matched) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-700">Attraction not found</h2>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[30vh] md:h-[60vh] rounded-2xl overflow-hidden">
      <Image src={matched.images?.[0] || "/assets/placeholder.jpg"} alt={matched.name} fill sizes="100vw" priority className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
        <h1 className="text-4xl font-extrabold mb-2 drop-shadow-lg">{matched.name}</h1>
      </div>
    </div>
  );
}
