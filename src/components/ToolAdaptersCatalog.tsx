"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";

// Define TypeScript interfaces for our adapters data
interface AdapterData {
  id: string;
  name: string;
  type: string;
  compatibility: string;
  series: string;
  lengths: string;
}

type CatalogItem = 
  | { category: "collet-chuck"; data: AdapterData }
  | { category: "face-mill"; data: AdapterData }
  | { category: "side-lock"; data: AdapterData }
  | { category: "dmc"; data: AdapterData }
  | { category: "power-milling"; data: AdapterData }
  | { category: "hydro-grip"; data: AdapterData }
  | { category: "baby-collet"; data: AdapterData }
  | { category: "reduction-socket"; data: AdapterData };

type TabType = 
  | "collet-chuck" 
  | "face-mill" 
  | "side-lock" 
  | "dmc" 
  | "power-milling" 
  | "hydro-grip" 
  | "baby-collet" 
  | "reduction-socket";

// Define the static product data
const COLLET_CHUCK_DATA: AdapterData[] = [
  { id: "cc-1", name: "Collet Chuck Adapter", type: "MILLING", compatibility: "BT30 / BT40 / BT50", series: "ER 8/11/16/20/25/32/40/50", lengths: "60 / 70 / 100 / 150 / 200 / 250 / 300 mm" },
];

const FACE_MILL_DATA: AdapterData[] = [
  { id: "fm-1", name: "Face Mill Adapter", type: "MILLING", compatibility: "BT30 / BT40 / BT50", series: "FMB 22/27/32/40/50", lengths: "50 / 90 / 100 / 150 / 200 / 250 / 300 mm" },
];

const SIDE_LOCK_DATA: AdapterData[] = [
  { id: "sl-1", name: "Side Lock Adapter", type: "MILLING", compatibility: "BT30 / BT40 / BT50", series: "SLA 16/20/25/32/40/50", lengths: "70 / 100 / 150 / 200 / 250 / 300 mm" },
];

const DMC_DATA: AdapterData[] = [
  { id: "dmc-1", name: "DMC Adapter", type: "MILLING", compatibility: "BT40 / BT50", series: "DMC 06/08/12", lengths: "90 / 120 / 150 / 200 / 250 mm" },
];

const POWER_MILLING_DATA: AdapterData[] = [
  { id: "pm-1", name: "Power Milling Chuck", type: "MILLING", compatibility: "BT40 / BT50", series: "PMC 20/25/32", lengths: "90 / 105 / 120 mm" },
];

const HYDRO_GRIP_DATA: AdapterData[] = [
  { id: "hg-1", name: "Hydro Grip Chuck Sleeve", type: "MILLING", compatibility: "HC 12/20/32", series: "Precision Sleeves", lengths: "Standard" },
];

const BABY_COLLET_DATA: AdapterData[] = [
  { id: "bc-1", name: "Baby Collet Chuck", type: "MILLING", compatibility: "BT30 / BT40", series: "BBT 30/40", lengths: "60 / 90 / 120 mm" },
];

const REDUCTION_SOCKET_DATA: AdapterData[] = [
  { id: "rs-1", name: "Milling Reduction Socket", type: "MILLING", compatibility: "MT1 / MT2 / MT3", series: "Reduction", lengths: "Standard" },
];

// Combine into a map for easy access
const DATA_MAP: Record<TabType, AdapterData[]> = {
  "collet-chuck": COLLET_CHUCK_DATA,
  "face-mill": FACE_MILL_DATA,
  "side-lock": SIDE_LOCK_DATA,
  "dmc": DMC_DATA,
  "power-milling": POWER_MILLING_DATA,
  "hydro-grip": HYDRO_GRIP_DATA,
  "baby-collet": BABY_COLLET_DATA,
  "reduction-socket": REDUCTION_SOCKET_DATA,
};

