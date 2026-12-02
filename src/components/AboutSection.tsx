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
                  src="/about/door-showcase-main.png"
                  alt="DEFENZA showroom display of matte black-bronze and walnut steel security doors"
                  fill
                  sizes="(max-width: 1024px) 100vw, 540px"
                  className="object-cover object-center brightness-105"
                />
              </div>

              {/* Overlapping Inset Image */}
              <div className="absolute bottom-0 right-0 w-[165px] sm:w-[205px] aspect-square overflow-hidden rounded-xl border-[5px] border-[#140f10] bg-[#1e1a1b] ring-1 ring-white/20">
                <Image
                  src="/about/steel-window-inset.png"
                  alt="Matte charcoal steel casement window at DEFENZA Gachibowli Showroom"
                  fill
                  sizes="205px"
                  className="object-cover object-center brightness-125 contrast-110"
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

            {/* Showroom / Callout Row */}
            <div className="mt-7 flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#25D366] text-white shadow-sm">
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
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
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
