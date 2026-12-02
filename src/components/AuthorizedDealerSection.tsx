function KinzaLogoCard() {
  return (
    <div className="flex h-[146px] w-full max-w-[315px] items-center justify-center bg-white px-6 shadow-sm">
      <svg
        viewBox="0 0 260 110"
        className="h-[88px] w-auto select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="KiNZA Steel Doors - Where Quality Meets Trust"
      >
        {/* Registered trademark */}
        <circle cx="223" cy="18" r="7" stroke="#222222" strokeWidth="1.2" />
        <text
          x="223"
          y="21.5"
          textAnchor="middle"
          fill="#222222"
          fontFamily="Arial, sans-serif"
          fontSize="9"
          fontWeight="700"
        >
          R
        </text>

        {/* KiNZA */}
        <text
          x="130"
          y="58"
          textAnchor="middle"
          fill="#ED1C24"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontSize="50"
          fontWeight="800"
          letterSpacing="1.5"
        >
          KiNZA
        </text>

        {/* STEEL DOORS */}
        <text
          x="130"
          y="80"
          textAnchor="middle"
          fill="#333333"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontSize="16"
          fontWeight="700"
          letterSpacing="3.8"
        >
          STEEL DOORS
        </text>

        {/* WHERE QUALITY MEETS TRUST */}
        <text
          x="130"
          y="99"
          textAnchor="middle"
          fill="#222222"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontSize="10.2"
          fontWeight="600"
          letterSpacing="0.9"
        >
          WHERE QUALITY MEETS TRUST
        </text>
      </svg>
    </div>
  );
}

function FusimLogoCard() {
  return (
    <div className="flex h-[146px] w-full max-w-[315px] items-center justify-center border border-white/[0.06] bg-[#1C1B1B] px-6 shadow-sm">
      <svg
        viewBox="0 0 260 110"
        className="h-[88px] w-auto select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="FUSIM Steel Door"
      >
        <defs>
          <linearGradient id="fusimUGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="32%" stopColor="#FACC15" />
            <stop offset="58%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#E11D2E" />
          </linearGradient>
        </defs>

        {/* Registered trademark */}
        <circle cx="232" cy="18" r="6.5" stroke="#E5E5E5" strokeWidth="1.2" />
        <text
          x="232"
          y="21.2"
          textAnchor="middle"
          fill="#E5E5E5"
          fontFamily="Arial, sans-serif"
          fontSize="8.5"
          fontWeight="700"
        >
          R
        </text>

        {/* F */}
        <path
          d="M28 24H65V35H41V42H62V52H41V66H28V24Z"
          fill="#E11D2E"
          stroke="#B8B8B8"
          strokeWidth="1.4"
        />

        {/* U (accented warm gradient) */}
        <path
          d="M70 15H84V48C84 53.5 87.5 56.5 92.5 56.5C97.5 56.5 101 53.5 101 48V15H115V48.5C115 60.5 106.5 67 92.5 67C78.5 67 70 60.5 70 48.5V15Z"
          fill="url(#fusimUGrad)"
          stroke="#D4D4D4"
          strokeWidth="1.4"
        />

        {/* S */}
        <path
          d="M120 53L132 51.5C133 55.5 136 57.5 141.5 57.5C146.5 57.5 149 55.8 149 53.2C149 50.8 146.8 49.5 139.5 48.2C127.5 46 121.5 42.2 121.5 34.5C121.5 26.5 129 22.5 140.5 22.5C151.5 22.5 158.5 26.8 160 34.5L148 36C147 32.5 144.2 31 139.8 31C135.5 31 133.2 32.5 133.2 34.5C133.2 37 135.8 38.2 143 39.5C155 41.8 161 45.5 161 53C161 61.5 153 66.5 141 66.5C128.5 66.5 121.2 61.5 120 53Z"
          fill="#E11D2E"
          stroke="#B8B8B8"
          strokeWidth="1.4"
        />

        {/* I */}
        <path
          d="M166 24H179V66H166V24Z"
          fill="#E11D2E"
          stroke="#B8B8B8"
          strokeWidth="1.4"
        />

        {/* M */}
        <path
          d="M185 24H200L209 47L218 24H233V66H221V40L212.5 61H205.5L197 40V66H185V24Z"
          fill="#E11D2E"
          stroke="#B8B8B8"
          strokeWidth="1.4"
        />

        {/* STEEL DOOR */}
        <text
          x="130"
          y="94"
          textAnchor="middle"
          fill="#F5F5F5"
          fontFamily="Plus Jakarta Sans, Arial, sans-serif"
          fontSize="16.5"
          fontWeight="600"
          letterSpacing="5.5"
        >
          STEEL DOOR
        </text>
      </svg>
    </div>
  );
}

export function AuthorizedDealerSection() {
  return (
    <section
      id="brands"
      className="border-t border-white/[0.08] bg-[#120d0e]"
    >
      {/* Authorized Dealer Logo Band */}
      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:px-10 lg:py-16">
        <div className="text-center">
          <h2 className="font-sans text-[28px] sm:text-[36px] font-semibold uppercase tracking-[-0.01em] text-[#EDE7E1]">
            Authorized Dealer Of
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-12 bg-[#C8373B]" />
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <KinzaLogoCard />
          <FusimLogoCard />
        </div>
      </div>
    </section>
  );
}
