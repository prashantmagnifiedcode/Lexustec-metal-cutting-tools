"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";

// Define TypeScript interfaces for our accessories data
interface ColletData {
  id: string;
  name: string;
  type: string;
  series: string;
  range: string;
}

interface NutData {
  id: string;
  name: string;
  type: string;
  design: string;
  compatibility: string;
}

interface SpannerData {
  id: string;
  name: string;
  type: string;
  design: string;
  compatibility: string;
}

interface PullStudData {
  id: string;
  name: string;
  type: string;
  model: string;
  coolant: string;
  angles: string;
}

interface DmcColletData {
  id: string;
  name: string;
  type: string;
  model: string;
  compatibility: string;
}

type CatalogItem = 
  | { category: "collet"; data: ColletData }
  | { category: "nuts"; data: NutData }
  | { category: "spanner"; data: SpannerData }
  | { category: "pull-stud"; data: PullStudData }
  | { category: "dmc-collet"; data: DmcColletData };

type TabType = "collet" | "nuts" | "spanner" | "pull-stud" | "dmc-collet";

// Define the static product data
const COLLET_DATA: ColletData[] = [
  { id: "collet-er8", name: "Collet", type: "MILLING", series: "ER 8", range: "1-5 MM" },
  { id: "collet-er11", name: "Collet", type: "MILLING", series: "ER 11", range: "1-7 MM" },
  { id: "collet-er16", name: "Collet", type: "MILLING", series: "ER 16", range: "1-12 MM" },
  { id: "collet-er20", name: "Collet", type: "MILLING", series: "ER 20", range: "1-13 MM" },
  { id: "collet-er25", name: "Collet", type: "MILLING", series: "ER 25", range: "2-16 MM" },
  { id: "collet-er32", name: "Collet", type: "MILLING", series: "ER 32", range: "3-26 MM" },
  { id: "collet-er40", name: "Collet", type: "MILLING", series: "ER 40", range: "3-26 MM" },
  { id: "collet-er50", name: "Collet", type: "MILLING", series: "ER 50", range: "6-34 MM" },
];

const NUT_DATA: NutData[] = [
  { id: "nut-round", name: "Nuts", type: "MILLING", design: "ROUND (UM)", compatibility: "ER 8 / 11 / 16 / 20 / 25 / 32 / 40" },
  { id: "nut-hex", name: "Nuts", type: "MILLING", design: "HEX (A)", compatibility: "ER 8 / 11 / 16 / 20 / 25 / 32 / 40" },
  { id: "nut-mini", name: "Nuts", type: "MILLING", design: "MINI (M)", compatibility: "ER 8 / 11 / 16 / 20 / 25 / 32 / 40" },
];

const SPANNER_DATA: SpannerData[] = [
  { id: "spanner-round", name: "Spanner", type: "MILLING", design: "ROUND (UM)", compatibility: "ER 8 / 11 / 16 / 20 / 25 / 32 / 40" },
  { id: "spanner-hex", name: "Spanner", type: "MILLING", design: "HEX (A)", compatibility: "ER 8 / 11 / 16 / 20 / 25 / 32 / 40" },
  { id: "spanner-mini", name: "Spanner", type: "MILLING", design: "MINI (M)", compatibility: "ER 8 / 11 / 16 / 20 / 25 / 32 / 40" },
];

const PULL_STUD_DATA: PullStudData[] = [
  { id: "pull-bt30", name: "Pull Stud", type: "MILLING", model: "BT30", coolant: "FLAT / THROUGH COOLANT / COOLANT", angles: "45° / 60° / 90°" },
  { id: "pull-bt40", name: "Pull Stud", type: "MILLING", model: "BT40", coolant: "FLAT / THROUGH COOLANT / COOLANT", angles: "45° / 60° / 90°" },
  { id: "pull-bt50", name: "Pull Stud", type: "MILLING", model: "BT50", coolant: "FLAT / THROUGH COOLANT / COOLANT", angles: "45° / 60° / 90°" },
];

const DMC_COLLET_DATA: DmcColletData[] = [
  { id: "dmc-06", name: "DMC Collet", type: "MILLING", model: "DMC06", compatibility: "2 / 3 / 4 / 5 / 6 MM" },
  { id: "dmc-08", name: "DMC Collet", type: "MILLING", model: "DMC08", compatibility: "3 / 4 / 5 / 6 / 8 MM" },
  { id: "dmc-12", name: "DMC Collet", type: "MILLING", model: "DMC12", compatibility: "3 / 4 / 5 / 6 / 7 / 8 / 9 / 10 / 11 / 12 MM" },
];

