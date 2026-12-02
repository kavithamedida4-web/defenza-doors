"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  { label: "HOME", href: "#home", active: true },
  { label: "PRODUCTS", href: "#products", active: false },
  { label: "ABOUT", href: "#about", active: false },
  { label: "FAQ", href: "#faq", active: false },
  { label: "CONTACT", href: "#contact", active: false },
];

function DefenzaLogo() {
  return (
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
        priority
        className="h-[42px] w-auto object-contain"
      />
    </Link>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#1a1a1c]/95 backdrop-blur-sm border-b border-white/[0.08]">
      <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between px-6 lg:px-10">
        <DefenzaLogo />

        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`relative py-2 text-[11px] font-medium tracking-[0.18em] transition-colors ${
                item.active
                  ? "text-white"
                  : "text-[#C5BFB9] hover:text-white"
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute inset-x-0 bottom-0.5 h-[1px] bg-[#D41C2B]/85" />
              )}
            </Link>
          ))}
          <Link
            href="#virtual-tour"
            className="inline-flex items-center gap-1.5 border border-[#C8373B]/55 bg-[#C8373B]/12 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-[#C8373B] hover:bg-[#C8373B]/25"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#E65559]" aria-hidden="true" />
            360° Tour
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center p-2 text-[#B5AFA9] hover:text-white"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          >
            {mobileOpen ? (
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <nav
          className="md:hidden border-t border-white/10 bg-[#151416] px-6 py-4 flex flex-col gap-3"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`py-1.5 text-[11px] font-medium tracking-[0.2em] ${
                item.active ? "text-white" : "text-[#B5AFA9]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
