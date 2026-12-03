"use client";

import { useState, FormEvent } from "react";

const VIRTUAL_TOUR_EMBED =
  "https://www.google.com/maps/embed?pb=!4v1796122906664!6m8!1m7!1sCAoSHENJQUJJaERLemQwN0FlV1lwUDNsYnBOT1plSm8.!2m2!1d17.44051911724032!2d78.36347201229749!3f328.0119354561938!4f26.47786630416573!5f0.7820865974627469";

export function ContactMapSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    const text = `Hi Defenza Doors & Windows, my name is ${name.trim()} (${phone.trim()}). ${
      message.trim()
        ? message.trim()
        : "I would like to visit the Gachibowli showroom / get a quote."
    }`;
    const url = `https://wa.me/919010600096?text=${encodeURIComponent(text)}`;
    setSent(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="border-t border-white/[0.08] bg-[#140f10] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#C8373B]">
          CONTACT &amp; LOCATION
        </p>

        <h2 className="mt-3 font-sans text-[34px] sm:text-[44px] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
          Visit Our Gachibowli Showroom.
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Showroom Info + Contact Form */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 border border-white/10 bg-[#181314] p-6 sm:p-8">
            <div className="space-y-5">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#C8373B]">
                  SHOWROOM ADDRESS
                </p>
                <p className="mt-2 font-serif text-[21px] font-semibold text-white">
                  Defenza Doors &amp; Windows
                </p>
                <address className="mt-1.5 not-italic text-[14px] leading-[1.7] text-[#B5AFA9]">
                  2nd Floor, 2-64/B/1, P. Janardhan Reddy Nagar,
                  <br />
                  Gachibowli, Hyderabad, Telangana – 500032
                </address>
              </div>

              <div className="grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C8373B]">
                    CALL / WHATSAPP
                  </p>
                  <a
                    href="tel:+919010600096"
                    className="mt-1 inline-block text-[14.5px] font-semibold text-white hover:text-[#E65559]"
                  >
                    +91 9010600096
                  </a>
                  <a
                    href="https://wa.me/919010600096?text=Hello%20DEFENZA%20Doors%20%26%20Windows%2C%20I%20would%20like%20to%20enquire%20about%20your%20collections."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#4ADE80] transition-colors hover:text-white"
                  >
                    <svg
                      className="h-3.5 w-3.5 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
                <div>
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#C8373B]">
                    SHOWROOM HOURS
                  </p>
                  <p className="mt-1 text-[14px] text-[#B5AFA9]">
                    Mon – Sun: 10 AM – 8:30 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Enquiry Form */}
            <div className="border-t border-white/[0.08] pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                Send a Quick Enquiry
              </p>

              {sent ? (
                <div className="mt-4 border border-[#16A34A]/40 bg-[#16A34A]/10 p-4 text-[13.5px] text-[#EAE4DD]">
                  Thank you, <strong>{name}</strong>! Your enquiry is ready on
                  WhatsApp.{" "}
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="underline text-white cursor-pointer"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Full Name*"
                    className="h-[46px] w-full border border-white/15 bg-[#120d0e] px-3.5 text-[14px] text-white placeholder:text-[#78726D] focus:border-[#C8373B] focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Phone / WhatsApp Number*"
                    className="h-[46px] w-full border border-white/15 bg-[#120d0e] px-3.5 text-[14px] text-white placeholder:text-[#78726D] focus:border-[#C8373B] focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Door model or requirement (optional)"
                    className="w-full border border-white/15 bg-[#120d0e] p-3.5 text-[14px] text-white placeholder:text-[#78726D] focus:border-[#C8373B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="flex h-[48px] w-full items-center justify-center bg-[#C41E2E] text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-[#A91826] cursor-pointer"
                  >
                    SEND ENQUIRY ON WHATSAPP
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: 360° Virtual Showroom Tour */}
          <div
            id="virtual-tour"
            className="lg:col-span-7 h-[440px] sm:h-[460px] lg:h-auto lg:min-h-[450px] overflow-hidden border border-white/15 bg-[#181314]"
          >
            <iframe
              title="Defenza Doors & Windows 360 Virtual Showroom Tour"
              src={VIRTUAL_TOUR_EMBED}
              width="600"
              height="450"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
