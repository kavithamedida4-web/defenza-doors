interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Visit & Compare",
    description:
      "Explore 30+ KINZA & FUSIM steel doors, FRP doors, and steel windows side-by-side at our Gachibowli showroom.",
    icon: (
      <svg
        className="h-7 w-7"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M13 4h3a2 2 0 0 1 2 2v14" />
        <path d="M2 20h3" />
        <path d="M13 20h9" />
        <path d="M10 12v.01" />
        <path d="M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Site Measurement",
    description:
      "Our technical team visits your home across West Hyderabad for laser-accurate frame and opening measurements.",
    icon: (
      <svg
        className="h-7 w-7"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" />
        <path d="m14.5 12.5 2-2" />
        <path d="m11.5 9.5 2-2" />
        <path d="m8.5 6.5 2-2" />
        <path d="m17.5 15.5 2-2" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Select & Configure",
    description:
      "Choose your wood-grain or metallic finish, multi-point security lock, or built-in smart camera lock system.",
    icon: (
      <svg
        className="h-7 w-7"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        <circle cx="12" cy="16" r="1" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Fast Installation",
    description:
      "Precision delivery and clean installation completed in hours, backed by an official 5-year brand warranty.",
    icon: (
      <svg
        className="h-7 w-7"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-white/[0.08] bg-[#140f10] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-[640px] text-center">
          <h2 className="font-sans text-[34px] sm:text-[44px] font-semibold leading-[1.12] tracking-[-0.02em] text-white">
            Our Work <span className="text-[#C8373B]">Process</span>
          </h2>

          <p className="mt-4 text-[15px] leading-[1.7] text-[#C8C2BC]">
            From comparing designs at our Gachibowli showroom to precision
            installation at your doorstep, here is how we secure your entrance.
          </p>
        </div>

        {/* 4-Step Horizontal Timeline */}
        <div className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Desktop connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12%] right-[12%] top-8 hidden h-[1px] bg-white/15 lg:block"
          />

          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="relative flex flex-col items-center text-center"
            >
              {/* Circular Crimson Icon + Numbered Pill */}
              <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#C41E2E] text-white shadow-[0_8px_28px_rgba(196,30,46,0.35)] ring-4 ring-[#140f10]">
                {step.icon}
                <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-[#120d0e] text-[10px] font-bold text-white">
                  {step.number}
                </span>
              </div>

              <h3 className="mt-6 font-serif text-[21px] font-semibold text-white">
                {step.title}
              </h3>

              <p className="mt-2.5 max-w-[240px] text-[14px] leading-[1.65] text-[#D5CFC9]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
