"use client";

import { useState } from "react";
import Image from "next/image";
import { trackWhatsAppClick } from "@/lib/gtm";

type CategoryFilter =
  | "ALL MODELS"
  | "WOOD-FINISH MAIN DOORS"
  | "SMART LOCK & SAFETY DOORS"
  | "MOISTURE-PROOF FRP DOORS";

const FILTER_TABS: CategoryFilter[] = [
  "ALL MODELS",
  "WOOD-FINISH MAIN DOORS",
  "SMART LOCK & SAFETY DOORS",
  "MOISTURE-PROOF FRP DOORS",
];

interface DoorModel {
  brand: "Kinza" | "Fusim";
  brandUrl: string;
  name: string;
  fullName: string;
  specs: string;
  material: string;
  category: Exclude<CategoryFilter, "ALL MODELS">;
  image: string;
  waText: string;
}

const DOOR_MODELS: DoorModel[] = [
  {
    brand: "Kinza",
    brandUrl: "https://kinzasteeldoor.com/products/",
    name: "Royal DCW-180",
    fullName: "Kinza Royal DCW-180",
    specs: "Double door entrance, toughened glass side panels, multi-point lock.",
    material: "GL Steel + Teak Wood Finish",
    category: "WOOD-FINISH MAIN DOORS",
    image: "/catalog/kinza-royal-dcw.webp",
    waText: "Hi Defenza, I want price & details for Kinza Royal DCW-180",
  },
  {
    brand: "Kinza",
    brandUrl: "https://kinzasteeldoor.com/products/",
    name: "Tectano-120",
    fullName: "Kinza Tectano-120",
    specs: "Heavy-duty entrance door, anti-burglary frame, embedded viewer.",
    material: "Galvalume Steel + Antique Brass",
    category: "SMART LOCK & SAFETY DOORS",
    image: "/catalog/kinza-tectano.webp",
    waText: "Hi Defenza, I want price & details for Kinza Tectano-120",
  },
  {
    brand: "Kinza",
    brandUrl: "https://kinzasteeldoor.com/products/",
    name: "Canva Series",
    fullName: "Kinza Canva Series",
    specs: "Minimalist modern design, soundproof PUF infill, concealed hinges.",
    material: "UV Powder Coated Wood Grain",
    category: "WOOD-FINISH MAIN DOORS",
    image: "/catalog/kinza-canva.webp",
    waText: "Hi Defenza, I want price & details for Kinza Canva Series",
  },
  {
    brand: "Kinza",
    brandUrl: "https://kinzasteeldoor.com/products/",
    name: "Emperor Series",
    fullName: "Kinza Emperor Series",
    specs: "Built-in smart HD camera lock, fingerprint biometric access, pin pad.",
    material: "Reinforced GI Frame + GL Sheet",
    category: "SMART LOCK & SAFETY DOORS",
    image: "/catalog/kinza-emperor.webp",
    waText: "Hi Defenza, I want price & details for Kinza Emperor Series",
  },
  {
    brand: "Fusim",
    brandUrl: "https://www.fusimsteeldoor.com/",
    name: "Vigneswara Series",
    fullName: "Fusim Vigneswara Series",
    specs: "Copper finish & sculpted traditional overlay, high security.",
    material: "Copper Finish + Steel Core",
    category: "WOOD-FINISH MAIN DOORS",
    image: "/catalog/fusim-vigneswara.webp",
    waText: "Hi Defenza, I want price & details for Fusim Vigneswara Series",
  },
  {
    brand: "Fusim",
    brandUrl: "https://www.fusimsteeldoor.com/",
    name: "Atlas Mother-Son",
    fullName: "Fusim Atlas Mother-Son",
    specs: "Asymmetric double-leaf main entrance door, multi-point deadlock.",
    material: "High-Grade Galvalume Finish",
    category: "WOOD-FINISH MAIN DOORS",
    image: "/catalog/fusim-atlas.webp",
    waText: "Hi Defenza, I want price & details for Fusim Atlas Mother-Son",
  },
  {
    brand: "Fusim",
    brandUrl: "https://www.fusimsteeldoor.com/",
    name: "Elite Series",
    fullName: "Fusim Elite Steel Door",
    specs: "Heavy-duty entrance door with reinforced multi-point locking.",
    material: "Dual Steel Layer + Powder Coat",
    category: "SMART LOCK & SAFETY DOORS",
    image: "/catalog/fusim-elite.webp",
    waText: "Hi Defenza, I want price & details for Fusim Elite Steel Door",
  },
  {
    brand: "Kinza",
    brandUrl: "https://kinzasteeldoor.com/products/",
    name: "Ocean Drive FRP",
    fullName: "Kinza Ocean Drive FRP",
    specs: "100% waterproof, termite-proof bathroom, balcony & utility doors.",
    material: "High-Density FRP + Moisture Proof",
    category: "MOISTURE-PROOF FRP DOORS",
    image: "/catalog/frp-ocean-drive.webp",
    waText: "Hi Defenza, I want price & details for Kinza Ocean Drive FRP Door",
  },
];

