"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { AttractiveLocation } from "../../lib/types";

interface Props {
  id: string;
  attractions: AttractiveLocation[];
}

export default function SimilarAttractions({ id, attractions }: Props) {
  const current = attractions.find((a) => a.slug === id);
  if (!current) return null;

  const similar = attractions.filter((a) => a.slug !== id && a.categoryId === current.categoryId);
  if (similar.length === 0) return null;

  const [index, setIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % similar.length), 5000);
    return () => clearInterval(t);
  }, [similar.length]);

  return (
    <section className="relative w-full max-w-7xl mx-auto px-4 py-8">
      <div className="md:flex items-center justify-between px-5 mb-4 flex">
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-black to-gray-700" />
          <h2 className="text-2xl text-black font-extrabold bg-gradient-to-r from-black via-gray-800 to-gray-600 bg-clip-text text-transparent leading-tight">
            Slične Lokacije
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {similar.map((a, i) => (
          <Link key={a.id} href={`/attractions/${a.slug}`} className="block">
            <div className="relative h-[25vh] rounded-2xl overflow-hidden">
              <Image src={a.images?.[0] || "https://dummyimage.com/720x540"} alt={a.name} fill className="object-cover" />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
                <h3 className="font-semibold">{a.name}</h3>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
