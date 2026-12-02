"use client";

import { useState } from "react";
import Image from "next/image";

type GalleryFilter =
  | "ALL"
  | "KINZA STEEL"
  | "FUSIM STEEL"
  | "STEEL WINDOWS"
  | "SHOWROOM";

const FILTER_TABS: GalleryFilter[] = [
  "ALL",
  "KINZA STEEL",
  "FUSIM STEEL",
  "STEEL WINDOWS",
  "SHOWROOM",
];

interface GalleryDoor {
  id: string;
  src: string;
  alt: string;
  badge: string;
  category: Exclude<GalleryFilter, "ALL">;
}

const GALLERY_DOORS: GalleryDoor[] = [
  {
    id: "kinza-gold",
    src: "/products/gallery-kinza-gold.png",
    alt: "KINZA Steel Door matte black and champagne-gold geometric double door",
    badge: "KINZA STEEL DOOR",
    category: "KINZA STEEL",
  },
  {
    id: "kinza-copper",
    src: "/products/gallery-kinza-copper.png",
    alt: "KINZA Steel Door antique copper and dark bronze mandala double door",
    badge: "KINZA STEEL DOOR",
    category: "KINZA STEEL",
  },
  {
    id: "kinza-walnut-smart",
    src: "/products/gallery-kinza-walnut-smart.png",
    alt: "KINZA Steel Door matte black with warm walnut center and digital smart handle",
    badge: "KINZA STEEL DOOR",
    category: "KINZA STEEL",
  },
  {
    id: "kinza-slate",
    src: "/products/gallery-kinza-slate.png",
    alt: "KINZA Steel Door slate-grey with vertical frosted glass vision strip",
    badge: "KINZA STEEL DOOR",
    category: "KINZA STEEL",
  },
  {
    id: "fusim-mahogany",
    src: "/products/gallery-fusim-mahogany.png",
    alt: "FUSIM Steel Door mahogany-teak wood-finish double entrance door",
    badge: "FUSIM STEEL DOOR",
    category: "FUSIM STEEL",
  },
  {
    id: "fusim-mother-son",
    src: "/products/fusim-gallery-door.png",
    alt: "FUSIM Steel Door espresso-bronze horizontal-slatted Mother-Son door",
    badge: "FUSIM STEEL DOOR",
    category: "FUSIM STEEL",
  },
  {
    id: "fusim-silver",
    src: "/products/gallery-fusim-silver.png",
    alt: "FUSIM Steel Door brushed champagne-silver and charcoal horizontal-grooved door",
    badge: "FUSIM STEEL DOOR",
    category: "FUSIM STEEL",
  },
  {
    id: "fusim-teak-grille",
    src: "/products/gallery-fusim-teak-grille.png",
    alt: "FUSIM Steel Door golden-teak wood-grain with matte-black geometric grille sidelight",
    badge: "FUSIM STEEL DOOR",
    category: "FUSIM STEEL",
  },
  {
    id: "steel-windows-gallery",
    src: "/products/steel-windows.png",
    alt: "DEFENZA architectural matte charcoal steel casement window",
    badge: "STEEL WINDOWS",
    category: "STEEL WINDOWS",
  },
  {
    id: "window-arched",
    src: "/products/gallery-window-arched.png",
    alt: "DEFENZA arched-top matte black architectural steel window",
    badge: "STEEL WINDOWS",
    category: "STEEL WINDOWS",
  },
  {
    id: "window-sliding",
    src: "/products/gallery-window-sliding.png",
    alt: "DEFENZA bronze-black slimline sliding steel window",
    badge: "STEEL WINDOWS",
    category: "STEEL WINDOWS",
  },
  {
    id: "window-security",
    src: "/products/gallery-window-security.png",
    alt: "DEFENZA dark charcoal steel casement window with horizontal security bars",
    badge: "STEEL WINDOWS",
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
    id: "showroom-corridor",
    src: "/products/showroom-corridor.webp",
    alt: "DEFENZA Gachibowli showroom door display corridor",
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
                className="object-cover object-center brightness-110 contrast-105 saturate-110 transition-transform duration-500 group-hover:scale-[1.04]"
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
                className="object-contain brightness-110 contrast-105 saturate-110"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
