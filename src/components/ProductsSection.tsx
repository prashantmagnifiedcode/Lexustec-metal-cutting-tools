import React from "react";
import Link from "next/link";
import { insertsItems, solidCarbideItems, toolHolderItems, hssTapItems } from "./navData";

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

// Map images back to items based on order
let globalImageIndex = 0;
const mapWithImages = (items: any[]) => 
  items.map(item => ({
    ...item,
    image: gridImages[globalImageIndex++]
  }));

const categories = [
  {
    id: "inserts",
    name: "Indexable Inserts",
    description: "Precision-engineered inserts for turning, milling, and drilling applications.",
    icon: "ri-shape-2-line",
    items: mapWithImages(insertsItems),
  },
  {
    id: "solid-carbide",
    name: "Solid Carbide Tools",
    description: "High-performance solid carbide endmills and drills for maximum material removal.",
    icon: "ri-compass-drafting-line",
    items: mapWithImages(solidCarbideItems),
  },
  {
    id: "tool-holder",
    name: "Tool Holders",
    description: "Rigid and precise tool holding systems for CNC machinery.",
    icon: "ri-instance-line",
    items: mapWithImages(toolHolderItems),
  },
  {
    id: "hss-tap",
    name: "HSS Taps",
    description: "High-speed steel taps for superior threading performance and durability.",
    icon: "ri-tools-line",
    items: mapWithImages(hssTapItems),
  }
];

export default function ProductsSection() {
  return (
    <section className="py-20 md:py-32 px-4 w-full bg-zinc-50 dark:bg-zinc-950 relative border-t border-zinc-200 dark:border-zinc-800">
      
      {/* Subtle Background Pattern for Corporate Feel */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      ></div>

      <div className="relative z-10 max-w-[90rem] mx-auto xl:px-8 flex flex-col">
        
        {/* Main Section Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24 px-4 md:px-0">
          <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4">Complete Tooling Portfolio</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-white max-w-4xl">
            High Performance <span className="text-primary">Lexustec Products</span>
          </h2>
          <div className="h-1 w-16 bg-primary mt-6 mb-6 rounded-full"></div>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm md:text-base max-w-3xl leading-relaxed">
            Explore our comprehensive range of industrial-grade cutting tools. Engineered for extreme precision, durability, and maximum metal-removal rates in modern CNC operations.
          </p>
        </div>

        {/* Sequential Categories */}
        <div className="flex flex-col gap-20 md:gap-32">
          {categories.map((category) => (
            <div key={category.id} className="flex flex-col">
              
              {/* Category Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-5 relative">
                <div className="flex items-start gap-4 md:gap-5">
                  {/* Formal Primary Accent Bar */}
                  <div className="w-2 rounded-full bg-primary mt-1.5 h-10 md:h-12 shadow-[0_0_15px_rgba(18,148,210,0.5)] shrink-0"></div>
                  
                  <div className="flex flex-col">
                    <h3 className="text-2xl md:text-4xl font-black text-zinc-900 dark:text-white mb-2 md:mb-3 tracking-tight">
                      {category.name}
                    </h3>
                    <p className="text-sm md:text-base font-medium text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 self-start md:self-auto shrink-0 mt-2 md:mt-0">
                  <div className="h-px w-8 md:w-12 bg-zinc-300 dark:bg-zinc-700 hidden sm:block"></div>
                  <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-4 py-2 rounded-full border border-primary/20">
                    {category.items.length} Products
                  </span>
                </div>
                
                {/* Full width subtle bottom border with primary gradient on the left */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-primary/50 via-zinc-200 dark:via-zinc-800 to-transparent"></div>
              </div>

              {/* Product Grid for this Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12 md:gap-x-8 md:gap-y-16 pt-8 md:pt-12">
                {category.items.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="group flex bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full transition-all duration-300 hover:border-primary/50 relative h-[100px] md:h-[110px] ml-6 md:ml-8"
                  >
                    {/* Left Background Layer with S-Curve */}
                    <div className="absolute left-0 top-0 bottom-0 w-[45%] bg-primary/10 dark:bg-primary/20 group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-colors duration-500 rounded-l-full">
                      <svg 
                        viewBox="0 0 100 100" 
                        preserveAspectRatio="none" 
                        className="absolute top-0 -right-[39px] w-[40px] h-full text-primary/10 dark:text-primary/20 group-hover:text-primary/20 dark:group-hover:text-primary/30 fill-current transition-colors duration-500"
                      >
                        {/* M100,0 starts top right, curves to bottom left 0,100 */}
                        <path d="M100,0 C50,0 50,100 0,100 L0,0 Z" />
                      </svg>
                    </div>

                    {/* Image Container - Absolutely positioned to break out of the card */}
                    <div className="absolute -left-6 md:-left-8 top-1/2 -translate-y-1/2 z-20">
                      <div className="w-[100px] h-[100px] md:w-[120px] md:h-[120px] bg-white rounded-full flex items-center justify-center p-3 shadow-[0_8px_25px_rgba(0,0,0,0.1)] border-[4px] border-white dark:border-zinc-900 group-hover:border-primary/40 transition-all duration-500 relative overflow-hidden">
                        <div 
                          className="w-full h-full bg-contain bg-center bg-no-repeat mix-blend-darken group-hover:scale-110 transition-transform duration-500 relative z-10"
                          style={{ backgroundImage: `url('${item.image}')` }}
                        ></div>
                      </div>
                    </div>

                    {/* Content Container (Right) */}
                    <div className="relative flex flex-col justify-center flex-1 py-3 pr-5 pl-[85px] md:pl-[100px] z-10">
                      <h4 className="text-[13px] md:text-[14px] font-bold text-zinc-900 dark:text-white leading-tight mb-1 group-hover:text-primary transition-colors line-clamp-1">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug line-clamp-2 mb-2">
                        {item.description}
                      </p>
                      
                      <div className="flex items-center gap-1.5 mt-auto text-[9px] font-black uppercase tracking-widest text-primary/80 group-hover:text-primary transition-colors">
                        <span>View</span>
                        <i className="ri-arrow-right-line text-xs transition-transform group-hover:translate-x-1"></i>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
