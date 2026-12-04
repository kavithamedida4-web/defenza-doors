"use client";

import { useState } from "react";
import Image from "next/image";

type GalleryFilter =
  | "ALL"
  | "KINZA STEEL"
  | "FUSIM STEEL"
  | "KINZA FRP"
  | "STEEL WINDOWS"
  | "SHOWROOM";

const FILTER_TABS: GalleryFilter[] = [
  "ALL",
  "KINZA STEEL",
  "FUSIM STEEL",
  "KINZA FRP",
  "STEEL WINDOWS",
  "SHOWROOM",
];

interface GalleryDoor {
  id: string;
  src: string;
  alt: string;
  badge: string;
  category: Exclude<GalleryFilter, "ALL">;
  fit?: "cover" | "contain";
}

const GALLERY_DOORS: GalleryDoor[] = [
  {
    id: "kinza-rich",
    src: "/catalog/kinza-rich.webp",
    alt: "Kinza Rich Steel Door",
    badge: "KINZA RICH",
    category: "KINZA STEEL",
  },
  {
    id: "kinza-shalom",
    src: "/catalog/kinza-shalom.webp",
    alt: "Kinza Shalom Steel Door",
    badge: "KINZA SHALOM",
    category: "KINZA STEEL",
  },
  {
    id: "kinza-wa",
    src: "/catalog/kinza-wa.webp",
    alt: "Kinza Mesh Grille Steel Door",
    badge: "KINZA MESH GRILLE",
    category: "KINZA STEEL",
  },
  {
    id: "stark-srk-001",
    src: "/catalog/stark-srk-001.jpg",
    alt: "SRK 001 Mahogany Mother-and-Son Steel Door with Side Grille",
    badge: "SRK 001 STEEL DOOR",
    category: "KINZA STEEL",
  },
  {
    id: "steel-brown-single",
    src: "/catalog/steel-brown-single.jpg",
    alt: "Glossy Bronze-Brown Geometric Single Steel Door",
    badge: "BRONZE STEEL DOOR",
    category: "KINZA STEEL",
    fit: "contain",
  },
  {
    id: "fusim-opal",
    src: "/catalog/fusim-opal.webp",
    alt: "Fusim Opal Steel Door",
    badge: "FUSIM OPAL",
    category: "FUSIM STEEL",
  },
  {
    id: "fusim-twin",
    src: "/catalog/fusim-twin.jpg",
    alt: "Fusim Twin Wood-Finish Steel Security Door with Stainless Steel Grille",
    badge: "FUSIM TWIN",
    category: "FUSIM STEEL",
  },
  {
    id: "kinza-mapple",
    src: "/catalog/kinza-mapple.jpg",
    alt: "Mapple Slate-Grey Woodgrain Steel Security Door",
    badge: "MAPPLE STEEL DOOR",
    category: "FUSIM STEEL",
  },
  {
    id: "kinza-windoor",
    src: "/catalog/kinza-windoor.webp",
    alt: "Windoor Mahogany Double Steel Door with Top Transom Grille",
    badge: "WINDOOR STEEL DOOR",
    category: "FUSIM STEEL",
  },
  {
    id: "frp-harmony",
    src: "/catalog/frp-harmony.webp",
    alt: "Kinza FRP Harmony Door",
    badge: "FRP HARMONY",
    category: "KINZA FRP",
  },
  {
    id: "frp-galaxy",
    src: "/catalog/frp-galaxy.webp",
    alt: "Kinza FRP Galaxy Door",
    badge: "FRP GALAXY",
    category: "KINZA FRP",
  },
  {
    id: "window-louver-2panel",
    src: "/catalog/window-louver-2panel.jpg",
    alt: "Kinza 2-panel wood-finish steel window with lower ventilation louvers and grilles",
    badge: "LOUVERED WINDOW",
    category: "STEEL WINDOWS",
  },
  {
    id: "window-louver-4panel",
    src: "/catalog/window-louver-4panel.jpg",
    alt: "Kinza 4-panel wood-finish steel casement window with louvers and security mesh",
    badge: "4-PANEL LOUVER WINDOW",
    category: "STEEL WINDOWS",
    fit: "contain",
  },
  {
    id: "window-teak-casement",
    src: "/catalog/window-teak-casement.jpg",
    alt: "Kinza tall teak-finish 2-panel steel casement window with security bars",
    badge: "TEAK CASEMENT WINDOW",
    category: "STEEL WINDOWS",
  },
  {
    id: "showroom-featured-door",
    src: "/products/showroom-featured-door.webp",
    alt: "DEFENZA Gachibowli showroom featured steel entrance door",
    badge: "SHOWROOM DISPLAY",
    category: "SHOWROOM",
  },
  {
    id: "showroom-reception",
    src: "/products/showroom-reception.webp",
    alt: "DEFENZA Doors & Windows Gachibowli showroom reception",
    badge: "SHOWROOM",
    category: "SHOWROOM",
  },
];

export function ProductGallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("ALL");
  const [selectedDoor, setSelectedDoor] = useState<GalleryDoor | null>(null);

  const visibleDoors =
    activeFilter === "ALL"
      ? GALLERY_DOORS
      : GALLERY_DOORS.filter((door) => door.category === activeFilter);

  return (
    <section
      id="gallery"
      className="border-t border-white/[0.08] bg-[#120d0e] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8373B]">
          PRODUCT GALLERY
        </p>

        <h2 className="mt-3 font-sans text-[34px] sm:text-[44px] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
          Browse the doors.
        </h2>

        {/* Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="Filter door gallery"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#C41E2E] text-white"
                    : "border border-white/20 bg-transparent text-[#C8C2BC] hover:border-white/50 hover:text-white"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* 4-Column Door Grid */}
        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-4">
          {visibleDoors.map((door) => (
            <button
              key={door.id}
              type="button"
              onClick={() => setSelectedDoor(door)}
              className="group relative aspect-[3/4] w-full overflow-hidden border border-white/[0.08] bg-[#171314] text-left cursor-pointer"
            >
              <Image
                src={door.src}
                alt={door.alt}
                fill
                sizes="(max-width: 768px) 50vw, 275px"
                loading="lazy"
                className={`${
                  door.fit === "contain"
                    ? "object-contain bg-white p-2"
                    : "object-cover object-center"
                } brightness-105 contrast-105 transition-transform duration-500 group-hover:scale-[1.04]`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedDoor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedDoor(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedDoor.badge}
        >
          <div
            className="relative w-full max-w-[460px] border border-white/15 bg-[#161213] p-4 sm:p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedDoor(null)}
              aria-label="Close preview"
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center bg-black/75 text-white hover:bg-[#C41E2E] cursor-pointer"
            >
              ✕
            </button>
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#120d0e]">
              <Image
                src={selectedDoor.src}
                alt={selectedDoor.alt}
                fill
                sizes="460px"
                className="object-contain brightness-105 contrast-105"
              />
            </div>
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
                {selectedDoor.badge}
              </p>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C8373B]">
                {selectedDoor.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