// Details for each category (images, icons, tags, description)
const CATEGORY_DETAILS = {
  collet: {
    title: "Precision ER Collets",
    description: "Premium spring collets manufactured to high concentricity standards. Designed to hold round-shank cutting tools securely inside ER chucks, offering extreme stability and torque transfer during milling operations.",
    image: "/er_collet_accessory.png",
    icon: "ri-focus-3-line",
    tags: ["High Concentricity", "DIN 6499", "Premium Spring Steel", "Standard & High Precision"],
  },
  nuts: {
    title: "ER Clamping Nuts",
    description: "High-grade clamping nuts designed to secure ER collets inside chuck assemblies. Available in Round (UM), Hex (A), and Mini (M) designs, fully balanced for high-RPM operations.",
    image: "/er_nuts_accessory.png",
    icon: "ri-hexagon-line",
    tags: ["Dynamic Balance", "Anti-Friction Coating", "High RPM", "Thread Grounding"],
  },
  spanner: {
    title: "ER Spanners & Wrenches",
    description: "Specialized wrenches engineered for precise tightening and loosening of ER collet chuck clamping nuts. Prevents slippage, protecting the nut surface and maintaining the spindle alignment.",
    image: "/spanner_accessory.png",
    icon: "ri-wrench-line",
    tags: ["Non-Slip Grip", "High Torque Capacity", "Hardened Alloy Steel", "Anti-Rust Coating"],
  },
  "pull-stud": {
    title: "Retention Knobs / Pull Studs",
    description: "Crucial link between the machine tool spindle drawbar and the tool holder. Manufactured with high-tensile core steel and precision threads to withstand extreme clamping forces.",
    image: "/pull_stud_accessory.png",
    icon: "ri-pin-distance-line",
    tags: ["BT Standard", "Core Hardened Steel", "Through Coolant Options", "Sleek Ground Finish"],
  },
  "dmc-collet": {
    title: "DMC High-Precision Collets",
    description: "Ultra-precision collets built specifically for high-speed machining centers. Features exceptional runout accuracy and uniform clamping force across smaller diameter tool shanks.",
    image: "/dmc_collets_accessory.png",
    icon: "ri-grid-line",
    tags: ["Ultra Runout Tolerance", "High-Speed Machining", "Optimized Grip", "Micro-Milling Compatible"],
  },
};

const heroSlides = ["/hero_inserts.png", "/hero_cnc.png", "/hero_carbide.png"];

