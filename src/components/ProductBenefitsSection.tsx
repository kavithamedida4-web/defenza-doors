import Image from "next/image";

interface ProductBenefit {
  title: string;
  description: string;
  image: string;
}

const PRODUCT_BENEFITS: ProductBenefit[] = [
  {
    title: "Galvanised iron frames",
    description:
      "KINZA steel doors are supplied with galvanised iron door frames.",
    image: "/benefits/galvanised-frames.png",
  },
  {
    title: "GL Galvalume steel sheet",
    description:
      "KINZA steel door brochures specify GL Galvalume steel sheet.",
    image: "/benefits/galvalume-sheet.png",
  },
  {
    title: "Multi-lock",
    description:
      "Multi-lock options are available on KINZA steel door models.",
    image: "/benefits/multi-lock.png",
  },
  {
    title: "Smart lock",
    description:
      "Smart lock, including built-in versions with camera, on selected KINZA models.",
    image: "/benefits/smart-lock.png",
  },
  {
    title: "Customisation",
    description: "Customisation is possible on selected KINZA models.",
    image: "/benefits/customisation.png",
  },
  {
    title: "FRP durability",
    description:
      "Strong, low-maintenance FRP doors resistant to moisture and fire.",
    image: "/benefits/frp-durability.png",
  },
];

export function ProductBenefitsSection() {
  return (
    <section
      id="benefits"
      className="border-t border-white/[0.08] bg-[#120d0e] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8373B]">
            PRODUCT BENEFITS
          </p>

          <h2 className="mt-3 font-sans text-[34px] sm:text-[44px] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
            Built to protect and to be admired.
          </h2>
        </div>

        {/* 6-Column Rounded 3D Icon Tiles */}
        <div className="mt-10 sm:mt-12 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 sm:gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {PRODUCT_BENEFITS.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative h-28 w-28 sm:h-32 sm:w-32 lg:h-36 lg:w-36 overflow-hidden rounded-2xl border border-white/15 bg-[#181314] transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-[#C8373B]/60">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={320}
                  height={320}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <h3 className="mt-5 font-serif text-[19px] font-semibold leading-snug text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-[13.5px] leading-[1.65] text-[#D5CFC9]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
