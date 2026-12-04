"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface DoorSlide {
  src: string;
  alt: string;
  label: string;
}

const DOOR_SLIDES: DoorSlide[] = [
  {
    src: "/catalog/kinza-sonet.webp",
    alt: "KINZA Sonet luxury charcoal and copper-bronze geometric double steel door",
    label: "KINZA STEEL DOOR",
  },
  {
    src: "/catalog/fusim-zeno.webp",
    alt: "FUSIM Zeno walnut and charcoal double steel entrance door",
    label: "FUSIM STEEL DOOR",
  },
  {
    src: "/catalog/kinza-retro.webp",
    alt: "KINZA Retro golden teak wood-finish steel security door",
    label: "KINZA STEEL DOOR",
  },
  {
    src: "/catalog/kinza-crysta.webp",
    alt: "KINZA Crysta matte charcoal and bronze geometric double steel door",
    label: "KINZA STEEL DOOR",
  },
  {
    src: "/catalog/fusim-helen-gold.webp",
    alt: "FUSIM Helen Gold dark rosewood mother-and-son steel door with side grille",
    label: "FUSIM STEEL DOOR",
  },
  {
    src: "/catalog/kinza-foster.webp",
    alt: "KINZA Foster mahogany wood-grain double steel security door",
    label: "KINZA STEEL DOOR",
  },
  {
    src: "/catalog/fusim-odox.webp",
    alt: "FUSIM Odox rustic pine wood-finish double steel door",
    label: "FUSIM STEEL DOOR",
  },
  {
    src: "/catalog/kinza-royal-ka.webp",
    alt: "KINZA Royal walnut mother-and-son steel entrance door",
    label: "KINZA STEEL DOOR",
  },
];

const WHATSAPP_URL =
  "https://wa.me/919000000000?text=Hello%20DEFENZA%20Doors%20%26%20Windows%2C%20I%20would%20like%20to%20enquire%20about%20your%20collections.";

function WhatsAppOutlineIcon() {
  return (
    <svg
      className="h-4 w-4 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const currentDoor = DOOR_SLIDES[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DOOR_SLIDES.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + DOOR_SLIDES.length) % DOOR_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % DOOR_SLIDES.length);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#120d0e] min-h-[calc(100vh-68px)] flex items-center"
      style={{
        backgroundImage:
          "radial-gradient(circle at 68% 45%, rgba(68, 22, 26, 0.24) 0%, rgba(18, 13, 14, 0.94) 58%, #120d0e 100%)",
      }}
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 py-4 sm:px-6 sm:py-12 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-4 sm:gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Left Content Column */}
          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col items-start">
            <p className="text-[9.5px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#C8373B]">
              HYDERABAD &middot; GACHIBOWLI SHOWROOM
            </p>

            <p className="mt-2 sm:mt-4 font-sans text-[12px] sm:text-[14px] font-semibold uppercase tracking-[0.26em] text-[#EAE4DD]">
              DEFENZA DOORS &amp; WINDOWS
            </p>

            <h1 className="mt-2.5 sm:mt-4 font-sans text-[28px] sm:text-[42px] lg:text-[50px] font-semibold leading-[1.08] tracking-[-0.025em] text-white max-w-[540px]">
              Strength, Security &amp;{" "}
              <span className="text-[#E65559]">Elegance</span> for Every
              Entrance.
            </h1>

            <p className="hidden sm:block mt-5 font-sans text-[15.5px] font-normal leading-[1.7] text-[#B5AFA9] max-w-[470px]">
              Discover premium steel doors and windows from KINZA and FUSIM,
              available at our Gachibowli showroom in Hyderabad.
            </p>

            <div className="mt-3.5 sm:mt-9 grid w-full grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="#products"
                className="inline-flex items-center justify-center bg-[#C41E2E] px-3 py-2.5 sm:px-7 sm:py-4 text-center text-[9.5px] sm:text-[10.5px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-white transition-colors hover:bg-[#A91826]"
              >
                EXPLORE COLLECTIONS
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 border border-white/25 bg-transparent px-3 py-2.5 sm:px-6 sm:py-4 text-center text-[9.5px] sm:text-[10.5px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.18em] text-white transition-colors hover:border-white/55 hover:bg-white/[0.04]"
              >
                <WhatsAppOutlineIcon />
                WHATSAPP US
              </a>
            </div>

            <a
              href="#virtual-tour"
              className="mt-3 sm:mt-5 inline-flex items-center gap-2 text-[10px] sm:text-[12px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#E65559] transition-colors hover:text-white"
            >
              <span className="flex h-5 w-5 sm:h-6 sm:w-6 shrink-0 items-center justify-center rounded-full border border-[#C8373B]/60 bg-[#C8373B]/15 text-[8px] sm:text-[9px]">
                ▶
              </span>
              Take a 360° Virtual Tour
            </a>
          </div>

          {/* Right Door Showcase Column (shows first on mobile) */}
          <div
            className="order-1 lg:order-2 lg:col-span-6 flex flex-col items-center"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative flex w-full max-w-[245px] sm:max-w-[320px] lg:max-w-[370px] items-center justify-center">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#140f10]">
                {DOOR_SLIDES.map((slide, idx) => (
                  <Image
                    key={slide.src}
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 640px) 245px, (max-width: 1024px) 320px, 370px"
                    className={`object-cover object-center transition-opacity duration-500 ${
                      idx === activeIndex ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-2.5 sm:mt-6 flex items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous door"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/85 transition-colors hover:border-white/60 hover:text-white cursor-pointer"
              >
                <svg
                  className="h-3 w-3 -ml-0.5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M16 5l-9 7 9 7V5z" />
                </svg>
              </button>

              <span className="min-w-[175px] text-center text-[11px] font-medium uppercase tracking-[0.2em] text-[#B8B2AC]">
                {currentDoor.label}&nbsp;&nbsp;{activeIndex + 1} /{" "}
                {DOOR_SLIDES.length}
              </span>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next door"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/85 transition-colors hover:border-white/60 hover:text-white cursor-pointer"
              >
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