export default function ToolAccessoriesCatalog() {
  const [activeTab, setActiveTab] = useState<TabType>("collet");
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
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  
  // RFQ Form State
  const [rfqName, setRfqName] = useState("");
  const [rfqEmail, setRfqEmail] = useState("");
  const [rfqCompany, setRfqCompany] = useState("");
  const [rfqPhone, setRfqPhone] = useState("");
  const [rfqMessage, setRfqMessage] = useState("");
  const [rfqSubmitted, setRfqSubmitted] = useState(false);

  // Add/Remove from Basket
  const handleAddToBasket = (item: CatalogItem) => {
    setInquiryBasket((prev) => {
      const exists = prev.some((i) => {
        if (i.category === item.category) {
          if (i.category === "collet") return i.data.id === (item.data as ColletData).id;
          if (i.category === "nuts") return i.data.id === (item.data as NutData).id;
          if (i.category === "spanner") return i.data.id === (item.data as SpannerData).id;
          if (i.category === "pull-stud") return i.data.id === (item.data as PullStudData).id;
          if (i.category === "dmc-collet") return i.data.id === (item.data as DmcColletData).id;
        }
        return false;
      });
      if (exists) return prev; // Avoid duplicates
      return [...prev, item];
    });
  };

  const handleRemoveFromBasket = (id: string) => {
    setInquiryBasket((prev) => prev.filter((i) => i.data.id !== id));
  };

  const isItemInBasket = (id: string) => {
    return inquiryBasket.some((i) => i.data.id === id);
  };

  // Filtered lists based on active tab and search query
  const filteredCollets = useMemo(() => {
    if (activeTab !== "collet") return [];
    return COLLET_DATA.filter((item) =>
      item.series.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.range.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  const filteredNuts = useMemo(() => {
    if (activeTab !== "nuts") return [];
    return NUT_DATA.filter((item) =>
      item.design.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.compatibility.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  const filteredSpanners = useMemo(() => {
    if (activeTab !== "spanner") return [];
    return SPANNER_DATA.filter((item) =>
      item.design.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.compatibility.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  const filteredPullStuds = useMemo(() => {
    if (activeTab !== "pull-stud") return [];
    return PULL_STUD_DATA.filter((item) =>
      item.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.coolant.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.angles.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  const filteredDmcCollets = useMemo(() => {
    if (activeTab !== "dmc-collet") return [];
    return DMC_COLLET_DATA.filter((item) =>
      item.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.compatibility.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  // Handle RFQ Submit
  const handleRfqSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfqName || !rfqEmail || inquiryBasket.length === 0) return;
    
    // In a real application, you would send this to the server
    console.log("Inquiry submitted:", {
      name: rfqName,
      email: rfqEmail,
      company: rfqCompany,
      phone: rfqPhone,
      message: rfqMessage,
      items: inquiryBasket,
    });
    
    setRfqSubmitted(true);
    setTimeout(() => {
      setInquiryBasket([]);
      setRfqSubmitted(false);
      setIsBasketOpen(false);
      // Reset fields
      setRfqName("");
      setRfqEmail("");
      setRfqCompany("");
      setRfqPhone("");
      setRfqMessage("");
    }, 3000);
  };

  const activeCategory = CATEGORY_DETAILS[activeTab];

  const filteredCount = 
    activeTab === "collet" ? filteredCollets.length : 
    activeTab === "nuts" ? filteredNuts.length : 
    activeTab === "spanner" ? filteredSpanners.length : 
    activeTab === "pull-stud" ? filteredPullStuds.length : 
    filteredDmcCollets.length;

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans pb-24">
      {/* ── FULL-WIDTH HIGH-TECH HERO SECTION WITH AUTO-SCROLLING BG ── */}
      <div className="w-full relative pt-16 pb-28 md:pt-20 md:pb-36 px-6 md:px-12 lg:px-16 flex items-center select-none min-h-[420px] overflow-hidden bg-slate-950 border-b border-slate-900 dark:border-zinc-900">
        
        {/* Background Auto-Scrolling Images */}
        <div className="absolute inset-0 z-0">
          {heroSlides.map((slide, idx) => {
            const isActive = idx === currentHeroSlide;
            return (
              <div
                key={slide}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                  isActive ? "opacity-50" : "opacity-0 pointer-events-none"
                }`}
              >
                <Image
                  src={slide}
                  alt="Tool holder accessories background"
                  fill
                  className="object-cover object-center scale-105"
                  sizes="100vw"
                  priority={idx === 0}
                />
              </div>
            );
          })}
          {/* Black Overlay masks for readability */}
          <div className="absolute inset-0 bg-black/55 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/25 to-black/75 z-20 pointer-events-none" />
          {/* Dot grid pattern */}
          <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:16px_16px] z-30 pointer-events-none" />
        </div>

        {/* Centered Content Container */}
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 w-full relative z-40">
          
          {/* Left Column: Text Details & Stats */}
          <div className="flex-1 max-w-3xl flex flex-col gap-5 text-white">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[9px] font-black uppercase tracking-[0.25em] text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full px-3 py-1 inline-block select-none">
                Tooling Systems & Holders — Accessories
              </span>
              <span className="text-[8px] font-bold text-zinc-400 border border-zinc-800 rounded-full px-2 py-0.5 inline-block uppercase tracking-wider">
                🟢 Live Catalog
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
                Precision Tool Accessories
              </h1>
              <p className="text-xs md:text-sm text-zinc-300 font-semibold leading-relaxed max-w-xl">
                Complement your high-performance tool holders and machine spindle configurations with premium, high-accuracy accessories. Engineered to eliminate runout, increase clamping torque, and maintain long-term production tolerances.
              </p>
            </div>

            {/* Technical stats blocks */}
            <div className="grid grid-cols-3 gap-3 max-w-lg mt-1.5">
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Concentricity</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">&lt; 0.003 mm</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Balance</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">G2.5 25K RPM</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Material</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">Alloy Steel</span>
              </div>
            </div>

            {/* Action button triggers */}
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
              <a
                href="/contact?subject=Bulk RFQ for Precision Tool Accessories"
                className="bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 font-extrabold text-xs px-5 py-3.5 rounded-xl transition-all duration-300 active:scale-95"
              >
                Request Bulk SLA Quote
              </a>
            </div>
          </div>

          {/* Right Column: Floating ISO Quality + Animated Accessories SVG */}
          <div className="hidden lg:flex flex-col items-center gap-5">
            {/* Quality Standards floating badge */}
            <div className="flex items-center gap-3.5 bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-xl hover:bg-white/10 transition-colors shadow-lg w-full">
              <div className="w-11 h-11 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                <svg className="w-5.5 h-5.5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase text-zinc-400 tracking-wider">LexusTec Engineering</span>
                <span className="block text-xs font-black text-white">ISO 9001 Certified Quality</span>
              </div>
            </div>

            {/* Animated Collet Silhouette SVG */}
            <div className="relative w-48 h-48 flex items-center justify-center">
              <div className="absolute w-36 h-36 rounded-full bg-blue-500/10 blur-[40px] animate-pulse" />
              <svg viewBox="0 0 120 120" className="w-40 h-40 relative z-10 drop-shadow-2xl" fill="none">
                {/* Collet body double taper */}
                <path 
                  d="M 25 48 L 65 36 L 90 44 L 90 76 L 65 84 L 25 72 Z" 
                  fill="url(#collet-grad)" 
                  stroke="#475569" 
                  strokeWidth="0.8" 
                />
                {/* Center bore line */}
                <line x1="25" y1="60" x2="90" y2="60" stroke="#1e293b" strokeWidth="1.2" strokeDasharray="4,2" />
                
                {/* Alternating slits */}
                <line x1="90" y1="50" x2="38" y2="50" stroke="#3b82f6" strokeWidth="0.8" strokeOpacity="0.8" />
                <line x1="25" y1="55" x2="78" y2="55" stroke="#3b82f6" strokeWidth="0.8" strokeOpacity="0.8" />
                <line x1="90" y1="65" x2="38" y2="65" stroke="#3b82f6" strokeWidth="0.8" strokeOpacity="0.8" />
                <line x1="25" y1="70" x2="78" y2="70" stroke="#3b82f6" strokeWidth="0.8" strokeOpacity="0.8" />
                
                {/* Dimension arrows (decorative) */}
                <line x1="100" y1="44" x2="100" y2="76" stroke="#38bdf8" strokeWidth="0.6" markerEnd="url(#hero-arrow)" markerStart="url(#hero-arrow-s)" />
                <text x="107" y="63" textAnchor="start" fill="#38bdf8" fontSize="6" fontWeight="bold" fontFamily="monospace">D</text>
                
                <line x1="25" y1="92" x2="90" y2="92" stroke="#38bdf8" strokeWidth="0.6" markerEnd="url(#hero-arrow)" markerStart="url(#hero-arrow-s)" />
                <text x="57" y="100" textAnchor="middle" fill="#38bdf8" fontSize="6" fontWeight="bold" fontFamily="monospace">L</text>
                
                <path d="M 65 36 A 25 25 0 0 1 78 39" stroke="#38bdf8" strokeWidth="0.6" strokeDasharray="2,1" />
                <text x="81" y="36" fill="#38bdf8" fontSize="5" fontWeight="bold" fontFamily="monospace">8°</text>
                
                <defs>
                  <linearGradient id="collet-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4b5563" />
                    <stop offset="30%" stopColor="#9ca3af" />
                    <stop offset="50%" stopColor="#d1d5db" />
                    <stop offset="70%" stopColor="#6b7280" />
                    <stop offset="100%" stopColor="#1f2937" />
                  </linearGradient>
                  <marker id="hero-arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="4" markerHeight="4" orient="auto">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
                  </marker>
                  <marker id="hero-arrow-s" viewBox="0 0 10 10" refX="0" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                    <path d="M 10 0 L 0 5 L 10 10 z" fill="#38bdf8" />
                  </marker>
                </defs>
              </svg>
            </div>
          </div>

        </div>
      </div>

      {/* ── MAIN WORKSPACE ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 relative z-20 flex flex-col gap-12 -mt-16 md:-mt-24">
        
        {/* ── PREMIUM NAVIGATION TABS ── */}
        <div className="w-full rounded-2xl overflow-hidden shadow-[0_4px_24px_-4px_rgba(0,0,0,0.1),0_8px_32px_-8px_rgba(18,148,210,0.08)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.4)]">
          {/* Top accent gradient bar */}
          <div className="h-[3px] w-full bg-gradient-to-r from-primary via-primary/60 to-accent" />
          
          <div className="bg-white dark:bg-charcoal border-x border-b border-zinc-200/60 dark:border-zinc-800/60 rounded-b-2xl p-2 select-none">
            <div className="flex flex-wrap lg:grid lg:grid-cols-5 gap-1.5 w-full">
              {(Object.keys(CATEGORY_DETAILS) as TabType[]).map((tab) => {
                const isActive = activeTab === tab;
                const details = CATEGORY_DETAILS[tab];
                
                const label = 
                  tab === "collet" ? "Collet" : 
                  tab === "nuts" ? "Nuts" : 
                  tab === "spanner" ? "Spanner" : 
                  tab === "pull-stud" ? "Pull Stud" : "DMC Collets";

                const subLabel = 
                  tab === "collet" ? "ER 8 – ER 50" : 
                  tab === "nuts" ? "Hex, Round, Mini" : 
                  tab === "spanner" ? "UM, A, M Wrenches" : 
                  tab === "pull-stud" ? "BT30 / 40 / 50" : "DMC06 – DMC12";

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
                      <span className={`font-extrabold text-[13px] tracking-tight leading-tight transition-colors ${
                        isActive ? "text-white dark:text-white" : "text-charcoal dark:text-zinc-300 group-hover:text-charcoal dark:group-hover:text-white"
                      }`}>{label}</span>
                      <span className={`text-[9px] font-bold uppercase tracking-wider transition-colors ${
                        isActive ? "text-zinc-400 dark:text-zinc-400" : "text-zinc-400 dark:text-zinc-600 group-hover:text-zinc-500"
                      }`}>{subLabel}</span>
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
        
          {/* Table Header / Action bar */}
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between select-none">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-md shadow-primary/20">
                  <i className="ri-list-settings-line text-white text-base" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-charcoal dark:text-white tracking-tight leading-tight">
                    Product Specifications
                  </h3>
                  <p className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em]">
                    Select items to build your inquiry
                  </p>
                </div>
              </div>
            </div>

            {/* Search bar & Live count indicator */}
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
                  placeholder="Search specifications..."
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

          {/* Premium Table Container */}
          <div className="w-full overflow-hidden rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white dark:bg-charcoal/30 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.08),0_12px_40px_-8px_rgba(18,148,210,0.06)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.3)]">
            {/* Top accent gradient bar */}
            <div className="h-[3px] w-full bg-gradient-to-r from-primary via-primary/60 to-accent" />
            
            <div className="w-full overflow-x-auto">
            
              {/* RENDER COLLET TABLE */}
              {activeTab === "collet" && (
                <table className="w-full text-left border-collapse select-none">
                  <thead>
                    <tr className="bg-charcoal dark:bg-zinc-900">
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400 first:rounded-tl-none"><span className="flex items-center gap-1.5"><i className="ri-hashtag text-primary/60 text-[9px]" />No.</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-tools-line text-primary/60 text-[9px]" />Product</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-cpu-line text-primary/60 text-[9px]" />Category</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-bar-chart-grouped-line text-primary/60 text-[9px]" />Series</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-ruler-line text-primary/60 text-[9px]" />Size Range</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400 text-right last:rounded-tr-none">Inquiry</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCollets.length > 0 ? (
                      filteredCollets.map((item, idx) => {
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
                                {item.type}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-[13px] font-black text-charcoal dark:text-zinc-100 tracking-tight">{item.series}</td>
                            <td className="px-5 py-4">
                              <span className="text-[12px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/60 px-2.5 py-1 rounded-lg">{item.range}</span>
                            </td>
                            <td className="px-5 py-4 text-right">
                              <button
                                onClick={() => handleAddToBasket({ category: "collet", data: item })}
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
              )}

              {/* RENDER NUTS TABLE */}
              {activeTab === "nuts" && (
                <table className="w-full text-left border-collapse select-none">
                  <thead>
                    <tr className="bg-charcoal dark:bg-zinc-900">
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-hashtag text-primary/60 text-[9px]" />No.</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-tools-line text-primary/60 text-[9px]" />Product</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-cpu-line text-primary/60 text-[9px]" />Category</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-shape-line text-primary/60 text-[9px]" />Design Variant</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-links-line text-primary/60 text-[9px]" />Compatible With</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400 text-right">Inquiry</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredNuts.length > 0 ? (
                      filteredNuts.map((item, idx) => {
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
                                {item.type}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-[13px] font-black text-charcoal dark:text-zinc-100 tracking-tight">{item.design}</td>
                            <td className="px-5 py-4">
                              <span className="text-[12px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/60 px-2.5 py-1 rounded-lg">{item.compatibility}</span>
                            </td>
                            <td className="px-5 py-4 text-right">
                              <button
                                onClick={() => handleAddToBasket({ category: "nuts", data: item })}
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
              )}

              {/* RENDER SPANNER TABLE */}
              {activeTab === "spanner" && (
                <table className="w-full text-left border-collapse select-none">
                  <thead>
                    <tr className="bg-charcoal dark:bg-zinc-900">
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-hashtag text-primary/60 text-[9px]" />No.</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-tools-line text-primary/60 text-[9px]" />Product</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-cpu-line text-primary/60 text-[9px]" />Category</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-shape-line text-primary/60 text-[9px]" />Design Variant</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-links-line text-primary/60 text-[9px]" />Compatible With</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400 text-right">Inquiry</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSpanners.length > 0 ? (
                      filteredSpanners.map((item, idx) => {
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
                                {item.type}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-[13px] font-black text-charcoal dark:text-zinc-100 tracking-tight">{item.design}</td>
                            <td className="px-5 py-4">
                              <span className="text-[12px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/60 px-2.5 py-1 rounded-lg">{item.compatibility}</span>
                            </td>
                            <td className="px-5 py-4 text-right">
                              <button
                                onClick={() => handleAddToBasket({ category: "spanner", data: item })}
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
              )}

              {/* RENDER PULL STUD TABLE */}
              {activeTab === "pull-stud" && (
                <table className="w-full text-left border-collapse select-none">
                  <thead>
                    <tr className="bg-charcoal dark:bg-zinc-900">
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-hashtag text-primary/60 text-[9px]" />No.</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-tools-line text-primary/60 text-[9px]" />Product</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-cpu-line text-primary/60 text-[9px]" />Category</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-bar-chart-grouped-line text-primary/60 text-[9px]" />Taper Model</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-water-flash-line text-primary/60 text-[9px]" />Coolant Type</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-compass-3-line text-primary/60 text-[9px]" />Angles</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400 text-right">Inquiry</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPullStuds.length > 0 ? (
                      filteredPullStuds.map((item, idx) => {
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
                                {item.type}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-[13px] font-black text-charcoal dark:text-zinc-100 tracking-tight">{item.model}</td>
                            <td className="px-5 py-4">
                              <span className="text-[12px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/60 px-2.5 py-1 rounded-lg max-w-[180px] inline-block truncate">{item.coolant}</span>
                            </td>
                            <td className="px-5 py-4">
                              <span className="text-[12px] font-bold text-zinc-500 dark:text-zinc-400 bg-amber-50 dark:bg-accent/10 text-amber-700 dark:text-accent border border-amber-200/40 dark:border-accent/20 px-2.5 py-1 rounded-lg">{item.angles}</span>
                            </td>
                            <td className="px-5 py-4 text-right">
                              <button
                                onClick={() => handleAddToBasket({ category: "pull-stud", data: item })}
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
                        <td colSpan={7} className="px-6 py-16 text-center">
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
              )}

              {/* RENDER DMC COLLET TABLE */}
              {activeTab === "dmc-collet" && (
                <table className="w-full text-left border-collapse select-none">
                  <thead>
                    <tr className="bg-charcoal dark:bg-zinc-900">
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-hashtag text-primary/60 text-[9px]" />No.</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-tools-line text-primary/60 text-[9px]" />Product</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-cpu-line text-primary/60 text-[9px]" />Category</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-bar-chart-grouped-line text-primary/60 text-[9px]" />Model Code</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400"><span className="flex items-center gap-1.5"><i className="ri-ruler-line text-primary/60 text-[9px]" />Inside Diameter</span></th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400 text-right">Inquiry</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredDmcCollets.length > 0 ? (
                      filteredDmcCollets.map((item, idx) => {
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
                                {item.type}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-[13px] font-black text-charcoal dark:text-zinc-100 tracking-tight">{item.model}</td>
                            <td className="px-5 py-4">
                              <span className="text-[12px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/60 px-2.5 py-1 rounded-lg">{item.compatibility}</span>
                            </td>
                            <td className="px-5 py-4 text-right">
                              <button
                                onClick={() => handleAddToBasket({ category: "dmc-collet", data: item })}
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
              )}

            </div>
            
            {/* Bottom table footer */}
            <div className="px-5 py-3 bg-zinc-50/80 dark:bg-zinc-900/40 border-t border-zinc-200/50 dark:border-zinc-800/50 flex items-center justify-between">
              <span className="text-[9px] font-bold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest flex items-center gap-1.5">
                <i className="ri-shield-check-line text-primary/50 text-[10px]" />
                All products ISO 9001 certified
              </span>
              <span className="text-[9px] font-bold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest">
                LexusTec Precision Engineering
              </span>
            </div>
          </div>

        </div>

        {/* ── COMPACT PRODUCT DETAIL STRIP ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          
          {/* Product Image (4 columns - compact) */}
          <div className="lg:col-span-4 bg-gradient-to-br from-zinc-50 via-white to-zinc-100/50 dark:from-charcoal/40 dark:via-charcoal/20 dark:to-zinc-950/30 border border-zinc-200/50 dark:border-zinc-800/60 rounded-2xl p-5 flex flex-col items-center justify-center relative overflow-hidden group min-h-[260px]">
            {/* Subtle rotating ring */}
            <svg className="absolute w-52 h-52 text-primary/5 dark:text-primary/8 animate-spin pointer-events-none" style={{ animationDuration: '35s' }} viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="0.6">
              <circle cx="100" cy="100" r="90" strokeDasharray="4,6" />
              <circle cx="100" cy="100" r="60" strokeDasharray="2,4" />
            </svg>

            {/* Corner brackets */}
            <div className="absolute top-3 left-3 w-3 h-3 border-t-[1.5px] border-l-[1.5px] border-primary/20" />
            <div className="absolute top-3 right-3 w-3 h-3 border-t-[1.5px] border-r-[1.5px] border-primary/20" />
            <div className="absolute bottom-3 left-3 w-3 h-3 border-b-[1.5px] border-l-[1.5px] border-primary/20" />
            <div className="absolute bottom-3 right-3 w-3 h-3 border-b-[1.5px] border-r-[1.5px] border-primary/20" />

            {/* Mini tech labels */}
            <span className="absolute top-3 left-8 text-[7px] font-bold text-zinc-400 dark:text-zinc-600 font-mono uppercase">TOL: &lt; 0.005</span>
            <span className="absolute top-3 right-8 text-[7px] font-bold text-zinc-400 dark:text-zinc-600 font-mono uppercase">BAL: G2.5</span>

            <div className="relative w-44 h-44 transition-transform duration-500 group-hover:scale-105 select-none">
              <Image
                src={activeCategory.image}
                alt={activeCategory.title}
                fill
                priority
                className="object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.08)] dark:drop-shadow-[0_10px_24px_rgba(0,0,0,0.35)]"
                sizes="(max-width: 768px) 100vw, 25vw"
              />
            </div>
            
            {/* Ambient glow */}
            <div className="absolute w-32 h-32 bg-primary/8 dark:bg-primary/15 rounded-full blur-[50px] -z-10 pointer-events-none" />
          </div>

          {/* Details & Specs (8 columns) */}
          <div className="lg:col-span-8 flex flex-col justify-between bg-white dark:bg-charcoal/20 border border-zinc-200/50 dark:border-zinc-800/60 rounded-2xl p-5 md:p-6">
            {/* Top: Tags + Title + Description */}
            <div className="flex flex-col gap-3">
              {/* Tags row */}
              <div className="flex flex-wrap gap-1.5 select-none">
                {activeCategory.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="text-[9px] font-extrabold px-2.5 py-0.5 rounded-md bg-primary/6 dark:bg-primary/10 text-primary/80 dark:text-primary/70 border border-primary/10 dark:border-primary/15 tracking-wider uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              {/* Title + description inline */}
              <div>
                <h2 className="text-xl md:text-2xl font-black text-charcoal dark:text-white leading-tight tracking-tight">
                  {activeCategory.title}
                </h2>
                <p className="text-zinc-500 dark:text-zinc-400 text-[13px] leading-relaxed font-medium mt-1.5 max-w-2xl">
                  {activeCategory.description}
                </p>
              </div>

              {/* Spec Grid - 4 items in a row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 mt-1">
                {[
                  { 
                    label: "Material", 
                    val: activeTab === "collet" ? "Spring Steel 65Mn" : 
                         activeTab === "nuts" ? "20CrMnTi Alloy" : 
                         activeTab === "spanner" ? "Forged Carbon" : 
                         activeTab === "pull-stud" ? "Hardened Alloy" : "DMC Steel",
                    icon: "ri-hammer-line",
                    color: "text-primary bg-primary/8 border-primary/12"
                  },
                  { 
                    label: "Hardness", 
                    val: activeTab === "spanner" ? "HRC 42-45" : "HRC 56-58", 
                    icon: "ri-shield-check-line",
                    color: "text-indigo-500 bg-indigo-500/8 border-indigo-500/12"
                  },
                  { 
                    label: "Balance", 
                    val: activeTab === "nuts" || activeTab === "collet" || activeTab === "dmc-collet" ? "G2.5 / 25K RPM" : "Op. Stability", 
                    icon: "ri-radar-line",
                    color: "text-accent bg-accent/8 border-accent/12"
                  },
                  { 
                    label: "Accuracy", 
                    val: activeTab === "collet" ? "< 0.005mm" : 
                         activeTab === "nuts" ? "4H Thread" : 
                         activeTab === "dmc-collet" ? "< 0.003mm" : "ISO Calibrated", 
                    icon: "ri-ruler-2-line",
                    color: "text-emerald-500 bg-emerald-500/8 border-emerald-500/12"
                  }
                ].map((item, idx) => (
                  <div key={idx} className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border ${item.color} transition-all hover:shadow-sm`}>
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${item.color}`}>
                      <i className={`${item.icon} text-sm`} />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[8px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">{item.label}</span>
                      <span className="text-[11px] font-extrabold text-charcoal dark:text-zinc-200 leading-tight truncate">{item.val}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom: Quality badges inline */}
            <div className="mt-4 pt-3.5 border-t border-zinc-100 dark:border-zinc-800/40 flex flex-wrap items-center gap-6 select-none">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-primary/8 text-primary flex items-center justify-center">
                  <i className="ri-shield-check-line text-sm" />
                </div>
                <div>
                  <span className="text-[11px] font-black text-charcoal dark:text-zinc-200 block leading-tight">Quality Certified</span>
                  <span className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500">100% Tested</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-accent/8 text-accent flex items-center justify-center">
                  <i className="ri-speed-up-line text-sm" />
                </div>
                <div>
                  <span className="text-[11px] font-black text-charcoal dark:text-zinc-200 block leading-tight">High Performance</span>
                  <span className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500">Optimal Dynamics</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/8 text-emerald-500 flex items-center justify-center">
                  <i className="ri-recycle-line text-sm" />
                </div>
                <div>
                  <span className="text-[11px] font-black text-charcoal dark:text-zinc-200 block leading-tight">Long Lifespan</span>
                  <span className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500">Wear Resistant</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>


      {/* FLOATING ACTION BUTTON (RFQ BASKET) */}
      {inquiryBasket.length > 0 && (
        <button
          onClick={() => setIsBasketOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer animate-bounce group"
          aria-label="Open inquiry basket"
        >
          <div className="relative">
            <i className="ri-mail-send-line text-2xl group-hover:rotate-12 transition-transform" />
            <span className="absolute -top-3 -right-3 bg-primary text-white text-[10px] font-black w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 border-zinc-900 dark:border-white animate-pulse">
              {inquiryBasket.length}
            </span>
          </div>
        </button>
      )}

      {/* SLIDE-OVER RFQ DRAWER */}
      <div 
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          isBasketOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-xs" 
          onClick={() => setIsBasketOpen(false)}
        />
        
        {/* Drawer Panel */}
        <div 
          className={`absolute top-0 right-0 bottom-0 w-full max-w-lg bg-white dark:bg-zinc-950 shadow-2xl border-l border-zinc-200/50 dark:border-zinc-800/50 flex flex-col transition-transform duration-300 ease-out ${
            isBasketOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="p-6 border-b border-zinc-200/40 dark:border-zinc-800/40 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <i className="ri-file-list-3-line text-primary text-xl" />
              <h3 className="text-lg font-black text-zinc-900 dark:text-white">Inquiry Basket</h3>
              <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full font-bold ml-1">
                {inquiryBasket.length} items
              </span>
            </div>
            <button 
              onClick={() => setIsBasketOpen(false)}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-600 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors"
            >
              <i className="ri-close-line text-xl" />
            </button>
          </div>

          {/* Drawer Body (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
            
            {rfqSubmitted ? (
              /* Success State */
              <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 py-10">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center animate-bounce">
                  <i className="ri-checkbox-circle-fill text-4xl" />
                </div>
                <h4 className="text-xl font-black text-zinc-900 dark:text-white">Inquiry Sent Successfully</h4>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs leading-relaxed">
                  Thank you! Your Request for Quote (RFQ) has been compiled. Our engineering sales team will review your specifications and reach out shortly.
                </p>
              </div>
            ) : (
              <>
                {/* List of Selected Items */}
                <div className="flex flex-col gap-3">
                  <h4 className="text-xs font-black text-zinc-400 uppercase tracking-wider">Selected Accessories</h4>
                  <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1 border border-zinc-200/30 dark:border-zinc-800/30 p-2 rounded-xl bg-zinc-50/50 dark:bg-zinc-900/10">
                    {inquiryBasket.map((item) => {
                      const id = item.data.id;
                      let specStr = "";
                      if (item.category === "collet") specStr = `Series: ${(item.data as ColletData).series} | Range: ${(item.data as ColletData).range}`;
                      else if (item.category === "nuts") specStr = `Design: ${(item.data as NutData).design}`;
                      else if (item.category === "spanner") specStr = `Design: ${(item.data as SpannerData).design}`;
                      else if (item.category === "pull-stud") specStr = `Model: ${(item.data as PullStudData).model} | Coolant: ${(item.data as PullStudData).coolant}`;
                      else if (item.category === "dmc-collet") specStr = `Model: ${(item.data as DmcColletData).model} | Range: ${(item.data as DmcColletData).compatibility}`;

                      return (
                        <div key={id} className="flex items-center justify-between gap-4 p-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
                          <div className="flex-1 min-w-0">
                            <span className="text-xs font-bold text-zinc-900 dark:text-white truncate block">
                              {item.data.name} ({item.category === "pull-stud" ? (item.data as PullStudData).model : item.category === "collet" ? (item.data as ColletData).series : item.category === "dmc-collet" ? (item.data as DmcColletData).model : (item.data as NutData).design})
                            </span>
                            <span className="text-[10px] text-zinc-500 dark:text-zinc-400 block mt-0.5 truncate">
                              {specStr}
                            </span>
                          </div>
                          <button
                            onClick={() => handleRemoveFromBasket(id)}
                            className="p-1 text-zinc-400 hover:text-red-500 rounded-md hover:bg-red-500/10 transition-colors"
                            aria-label="Remove item"
                          >
                            <i className="ri-delete-bin-line" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* RFQ Form */}
                <form onSubmit={handleRfqSubmit} className="flex flex-col gap-4">
                  <h4 className="text-xs font-black text-zinc-400 uppercase tracking-wider border-b border-zinc-200/40 dark:border-zinc-800/40 pb-2">
                    Request for Quote Details
                  </h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="rfq-name" className="text-xs font-extrabold text-zinc-700 dark:text-zinc-300">Name *</label>
                      <input 
                        id="rfq-name"
                        type="text" 
                        required 
                        value={rfqName}
                        onChange={(e) => setRfqName(e.target.value)}
                        placeholder="John Doe"
                        className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary text-zinc-900 dark:text-white"
                      />
                    </div>
                    
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="rfq-email" className="text-xs font-extrabold text-zinc-700 dark:text-zinc-300">Email *</label>
                      <input 
                        id="rfq-email"
                        type="email" 
                        required 
                        value={rfqEmail}
                        onChange={(e) => setRfqEmail(e.target.value)}
                        placeholder="john@company.com"
                        className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary text-zinc-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="rfq-company" className="text-xs font-extrabold text-zinc-700 dark:text-zinc-300">Company Name</label>
                      <input 
                        id="rfq-company"
                        type="text" 
                        value={rfqCompany}
                        onChange={(e) => setRfqCompany(e.target.value)}
                        placeholder="Acme Corp"
                        className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary text-zinc-900 dark:text-white"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="rfq-phone" className="text-xs font-extrabold text-zinc-700 dark:text-zinc-300">Phone Number</label>
                      <input 
                        id="rfq-phone"
                        type="tel" 
                        value={rfqPhone}
                        onChange={(e) => setRfqPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-primary text-zinc-900 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-message" className="text-xs font-extrabold text-zinc-700 dark:text-zinc-300">Specifications / Quantities / Comments</label>
                    <textarea 
                      id="rfq-message"
                      rows={3} 
                      value={rfqMessage}
                      onChange={(e) => setRfqMessage(e.target.value)}
                      placeholder="Specify required quantities, surface coatings or custom sizes if any..."
                      className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-3 py-2.5 text-xs focus:outline-none focus:border-primary text-zinc-900 dark:text-white resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 bg-primary hover:bg-primary/95 text-white font-bold text-center py-3 rounded-xl text-sm transition-all active:scale-95 cursor-pointer shadow-md flex items-center justify-center gap-2"
                  >
                    <i className="ri-send-plane-fill" />
                    <span>Submit Request for Quote</span>
                  </button>
                </form>
              </>
            )}

          </div>
        </div>
      </div>

      </div>
    
  );
}
