"use client";

import Image from "next/image";
import { Business } from "../lib/types";
import { MapPin, Clock, Globe, Phone, Star } from "lucide-react";
import { isOpenNow, formatWorkingHours } from "../lib/time";
import { useState, useEffect } from "react";

interface Props {
  id: string;               // slug iz URL-a
  businesses: Business[];   // lista svih biznisa
}

export default function BusinessDetails({ id, businesses }: Props) {
  // Pronađi biznis po slug-u
  const business = businesses.find((b) => b.slug === id);

  if (!business) {
    return (
      <div className="text-center py-10 text-gray-600">
        Poslovnica nije pronađena.
      </div>
    );
  }

  return (
    <div className="mt-4 text-black md:text-start text-center max-w-7xl mx-auto px-4 md:px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-10">

      {/* MAIN CONTENT */}
      <div className="md:col-span-2 space-y-10">

        {/* ABOUT */}
        <section>
          <div className="md:flex items-center justify-between px-0 mb-3 flex">
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-black to-gray-700" />
              <h2 className="text-2xl text-black font-extrabold bg-gradient-to-r from-black via-gray-800 to-gray-600 bg-clip-text text-transparent leading-tight">
                Opis
              </h2>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed">
            {business.description || "Opis nije dostupan."}
          </p>
        </section>

        {/* CATEGORIES */}
        <section>
          <div className="md:flex items-center justify-between px-0 mb-3 flex">
            <div className="flex items-center gap-4">
              <div className="w-1.5 h-8 rounded-full bg-gradient-to-b from-black to-gray-700" />
              <h2 className="text-2xl text-black font-extrabold bg-gradient-to-r from-black via-gray-800 to-gray-600 bg-clip-text text-transparent leading-tight">
                Kategorije i tipovi
              </h2>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {business.categories?.map((cat, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-gray-200 text-gray-700 rounded-full text-sm"
              >
                {typeof cat === "string" ? cat : cat?.name || "Kategorija"}
              </span>
            ))}

            {business.types?.map((type, i) => (
              <span
                key={i}
                className="px-2 py-0.5 bg-gray-200 text-gray-700 rounded-full text-sm"
              >
                {typeof type === "string" ? type : type?.name || "Tip"}
              </span>
            ))}
          </div>
        </section>

        {/* MORE IMAGES */}
        {business.images && business.images.length > 1 && (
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
              {business.images.slice(1).map((img, i) => (
                <div key={i} className="relative h-40 rounded-xl overflow-hidden">
                  <Image
                    src={img}
                    alt={`${business.name}-image-${i}`}
                    fill
                    sizes="(max-width: 768px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* SIDEBAR */}
      <aside className="space-y-6">

        {/* QUICK INFO CARD */}
        <div className="p-6 bg-gray-100 rounded-2xl shadow-sm space-y-3">
          <h3 className="text-xl text-black font-semibold">Brze informacije</h3>

          {business.address && (
            <p className="flex items-center gap-2 text-gray-700">
              <MapPin className="w-5 h-5 text-gray-500" />
              {business.address}
            </p>
          )}

          {business.phone && (
            <a
              href={`tel:${business.phone}`}
              className="flex items-center gap-2 text-blue-600 hover:underline"
            >
              <Phone className="w-5 h-5" />
              {business.phone}
            </a>
          )}

          {business.website && (
            <a
              href={business.website}
              target="_blank"
              className="flex items-center gap-2 text-blue-600 hover:underline"
            >
              <Globe className="w-5 h-5" />
              {business.website}
            </a>
          )}

          {business.location && (
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                business.location
              )}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:underline"
            >
              <MapPin className="w-5 h-5" />
              Otvori u Google Mapama
            </a>
          )}

          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 text-gray-700">
              <Clock className="w-5 h-5 text-gray-500" />
              <div className="text-sm whitespace-pre-wrap">
                {formatWorkingHours(business.working_hours || business.workingHours)}
              </div>
            </div>

            <div className="text-gray-700">
              Status: {" "}
              {(() => {
                const wh = business.working_hours || business.workingHours;
                const [open, setOpen] = useState<boolean | null>(null);

                useEffect(() => {
                  if (!wh) {
                    setOpen(false);
                    return;
                  }
                  const compute = () => setOpen(isOpenNow(wh));
                  compute();
                  const t = setInterval(compute, 60000);
                  return () => clearInterval(t);
                }, [wh]);

                if (open === null) {
                  return <span className="text-gray-600">Provjeravam...</span>;
                }

                return (
                  <span className={open ? "text-green-500" : "text-red-500"}>
                    {open ? "Otvoreno" : "Zatvoreno"}
                  </span>
                );
              })()}
            </div>
          </div>
        </div>

        {/* Rating removed by request */}

        {/* BRAND */}
        {business.brandName && (
          <div className="p-6 text-black bg-gray-100 rounded-2xl shadow-sm">
            <h3 className="text-xl font-semibold mb-1">Brend</h3>
            <p className="text-gray-700">{business.brandName}</p>
          </div>
        )}

      </aside>
    </div>
  );
}
