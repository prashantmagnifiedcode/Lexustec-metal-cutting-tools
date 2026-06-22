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

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 max-w-[90rem] mx-auto xl:px-12">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-5 h-[2px] bg-primary rounded-full"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.15em] text-primary">
              Product Portfolio
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">
            Lexustec Products.
          </h2>
        </div>
        <Link 
          href="/products" 
          className="group flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
        >
          View Technical Catalog
          <i className="ri-arrow-right-line group-hover:translate-x-1 transition-transform"></i>
        </Link>
      </div>

      {/* The Precision Machined Block */}
      <div className="max-w-[90rem] mx-auto xl:px-12">
        <div className="p-1.5 md:p-2 rounded-[1.5rem] bg-zinc-100/50 dark:bg-zinc-900/40 border border-zinc-200/60 dark:border-zinc-800/60 backdrop-blur-xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5 md:gap-2">
            {allProducts.map((item, idx) => (
              <Link 
                href={item.href}
                key={idx}
                className="group relative bg-white/80 dark:bg-zinc-950/80 hover:bg-white dark:hover:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 rounded-xl p-5 flex flex-col justify-between min-h-[140px] transition-all duration-500 outline-none overflow-hidden"
              >
                {/* Random Background Image Layer */}
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-100 transition-transform duration-700 pointer-events-none scale-100 group-hover:scale-110"
                  style={{ backgroundImage: `url('${gridImages[idx]}')` }}
                ></div>
                
                {/* Subtle Gradient Overlay to blend/soften image top portion */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent pointer-events-none"></div>

                {/* Category Badge - Absolutely positioned to top-left */}
                <span className="absolute top-3 left-3 z-10 text-[10px] font-mono uppercase tracking-widest text-white bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm shadow-sm">
                  {item.category}
                </span>

                {/* Bottom Row: Name & Arrow with Dark Background Band */}
                <div className="mt-auto relative z-10 flex items-center justify-between bg-zinc-950/80 backdrop-blur-md -mx-5 -mb-5 px-4 py-2 border-t border-white/10 rounded-b-xl">
                  <h3 className="text-sm font-bold text-white leading-tight pr-2 transition-colors duration-300">
                    {item.name}
                  </h3>
                  <i className="ri-arrow-right-up-line text-zinc-300 opacity-0 group-hover:opacity-100 group-hover:text-white transform translate-y-1 -translate-x-1 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300 shrink-0"></i>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
