"use client";

import { Map, Marker, Overlay } from "pigeon-maps";
import { useState, useMemo, useEffect } from "react";
import { Business } from "../lib/types";
import { motion } from "framer-motion";
import { MapPin, X, Clock, Star, Phone, Globe } from "lucide-react";

export default function MapSectionClient({ businesses }: { businesses: Business[] }) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(null);
  const [zoom, setZoom] = useState(13);
  const [center, setCenter] = useState<[number, number]>([43.8563, 18.4131]);

  const uniqueCategories = Array.from(new Set(businesses.map((b) => b.categoryId).filter((cat): cat is string => Boolean(cat))));

  const filteredBusinesses = useMemo(() => {
    return activeCategory
      ? businesses.filter((b) => b.categoryId === activeCategory)
      : businesses;
  }, [activeCategory, businesses]);

  useEffect(() => {
    if (filteredBusinesses.length === 0) {
      setCenter([43.8563, 18.4131]);
      setZoom(13);
      return;
    }

    const lats = filteredBusinesses.filter(b => b.location).map((b) => Number(b.location!.split(",")[0]));
    const lngs = filteredBusinesses.filter(b => b.location).map((b) => Number(b.location!.split(",")[1]));

    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);

    const midLat = (minLat + maxLat) / 2;
    const midLng = (minLng + maxLng) / 2;
    setCenter([midLat, midLng]);

    const latDiff = maxLat - minLat;
    const lngDiff = maxLng - minLng;
    const maxDiff = Math.max(latDiff, lngDiff);

    if (maxDiff < 0.01) setZoom(15);
    else if (maxDiff < 0.05) setZoom(13);
    else if (maxDiff < 0.1) setZoom(12);
    else setZoom(11);
  }, [filteredBusinesses]);

  return (
    <div className="mt-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8"
      >
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-violet-100 text-violet-700 text-sm font-semibold rounded-full mb-4">
          <MapPin className="w-4 h-4" />
          Mapa
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          Istražite na mapi
        </h2>
        <p className="text-gray-600 max-w-xl">
          Pronađite lokacije koje vas zanimaju
        </p>
      </motion.div>

      {/* Category filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        viewport={{ once: true }}
        className="flex flex-wrap gap-2 mb-6"
      >
        <button
          onClick={() => setActiveCategory(null)}
          className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
            !activeCategory
              ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/30"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          Sve
        </button>
        {uniqueCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
              activeCategory === cat
                ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/30"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Map */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="relative w-full h-[60vh] rounded-3xl overflow-hidden shadow-2xl border border-gray-200"
      >
        <Map height={600} center={center} zoom={zoom}>
          {filteredBusinesses.filter(b => b.location).map((b) => {
            const [lat, lng] = b.location!.split(",").map(Number);
            return (
              <Marker
                key={b.id}
                anchor={[lat, lng]}
                onClick={() => setSelectedBusiness(b)}
                color="#8b5cf6"
              />
            );
          })}

          {selectedBusiness && selectedBusiness.location && (
            <Overlay
              anchor={selectedBusiness.location.split(",").map(Number) as [number, number]}
              offset={[140, 100]}
            >
              <div className="bg-white p-4 rounded-2xl shadow-2xl border border-gray-100 text-sm w-[280px] relative">
                <button
                  onClick={() => setSelectedBusiness(null)}
                  className="absolute top-3 right-3 p-1 rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                {selectedBusiness.images && Array.isArray(selectedBusiness.images) && selectedBusiness.images[0] && (
                  <img
                    src={selectedBusiness.images[0]}
                    alt={selectedBusiness.name}
                    className="w-full h-36 object-cover rounded-xl mb-3"
                  />
                )}

                <h3 className="font-bold text-gray-900 text-lg mb-2 pr-6">
                  {selectedBusiness.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">{selectedBusiness.description}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <MapPin className="w-4 h-4 text-violet-500" />
                    <span>{selectedBusiness.address}</span>
                  </div>
                  {selectedBusiness.workingHours && (
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Clock className="w-4 h-4 text-violet-500" />
                      <span>{selectedBusiness.workingHours}</span>
                    </div>
                  )}
                  {selectedBusiness.rating && (
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span>{selectedBusiness.rating}</span>
                    </div>
                  )}
                  {selectedBusiness.phone && (
                    <div className="flex items-center gap-2 text-gray-600 text-sm">
                      <Phone className="w-4 h-4 text-violet-500" />
                      <span>{selectedBusiness.phone}</span>
                    </div>
                  )}
                  {selectedBusiness.website && (
                    <a
                      href={selectedBusiness.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-violet-600 text-sm font-medium hover:text-violet-700 transition-colors"
                    >
                      <Globe className="w-4 h-4" />
                      Posjeti web stranicu
                    </a>
                  )}
                </div>
              </div>
            </Overlay>
          )}
        </Map>
      </motion.div>
    </div>
  );
}
