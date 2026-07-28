"use client";

import React from "react";
import Link from "next/link";

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/Lexustec_Metal_Cutting_Tools/Product%20Image";

const featureBadges = [
  {
    icon: "ri-shield-flash-line",
    title: "PRECISION",
    subtitle: "Engineered",
  },
  {
    icon: "ri-pulse-line",
    title: "SUPERIOR",
    subtitle: "Durability",
  },
  {
    icon: "ri-speed-up-line",
    title: "CONSISTENT",
    subtitle: "Performance",
  },
  {
    icon: "ri-global-line",
    title: "WIDE",
    subtitle: "Applications",
  },
];

const categoryCards = [
  {
    id: "01",
    titlePrefix: "TURNING",
    titleSuffix: "INSERTS",
    description: "CNMG, DNMG, WNMG inserts for steel, stainless & cast iron.",
    href: "/products/inserts/turning",
    image: `${IMAGE_BASE_URL}/turing_insert_card.png`,
  },
  {
    id: "02",
    titlePrefix: "GROOVING &",
    titleSuffix: "PARTING",
    description: "Precision grooving & parting inserts for high-stability cut-off.",
    href: "/products/inserts/grooving",
    image: `${IMAGE_BASE_URL}/Grooving_parting_insert.png`,
  },
  {
    id: "03",
    titlePrefix: "THREADING",
    titleSuffix: "INSERTS",
    description: "Full profile 60° & 55° threading inserts for ISO, UN & Whitworth.",
    href: "/products/inserts/threading",
    image: `${IMAGE_BASE_URL}/threading_inserts_16IR.png`,
  },
  {
    id: "04",
    titlePrefix: "DRILLING",
    titleSuffix: "INSERTS",
    description: "SPMG, WCMX indexable drill inserts for fast material removal.",
    href: "/products/inserts/drilling",
    image: `${IMAGE_BASE_URL}/Lexustec_Drilling_Inserts.png`,
  },
  {
    id: "05",
    titlePrefix: "PCD / PCBN",
    titleSuffix: "INSERTS",
    description: "Ultra-hard inserts for non-ferrous metals & hardened steel (HRC 45-65).",
    href: "/products/inserts/pcd-pcbn",
    image: `${IMAGE_BASE_URL}/PCBN_PCD_Inserts.png`,
  },
  {
    id: "06",
    titlePrefix: "MILLING",
    titleSuffix: "INSERTS",
    description: "APKT, RPMT, RDMT inserts for shoulder & face milling.",
    href: "/products/inserts/milling",
    image: `${IMAGE_BASE_URL}/Lexustec_milling_Inserts.png`,
  },
];

