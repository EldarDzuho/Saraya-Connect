"use client";

import Image from "next/image";
import { AttractiveLocation } from "../../lib/types";
import { MapPin } from "lucide-react";

interface Props {
  id: string; // slug
  attractions: AttractiveLocation[];
}

export default function AttractionDetails({ id, attractions }: Props) {
  const attraction = attractions.find((a) => a.slug === id);

  if (!attraction) {
    return (
      <div className="text-center py-10 text-gray-600">Atrakcija nije pronađena.</div>
    );
  }

  const mapUrl = attraction.location
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        attraction.location
      )}`
    : null;

  return (
    <div className="mt-4 text-black md:text-start text-center max-w-7xl mx-auto px-4 md:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-10">
      <div className="md:col-span-2 space-y-10">
        <section>
          <div className="md:flex items-center justify-between px-0 mb-3 flex">
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-black to-gray-700" />
              <h2 className="text-2xl text-black font-extrabold bg-gradient-to-r from-black via-gray-800 to-gray-600 bg-clip-text text-transparent leading-tight">
                Opis
              </h2>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed">{attraction.description || "Opis nije dostupan."}</p>
        </section>
        <div className="mt-4">
          {attraction.categories && attraction.categories.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {attraction.categories.map((c: any) => (
                <span key={c.id} className="px-2 py-1 bg-gray-100 rounded text-sm text-gray-700">{c.name}</span>
              ))}
            </div>
          )}

          {attraction.types && attraction.types.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {attraction.types.map((t: any) => (
                <span key={t.id} className="px-2 py-1 bg-gray-100 rounded text-sm text-gray-700">{t.name}</span>
              ))}
            </div>
          )}
        </div>

        {attraction.images && attraction.images.length > 1 && (
          <section>
            <div className="md:flex items-center justify-between px-0 mb-3 flex">
              <div className="flex items-center gap-4">
                <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-black to-gray-700" />
                <h2 className="text-2xl text-black font-extrabold bg-gradient-to-r from-black via-gray-800 to-gray-600 bg-clip-text text-transparent leading-tight">
                  Više slika
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {attraction.images.slice(1).map((img, i) => (
                <div key={i} className="relative h-40 rounded-xl overflow-hidden">
                  <Image src={img} alt={`${attraction.name}-image-${i}`} fill sizes="(max-width: 768px) 50vw, 33vw" className="object-cover" />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <aside className="space-y-6">
        <div className="p-6 bg-gray-100 rounded-2xl shadow-sm space-y-3">
          <h3 className="text-xl text-black font-semibold">Brze informacije</h3>
          {attraction.location && mapUrl && (
            <p className="flex items-center gap-2 text-gray-700">
              <MapPin className="w-5 h-5 text-gray-500" />
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-600 hover:underline"
              >
                {attraction.address || attraction.location}
              </a>
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}
