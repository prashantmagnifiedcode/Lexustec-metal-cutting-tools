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

const gridImages = [
  "/turing_insert_card.png",
  "/grooving_inserts_card.png",
  "/threading_insert_card.jpeg",
  "/drilling_insert_card.jpeg",
  "/pcd_pcbn_insert_card.jpeg",
  "/milling_insert_card.jpeg",
  "/carbide_insert_card.jpeg",
  "/end_mill_card.png",
  "/ball_nose_card.png",
  "/reamer_card.jpeg",
  "/hole_mill_card.jpeg",
  "/drill_card.jpeg",
  "/bt30-bt40-bt50-pull-studs-cnc-tooling-hero-banner.png",
  "/er-collet-set-er8-er11-er16-er20-er25-er32-er40-er50-precision-tooling-hero-banner.png",
  "/threading_22er.webp",
  "/threading_11ir.webp",
  "/threading_08ir.webp",
  "/threading_22ir.webp",
];

export default function ProductsSection() {
  return (
    <section className="py-16 px-4 md:px-8 w-full relative overflow-hidden">
      
      {/* Full Section Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-[0.05] dark:opacity-10 pointer-events-none -z-20"
        style={{ backgroundImage: `url('/hero_cnc.png')` }}
      ></div>

      {/* Gradient Overlay to seamlessly blend the image into the page */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-50 via-transparent to-zinc-50 dark:from-zinc-950 dark:via-transparent dark:to-zinc-950 pointer-events-none -z-10"></div>

      <div className="relative mb-12 max-w-[90rem] mx-auto xl:px-12 flex flex-col items-center text-center">
        {/* Subtle decorative glow in background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-20 bg-primary/10 dark:bg-primary/5 blur-[80px] pointer-events-none rounded-full" />
        
        {/* Title */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-none text-zinc-950 dark:text-white max-w-2xl relative z-10">
          High Performance{" "}
          <span className="bg-gradient-to-r from-primary via-blue-500 to-accent bg-clip-text text-transparent drop-shadow-sm">
            Lexustec Products
          </span>
        </h2>

        {/* Dynamic Accent Underline */}
        <div className="flex items-center gap-1.5 my-5 relative z-10">
          <span className="w-12 h-[2px] bg-gradient-to-r from-transparent to-primary rounded-full" />
          <span className="w-2.5 h-2.5 rounded-full border-2 border-primary bg-zinc-50 dark:bg-zinc-950" />
          <span className="w-12 h-[2px] bg-gradient-to-l from-transparent to-primary rounded-full" />
        </div>

        {/* Subtext */}
        <p className="text-sm md:text-base font-semibold text-zinc-500 dark:text-zinc-400 max-w-2xl leading-relaxed relative z-10">
          Engineered to maximize metal-removal rates and component precision. Explore our premium tooling systems optimized for CNC turning, milling, and threading operations.
        </p>
      </div>

      {/* The Precision Machined Block */}
      <div className="max-w-[90rem] mx-auto xl:px-12">
        <div className="p-1.5 md:p-2 rounded-[1.5rem] bg-zinc-100/50 dark:bg-zinc-900/40 border border-zinc-200/60 dark:border-zinc-800/60 backdrop-blur-xl">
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
                  className={`group relative bg-zinc-900/90 dark:bg-zinc-950/80 border border-zinc-200/50 dark:border-zinc-800/50 rounded-2xl p-4 flex flex-col justify-between min-h-[160px] transition-all duration-500 outline-none overflow-hidden hover:shadow-lg ${colors.hoverBorder} ${colors.glow}`}
                >
                  {/* Background Image Layer */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-100 transition-transform duration-700 pointer-events-none scale-100 group-hover:scale-105"
                    style={{ backgroundImage: `url('${gridImages[idx]}')` }}
                  ></div>
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/25 to-black/70 group-hover:from-black/45 group-hover:via-black/15 group-hover:to-black/60 transition-all duration-500 pointer-events-none"></div>

                  {/* Category Badge */}
                  <div className="relative z-10 self-start">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md backdrop-blur-md text-[8px] font-black uppercase tracking-wider text-white border border-white/10 ${colors.bg}`}>
                      <span className="w-1 h-1 rounded-full bg-current" />
                      {item.category}
                    </span>
                  </div>

                  {/* Bottom Row: Name & Arrow */}
                  <div className="relative z-10 flex items-center justify-between bg-zinc-950/60 group-hover:bg-zinc-950/80 backdrop-blur-md px-3 py-2 border border-white/5 rounded-xl transition-all duration-300">
                    <h3 className="text-xs font-black text-white leading-tight pr-2 tracking-wide">
                      {item.name}
                    </h3>
                    <div className="w-6 h-6 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:border-primary shrink-0">
                      <i className="ri-arrow-right-up-line text-zinc-300 text-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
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
