import Image from "next/image";

const WHATSAPP_BASE = "https://wa.me/919000000000?text=";

interface ProductCollection {
  title: string;
  cta: string;
  image?: string;
  alt?: string;
  placeholder?: string;
  href: string;
}

const COLLECTIONS: ProductCollection[] = [
  {
    title: "KINZA Steel Doors",
    cta: "VIEW DESIGNS",
    image: "/doors/kinza-hero-door.png",
    alt: "KINZA Steel Doors luxury geometric double steel door",
    href: `${WHATSAPP_BASE}${encodeURIComponent(
      "Hello DEFENZA, I would like to view KINZA Steel Doors designs."
    )}`,
  },
  {
    title: "FUSIM Steel Doors",
    cta: "VIEW DESIGNS",
    image: "/products/fusim-steel-door.png",
    alt: "FUSIM Steel Doors fluted charcoal double steel door",
    href: `${WHATSAPP_BASE}${encodeURIComponent(
      "Hello DEFENZA, I would like to view FUSIM Steel Doors designs."
    )}`,
  },
  {
    title: "KINZA FRP Doors",
    cta: "VIEW DESIGNS",
    image: "/products/kinza-frp-door.png",
    alt: "KINZA FRP Doors teak wood geometric panel door",
    href: `${WHATSAPP_BASE}${encodeURIComponent(
      "Hello DEFENZA, I would like to view KINZA FRP Doors designs."
    )}`,
  },
  {
    title: "Steel Windows",
    cta: "ASK OUR TEAM",
    image: "/products/steel-windows.png",
    alt: "DEFENZA matte charcoal-black architectural steel casement window",
    href: `${WHATSAPP_BASE}${encodeURIComponent(
      "Hello DEFENZA, I would like to enquire about Steel Windows."
    )}`,
  },
];

export function ProductsSection() {
  return (
    <section
      id="products"
      className="border-t border-white/[0.08] bg-[#120d0e] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8373B]">
          OUR PRODUCTS
        </p>

        <h2 className="mt-3 font-serif text-[34px] sm:text-[44px] font-semibold leading-[1.15] text-white">
          Four collections, one showroom.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COLLECTIONS.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-[4/5] w-full overflow-hidden border border-white/[0.08] bg-[#171314] block"
            >
              {item.image ? (
                <>
                  <Image
                    src={item.image}
                    alt={item.alt ?? item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
                  />
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                  <p className="text-[12.5px] text-[#8E8883]">
                    {item.placeholder}
                  </p>
                </div>
              )}

              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="font-serif text-[21px] font-semibold leading-tight text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8373B] transition-colors group-hover:text-[#e34b4f]">
                  {item.cta}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