export function FilterableShowcase({ showMatrix = false }: { showMatrix?: boolean }) {
  const [activeTab, setActiveTab] = useState<CategoryFilter>("ALL MODELS");

  const filteredModels =
    activeTab === "ALL MODELS"
      ? DOOR_MODELS
      : DOOR_MODELS.filter((m) => m.category === activeTab);

  return (
    <section
      id="products"
      className="border-t border-white/[0.08] bg-[#120d0e] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8373B]">
          FILTERABLE DOOR CATALOG
        </p>
        <h2 className="mt-3 font-sans text-[32px] sm:text-[44px] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
          Explore 30+ Luxury, Security &amp; Smart-Lock Steel Doors
        </h2>

        {/* Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Door category filters"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`min-h-[48px] px-4 sm:px-5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#C41E2E] text-white"
                    : "border border-white/20 bg-[#181314] text-[#C8C2BC] hover:border-white/50 hover:text-white"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Visual Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredModels.map((model) => {
            const waUrl = `https://wa.me/919010600096?text=${encodeURIComponent(
              model.waText
            )}`;
            return (
              <div
                key={model.fullName}
                className="group flex flex-col border border-white/10 bg-[#181314] transition-colors hover:border-[#C8373B]/60"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#120d0e]">
                  <Image
                    src={model.image}
                    alt={model.fullName}
                    width={600}
                    height={800}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <h3 className="font-serif text-[20px] font-semibold text-white">
                    {model.fullName}
                  </h3>
                  <div className="mt-4">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick("product_card", waUrl)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center bg-[#C41E2E] px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#A91826]"
                    >
                      Book Now
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Door Catalog Matrix Table */}
        {showMatrix && (
          <div className="mt-12 overflow-x-auto border border-white/10 bg-[#181314]">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/15 bg-[#1e1718]">
                  <th className="px-5 py-4 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#B5AFA9]">
                    Product Line
                  </th>
                  <th className="px-5 py-4 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#B5AFA9]">
                    Specifications &amp; Features
                  </th>
                  <th className="px-5 py-4 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#B5AFA9]">
                    Primary Material &amp; Finish
                  </th>
                  <th className="px-5 py-4 text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#B5AFA9]">
                    Pre-Filled WhatsApp Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-[14.5px]">
                {DOOR_MODELS.slice(0, 7).map((model) => {
                  const waUrl = `https://wa.me/919010600096?text=${encodeURIComponent(
                    model.waText
                  )}`;
                  return (
                    <tr key={`row-${model.fullName}`} className="hover:bg-white/[0.02]">
                      <td className="px-5 py-4 font-semibold text-white whitespace-nowrap">
                        <a
                          href={model.brandUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#E65559] underline underline-offset-2 hover:text-white"
                        >
                          {model.brand}
                        </a>{" "}
                        {model.name}
                      </td>
                      <td className="px-5 py-4 text-[#C8C2BC]">{model.specs}</td>
                      <td className="px-5 py-4 text-[#9A938E] whitespace-nowrap">
                        {model.material}
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackWhatsAppClick("product_card", waUrl)}
                          className="inline-flex min-h-[48px] items-center justify-center bg-[#16A34A] px-4 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#15803D]"
                        >
                          Inquire for {model.name}
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
