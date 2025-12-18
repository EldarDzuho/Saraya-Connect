"use client";

import { Map, Marker } from "pigeon-maps";
import { AttractiveLocation } from "../../lib/types";

interface Props {
  id: string;
  attractions: AttractiveLocation[];
}

export default function AttractionMap({ id, attractions }: Props) {
  const attraction = attractions.find((a) => a.slug === id);

  if (!attraction || !attraction.location) {
    return (
      <div className="text-center py-10 text-gray-600">Location not available.</div>
    );
  }

  const [latStr, lngStr] = attraction.location.split(",");
  const lat = parseFloat(latStr);
  const lng = parseFloat(lngStr);

  const markerColor = "#8b5cf6";

  return (
    <div className="w-full h-[40vh] rounded-2xl overflow-hidden">
      <Map height={400} defaultCenter={[lat, lng]} defaultZoom={15} width={undefined}>
        <Marker width={50} anchor={[lat, lng]} color={markerColor} />
      </Map>
    </div>
  );
}
