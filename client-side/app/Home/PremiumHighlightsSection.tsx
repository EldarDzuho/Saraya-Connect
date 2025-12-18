"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { MapPin } from "lucide-react";

interface PremiumHighlight {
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
  highlights: PremiumHighlight[];
}

export default function PremiumHighlightsSection({ highlights }: Props) {
  const router = useRouter();

  const premiumItems = highlights.slice(0, 4);

  if (premiumItems.length === 0) {
    return null;
  }

  const renderCard = (item: PremiumHighlight, showAddress = true) => (
    <div
      key={item.id}
      onClick={() => router.push(item.place_type === 'attraction' ? `/attractions/${item.slug}` : `/${item.slug}`)}
      className="relative h-full overflow-hidden rounded-2xl cursor-pointer"
    >
      <Image
        src={
          (item.images && Array.isArray(item.images) && item.images[0]) ||
          "https://dummyimage.com/720x540"
        }
        alt={item.name}
        fill
        sizes="(max-width: 768px) 50vw, 33vw"
        className="object-cover w-full h-full rounded-2xl"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent p-4 flex flex-col gap-2 text-white rounded-b-2xl">
        <h3 className="text-[2vh] font-semibold">{item.name}</h3>
        {item.categoryId && (
          <div className="flex items-center gap-2 text-[1.3vh] opacity-90">
            {item.categoryId}
          </div>
        )}
        {showAddress && item.address && (
          <div className="flex items-center gap-2 text-[1.3vh] opacity-90">
            <MapPin className="w-4 h-4" />
            <span>{item.address}</span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <section className="relative bg-gradient-to-br from-gray-950 via-gray-900 to-violet-950 overflow-hidden pt-24 md:pt-28 pb-8 md:pb-12">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-violet-600/40 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-600/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-gradient-radial from-violet-500/20 to-transparent rounded-full" />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMwLTkuOTQtOC4wNi0xOC0xOC0xOFYwYzkuOTQgMCAxOCA4LjA2IDE4IDE4eiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIvPjwvZz48L3N2Zz4=')] opacity-40" />

      {/* Bottom fade to white */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />

      <div className="relative px-4 sm:px-6 lg:px-8">
        {/* MOBILE LAYOUT – two small on the left, big Explore Sarajevo on the right, wide bottom */}
        <div className="space-y-2 md:hidden">
        <div className="relative w-full grid grid-cols-3 grid-rows-3 gap-2 h-[60vh]">
          {/* Top-left: first business */}
          {premiumItems[0] && (
            <div className="col-span-1 row-span-1 col-start-1 row-start-1">
              {renderCard(premiumItems[0], false)}
            </div>
          )}

          {/* Middle-left: second business */}
          {premiumItems[1] && (
            <div className="col-span-1 row-span-1 col-start-1 row-start-2">
              {renderCard(premiumItems[1], false)}
            </div>
          )}

          {/* Right big block: Explore Sarajevo spanning two rows */}
          <div className="relative col-span-2 row-span-2 col-start-2 row-start-1 overflow-hidden shadow-lg rounded-2xl">
            <Image
              src="/assets/ExploreSarajevoBG.png"
              alt="Explore Sarajevo"
              fill
              sizes="(max-width: 768px) 66vw"
              className="object-cover w-full h-full rounded-2xl"
            />
          </div>

          {/* Bottom full-width: third business */}
          {premiumItems[2] && (
            <div className="col-span-3 row-span-1 row-start-3">
              {renderCard(premiumItems[2], false)}
            </div>
          )}
        </div>
      </div>

      {/* DESKTOP / TABLET LAYOUT – original design */}
      <div className="space-y-2 hidden md:block">
        {/* First Row - 3 items: business (large) + business (small) + Explore Sarajevo */}
        <div className="relative w-full grid grid-cols-4 md:grid-cols-6 gap-2 h-[28vh] md:h-[40vh]">
          {/* First business - takes most space on left */}
          {premiumItems[0] && (
            <div className="col-span-2 md:col-span-3">
              {renderCard(premiumItems[0])}
            </div>
          )}

          {/* Second business - smaller, half width of Explore Sarajevo */}
          {premiumItems[1] && (
            <div className="col-span-1 md:col-span-1">
              {renderCard(premiumItems[1])}
            </div>
          )}

          {/* Explore Sarajevo - 2 columns */}
          <div className="relative overflow-hidden shadow-lg col-span-1 md:col-span-2 h-full rounded-2xl">
            <Image
              src="/assets/ExploreSarajevoBG.png"
              alt="Explore Sarajevo"
              fill
              sizes="(max-width: 768px) 25vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Second Row - 2 businesses: 25% left / 75% right */}
        <div className="relative w-full grid grid-cols-4 gap-2 h-[28vh] md:h-[40vh]">
          {/* Third business - 25% */}
          {premiumItems[2] && (
            <div className="col-span-1">
              {renderCard(premiumItems[2])}
            </div>
          )}

          {/* Fourth business - 75% */}
          {premiumItems[3] && (
            <div className="col-span-3">
              {renderCard(premiumItems[3])}
            </div>
          )}
        </div>
      </div>
      </div>
    </section>
  );
}