// Details for each category
const CATEGORY_DETAILS: Record<TabType, { title: string, description: string, icon: string, tags: string[] }> = {
  "collet-chuck": {
    title: "Collet Chuck Adapters",
    description: "High-precision ER collet chuck adapters designed for secure clamping and minimal runout in demanding milling operations.",
    icon: "ri-focus-3-line",
    tags: ["ER Standard", "BT Compatible", "High Balance", "Multi-Length"],
  },
  "face-mill": {
    title: "Face Mill Adapters",
    description: "Robust face mill arbors (FMB) engineered to transmit high torque for heavy-duty roughing and finishing face milling tasks.",
    icon: "ri-disc-line",
    tags: ["High Torque", "FMB Series", "Rigid Design", "Vibration Damping"],
  },
  "side-lock": {
    title: "Side Lock Adapters",
    description: "SLA end mill holders providing extreme clamping rigidity through side locking screws. Ideal for heavy roughing.",
    icon: "ri-lock-2-line",
    tags: ["Weldon Flat", "Heavy Roughing", "SLA Standard", "Secure Grip"],
  },
  "dmc": {
    title: "DMC Adapters",
    description: "Ultra-precision DMC chuck adapters designed for high-speed machining and micro-milling applications.",
    icon: "ri-grid-line",
    tags: ["High Speed", "Micro-Milling", "Low Runout", "BT Compatible"],
  },
  "power-milling": {
    title: "Power Milling Chucks",
    description: "Heavy-duty power milling chucks delivering massive gripping force to prevent tool pull-out during aggressive cuts.",
    icon: "ri-battery-charge-line",
    tags: ["High Grip Force", "Heavy Duty", "Anti Pull-Out", "PMC Series"],
  },
  "hydro-grip": {
    title: "Hydro Grip Sleeves",
    description: "Hydraulic expansion chuck sleeves for unparalleled concentricity and vibration dampening.",
    icon: "ri-water-flash-line",
    tags: ["Hydraulic", "Vibration Damping", "Extreme Precision", "Easy Handling"],
  },
  "baby-collet": {
    title: "Baby Collet Chucks",
    description: "Compact collet chucks for accessing deep cavities and tight spaces with small diameter tools.",
    icon: "ri-organization-chart",
    tags: ["Compact Design", "Deep Access", "Small Tools", "High Speed"],
  },
  "reduction-socket": {
    title: "Reduction Sockets",
    description: "Precision milling reduction sockets and Morse taper adapters for flexible tooling configurations.",
    icon: "ri-node-tree",
    tags: ["Morse Taper", "Versatile", "Adaptable", "Precision Ground"],
  },
};

const heroSlides = ["/lexustec_Adaptor.png",'/lexustec_hydro_grip.png','/lexustec_baby_collect_chuck.png'];

