import Image from "next/image";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-white/[0.08] bg-[#140f10] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-14">
          {/* Left Overlapping 2-Image Composition */}
          <div className="lg:col-span-6">
            <div className="relative pb-12 pr-6 sm:pb-14 sm:pr-10">
              {/* Main Architectural Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#1a1516]">
                <Image
                  src="/products/showroom-corridor.webp"
                  alt="DEFENZA Gachibowli showroom display corridor of Kinza and Fusim steel doors"
                  fill
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover object-center brightness-105"
                />
              </div>

              {/* Overlapping Inset Image */}
              <div className="absolute bottom-0 right-0 w-[165px] sm:w-[205px] aspect-square overflow-hidden rounded-xl border-[5px] border-[#140f10] bg-[#1e1a1b] ring-1 ring-white/20">
                <Image
                  src="/catalog/window-teak-grille.jpg"
                  alt="Teak-finish steel security window with horizontal grille bars at DEFENZA Gachibowli Showroom"
                  fill
                  sizes="205px"
                  className="object-cover object-center brightness-110 contrast-105"
                />
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8373B]">
              ABOUT DEFENZA
            </p>

            <h2 className="mt-4 font-sans text-[32px] sm:text-[42px] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
              Doors and windows chosen for the way your home is entered.
            </h2>

            <p className="mt-5 text-[15px] leading-[1.7] text-[#EAE4DD]">
              DEFENZA DOORS &amp; WINDOWS is an authorized dealer of KINZA and
              FUSIM steel doors, FRP doors, and steel windows at our Gachibowli
              showroom in Hyderabad.
            </p>

            <p className="hidden sm:block mt-3.5 text-[15px] leading-[1.7] text-[#D5CFC9]">
              Built with GL Galvalume steel, GI frames, and PUF acoustic cores—
              backed by a 5-year warranty and free site measurement.
            </p>

            {/* Showroom / Location Callout Row */}
            <div className="mt-7 flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[#C8373B]/50 bg-[#C8373B]/15 text-[#E65559]">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div>
                <p className="text-[12px] text-[#9A938E]">
                  Have any question? Visit our showroom
                </p>
                <p className="text-[14px] font-semibold text-white">
                  Hyderabad &middot; Gachibowli Showroom
                </p>
              </div>
            </div>

            <div className="mt-7">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[#C41E2E] px-7 py-3.5 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#A91826]"
              >
                GET IN CONTACT
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
