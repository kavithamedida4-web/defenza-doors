import Image from "next/image";
import Link from "next/link";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Product Benefits", href: "#benefits" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
];

const COLLECTIONS = [
  { label: "KINZA Steel Doors", href: "#products" },
  { label: "FUSIM Steel Doors", href: "#products" },
  { label: "KINZA FRP Doors", href: "#products" },
  { label: "Smart Lock Security Doors", href: "#products" },
  { label: "Steel Windows", href: "#products" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0d090a] text-[#B5AFA9]">
      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              href="#home"
              className="inline-flex items-center"
              aria-label="DEFENZA Doors & Windows"
            >
              <Image
                src="/defenza-logo.png"
                alt="DEFENZA Doors & Windows"
                width={327}
                height={93}
                className="h-[42px] w-auto object-contain"
              />
            </Link>

            <p className="max-w-sm text-[13.5px] leading-[1.75] text-[#9A938E]">
              Authorized dealer of KINZA and FUSIM steel doors, moisture-proof
              FRP doors, and steel windows in Gachibowli, Hyderabad. Engineered
              for strength, security, and architectural elegance.
            </p>

            <span className="inline-flex items-center border border-[#C8373B]/40 bg-[#C8373B]/10 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#E65559]">
              Authorized KINZA &amp; FUSIM Dealer
            </span>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-[#9A938E] transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px]">
              {COLLECTIONS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[#9A938E] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Showroom Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
              Gachibowli Showroom
            </h3>

            <address className="not-italic text-[13.5px] leading-[1.75] text-[#9A938E]">
              2nd Floor, 2-64/B/1, P. Janardhan Reddy Nagar, Gachibowli,
              Hyderabad, Telangana – 500032
            </address>

            <div className="space-y-1.5 text-[13.5px]">
              <p className="text-[#9A938E]">
                <span className="text-[#78726D]">Hours: </span>Mon – Sun, 10 AM
                – 8:30 PM
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href="https://wa.me/919010600096?text=Hello%20DEFENZA%20Doors%20%26%20Windows%2C%20I%20would%20like%20to%20enquire%20about%20your%20collections."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center bg-[#16A34A] px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#15803D]"
              >
                WhatsApp
              </a>
              <a
                href="https://maps.app.goo.gl/WZZrL1g6a6F5aFPK6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center border border-white/20 px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white/50"
              >
                Directions
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/[0.06] bg-[#090607]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-2 px-6 py-5 text-center text-[12px] text-[#9A938E] sm:flex-row sm:pr-20 lg:px-10 lg:pr-20">
          <p>&copy; 2026 DEFENZA Doors &amp; Windows. All rights reserved.</p>
          <p>
            Designed &amp; Developed by{" "}
            <span className="font-medium text-[#F59E0B]">Edone Solutions</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
