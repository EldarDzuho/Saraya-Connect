"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Category, Business } from "../../lib/types";
import { isOpenNow } from "../../lib/time";
import Image from "next/image";
import { MapPin } from "lucide-react";

interface Props {
  categories: Category[];
  categoryId: string;
  businesses: Business[];
  premiumBusinesses?: Business[];
}

export default function Hero({ categories, categoryId, businesses, premiumBusinesses }: Props) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  // Simulacija loading state
  useEffect(() => {
    if (categories.length > 0) {
      setTimeout(() => setLoading(false), 700);
    }
  }, [categories]);

  // Rotacija featured biznisa
  useEffect(() => {
    if (businesses.length === 0) return;
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 5000);
    return () => clearInterval(interval);
  }, [businesses]);

  if (loading || !categories || categories.length === 0) {
    return (
      <section className="relative flex justify-center items-center w-full bg-white pt-2 overflow-hidden">
        <div className="relative w-full max-w-7xl h-[25rem] grid md:grid-cols-3 gap-4 animate-pulse">
          <div className="relative md:col-span-2 h-full overflow-hidden rounded-2xl bg-gray-200"></div>
          <div className="absolute md:relative top-0 right-0 w-[15rem] h-[15rem] md:w-full md:h-full md:col-span-1 rounded-lg overflow-hidden bg-gray-200 z-20 shadow-lg"></div>
        </div>
      </section>
    );
  }

  // 🔹 1. Pronađi kategoriju po slug-u
  const currentCategory = categories.find((cat) => cat.slug === categoryId);
  const currentCategoryId = currentCategory?.id;

  // 🔹 2. Filtriraj samo biznise koji su premium za ovu kategoriju (ako su predani),
  //    inače fallback na stari "featuredBusiness" behavior unutar kategorije.
  const featuredOnly = (premiumBusinesses && premiumBusinesses.length > 0)
    ? premiumBusinesses.filter((b) =>
        b.categories && Array.isArray(b.categories) && b.categories.some((cat) => cat.id === currentCategoryId)
      )
    : businesses.filter((b) => {
        const inCategory =
          b.categories &&
          Array.isArray(b.categories) &&
          b.categories.some((cat) => cat.id === currentCategoryId);
        return b.featuredBusiness === true && inCategory;
      });

  // If there are no featured/premium items, don't render the Hero section at all
  if (!featuredOnly || featuredOnly.length === 0) return null;

  // If there's only one featured item, render a simplified single-card hero (no placeholders)
  if (featuredOnly.length === 1) {
    const single = featuredOnly[0];
    const singleImages = (single as any).images || (single as any).media;
    const singleImage = Array.isArray(singleImages) ? singleImages[0] : singleImages;
    const singleWorkingHours = (single as any).workingHours || (single as any).working_hours;

    // Build a small category card to show alongside the single featured item
    const categoryContent = currentCategory
      ? {
          key: `category-${currentCategory.id}`,
          image:
            currentCategory.image ||
            "https://placehold.co/500x500/000/fff?text=Category",
          name: currentCategory.name,
          text: currentCategory.text || "",
        }
      : {
          key: `placeholder-category`,
          image: "https://placehold.co/500x500/000/fff?text=Category",
          name: "Category",
          text: "",
        };

    return (
      <section className="relative mt-15 flex flex-col justify-center items-center w-full bg-white pt-2 overflow-hidden space-y-2">
        <div className="relative w-full max-w-7xl grid grid-cols-2 md:grid-cols-3 gap-4 h-[28vh] md:h-[40vh] rounded-2xl overflow-hidden p-1 bg-white">
          {/* Left — single featured (spans two columns on md) */}
          <div className="relative col-span-1 md:col-span-2 h-full overflow-hidden rounded-2xl">
            <div
              className="absolute inset-0 cursor-pointer"
              onClick={() => {
                const getHref = (item: any) => {
                  if (!item) return "/";

                  // Prefer business-identifying fields first
                  if (
                    item.featuredBusiness !== undefined ||
                    item.workingHours !== undefined ||
                    item.brandName !== undefined ||
                    item.brandId !== undefined
                  ) {
                    return item.slug ? `/${item.slug}` : `/${item.id}`;
                  }

                  // Then detect attractions
                  if (item.place_type === 'attraction' || item.media !== undefined || item.working_hours !== undefined) {
                    return `/attractions/${item.slug || item.id}`;
                  }

                  return item.slug ? `/${item.slug}` : `/${item.id}`;
                };
                router.push(getHref(single));
              }}
            >
              <Image
                src={
                  Array.isArray(singleImage)
                    ? singleImage[0] || "https://placehold.co/1000x500/000/fff?text=Image"
                    : singleImage || "https://placehold.co/1000x500/000/fff?text=Image"
                }
                alt={single.name}
                fill
                className="object-cover w-full h-full rounded-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent p-4 flex flex-col gap-2 text-white rounded-b-2xl">
                <h3 className="text-[2vh] font-semibold">{single.name}</h3>
                <div className="flex items-center gap-2 text-[1.3vh] opacity-90">
                  {single.categories?.map((c: any) => c.name).join(', ')}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[1.3vh] opacity-90">
                    <MapPin className="w-4 h-4" />
                    <span>{single.address}</span>
                  </div>
                  <span className={`text-[1.3vh] font-semibold ${isOpenNow(singleWorkingHours) ? "text-green-400" : "text-red-500"}`}>
                    {isOpenNow(singleWorkingHours) ? "Open Now" : "Closed Now"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right — category card */}
          <div className="relative overflow-hidden shadow-lg col-span-1 h-full rounded-2xl">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url('${categoryContent.image}')` } as React.CSSProperties}
            >
              <div className="bg-black/40 h-full flex flex-col justify-end px-6 md:px-8 text-white pb-6">
                <h1 className="text-2xl md:text-4xl font-bold mb-3 drop-shadow-md">
                  {categoryContent.name}
                </h1>
                <p className="text-sm md:text-lg text-gray-200 italic max-w-2xl">
                  {categoryContent.text}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Podjela featured biznisa na parne i neparne
  const evenFeatured = featuredOnly.filter((_, i) => i % 2 === 0);
  const oddFeatured = featuredOnly.filter((_, i) => i % 2 !== 0);

  const evenIndex = evenFeatured.length > 0 ? index % evenFeatured.length : 0;
  const oddIndex = oddFeatured.length > 0 ? index % oddFeatured.length : 0;

  const featuredEven = evenFeatured[evenIndex];
  const featuredOdd = oddFeatured[oddIndex];

  // Using centralized `isOpenNow` from app/lib/time

  const featuredEvenContent = featuredEven
    ? featuredEven
    : {
        id: "placeholder-even",
        images: "https://placehold.co/1000x500/000/fff?text=Featured+Even",
        name: "Featured Even",
        text: "",
        categories: [],
        address: "",
        workingHours: "",
      };

  const featuredOddContent = featuredOdd
    ? featuredOdd
    : {
        id: "placeholder-odd",
        images: "https://placehold.co/1000x500/000/fff?text=Featured+Odd",
        name: "Featured Odd",
        text: "",
        categories: [],
        address: "",
        workingHours: "",
      };

  // Fiksna kategorija (prvi red, druga kolona)
  const categoryContent = currentCategory
    ? {
        key: `category-${currentCategory.id}`,
        image:
          currentCategory.image ||
          "https://placehold.co/500x500/000/fff?text=Category",
        name: currentCategory.name,
        text: currentCategory.text || "",
      }
    : {
        key: `placeholder-category`,
        image: "https://placehold.co/500x500/000/fff?text=Category",
        name: "Category",
        text: "",
      };

  return (
    <section className="relative mt-15 flex flex-col justify-center items-center w-full bg-white pt-2 overflow-hidden space-y-2">
      {/* PRVI RED — Parni featured (lijevo) + kategorija (desno) */}
      <div className="relative w-full max-w-7xl grid grid-cols-2 md:grid-cols-3 gap-4 h-[28vh] md:h-[40vh] rounded-2xl overflow-hidden p-1 bg-white">
        {/* Lijevo — Parni featured */}
        <div className="relative col-span-1 md:col-span-2 h-full overflow-hidden rounded-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={featuredEvenContent.id}
              initial={{ x: 1000, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -1000, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0 cursor-pointer"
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
                router.push(getHref(featuredEvenContent));
              }}
            >
              <Image
                src={
                  Array.isArray(featuredEvenContent.images)
                    ? featuredEvenContent.images[0] || "https://placehold.co/1000x500/000/fff?text=Image"
                    : featuredEvenContent.images || "https://placehold.co/1000x500/000/fff?text=Image"
                }
                alt={featuredEvenContent.name}
                fill
                className="object-cover w-full h-full rounded-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent p-4 flex flex-col gap-2 text-white rounded-b-2xl">
                <h3 className="text-[2vh] font-semibold">
                  {featuredEvenContent.name}
                </h3>
                <div className="flex items-center gap-2 text-[1.3vh] opacity-90">
                  {featuredEvenContent.categories
                    ?.map((c) => c.name)
                    .join(", ")}
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[1.3vh] opacity-90">
                    <MapPin className="w-4 h-4" />
                    <span>{featuredEvenContent.address}</span>
                  </div>
                  <span
                    className={`text-[1.3vh] font-semibold ${
                      isOpenNow(featuredEvenContent.workingHours)
                        ? "text-green-400"
                        : "text-red-500"
                    }`}
                  >
                    {isOpenNow(featuredEvenContent.workingHours)
                      ? "Open Now"
                      : "Closed Now"}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desno — fiksna kategorija */}
        <div className="relative overflow-hidden shadow-lg col-span-1 h-full rounded-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={categoryContent.key}
              initial={{ x: 1000, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -1000, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('${categoryContent.image}')`,
              } as React.CSSProperties}
            >
              <div className="bg-black/40 h-full flex flex-col justify-end px-6 md:px-8 text-white pb-6">
                <h1 className="text-2xl md:text-4xl font-bold mb-3 drop-shadow-md">
                  {categoryContent.name}
                </h1>
                <p className="text-sm md:text-lg text-gray-200 italic max-w-2xl">
                  {categoryContent.text}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* DRUGI RED — Neparni featured (puna širina) */}
      <div className="relative w-full max-w-7xl  h-[28vh] md:h-[40vh] overflow-hidden rounded-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={featuredOddContent.id}
            initial={{ x: 1000, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -1000, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute inset-0 cursor-pointer"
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
              router.push(getHref(featuredOddContent));
            }}
          >
            <Image
              src={
                Array.isArray(featuredOddContent.images)
                  ? featuredOddContent.images[0] || "https://placehold.co/1000x500/000/fff?text=Image"
                  : featuredOddContent.images || "https://placehold.co/1000x500/000/fff?text=Image"
              }
              alt={featuredOddContent.name}
              fill
              className="object-cover w-full h-full rounded-2xl"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/80 to-transparent p-4 flex flex-col gap-2 text-white rounded-b-2xl">
              <h3 className="text-[2vh] font-semibold">
                {featuredOddContent.name}
              </h3>
              <div className="flex items-center gap-2 text-[1.3vh] opacity-90">
                {featuredOddContent.categories
                  ?.map((c) => c.name)
                  .join(", ")}
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[1.3vh] opacity-90">
                  <MapPin className="w-4 h-4" />
                  <span>{featuredOddContent.address}</span>
                </div>
                <span
                  className={`text-[1.3vh] font-semibold ${
                    isOpenNow(featuredOddContent.workingHours)
                      ? "text-green-400"
                      : "text-red-500"
                  }`}
                >
                  {isOpenNow(featuredOddContent.workingHours)
                    ? "Open Now"
                    : "Closed Now"}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