export default function ToolAdaptersCatalog() {
  const [activeTab, setActiveTab] = useState<TabType>("collet-chuck");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);
  
  // Inquiry Basket State
  const [inquiryBasket, setInquiryBasket] = useState<CatalogItem[]>([]);
  
  // RFQ Form State
  const [rfqName, setRfqName] = useState("");
  const [rfqEmail, setRfqEmail] = useState("");

  const handleAddToBasket = (category: TabType, item: AdapterData) => {
    setInquiryBasket((prev) => {
      const exists = prev.some((i) => i.data.id === item.id);
      if (exists) return prev;
      return [...prev, { category, data: item } as CatalogItem];
    });
  };

  const isItemInBasket = (id: string) => {
    return inquiryBasket.some((i) => i.data.id === id);
  };

  const filteredData = useMemo(() => {
    const data = DATA_MAP[activeTab];
    return data.filter((item) =>
      item.series.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.compatibility.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.lengths.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  const activeCategory = CATEGORY_DETAILS[activeTab];
  const filteredCount = filteredData.length;

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans pb-24">
      {/* ── FULL-WIDTH HIGH-TECH HERO SECTION WITH AUTO-SCROLLING BG ── */}
      <div className="w-full relative pt-16 pb-28 md:pt-20 md:pb-36 px-6 md:px-12 lg:px-16 flex items-center select-none min-h-[420px] overflow-hidden bg-slate-950 border-b border-slate-900 dark:border-zinc-900">
        <div className="absolute inset-0 z-0">
          {heroSlides.map((slide, idx) => {
            const isActive = idx === currentHeroSlide;
            return (
              <div
                key={slide}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                  isActive ? "opacity-70" : "opacity-0 pointer-events-none"
                }`}
              >
                <Image
                  src={slide}
                  alt="Tool adapters background"
                  fill
                  className="object-cover object-center scale-105"
                  sizes="100vw"
                  priority={idx === 0}
                />
              </div>
            );
          })}
          <div className="absolute inset-0 bg-black/55 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/25 to-black/75 z-20 pointer-events-none" />
          <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:16px_16px] z-30 pointer-events-none" />
        </div>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 w-full relative z-40">
          <div className="flex-1 max-w-3xl flex flex-col gap-5 text-white">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[9px] font-black uppercase tracking-[0.25em] text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1 inline-block select-none">
                Tooling Systems & Holders — Adapters
              </span>
              <span className="text-[8px] font-bold text-zinc-400 border border-zinc-800 rounded-full px-2 py-0.5 inline-block uppercase tracking-wider">
                🟢 Live Catalog
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
                Precision Tool Adapters
              </h1>
              <p className="text-xs md:text-sm text-zinc-300 font-semibold leading-relaxed max-w-xl">
                Bridge the gap between your spindle and cutting tools with our premium range of precision adapters. From Collet Chucks to Face Mill arbors, engineered for maximum rigidity and zero runout.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-lg mt-1.5">
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Runout</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">&lt; 0.003 mm</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Balance</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">G2.5 25K RPM</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Standard</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">BT/ISO/DIN</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-2">
              <a
                href="#catalog-table"
                className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs px-5 py-3.5 rounded-xl transition-all duration-300 active:scale-95 flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/20 hover:shadow-blue-600/30"
              >
                Browse Catalog
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN WORKSPACE ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 relative z-20 flex flex-col gap-12 -mt-16 md:-mt-24">
        
        {/* ── PREMIUM NAVIGATION TABS ── */}
        <div className="w-full rounded-2xl overflow-hidden shadow-[0_4px_24px_-4px_rgba(0,0,0,0.1),0_8px_32px_-8px_rgba(18,148,210,0.08)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.4)]">
          <div className="h-[3px] w-full bg-gradient-to-r from-primary via-primary/60 to-accent" />
          
          <div className="bg-white dark:bg-charcoal border-x border-b border-zinc-200/60 dark:border-zinc-800/60 rounded-b-2xl p-2 select-none">
            <div className="flex flex-wrap lg:grid lg:grid-cols-4 gap-1.5 w-full">
              {(Object.keys(CATEGORY_DETAILS) as TabType[]).map((tab) => {
                const isActive = activeTab === tab;
                const details = CATEGORY_DETAILS[tab];
                
                return (
                  <button
                    key={tab}
                    onClick={() => {
                      setActiveTab(tab);
                      setSearchQuery("");
                    }}
                    className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative cursor-pointer text-left flex-1 min-w-[150px] ${
                      isActive 
                        ? "bg-gradient-to-br from-charcoal to-charcoal/90 dark:from-zinc-800 dark:to-zinc-800/90 shadow-lg shadow-charcoal/10 dark:shadow-black/20" 
                        : "hover:bg-zinc-50 dark:hover:bg-zinc-800/30"
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0 transition-all duration-300 ${
                      isActive 
                        ? "bg-primary/20 text-primary shadow-sm shadow-primary/10" 
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500 group-hover:bg-primary/8 group-hover:text-primary/70"
                    }`}>
                      <i className={`${details.icon} transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />
                    </div>
                    <div className="flex flex-col pr-2 min-w-0">
                      <span className={`font-extrabold text-[12px] tracking-tight leading-tight transition-colors truncate ${
                        isActive ? "text-white dark:text-white" : "text-charcoal dark:text-zinc-300 group-hover:text-charcoal dark:group-hover:text-white"
                      }`}>{details.title}</span>
                    </div>
                    {isActive && (
                      <div className="absolute top-0 left-3 right-3 h-[2.5px] bg-gradient-to-r from-primary via-primary to-primary/40 rounded-b-full" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── PREMIUM CATALOG TABLE & FILTERING ── */}
        <div id="catalog-table" className="w-full flex flex-col gap-5 scroll-mt-24">
        
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between select-none">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md shadow-primary/20">
                  <i className={`${activeCategory.icon} text-white text-base`} />
                </div>
                <div>
                  <h3 className="text-lg font-black text-charcoal dark:text-white tracking-tight leading-tight">
                    {activeCategory.title} Specifications
                  </h3>
                  <p className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em]">
                    {activeCategory.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-primary/5 to-primary/10 dark:from-primary/10 dark:to-primary/5 border border-primary/15 dark:border-primary/20 text-[10px] font-extrabold text-primary dark:text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/60 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                </span>
                {filteredCount} {filteredCount === 1 ? 'Result' : 'Results'}
              </span>
              <div className="relative w-full md:w-80 group">
                <input
                  type="text"
                  placeholder="Search series or sizes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white dark:bg-charcoal/80 border-2 border-zinc-200/80 dark:border-zinc-700/60 rounded-xl px-4 py-3 pl-11 text-[13px] font-semibold focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-all text-charcoal dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 shadow-sm hover:shadow-md hover:border-zinc-300 dark:hover:border-zinc-600"
                />
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-md bg-zinc-100 dark:bg-zinc-700 flex items-center justify-center group-focus-within:bg-primary/10 transition-colors">
                  <i className="ri-search-line text-zinc-400 group-focus-within:text-primary text-xs transition-colors" />
                </div>
              </div>
            </div>
          </div>

          <div className="w-full overflow-hidden rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white dark:bg-charcoal/30 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.08),0_12px_40px_-8px_rgba(18,148,210,0.06)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.3)]">
            <div className="h-[3px] w-full bg-gradient-to-r from-primary via-primary/60 to-accent" />
            
            <div className="w-full overflow-x-auto">
              <table className="w-full text-left border-collapse select-none">
                <thead>
                  <tr className="bg-charcoal dark:bg-zinc-900">
                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400 first:rounded-tl-none"><span className="flex items-center gap-1.5"><i className="ri-hashtag text-primary/60 text-[9px]" />No.</span></th>
                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-tools-line text-primary/60 text-[9px]" />Product</span></th>
                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-links-line text-primary/60 text-[9px]" />Compatibility</span></th>
                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-bar-chart-grouped-line text-primary/60 text-[9px]" />Series</span></th>
                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-ruler-line text-primary/60 text-[9px]" />Lengths (mm)</span></th>
                    <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400 text-right last:rounded-tr-none">Inquiry</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.length > 0 ? (
                    filteredData.map((item, idx) => {
                      const inBasket = isItemInBasket(item.id);
                      return (
                        <tr key={item.id} className={`${idx % 2 === 0 ? 'bg-white dark:bg-transparent' : 'bg-zinc-50/70 dark:bg-white/[0.02]'} hover:bg-primary/[0.04] dark:hover:bg-primary/[0.06] border-b border-zinc-100 dark:border-zinc-800/40 last:border-b-0 transition-all duration-200 group`}>
                          <td className="px-5 py-4">
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[10px] font-black text-zinc-400 dark:text-zinc-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">{String(idx + 1).padStart(2, '0')}</span>
                          </td>
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2.5">
                              <div className="w-2 h-2 rounded-full bg-gradient-to-br from-primary to-primary/40 shadow-sm shadow-primary/20 group-hover:scale-125 transition-transform" />
                              <span className="text-[13px] font-extrabold text-charcoal dark:text-white tracking-tight">{item.name}</span>
                            </div>
                          </td>
                          <td className="px-5 py-4">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary/8 text-primary border border-primary/15 rounded-lg font-extrabold text-[10px] tracking-wider uppercase">
                              <i className="ri-settings-3-line text-[9px]" />
                              {item.compatibility}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-[13px] font-black text-charcoal dark:text-zinc-100 tracking-tight">{item.series}</td>
                          <td className="px-5 py-4">
                            <span className="text-[12px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/60 px-2.5 py-1 rounded-lg">{item.lengths}</span>
                          </td>
                          <td className="px-5 py-4 text-right">
                            <button
                              onClick={() => handleAddToBasket(activeTab, item)}
                              disabled={inBasket}
                              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[10px] font-black tracking-wider uppercase transition-all duration-300 ${
                                inBasket 
                                  ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-700/40 cursor-default" 
                                  : "bg-gradient-to-r from-primary to-primary/85 hover:from-primary/90 hover:to-primary text-white shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.96] cursor-pointer hover:-translate-y-0.5"
                              }`}
                            >
                              {inBasket ? (
                                <>
                                  <i className="ri-checkbox-circle-fill text-[11px]" />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <i className="ri-add-circle-line text-[11px]" />
                                  <span>Add to RFQ</span>
                                </>
                              )}
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-16 text-center">
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                            <i className="ri-search-eye-line text-xl text-zinc-300 dark:text-zinc-600" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-zinc-400 dark:text-zinc-500">No matching results</p>
                            <p className="text-[11px] text-zinc-300 dark:text-zinc-600 mt-0.5">Try adjusting your search terms</p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
