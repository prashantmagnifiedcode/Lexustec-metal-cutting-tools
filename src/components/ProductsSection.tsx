import React from "react";
import Link from "next/link";
import { insertsItems, solidCarbideItems, toolHolderItems, hssTapItems } from "./navData";

// Exactly 18 items (7 + 5 + 2 + 4) = Perfect 6x3 or 3x6 grid.
const allProducts = [
  ...insertsItems.map(i => ({ ...i, category: "Inserts", icon: "ri-shape-2-fill", hoverColor: "group-hover:text-blue-400" })),
  ...solidCarbideItems.map(i => ({ ...i, category: "Solid Carbide", icon: "ri-compass-drafting-fill", hoverColor: "group-hover:text-emerald-400" })),
  ...toolHolderItems.map(i => ({ ...i, category: "Tool Holder", icon: "ri-instance-fill", hoverColor: "group-hover:text-orange-400" })),
  ...hssTapItems.map(i => ({ ...i, category: "HSS Tap", icon: "ri-tools-fill", hoverColor: "group-hover:text-purple-400" }))
];

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

const gridImages = [
  IMAGE_BASE_URL + "/turing_insert_card.png",
  IMAGE_BASE_URL + "/grooving_inserts_card.png",
  IMAGE_BASE_URL + "/threading_insert_card.jpeg",
  IMAGE_BASE_URL + "/drilling_insert_card.jpeg",
  IMAGE_BASE_URL + "/pcd_pcbn_insert_card.jpeg",
  IMAGE_BASE_URL + "/milling_insert_card.jpeg",
  IMAGE_BASE_URL + "/carbide_insert_card.jpeg",
  IMAGE_BASE_URL + "/end_mill_card.png",
  IMAGE_BASE_URL + "/ball_nose_card.png",
  IMAGE_BASE_URL + "/reamer_card.jpeg",
  IMAGE_BASE_URL + "/hole_mill_card.jpeg",
  IMAGE_BASE_URL + "/drill_card.jpeg",
  IMAGE_BASE_URL + "/bt30-bt40-bt50-pull-studs-cnc-tooling-hero-banner.png",
  IMAGE_BASE_URL + "/er-collet-set-er8-er11-er16-er20-er25-er32-er40-er50-precision-tooling-hero-banner.png",
  IMAGE_BASE_URL + "/threading_22er.webp",
  IMAGE_BASE_URL + "/threading_11ir.webp",
  IMAGE_BASE_URL + "/threading_08ir.webp",
  IMAGE_BASE_URL + "/threading_22ir.webp",
];

export default function ProductsSection() {
  return (
    <section className="py-20 px-4 md:px-8 w-full relative overflow-hidden">
      
      {/* Prominent Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-100 pointer-events-none"
        style={{ backgroundImage: `url('${IMAGE_BASE_URL}/lexustec_product_section.png')` }}
      ></div>

      {/* 2-Color Gradient Overlay combining Dark & Primary Colors */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/30 via-white/10 to-primary pointer-events-none mix-blend-multiply"></div>
      
      {/* Subtle tint to ensure text remains perfectly readable */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>

      <div className="relative mb-14 w-full flex flex-col items-center text-center z-10 px-4">
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-zinc-100 drop-shadow-lg w-full">
          High Performance <span className="text-primary">Lexustec Products</span>
        </h2>

        {/* Clean Divider (Matches Screenshot) */}
        <div className="flex items-center justify-center my-5 w-full opacity-90">
          <div className="h-[2px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-primary/80"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-zinc-950 border-[2px] border-primary mx-1.5 shadow-[0_0_8px_rgba(var(--primary),0.5)]"></div>
          <div className="h-[2px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-primary/80"></div>
        </div>

        {/* Subtext */}
        <p className="text-sm sm:text-base md:text-lg font-medium text-zinc-300 max-w-4xl mx-auto leading-relaxed drop-shadow-md">
          Engineered to maximize metal-removal rates and component precision. Explore our premium tooling systems optimized for CNC turning, milling, and threading operations.
        </p>
      </div>

      {/* The Precision Machined Block */}
      <div className="max-w-[90rem] mx-auto xl:px-12 relative z-10">
        <div className="p-1.5 md:p-3 rounded-[1.5rem] bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 md:gap-2">
            {allProducts.map((item, idx) => {
              const categoryColorMap = {
                "Inserts": {
                  text: "text-blue-400",
                  bg: "bg-blue-500/10 border-blue-500/20",
                  hoverBorder: "hover:border-blue-500/40 dark:hover:border-blue-500/50",
                  glow: "hover:shadow-blue-500/5"
                },
                "Solid Carbide": {
                  text: "text-emerald-400",
                  bg: "bg-emerald-500/10 border-emerald-500/20",
                  hoverBorder: "hover:border-emerald-500/40 dark:hover:border-emerald-500/50",
                  glow: "hover:shadow-emerald-500/5"
                },
                "Tool Holder": {
                  text: "text-orange-400",
                  bg: "bg-orange-500/10 border-orange-500/20",
                  hoverBorder: "hover:border-orange-500/40 dark:hover:border-orange-500/50",
                  glow: "hover:shadow-orange-500/5"
                },
                "HSS Tap": {
                  text: "text-purple-400",
                  bg: "bg-purple-500/10 border-purple-500/20",
                  hoverBorder: "hover:border-purple-500/40 dark:hover:border-purple-500/50",
                  glow: "hover:shadow-purple-500/5"
                }
              };

              const colors = categoryColorMap[item.category as keyof typeof categoryColorMap] || categoryColorMap["Inserts"];

              return (
                <Link
                  href={item.href}
                  key={idx}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative bg-zinc-950/50 backdrop-blur-md border border-white/10 rounded-[1.25rem] p-2 flex flex-col min-h-[220px] transition-all duration-500 outline-none hover:-translate-y-1.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.6)] ${colors.hoverBorder}`}
                >
                  {/* Glowing Hover Backdrop */}
                  <div className={`absolute inset-0 rounded-[1.25rem] opacity-0 group-hover:opacity-15 transition-opacity duration-500 pointer-events-none ${colors.bg}`}></div>

                  {/* Image Block (Top) - Clearly visible, no dark gradient */}
                  <div className="relative w-full h-[120px] rounded-xl overflow-hidden border border-white/5 bg-zinc-900 shadow-inner group-hover:border-white/10 transition-colors duration-500">
                    <div 
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-110"
                      style={{ backgroundImage: `url('${gridImages[idx]}')` }}
                    ></div>
                    {/* Subtle inner shadow to make the image look premium without darkening it */}
                    <div className="absolute inset-0 shadow-[inset_0_0_15px_rgba(0,0,0,0.3)] pointer-events-none"></div>
                  </div>

                  {/* Text Content (Bottom) */}
                  <div className="relative z-10 flex flex-col flex-grow justify-between mt-3 px-2 pb-1">
                    {/* Category Badge */}
                    <div className="self-start mb-2">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md backdrop-blur-md text-[8.5px] font-black uppercase tracking-[0.2em] text-white border border-white/10 shadow-sm ${colors.bg}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                        {item.category}
                      </span>
                    </div>

                    {/* Bottom Row: Name & Arrow */}
                    <div className="flex items-center justify-between w-full mt-auto">
                      <h3 className="text-[13px] font-bold text-zinc-100 leading-tight pr-2 tracking-wide group-hover:text-white drop-shadow-md">
                        {item.name}
                      </h3>
                      <div className={`w-7 h-7 rounded-[9px] bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:border-primary shrink-0 shadow-sm`}>
                        <i className="ri-arrow-right-up-line text-zinc-300 text-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"></i>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
