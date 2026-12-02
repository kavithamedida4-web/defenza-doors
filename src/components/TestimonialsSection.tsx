"use client";

import { useState } from "react";

interface Testimonial {
  quote: string;
  author: string;
  timeAgo: string;
  avatarBg: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Visited the Gachibowli showroom to compare Kinza and Fusim steel doors side-by-side. The teak wood-grain finish looks indistinguishable from real timber, and the multi-point lock feels rock solid.",
    author: "Anand Rao",
    timeAgo: "2 months ago",
    avatarBg: "#5C6BC0",
  },
  {
    quote:
      "Replaced our swollen monsoon-damaged teak main door in Tellapur with a Fusim Mother-Son steel door. Their team took laser measurements and completed installation in under four hours.",
    author: "K. Srinivas",
    timeAgo: "3 months ago",
    avatarBg: "#6D4C41",
  },
  {
    quote:
      "Zero termite tension and zero polishing maintenance. The built-in smart camera lock on our Kinza Defender door works seamlessly for our family's daily security.",
    author: "Vikram K.",
    timeAgo: "4 months ago",
    avatarBg: "#C8373B",
  },
  {
    quote:
      "The obsidian bronze finish matched our villa's contemporary elevation perfectly. Transparent pricing and very courteous showroom staff at PJR Nagar.",
    author: "Rajesh V.",
    timeAgo: "5 months ago",
    avatarBg: "#2E7D32",
  },
  {
    quote:
      "We ordered both main steel entrance doors and Kinza moisture-proof FRP doors for our balconies and bathrooms. Everything arrived on schedule with a 5-year brand warranty.",
    author: "S. Reddy",
    timeAgo: "6 months ago",
    avatarBg: "#00838F",
  },
  {
    quote:
      "Having both Kinza and Fusim collections under one roof saved us days of driving across the city. Highly recommend Defenza for anyone building a home in West Hyderabad.",
    author: "Deepak M.",
    timeAgo: "7 months ago",
    avatarBg: "#8E24AA",
  },
];

function GoogleGIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function FiveAmberStars() {
  return (
    <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-4 w-4 fill-[#F59E0B]"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.447a1 1 0 0 0-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.447a1 1 0 0 0-1.175 0l-3.367 2.447c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 0 0-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.286-3.957Z" />
        </svg>
      ))}
    </div>
  );
}

export function TestimonialsSection() {
  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const orderedTestimonials = TESTIMONIALS.map(
    (_, offset) => TESTIMONIALS[(startIndex + offset) % TESTIMONIALS.length]
  );

  return (
    <section
      id="testimonials"
      className="border-t border-white/[0.08] bg-[#120d0e] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-6 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-[660px] text-center">
          <h2 className="font-sans text-[34px] sm:text-[44px] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
            What Our Customers <span className="text-[#C8373B]">Say</span>
          </h2>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#C8C2BC]">
            Read verified Google reviews from homeowners, villa builders, and
            families across Hyderabad.
          </p>
        </div>

        {/* Carousel Row */}
        <div className="relative mt-12 flex items-center gap-3 sm:gap-4">
          {/* Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous customer review"
            className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#181314] text-white/80 transition-colors hover:border-[#C8373B] hover:text-white cursor-pointer"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Mobile: Horizontal Swipeable Carousel | Desktop: 3-Column Grid */}
          <div className="flex w-full gap-4 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:flex-1 md:grid-cols-3 md:gap-5 md:overflow-visible md:pb-0">
            {orderedTestimonials.map((item, idx) => {
              const initial = item.author.charAt(0).toUpperCase();
              return (
                <div
                  key={item.author}
                  className={`min-w-[85%] sm:min-w-[340px] snap-center flex-col rounded-md border border-white/10 bg-[#181314] p-6 transition-colors hover:border-white/20 md:min-w-0 ${
                    idx < 3 ? "flex" : "flex md:hidden"
                  }`}
                >
                  {/* Top Row: Initial Avatar + Author/Time + Google G */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[16px] font-semibold text-white"
                        style={{ backgroundColor: item.avatarBg }}
                      >
                        {initial}
                      </span>
                      <div>
                        <p className="text-[14.5px] font-semibold text-white">
                          {item.author}
                        </p>
                        <p className="text-[12px] text-[#B5AFA9]">
                          {item.timeAgo}
                        </p>
                      </div>
                    </div>
                    <GoogleGIcon />
                  </div>

                  {/* 5 Amber Stars */}
                  <div className="mt-4">
                    <FiveAmberStars />
                  </div>

                  {/* Review Copy */}
                  <p className="mt-3.5 text-[14.5px] leading-[1.7] text-[#EAE4DD]">
                    {item.quote}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next customer review"
            className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#181314] text-white/80 transition-colors hover:border-[#C8373B] hover:text-white cursor-pointer"
          >
            <svg
              className="h-4 w-4"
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

        {/* Pagination Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {TESTIMONIALS.map((t, idx) => (
            <button
              key={t.author}
              type="button"
              onClick={() => setStartIndex(idx)}
              aria-label={`Show review ${idx + 1}`}
              className={`h-2 w-2 rounded-full transition-colors cursor-pointer ${
                startIndex === idx
                  ? "bg-[#C8373B]"
                  : "bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>

        {/* Mobile Prev/Next Controls */}
        <div className="mt-5 flex items-center justify-center gap-4 sm:hidden">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous customer review"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#181314] text-white/85"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next customer review"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#181314] text-white/85"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
