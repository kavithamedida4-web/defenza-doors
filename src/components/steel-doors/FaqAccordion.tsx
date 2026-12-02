"use client";

import { useState } from "react";

const FAQ_ITEMS = [
  {
    q: "What is the price range of Kinza and Fusim steel doors at Defenza?",
    a: "Pricing starts based on size, finish, and locking mechanism. Standard single entrance doors begin at competitive rates, while custom double doors and smart-camera models vary based on dimensions. Contact us or submit the form for a precise itemized quotation.",
  },
  {
    q: "Can steel doors be customized to fit custom villa frame sizes?",
    a: "Yes. We offer standard catalog dimensions as well as custom-fabricated door sizes, including single leaf, Mother-Son asymmetric configurations, and full double-door main entrance structures.",
  },
  {
    q: "Will a steel door rust or fade under direct Hyderabad sunlight and rainfall?",
    a: "No. All doors are manufactured using Galvalume (GL) steel sheets with multi-layer UV-resistant polyurethane powder coating, rendering them completely rust-proof, waterproof, and color-stable.",
  },
  {
    q: "How long does delivery and installation take after site measurement?",
    a: "In-stock catalog models are delivered and installed within 48 to 72 hours across West Hyderabad. Custom factory orders require 10 to 15 business days for precision fabrication and delivery.",
  },
  {
    q: "What warranty coverage is provided with the doors?",
    a: "Every steel door sold through Defenza carries an official 5-Year Brand Warranty covering structural integrity, surface coating performance, and lock hardware functionality.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="border-t border-white/[0.08] bg-[#120d0e] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 lg:px-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8373B]">
          COMMON QUESTIONS
        </p>
        <h2 className="mt-3 font-sans text-[32px] sm:text-[42px] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
          Frequently Asked Questions
        </h2>

        <div className="mt-10 divide-y divide-white/10 border border-white/10 bg-[#181314]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/[0.02] cursor-pointer"
                >
                  <span className="font-sans text-[17px] sm:text-[19px] font-semibold text-white">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center border border-white/20 text-[16px] text-[#C8373B]"
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-[15px] leading-[1.75] text-[#D5CFC9]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