{/* ── FULL WIDTH INDEXABLE INSERTS HEADER BANNER (Mobile-Optimized Studio Theme) ── */}
export function IndexableInsertsBanner() {
  return (
    <div className="w-full relative overflow-hidden bg-gradient-to-r from-slate-50 via-blue-50/60 to-slate-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 border-y border-slate-200/80 dark:border-zinc-800 py-3.5 sm:py-5 lg:py-6 mb-5 md:mb-8 shadow-sm font-sans">
      
      {/* Tech Background Grid Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 overflow-hidden">
        <svg
          className="absolute right-0 top-0 w-full h-full text-blue-200/50 dark:text-blue-950/30"
          viewBox="0 0 1200 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M400 -100C700 100 900 300 1200 200V800H0V400C200 200 300 -300 400 -100Z"
            fill="url(#tech-grad-hero)"
          />
          <defs>
            <linearGradient id="tech-grad-hero" x1="600" y1="-100" x2="600" y2="800" gradientUnits="userSpaceOnUse">
              <stop stopColor="#0B65C6" stopOpacity="0.08" />
              <stop offset="1" stopColor="#0070E0" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Subtle Glowing Studio Curve Lines */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 pointer-events-none overflow-hidden opacity-60">
        <div className="absolute -right-20 -top-20 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] rounded-full border-[15px] sm:border-[20px] border-blue-400/10 dark:border-blue-500/10 blur-xl" />
        <div className="absolute right-10 top-1/2 -translate-y-1/2 w-[220px] sm:w-[350px] h-[220px] sm:h-[350px] rounded-full border-[1.5px] border-blue-500/20" />
      </div>

      <div className="max-w-[90rem] mx-auto px-3.5 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-center">
          
          {/* Left Content Column (Centered on Mobile, Left-aligned on Desktop) */}
          <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left z-10">
            
            {/* Main Section Headline */}
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-none mb-1.5 sm:mb-2 text-slate-900 dark:text-white">
              INDEXABLE{" "}
              <span className="text-[#0B65C6] dark:text-blue-400 drop-shadow-sm">INSERTS</span>
            </h2>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm md:text-base font-medium text-slate-600 dark:text-zinc-300 max-w-xl leading-snug mb-3 sm:mb-4">
              Precision-engineered inserts for turning, milling, and drilling applications.
            </p>

            {/* Feature Badges (Compact 2x2 Grid on Mobile, Flex on Desktop) */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 w-full max-w-md lg:max-w-none">
              {featureBadges.map((badge, idx) => (
                <div
                  key={idx}
                  className="bg-white/90 dark:bg-zinc-800/90 backdrop-blur-md border border-slate-200/90 dark:border-zinc-700/80 rounded-xl px-2.5 sm:px-3 py-1.5 flex items-center justify-center sm:justify-start gap-1.5 shadow-sm hover:border-[#0B65C6]/40 transition-all duration-300"
                >
                  <div className="w-5 sm:w-6 h-5 sm:h-6 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200/60 dark:border-blue-800/60 text-[#0B65C6] dark:text-blue-400 flex items-center justify-center shrink-0">
                    <i className={`${badge.icon} text-[11px] sm:text-xs`} />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider text-slate-900 dark:text-white leading-none">
                      {badge.title}
                    </span>
                    <span className="text-[9px] sm:text-[10px] font-medium text-slate-500 dark:text-zinc-400 leading-none">
                      {badge.subtitle}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Graphic Podium Column */}
          <div className="lg:col-span-5 relative flex items-center justify-center min-h-[210px] sm:min-h-[240px] lg:min-h-[265px] mt-2 sm:mt-0">
            
            {/* Podium Base Light Ring */}
            <div className="absolute bottom-1 w-[230px] sm:w-[290px] h-[55px] sm:h-[65px] bg-gradient-to-r from-blue-500/25 via-cyan-400/35 to-blue-600/25 rounded-[100%] blur-xl animate-pulse" />
            
            {/* Silver Metallic Podium Disc */}
            <div className="absolute bottom-2 w-[210px] sm:w-[260px] h-[40px] sm:h-[44px] bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 dark:from-zinc-800 dark:via-zinc-900 dark:to-black rounded-[100%] border-t border-white/60 dark:border-zinc-700 shadow-xl flex items-center justify-center overflow-hidden">
              <div className="w-[85%] h-[75%] rounded-[100%] bg-gradient-to-r from-blue-600/20 via-cyan-400/30 to-blue-500/20 blur-md" />
            </div>

            {/* Central Product Hero Showcase Image */}
            <div className="relative z-20 flex items-center justify-center py-1 transform hover:scale-[1.04] transition-transform duration-500">
              <img
                src={`${IMAGE_BASE_URL}/Grooving_parting_insert.png`}
                alt="Lexustec Indexable Grooving & Parting Insert"
                className="max-h-[210px] sm:max-h-[245px] lg:max-h-[270px] w-auto object-contain scale-110 sm:scale-100 filter drop-shadow-[0_12px_24px_rgba(11,101,198,0.28)] relative z-20"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = `${IMAGE_BASE_URL}/Threading_insert.png`;
                }}
              />
            </div>

            {/* Floating 3D White Category Badge */}
            <div className="absolute top-0 right-1 sm:right-3 bg-white dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl p-1.5 sm:p-2.5 shadow-xl z-30 flex flex-col items-center text-center">
              <span className="text-xl sm:text-3xl font-black text-[#0B65C6] dark:text-blue-400 leading-none">
                6
              </span>
              <span className="text-[7px] sm:text-[8px] font-black uppercase tracking-wider text-slate-800 dark:text-zinc-200 mt-0.5 leading-tight max-w-[55px] sm:max-w-[65px]">
                PRODUCT CATEGORIES
              </span>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

{/* ── 6 CATEGORY CARDS GRID ── */}
export function IndexableInsertsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5 lg:gap-6 font-sans">
      {categoryCards.map((card) => (
        <Link
          key={card.id}
          href={card.href}
          className="group relative flex bg-white dark:bg-zinc-900 border border-slate-200/90 dark:border-zinc-800 rounded-[18px] sm:rounded-[22px] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#0B65C6] transition-all duration-300 transform hover:-translate-y-1 min-h-[130px] sm:min-h-[155px]"
        >
          
          {/* Left Dark Background Section */}
          <div className="relative w-[42%] sm:w-[44%] bg-gradient-to-br from-slate-900 via-zinc-950 to-slate-900 rounded-l-[18px] sm:rounded-l-[22px] overflow-hidden flex items-center justify-center">
            
            {/* Diagonal Angled Cut Poly Accent */}
            <div 
              className="absolute right-0 top-0 bottom-0 w-4 sm:w-5 bg-white dark:bg-zinc-900 z-10 pointer-events-none"
              style={{ clipPath: "polygon(100% 0, 0% 0, 100% 100%)" }}
            />

            {/* Bottom Right Blue Corner Accent Ribbon */}
            <div className="absolute bottom-0 right-0 w-6 sm:w-7 h-6 sm:h-7 bg-[#0B65C6] z-20 pointer-events-none transform translate-x-2 translate-y-2 rotate-45 shadow-md" />

            {/* PRODUCT INSERT CATEGORY IMAGE */}
            <div className="relative w-full h-full flex items-center justify-center z-10 overflow-hidden">
              <img
                src={card.image}
                alt={`${card.titlePrefix} ${card.titleSuffix}`}
                className="absolute inset-0 m-auto w-full h-full object-contain max-h-[125px] sm:max-h-[160px] scale-115 sm:scale-125 group-hover:scale-135 sm:group-hover:scale-140 transition-transform duration-500 filter drop-shadow-[0_8px_22px_rgba(0,0,0,0.75)]"
                onError={(e) => {
                  const target = e.target as HTMLElement;
                  target.style.display = "none";
                }}
              />
            </div>
          </div>

          {/* Right Content Section */}
          <div className="w-[58%] sm:w-[56%] p-3 sm:p-4 flex flex-col justify-between z-10 bg-white dark:bg-zinc-900 rounded-r-[18px] sm:rounded-r-[22px]">
            
            <div>
              {/* Category Number */}
              <span className="text-[11px] sm:text-xs font-black text-[#0B65C6] dark:text-blue-400 tracking-wider block mb-0.5">
                {card.id}
              </span>

              {/* Title */}
              <h3 className="text-xs sm:text-base font-black tracking-tight text-slate-900 dark:text-white leading-tight uppercase">
                {card.titlePrefix}{" "}
                <span className="text-[#0B65C6] dark:text-blue-400 font-black">
                  {card.titleSuffix}
                </span>
              </h3>

              {/* Description */}
              <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5 sm:mt-1 leading-snug line-clamp-2">
                {card.description}
              </p>
            </div>

            {/* View Products Link */}
            <div className="mt-1.5 sm:mt-2 pt-1 sm:pt-1.5 border-t border-slate-100 dark:border-zinc-800 flex items-center gap-1 text-[9px] sm:text-[11px] font-black uppercase tracking-wider text-[#0B65C6] dark:text-blue-400 group-hover:text-[#0070E0] transition-colors">
              <span>VIEW PRODUCTS</span>
              <i className="ri-arrow-right-line text-xs transition-transform group-hover:translate-x-1" />
            </div>

          </div>

        </Link>
      ))}
    </div>
  );
}

export default function IndexableInsertsSection() {
  return (
    <div className="w-full flex flex-col">
      <IndexableInsertsBanner />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <IndexableInsertsGrid />
      </div>
    </div>
  );
}
