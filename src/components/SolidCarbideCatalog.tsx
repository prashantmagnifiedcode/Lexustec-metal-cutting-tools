"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";

// Define the structure of a Solid Carbide tool configuration
interface ToolConfig {
  id: string;
  name: string;
  type: "endmill" | "ball-nose";
  series: "Standard" | "Long" | "Extra Long";
  size: number; // in mm
  flutes: "2F" | "3F" | "4F";
  hardness: "45 HRC" | "55 HRC" | "65 HRC";
  imagePaths: string[];
}

interface SolidCarbideCatalogProps {
  toolType: "endmill" | "ball-nose";
}

// Generate engineering measurements based on size and series
const getToolDimensions = (size: number, series: "Standard" | "Long" | "Extra Long") => {
  let overallLength = 50;
  let fluteLength = 15;

  if (series === "Standard") {
    if (size <= 3) { overallLength = 50; fluteLength = size * 3; }
    else if (size <= 6) { overallLength = 50; fluteLength = 15; }
    else if (size <= 8) { overallLength = 60; fluteLength = 20; }
    else if (size <= 12) { overallLength = 75; fluteLength = 30; }
    else { overallLength = 100; fluteLength = 45; }
  } else if (series === "Long") {
    if (size <= 3) { overallLength = 75; fluteLength = size * 5; }
    else if (size <= 6) { overallLength = 75; fluteLength = 25; }
    else if (size <= 8) { overallLength = 100; fluteLength = 35; }
    else if (size <= 12) { overallLength = 100; fluteLength = 45; }
    else { overallLength = 150; fluteLength = 75; }
  } else { // Extra Long
    if (size <= 3) { overallLength = 100; fluteLength = size * 8; }
    else if (size <= 6) { overallLength = 100; fluteLength = 35; }
    else if (size <= 8) { overallLength = 150; fluteLength = 55; }
    else if (size <= 12) { overallLength = 150; fluteLength = 75; }
    else { overallLength = 200; fluteLength = 100; }
  }

  return {
    d: `${size}.0 mm`, // Shank diameter matches cutting diameter for solid carbide
    D: `${size}.0 mm`, // Cutting diameter
    L: `${overallLength} mm`, // Overall length
    l: `${fluteLength} mm`, // Flute length
    helix: size <= 3 ? "30°" : "35°",
    tolerance: "h6",
    coating: "TiAlN Multi-Layer Nano-Coating",
  };
};

// Workpiece material data and cutting speed recommendations
const workpieceMaterials = [
  { id: "P", name: "Steel & Steel Alloys (<30 HRC)", color: "bg-blue-600 text-white", border: "border-blue-500", text: "text-blue-500", Vc45: 140, Vc55: 180, Vc65: 220, fz: 0.04 },
  { id: "H", name: "Hardened Steels (45-65 HRC)", color: "bg-red-600 text-white", border: "border-red-500", text: "text-red-500", Vc45: 0, Vc55: 70, Vc65: 110, fz: 0.02 },
  { id: "M", name: "Stainless Steel (300/400 Series)", color: "bg-amber-600 text-white", border: "border-amber-500", text: "text-amber-500", Vc45: 90, Vc55: 120, Vc65: 150, fz: 0.03 },
  { id: "K", name: "Cast Iron (GG & GGG)", color: "bg-purple-600 text-white", border: "border-purple-500", text: "text-purple-500", Vc45: 120, Vc55: 150, Vc65: 180, fz: 0.05 },
  { id: "N", name: "Aluminum & Non-Ferrous Alloys", color: "bg-emerald-600 text-white", border: "border-emerald-500", text: "text-emerald-500", Vc45: 350, Vc55: 500, Vc65: 600, fz: 0.08 },
];

function CatalogContent({ toolType }: SolidCarbideCatalogProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const configCardRef = useRef<HTMLDivElement>(null);

  // URL state synchronization
  const initialSeries = (searchParams.get("series") as "Standard" | "Long" | "Extra Long") || "Standard";
  const initialHardness = (searchParams.get("hardness") as "45 HRC" | "55 HRC" | "65 HRC") || "55 HRC";
  const initialFlutes = (searchParams.get("flutes") as "2F" | "3F" | "4F") || "4F";
  const initialSize = searchParams.get("size") ? Number(searchParams.get("size")) : 6;

  // React State variables
  const [selectedSeries, setSelectedSeries] = useState<"Standard" | "Long" | "Extra Long">(initialSeries);
  const [selectedHardness, setSelectedHardness] = useState<"45 HRC" | "55 HRC" | "65 HRC">(initialHardness);
  const [selectedFlutes, setSelectedFlutes] = useState<"2F" | "3F" | "4F">(initialFlutes);
  const [selectedSize, setSelectedSize] = useState<number>(initialSize);
  const [selectedProduct, setSelectedProduct] = useState<ToolConfig | null>(null);

  // Interactive View: "photo" or "blueprint"
  const [activeView, setActiveView] = useState<"photo" | "blueprint">("photo");
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [hoveredDimension, setHoveredDimension] = useState<string | null>(null);

  // Photo hover magnification zoom
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isZooming, setIsZooming] = useState(false);

  // Active material for machining parameters console
  const [activeMaterial, setActiveMaterial] = useState<string>("P");

  // Sync state with URL query parameters for SEO and sharing
  useEffect(() => {
    const params = new URLSearchParams();
    params.set("series", selectedSeries);
    params.set("hardness", selectedHardness);
    params.set("flutes", selectedFlutes);
    params.set("size", selectedSize.toString());
    router.replace(`?${params.toString()}`, { scroll: false });
  }, [selectedSeries, selectedHardness, selectedFlutes, selectedSize, router]);

  // Reset active photo index on series change
  useEffect(() => {
    setActivePhotoIndex(0);
  }, [selectedSeries]);

  // Sizes array defined in the sheet requirements (1-20mm)
  const sizes = [1, 2, 3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20];

  // Hardness theme mapping
  const hardnessTheme = {
    "45 HRC": {
      glow: "shadow-[0_0_25px_rgba(16,185,129,0.25)] dark:shadow-[0_0_40px_rgba(16,185,129,0.15)] border-emerald-500/30 dark:border-emerald-500/20",
      glowBg: "rgba(16,185,129,0.15)",
      text: "text-emerald-600 dark:text-emerald-400",
      bg: "bg-emerald-500/10 dark:bg-emerald-500/5",
      border: "border-emerald-500/20 dark:border-emerald-500/10",
      solidBg: "bg-emerald-500",
      hex: "#10B981"
    },
    "55 HRC": {
      glow: "shadow-[0_0_25px_rgba(245,158,11,0.25)] dark:shadow-[0_0_40px_rgba(245,158,11,0.15)] border-amber-500/30 dark:border-amber-500/20",
      glowBg: "rgba(245,158,11,0.15)",
      text: "text-amber-600 dark:text-amber-400",
      bg: "bg-amber-500/10 dark:bg-amber-500/5",
      border: "border-amber-500/20 dark:border-amber-500/10",
      solidBg: "bg-amber-500",
      hex: "#F59E0B"
    },
    "65 HRC": {
      glow: "shadow-[0_0_25px_rgba(239,68,68,0.25)] dark:shadow-[0_0_40px_rgba(239,68,68,0.15)] border-rose-500/30 dark:border-rose-500/20",
      glowBg: "rgba(239,68,68,0.15)",
      text: "text-rose-600 dark:text-rose-400",
      bg: "bg-rose-500/10 dark:bg-rose-500/5",
      border: "border-rose-500/20 dark:border-rose-500/10",
      solidBg: "bg-rose-500",
      hex: "#EF4444"
    }
  };

  const getProductImage = (series: "Standard" | "Long" | "Extra Long") => {
    if (toolType === "endmill") {
      if (series === "Standard") return ["/endmill_standard.png"];
      if (series === "Long") return ["/endmill_long_1.png", "/endmill_long_2.png"];
      return ["/endmill_extralong.png"];
    } else {
      if (series === "Standard") return ["/ballnose_standard.png"];
      if (series === "Long") return ["/ballnose_long.png"];
      return ["/ballnose_extralong.png"];
    }
  };

  // Compile active tool details based on selected filters
  const generateCurrentTool = (): ToolConfig => {
    const images = getProductImage(selectedSeries);
    const prefix = toolType === "endmill" ? "EM" : "BN";
    const seriesShort = selectedSeries === "Standard" ? "STD" : selectedSeries === "Long" ? "LNG" : "XLG";
    const hardnessVal = selectedHardness.split(" ")[0];
    const sizeFormatted = selectedSize.toString().padStart(2, '0');
    
    return {
      id: `${prefix}-${seriesShort}-${sizeFormatted}-${selectedFlutes}-${hardnessVal}`,
      name: `${selectedSeries} Series Solid Carbide ${toolType === "endmill" ? "End Mill" : "Ball Nose"} - Ø${selectedSize}.0mm`,
      type: toolType,
      series: selectedSeries,
      size: selectedSize,
      flutes: selectedFlutes,
      hardness: selectedHardness,
      imagePaths: images,
    };
  };

  const currentTool = generateCurrentTool();
  const currentTheme = hardnessTheme[selectedHardness];
  const specs = getToolDimensions(selectedSize, selectedSeries);

  // Math calculator logic for machining parameters
  const getMachiningParameters = () => {
    const material = workpieceMaterials.find(m => m.id === activeMaterial);
    if (!material) return { rpm: 0, feedRate: 0, vc: 0, fz: 0, incompatible: false };

    let Vc = material.Vc55;
    if (selectedHardness === "45 HRC") Vc = material.Vc45;
    if (selectedHardness === "65 HRC") Vc = material.Vc65;

    // Hardened steel not compatible with 45 HRC tools
    if (material.id === "H" && selectedHardness === "45 HRC") {
      return { rpm: 0, feedRate: 0, vc: 0, fz: 0, incompatible: true };
    }

    const D = selectedSize;
    const z = Number(selectedFlutes.replace("F", ""));
    const fz = material.fz;

    const rpm = Math.round((Vc * 1000) / (Math.PI * D));
    const feedRate = Math.round(rpm * fz * z);

    return { rpm, feedRate, vc: Vc, fz, incompatible: false };
  };

  const calculatorResults = getMachiningParameters();

  // Handle Photo Gallery Hover Zoom
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  // SVG Flute Cross-section icon renderer for buttons
  const renderFluteIcon = (flutesCount: 2 | 3 | 4) => {
    const angles = flutesCount === 2 ? [0, 180] : flutesCount === 3 ? [0, 120, 240] : [0, 90, 180, 270];
    return (
      <svg className="w-5 h-5 shrink-0 transition-transform group-hover:rotate-12 duration-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="12" r="9" className="stroke-zinc-300 dark:stroke-zinc-700" strokeDasharray="2,2" />
        <circle cx="12" cy="12" r="2.5" className="fill-current stroke-none" />
        {angles.map((ang) => (
          <path
            key={ang}
            d="M 12 3 C 12 7.5 8 11.5 12 12"
            transform={`rotate(${ang} 12 12)`}
            stroke="currentColor"
            fill="none"
          />
        ))}
      </svg>
    );
  };

  // Dimensions of SVG Tool Drawing
  const xCenter = 220;
  const yCenter = 110;
  
  const lVal = parseFloat(specs.L);
  const flVal = parseFloat(specs.l);
  
  // Scale pixels based on dynamic proportions
  const toolLengthPixels = 185 + ((lVal - 50) / 150) * 115;
  const fluteLengthPixels = (flVal / lVal) * toolLengthPixels;
  
  const toolHeight = 32 + (selectedSize * 1.8);
  const radius = toolHeight / 2;
  const xStart = xCenter - (toolLengthPixels / 2);
  const xEnd = xCenter + (toolLengthPixels / 2);
  const xFluteStart = xEnd - fluteLengthPixels;
  const yTop = yCenter - radius;
  const yBottom = yCenter + radius;

  // Tool SVG path definitions
  const endMillBodyPath = `M ${xStart} ${yTop + 2} Q ${xStart} ${yTop} ${xStart + 2} ${yTop} L ${xEnd} ${yTop} L ${xEnd} ${yBottom} L ${xStart + 2} ${yBottom} Q ${xStart} ${yBottom} ${xStart} ${yBottom - 2} Z`;
  const ballNoseBodyPath = `M ${xStart} ${yTop + 2} Q ${xStart} ${yTop} ${xStart + 2} ${yTop} L ${xEnd - radius} ${yTop} A ${radius} ${radius} 0 0 1 ${xEnd} ${yCenter} A ${radius} ${radius} 0 0 1 ${xEnd - radius} ${yBottom} L ${xStart + 2} ${yBottom} Q ${xStart} ${yBottom} ${xStart} ${yBottom - 2} Z`;
  const activeToolPath = toolType === "endmill" ? endMillBodyPath : ballNoseBodyPath;

  // Helix Lines inside SVG
  const renderHelixLines = () => {
    const lines = [];
    const spacing = fluteLengthPixels / 3.5;
    for (let i = 0; i < 4; i++) {
      const startX = xFluteStart + i * spacing;
      lines.push(
        <path
          key={i}
          d={`M ${startX} ${yTop} C ${startX + spacing/2} ${yTop}, ${startX + spacing/2} ${yBottom}, ${startX + spacing} ${yBottom}`}
          stroke={currentTheme.hex}
          strokeWidth="1.5"
          strokeOpacity="0.35"
          fill="none"
          clipPath="url(#tool-clip)"
        />
      );
    }
    
    // Add additional curves converging at tip for Ball Nose
    if (toolType === "ball-nose") {
      lines.push(
        <path
          key="tip1"
          d={`M ${xEnd - radius} ${yTop} Q ${xEnd - radius/2} ${yTop} ${xEnd} ${yCenter}`}
          stroke={currentTheme.hex}
          strokeWidth="1.5"
          strokeOpacity="0.4"
          fill="none"
          clipPath="url(#tool-clip)"
        />,
        <path
          key="tip2"
          d={`M ${xEnd - radius} ${yBottom} Q ${xEnd - radius/2} ${yBottom} ${xEnd} ${yCenter}`}
          stroke={currentTheme.hex}
          strokeWidth="1.5"
          strokeOpacity="0.4"
          fill="none"
          clipPath="url(#tool-clip)"
        />
      );
    }
    return lines;
  };

  // Helper styles for interactive blueprint dimensions
  const getDimStyle = (key: string) => {
    const isHovered = hoveredDimension === key;
    const isToleranceMatch = hoveredDimension === "tolerance" && (key === "d" || key === "body");
    const isCoatingMatch = hoveredDimension === "coating" && (key === "l" || key === "body");
    
    const isActive = isHovered || isToleranceMatch || isCoatingMatch;
    
    return {
      stroke: isActive ? currentTheme.hex : "currentColor",
      strokeWidth: isActive ? 2.5 : 1.2,
      opacity: hoveredDimension === null ? 0.75 : isActive ? 1 : 0.25,
      fill: isActive ? currentTheme.hex : "currentColor",
    };
  };

  // Math dials configurations
  const rpmPercent = Math.min(100, Math.max(0, (calculatorResults.rpm / 15000) * 100));
  const feedPercent = Math.min(100, Math.max(0, (calculatorResults.feedRate / 3000) * 100));

  const renderGauge = (value: number, unit: string, title: string, percent: number, color: string) => {
    const dialRadius = 32;
    const circ = 2 * Math.PI * dialRadius;
    const strokeOffset = circ - (percent / 100) * circ;
    return (
      <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-200/50 dark:border-zinc-800 flex flex-col items-center justify-center relative shadow-md transition-all duration-300 hover:shadow-lg group">
        <svg className="w-24 h-24 transform -rotate-90">
          <circle cx="48" cy="48" r={dialRadius} className="stroke-zinc-100 dark:stroke-zinc-800" strokeWidth="6.5" fill="none" />
          <circle
            cx="48"
            cy="48"
            r={dialRadius}
            stroke={color}
            strokeWidth="6.5"
            fill="none"
            strokeDasharray={circ}
            strokeDashoffset={strokeOffset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center mt-[-6px]">
          <span className="text-sm font-black text-zinc-900 dark:text-white leading-none">
            {value.toLocaleString()}
          </span>
          <span className="text-[9px] font-bold text-zinc-400 mt-1 uppercase tracking-wider">{unit}</span>
        </div>
        <span className="text-[10px] font-extrabold text-zinc-500 dark:text-zinc-400 mt-3 group-hover:text-zinc-800 dark:group-hover:text-zinc-200 transition-colors uppercase tracking-wider">{title}</span>
      </div>
    );
  };

  const handleRowClick = (sizeVal: number) => {
    setSelectedSize(sizeVal);
    configCardRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Hero background auto-scrolling slides
  const heroSlides = [
    "/hero_carbide.png",
    "/hero_cnc.png",
    "/hero_inserts.png"
  ];
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
                  alt="Solid carbide tooling background"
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
                {toolType === "endmill" ? "End Milling" : "Ball Nose Profiling"} — Solid Carbide
              </span>
              <span className="text-[8px] font-bold text-zinc-400 border border-zinc-800 rounded-full px-2 py-0.5 inline-block uppercase tracking-wider">
                🟢 Live Configurator
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
                Solid Carbide {toolType === "endmill" ? "End Mills" : "Ball Noses"}
              </h1>
              <p className="text-xs md:text-sm text-zinc-300 font-semibold leading-relaxed max-w-xl">
                Industrial-grade ultra-fine micro-grain solid carbide milling cutters. Engineered for high-performance profiling, slotting, roughing, and mirror-finish operations across hardened steels up to 65 HRC.
              </p>
            </div>

            {/* Technical stats blocks */}
            <div className="grid grid-cols-3 gap-3 max-w-lg mt-1.5">
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Substrate</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">Micrograin</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Coating</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">TiAlN Nano</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Tolerance</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">h6 Class</span>
              </div>
            </div>

            {/* Action button triggers */}
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <a
                href="#tool-configurator"
                className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs px-5 py-3.5 rounded-xl transition-all duration-300 active:scale-95 flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/20 hover:shadow-blue-600/30"
              >
                Open Configurator
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
              <a
                href={`/contact?subject=Bulk RFQ for Solid Carbide ${toolType === "endmill" ? "End Mills" : "Ball Noses"}`}
                className="bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 font-extrabold text-xs px-5 py-3.5 rounded-xl transition-all duration-300 active:scale-95"
              >
                Request Bulk SLA Quote
              </a>
            </div>
          </div>

          {/* Right Column: Floating ISO Quality + Animated Tool Silhouette */}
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

            {/* Animated Endmill Silhouette SVG */}
            <div className="relative w-48 h-48 flex items-center justify-center">
              <div className="absolute w-36 h-36 rounded-full bg-blue-500/10 blur-[40px] animate-pulse" />
              <svg viewBox="0 0 120 120" className="w-40 h-40 relative z-10 drop-shadow-2xl" fill="none">
                {/* Shank */}
                <rect x="15" y="48" width="50" height="24" rx="2" fill="url(#hero-shank-grad)" stroke="#475569" strokeWidth="0.8" />
                {/* Flute body */}
                <rect x="65" y="44" width="38" height="32" rx={toolType === "ball-nose" ? "16" : "2"} fill="url(#hero-flute-grad)" stroke="#3b82f6" strokeWidth="0.6" strokeOpacity="0.5" />
                {/* Helix lines */}
                <path d="M70 44 C75 55, 75 65, 80 76" stroke="#60a5fa" strokeWidth="0.8" strokeOpacity="0.4" fill="none" />
                <path d="M78 44 C83 55, 83 65, 88 76" stroke="#60a5fa" strokeWidth="0.8" strokeOpacity="0.4" fill="none" />
                <path d="M86 44 C91 55, 91 65, 96 76" stroke="#60a5fa" strokeWidth="0.8" strokeOpacity="0.4" fill="none" />
                {/* Dimension arrows (decorative) */}
                <line x1="15" y1="85" x2="103" y2="85" stroke="#38bdf8" strokeWidth="0.6" markerEnd="url(#hero-arrow)" markerStart="url(#hero-arrow-s)" />
                <text x="59" y="93" textAnchor="middle" fill="#38bdf8" fontSize="6" fontWeight="bold" fontFamily="monospace">L</text>
                <line x1="65" y1="35" x2="103" y2="35" stroke="#38bdf8" strokeWidth="0.6" markerEnd="url(#hero-arrow)" markerStart="url(#hero-arrow-s)" />
                <text x="84" y="32" textAnchor="middle" fill="#38bdf8" fontSize="6" fontWeight="bold" fontFamily="monospace">l</text>
                <defs>
                  <linearGradient id="hero-shank-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6b7280" />
                    <stop offset="50%" stopColor="#d1d5db" />
                    <stop offset="100%" stopColor="#374151" />
                  </linearGradient>
                  <linearGradient id="hero-flute-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4b5563" />
                    <stop offset="30%" stopColor="#9ca3af" />
                    <stop offset="70%" stopColor="#6b7280" />
                    <stop offset="100%" stopColor="#1f2937" />
                  </linearGradient>
                  <marker id="hero-arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="4" markerHeight="4" orient="auto">
                    <path d="M0 0 L10 5 L0 10z" fill="#38bdf8" />
                  </marker>
                  <marker id="hero-arrow-s" viewBox="0 0 10 10" refX="0" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                    <path d="M10 0 L0 5 L10 10z" fill="#38bdf8" />
                  </marker>
                </defs>
              </svg>
            </div>
          </div>

        </div>
      </div>

      {/* ── MAIN CONFIGURATOR WORKSPACE ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-24 -mt-20 md:-mt-28 relative z-20">
        
        {/* Glassmorphic Configurator Panel */}
        <div ref={configCardRef} id="tool-configurator" className="bg-zinc-100/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800/80 rounded-[2rem] p-6 md:p-8 flex flex-col gap-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            
            {/* LEFT FILTER SECTION */}
            <div className="md:col-span-7 flex flex-col justify-between gap-6">
              
              {/* Filter 1: Series Selector (Cards) */}
              <div>
                <h3 className="text-xs font-extrabold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-3.5 flex items-center gap-1.5">
                  <span className="w-1.5 h-3 bg-primary rounded-full" />
                  Select Tool Series
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {(["Standard", "Long", "Extra Long"] as const).map((ser) => (
                    <button
                      key={ser}
                      onClick={() => setSelectedSeries(ser)}
                      className={`group flex flex-col items-center justify-center p-4 rounded-2xl border text-center transition-all cursor-pointer select-none ${
                        selectedSeries === ser
                          ? "bg-primary text-white border-primary font-bold scale-[1.02]"
                          : "bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-750 text-charcoal dark:text-zinc-300 border-zinc-200/80 dark:border-zinc-800"
                      }`}
                    >
                      <span className="text-sm font-black tracking-tight">{ser}</span>
                      <span className={`text-[9px] mt-1 transition-opacity ${selectedSeries === ser ? "text-white/80" : "text-zinc-400 dark:text-zinc-500"}`}>
                        {ser === "Standard" ? "General Profiling" : ser === "Long" ? "Deep Reach" : "Extra Deep Pocket"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Filter 2: Hardness & Flutes Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Tool Hardness */}
                <div>
                  <h3 className="text-xs font-extrabold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-3.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-3 bg-primary rounded-full" />
                    Target Hardness (HRC)
                  </h3>
                  <div className="flex gap-2">
                    {(["45 HRC", "55 HRC", "65 HRC"] as const).map((hrc) => {
                      const active = selectedHardness === hrc;
                      return (
                        <button
                          key={hrc}
                          onClick={() => setSelectedHardness(hrc)}
                          className={`flex-1 py-3 px-3 rounded-2xl border text-xs font-extrabold tracking-tight transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 select-none ${
                            active
                              ? `bg-white dark:bg-zinc-900 border-${hrc === "45 HRC" ? "emerald-500" : hrc === "55 HRC" ? "accent" : "rose-500"} text-${hrc === "45 HRC" ? "emerald-500" : hrc === "55 HRC" ? "accent" : "rose-500"} scale-[1.02] border-2`
                              : "bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-750 text-charcoal dark:text-zinc-400 border-zinc-200/80 dark:border-zinc-800"
                          }`}
                        >
                          <span>{hrc} Rated</span>
                          <span className={`text-[8px] font-medium opacity-75 ${active ? "" : "text-zinc-400"}`}>
                            {hrc === "45 HRC" ? "Medium Steels" : hrc === "55 HRC" ? "Alloy/Alum" : "Hard Steels"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Flute count */}
                <div>
                  <h3 className="text-xs font-extrabold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-3.5 flex items-center gap-1.5">
                    <span className="w-1.5 h-3 bg-primary rounded-full" />
                    Number of Flutes
                  </h3>
                  <div className="flex gap-2">
                    {([2, 3, 4] as const).map((fl) => {
                      const fluteStr = `${fl}F` as "2F" | "3F" | "4F";
                      const active = selectedFlutes === fluteStr;
                      return (
                        <button
                          key={fluteStr}
                          onClick={() => setSelectedFlutes(fluteStr)}
                          className={`flex-1 py-2.5 px-3 rounded-2xl border text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-2 group select-none ${
                            active
                              ? "bg-charcoal dark:bg-white text-white dark:text-zinc-900 border-charcoal dark:border-white scale-[1.02]"
                              : "bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-750 text-charcoal dark:text-zinc-400 border-zinc-200/80 dark:border-zinc-800"
                          }`}
                        >
                          {renderFluteIcon(fl)}
                          <span>{fluteStr}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Filter 3: Size Selection Grid */}
              <div>
                <h3 className="text-xs font-extrabold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <span className="w-1.5 h-3 bg-primary rounded-full" />
                  Cutting Diameter (Ø)
                </h3>
                <div className="grid grid-cols-4 sm:grid-cols-7 gap-2.5 mt-3.5">
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`py-3 rounded-2xl border text-xs font-black transition-all cursor-pointer flex flex-col items-center justify-center select-none ${
                        selectedSize === sz
                          ? "bg-primary border-primary text-white scale-[1.04]"
                          : "bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-750 text-charcoal dark:text-zinc-400 border-zinc-200/80 dark:border-zinc-800"
                      }`}
                    >
                      <span className={`text-[8px] font-bold ${selectedSize === sz ? "text-white/80" : "text-zinc-400"}`}>DIA</span>
                      <span className="text-sm mt-0.5">{sz}mm</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* RIGHT PRODUCT DISPLAY SECTION (INSPECTION BAY) */}
            <div className="md:col-span-5 flex flex-col h-full">
              <div className={`flex-1 rounded-[2rem] border bg-white dark:bg-zinc-900 p-5 flex flex-col justify-between items-center transition-all duration-500 relative overflow-hidden min-h-[380px] border-zinc-200/80 dark:border-zinc-800`}>
                
                {/* Colored accent bar at top */}
                <div
                  className="absolute top-0 left-0 right-0 h-[3px] z-20"
                  style={{ background: `linear-gradient(90deg, transparent, ${currentTheme.hex}, transparent)` }}
                />

                {/* Subtle grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

                {/* Top bar: badges + view toggle */}
                <div className="w-full flex items-center justify-between z-30 select-none">
                  <div className="flex gap-1.5">
                    <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-md border ${currentTheme.bg} ${currentTheme.text} border-${selectedHardness === "45 HRC" ? "emerald-500/20" : selectedHardness === "55 HRC" ? "amber-500/20" : "rose-500/20"}`}>
                      {selectedHardness}
                    </span>
                    <span className="text-[8px] font-black uppercase px-2 py-1 rounded-md border bg-zinc-50 dark:bg-zinc-800 text-charcoal dark:text-zinc-300 border-zinc-200/80 dark:border-zinc-700">
                      {selectedFlutes}
                    </span>
                    <span className="text-[8px] font-black uppercase px-2 py-1 rounded-md border bg-zinc-50 dark:bg-zinc-800 text-charcoal dark:text-zinc-300 border-zinc-200/80 dark:border-zinc-700">
                      Ø{selectedSize}mm
                    </span>
                  </div>
                  <div className="flex bg-zinc-50 dark:bg-zinc-800 rounded-lg p-0.5 border border-zinc-200/80 dark:border-zinc-700">
                    <button
                      onClick={() => setActiveView("photo")}
                      className={`flex items-center gap-1 px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                        activeView === "photo"
                          ? "bg-primary text-white"
                          : "text-zinc-500 hover:text-charcoal dark:hover:text-zinc-200"
                      }`}
                    >
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      PHOTO
                    </button>
                    <button
                      onClick={() => setActiveView("blueprint")}
                      className={`flex items-center gap-1 px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                        activeView === "blueprint"
                          ? "bg-primary text-white"
                          : "text-zinc-500 hover:text-charcoal dark:hover:text-zinc-200"
                      }`}
                    >
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 01.553-.894L9 2m0 18l6-3m-6 3V2m6 15l5.447 2.724A1 1 0 0022 18.828V8.056a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 2" />
                      </svg>
                      BLUEPRINT
                    </button>
                  </div>
                </div>

                {/* VISUAL VIEWER WINDOW */}
                <div className="flex-1 w-full flex flex-col items-center justify-center mt-3 relative select-none">
                  {/* Decorative glow backing */}
                  <div
                    className="absolute w-32 h-32 rounded-full blur-[50px] opacity-[0.08] pointer-events-none"
                    style={{ backgroundColor: currentTheme.hex }}
                  />

                  {activeView === "photo" ? (
                    /* ── PHOTO VIEW ── */
                    <div className="w-full flex flex-col items-center justify-center">
                      <div
                        className="relative w-full max-w-[240px] h-[190px] flex items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 cursor-zoom-in"
                        onMouseMove={handleMouseMove}
                        onMouseEnter={() => setIsZooming(true)}
                        onMouseLeave={() => setIsZooming(false)}
                      >
                        <Image
                          src={currentTool.imagePaths[activePhotoIndex] || currentTool.imagePaths[0]}
                          alt={currentTool.name}
                          width={180}
                          height={180}
                          unoptimized
                          className="object-contain transition-transform duration-250 ease-out"
                          style={{
                            transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                            transform: isZooming ? "scale(1.8)" : "scale(1)",
                          }}
                        />
                      </div>
                      
                      {/* Photo Thumbnails if multiple images exist (Long series) */}
                      {currentTool.imagePaths.length > 1 && (
                        <div className="flex justify-center gap-2 mt-3 z-20">
                          {currentTool.imagePaths.map((path, idx) => (
                            <button
                              key={idx}
                              onClick={() => setActivePhotoIndex(idx)}
                              className={`w-9 h-9 rounded-lg overflow-hidden border-2 transition-all p-0.5 bg-white dark:bg-zinc-900 cursor-pointer ${
                                activePhotoIndex === idx
                                  ? "border-primary scale-105"
                                  : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 opacity-60 hover:opacity-100"
                              }`}
                            >
                              <Image
                                src={path}
                                alt="Thumbnail"
                                width={36}
                                height={36}
                                unoptimized
                                className="object-contain w-full h-full"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    /* ── DYNAMIC SVG BLUEPRINT VIEW ── */
                    <div className="w-full flex justify-center items-center h-[200px] relative">
                      <svg width="100%" height="200" viewBox="0 0 440 220" className="text-zinc-500 dark:text-zinc-300">
                        <defs>
                          {/* Engineering Drawing Grid */}
                          <pattern id="blueprint-grid" width="18" height="18" patternUnits="userSpaceOnUse">
                            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="0.5" className="dark:stroke-[rgba(255,255,255,0.04)]" />
                          </pattern>
                          <marker id="arrow-start" viewBox="0 0 10 10" refX="0" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 10 0 L 0 5 L 10 10 z" fill="#1294D2" />
                          </marker>
                          <marker id="arrow-end" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M 0 0 L 10 5 L 0 10 z" fill="#1294D2" />
                          </marker>
                          
                          {/* Carbide Tool Texture Gradient */}
                          <linearGradient id="carbide-body" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#4b5563" />
                            <stop offset="25%" stopColor="#6b7280" />
                            <stop offset="50%" stopColor="#d1d5db" />
                            <stop offset="75%" stopColor="#4b5563" />
                            <stop offset="100%" stopColor="#1f2937" />
                          </linearGradient>
                          <clipPath id="tool-clip">
                            <path d={activeToolPath} />
                          </clipPath>
                        </defs>
                        
                        {/* Grid Backing */}
                        <rect width="100%" height="100%" fill="url(#blueprint-grid)" className="rounded-xl" />

                        {/* Outer Glow for coating */}
                        {hoveredDimension === "coating" && (
                          <path
                            d={activeToolPath}
                            fill="none"
                            stroke={currentTheme.hex}
                            strokeWidth="6"
                            className="opacity-40 blur-[4px] transition-all duration-300"
                          />
                        )}

                        {/* Tool Draw */}
                        <path
                          d={activeToolPath}
                          fill="url(#carbide-body)"
                          stroke={getDimStyle("body").stroke}
                          strokeWidth={hoveredDimension === "tolerance" || hoveredDimension === "coating" ? 2.2 : 1.2}
                          className="transition-all duration-300"
                        />

                        {/* Dynamic Helix Lines */}
                        {renderHelixLines()}

                        {/* Dimension Lines (Interactive) */}
                        
                        {/* 1. Overall Length (L) */}
                        <g
                          onMouseEnter={() => setHoveredDimension("L")}
                          onMouseLeave={() => setHoveredDimension(null)}
                          className="cursor-pointer group"
                        >
                          <line
                            x1={xStart + 5}
                            y1={175}
                            x2={xEnd - 5}
                            y2={175}
                            markerStart="url(#arrow-start)"
                            markerEnd="url(#arrow-end)"
                            style={getDimStyle("L")}
                            className="transition-all duration-300"
                          />
                          <line x1={xStart} y1={yBottom + 5} x2={xStart} y2={185} stroke="#1294D2" strokeWidth={0.8} strokeDasharray="3,3" className="opacity-40" />
                          <line x1={xEnd} y1={yBottom + 5} x2={xEnd} y2={185} stroke="#1294D2" strokeWidth={0.8} strokeDasharray="3,3" className="opacity-40" />
                          <text x={(xStart + xEnd) / 2} y={193} textAnchor="middle" style={getDimStyle("L")} className="text-[10px] font-black fill-current tracking-wide font-mono transition-all duration-300">
                            L = {specs.L}
                          </text>
                        </g>

                        {/* 2. Flute Length (l) */}
                        <g
                          onMouseEnter={() => setHoveredDimension("l")}
                          onMouseLeave={() => setHoveredDimension(null)}
                          className="cursor-pointer group"
                        >
                          <line
                            x1={xFluteStart + 5}
                            y1={45}
                            x2={xEnd - 5}
                            y2={45}
                            markerStart="url(#arrow-start)"
                            markerEnd="url(#arrow-end)"
                            style={getDimStyle("l")}
                            className="transition-all duration-300"
                          />
                          <line x1={xFluteStart} y1={yTop - 5} x2={xFluteStart} y2={35} stroke="#1294D2" strokeWidth={0.8} strokeDasharray="3,3" className="opacity-40" />
                          <line x1={xEnd} y1={yTop - 5} x2={xEnd} y2={35} stroke="#1294D2" strokeWidth={0.8} strokeDasharray="3,3" className="opacity-40" />
                          <text x={(xFluteStart + xEnd) / 2} y={35} textAnchor="middle" style={getDimStyle("l")} className="text-[10px] font-black fill-current tracking-wide font-mono transition-all duration-300">
                            l = {specs.l}
                          </text>
                        </g>

                        {/* 3. Cutting Diameter (D) */}
                        <g
                          onMouseEnter={() => setHoveredDimension("D")}
                          onMouseLeave={() => setHoveredDimension(null)}
                          className="cursor-pointer group"
                        >
                          <line
                            x1={xEnd + 25}
                            y1={yTop + 5}
                            x2={xEnd + 25}
                            y2={yBottom - 5}
                            markerStart="url(#arrow-start)"
                            markerEnd="url(#arrow-end)"
                            style={getDimStyle("D")}
                            className="transition-all duration-300"
                          />
                          <line x1={xEnd + 5} y1={yTop} x2={xEnd + 30} y2={yTop} stroke="#1294D2" strokeWidth={0.8} strokeDasharray="3,3" className="opacity-40" />
                          <line x1={xEnd + 5} y1={yBottom} x2={xEnd + 30} y2={yBottom} stroke="#1294D2" strokeWidth={0.8} strokeDasharray="3,3" className="opacity-40" />
                          <text x={xEnd + 34} y={yCenter + 3} textAnchor="start" style={getDimStyle("D")} className="text-[10px] font-black fill-current tracking-wide font-mono transition-all duration-300">
                            D = {specs.D}
                          </text>
                        </g>

                        {/* 4. Shank Diameter (d) */}
                        <g
                          onMouseEnter={() => setHoveredDimension("d")}
                          onMouseLeave={() => setHoveredDimension(null)}
                          className="cursor-pointer group"
                        >
                          <line
                            x1={xStart - 25}
                            y1={yTop + 5}
                            x2={xStart - 25}
                            y2={yBottom - 5}
                            markerStart="url(#arrow-start)"
                            markerEnd="url(#arrow-end)"
                            style={getDimStyle("d")}
                            className="transition-all duration-300"
                          />
                          <line x1={xStart - 5} y1={yTop} x2={xStart - 30} y2={yTop} stroke="#1294D2" strokeWidth={0.8} strokeDasharray="3,3" className="opacity-40" />
                          <line x1={xStart - 5} y1={yBottom} x2={xStart - 30} y2={yBottom} stroke="#1294D2" strokeWidth={0.8} strokeDasharray="3,3" className="opacity-40" />
                          <text x={xStart - 34} y={yCenter + 3} textAnchor="end" style={getDimStyle("d")} className="text-[10px] font-black fill-current tracking-wide font-mono transition-all duration-300">
                            d = {specs.d}
                          </text>
                        </g>

                        {/* 5. Helix Angle */}
                        <g
                          onMouseEnter={() => setHoveredDimension("helix")}
                          onMouseLeave={() => setHoveredDimension(null)}
                          className="cursor-pointer group"
                        >
                          <path
                            d={`M ${xFluteStart + 20} ${yTop} A 18 18 0 0 1 ${xFluteStart + 36} ${yTop + 12}`}
                            fill="none"
                            style={getDimStyle("helix")}
                            className="transition-all duration-300"
                          />
                          <text x={xFluteStart + 42} y={yTop + 10} textAnchor="start" style={getDimStyle("helix")} className="text-[9px] font-black fill-current tracking-wide font-mono transition-all duration-300">
                            {specs.helix} Helix
                          </text>
                        </g>
                      </svg>
                    </div>
                  )}
                </div>

                {/* Product Info & CTA Section */}
                <div className="w-full mt-4 text-center z-10 select-none">
                  {/* SKU mono label */}
                  <span className="text-[9px] font-bold text-zinc-400 tracking-widest font-mono block mb-1">
                    SKU: {currentTool.id}
                  </span>
                  <h2 className="text-base md:text-lg font-black tracking-tight text-charcoal dark:text-white leading-tight">
                    {currentTool.name}
                  </h2>
                  <div className="flex items-center justify-center gap-2 mt-2 flex-wrap">
                    <span className="text-[9px] font-bold text-zinc-500 bg-zinc-50 dark:bg-zinc-800 px-3 py-1 rounded-full border border-zinc-200/80 dark:border-zinc-700">
                      {selectedSeries} Series
                    </span>
                    <span className="text-[9px] font-bold text-zinc-500 bg-zinc-50 dark:bg-zinc-800 px-3 py-1 rounded-full border border-zinc-200/80 dark:border-zinc-700">
                      {selectedFlutes}
                    </span>
                    <span className="text-[9px] font-bold text-zinc-500 bg-zinc-50 dark:bg-zinc-800 px-3 py-1 rounded-full border border-zinc-200/80 dark:border-zinc-700">
                      {specs.tolerance} Tolerance
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-5">
                    <button
                      onClick={() => setSelectedProduct(currentTool)}
                      className="bg-charcoal hover:bg-zinc-800 dark:bg-zinc-700 dark:hover:bg-zinc-600 text-white font-extrabold text-xs py-3 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-[0.98]"
                    >
                      <i className="ri-file-list-3-line text-sm" />
                      Tech Specs
                    </button>
                    
                    <a
                      href={`/contact?subject=RFQ for Solid Carbide ${toolType === "endmill" ? "End Mill" : "Ball Nose"} - ${currentTool.id}&message=Please quote me for ${currentTool.name} (SKU: ${currentTool.id}). Qty: `}
                      className="bg-primary hover:bg-primary/90 text-white font-extrabold text-xs py-3 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1.5 active:scale-[0.98]"
                    >
                      <i className="ri-add-line text-sm" />
                      Request RFQ
                    </a>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

        {/* ── ENGINEERING DATA & CNC CONSOLE ── */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Column 1: Geometric Dimensions */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/80 rounded-2xl overflow-hidden shadow-sm">
            <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800/60 flex items-center gap-2 select-none">
              <div className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M3 6h18M3 14h18M3 18h18" />
                </svg>
              </div>
              <div>
                <h3 className="text-xs font-black text-zinc-900 dark:text-white uppercase tracking-wider">Dimensions</h3>
                <span className="text-[9px] text-zinc-400 font-medium">Geometric specifications</span>
              </div>
            </div>
            
            <div className="p-3 space-y-1.5 select-none">
              {[
                { key: "D", label: "Cutting Diameter", value: specs.D, accent: "border-blue-500" },
                { key: "d", label: "Shank Diameter", value: specs.d, accent: "border-zinc-400" },
                { key: "l", label: "Flute Length", value: specs.l, accent: "border-emerald-500" },
                { key: "L", label: "Overall Length", value: specs.L, accent: "border-amber-500" },
                { key: "tolerance", label: "Shank Tolerance", value: specs.tolerance, accent: "border-violet-500" },
                { key: "helix", label: "Helix Angle", value: specs.helix, accent: "border-cyan-500" },
                { key: "coating", label: "Coating Layer", value: specs.coating, accent: "border-rose-500" }
              ].map((dim) => (
                <div
                  key={dim.key}
                  onMouseEnter={() => setHoveredDimension(dim.key)}
                  onMouseLeave={() => setHoveredDimension(null)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border-l-[3px] transition-all duration-200 cursor-pointer ${dim.accent} ${
                    hoveredDimension === dim.key
                      ? "bg-blue-50/80 dark:bg-blue-500/5 translate-x-1 shadow-sm"
                      : "bg-zinc-50/50 dark:bg-zinc-800/30 hover:bg-zinc-100/60 dark:hover:bg-zinc-800/50"
                  }`}
                >
                  <span className={`text-[11px] font-semibold transition-colors ${
                    hoveredDimension === dim.key ? "text-blue-600 dark:text-blue-400" : "text-zinc-500 dark:text-zinc-400"
                  }`}>
                    <span className="font-black text-zinc-700 dark:text-zinc-300 mr-1">{dim.key}</span>
                    {dim.label}
                  </span>
                  <span className={`text-[11px] font-black transition-colors ${
                    hoveredDimension === dim.key ? "text-blue-600 dark:text-blue-400" : "text-zinc-900 dark:text-white"
                  }`}>{dim.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: CNC Machining Calculator Console */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/80 rounded-2xl overflow-hidden shadow-sm">
            <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800/60 flex items-center justify-between select-none">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-purple-500/10 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xs font-black text-zinc-900 dark:text-white uppercase tracking-wider">CNC Console</h3>
                  <span className="text-[9px] text-zinc-400 font-medium">Live machining parameters</span>
                </div>
              </div>
              
              {/* Material Dropdown */}
              <select
                value={activeMaterial}
                onChange={(e) => setActiveMaterial(e.target.value)}
                className="bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-750 border border-zinc-200 dark:border-zinc-700 rounded-lg text-[9px] font-black py-1.5 px-2.5 text-zinc-700 dark:text-zinc-200 outline-none transition-colors cursor-pointer select-none max-w-[140px] truncate"
              >
                {workpieceMaterials.map((mat) => (
                  <option key={mat.id} value={mat.id}>
                    ISO {mat.id} - {mat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="p-4">
              {calculatorResults.incompatible ? (
                <div className="p-5 text-center text-xs text-rose-500 font-bold bg-rose-500/5 border border-rose-500/20 rounded-xl select-none flex flex-col items-center justify-center gap-2">
                  <svg className="w-7 h-7 text-rose-500 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span className="max-w-[200px] leading-normal text-[10px]">
                    Incompatible: 45 HRC tools cannot machine Hardened Alloys. Use 55/65 HRC.
                  </span>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {/* Gauge Dials */}
                  <div className="grid grid-cols-2 gap-3">
                    {renderGauge(calculatorResults.rpm, "RPM", "Spindle Speed (n)", rpmPercent, "#3b82f6")}
                    {renderGauge(calculatorResults.feedRate, "mm/min", "Feed Rate (Vf)", feedPercent, "#a855f7")}
                  </div>

                  {/* Stat Cards */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-500/5 dark:to-zinc-900 p-3.5 rounded-xl border border-emerald-200/40 dark:border-emerald-500/10 flex flex-col">
                      <span className="text-[8px] font-bold text-emerald-600/60 dark:text-emerald-400/60 uppercase tracking-wider">Vc</span>
                      <span className="text-base font-black text-emerald-600 dark:text-emerald-400 mt-0.5 leading-none">{calculatorResults.vc}</span>
                      <span className="text-[8px] text-zinc-400 mt-1 font-medium">m/min</span>
                    </div>
                    <div className="bg-gradient-to-br from-amber-50 to-white dark:from-amber-500/5 dark:to-zinc-900 p-3.5 rounded-xl border border-amber-200/40 dark:border-amber-500/10 flex flex-col">
                      <span className="text-[8px] font-bold text-amber-600/60 dark:text-amber-400/60 uppercase tracking-wider">fz</span>
                      <span className="text-base font-black text-amber-600 dark:text-amber-400 mt-0.5 leading-none">{calculatorResults.fz}</span>
                      <span className="text-[8px] text-zinc-400 mt-1 font-medium">mm/tooth</span>
                    </div>
                  </div>

                  {/* Formulas */}
                  <div className="bg-zinc-50 dark:bg-zinc-800/30 rounded-xl p-3 border border-zinc-100 dark:border-zinc-800/50 select-none">
                    <span className="text-[8px] font-black uppercase text-zinc-400 tracking-widest block mb-2">Formulas</span>
                    <div className="space-y-1.5 font-mono text-[9px]">
                      <div className="flex justify-between items-center text-zinc-500 dark:text-zinc-400">
                        <span>RPM</span>
                        <span className="font-bold text-blue-500">n = (Vc × 1000) / (π × D)</span>
                      </div>
                      <div className="flex justify-between items-center text-zinc-500 dark:text-zinc-400">
                        <span>Feed</span>
                        <span className="font-bold text-purple-500">Vf = n × fz × z</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Column 3: Applications Guide */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/80 rounded-2xl overflow-hidden shadow-sm">
            <div className="px-5 py-4 border-b border-zinc-100 dark:border-zinc-800/60 flex items-center gap-2 select-none">
              <div className="w-7 h-7 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xs font-black text-zinc-900 dark:text-white uppercase tracking-wider">Applications</h3>
                <span className="text-[9px] text-zinc-400 font-medium">Best practice guides</span>
              </div>
            </div>
            
            <div className="p-4 space-y-3">
              {/* Tip Cards */}
              {[
                {
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  ),
                  color: "text-blue-500 bg-blue-500/10 border-blue-500/20",
                  title: "Slotting & Side Milling",
                  desc: "Use 2F/3F flutes for slotting softer materials like aluminum — massive chip pockets required."
                },
                {
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  ),
                  color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
                  title: "Finishing Operations",
                  desc: "4F flutes deliver maximum core stability — ideal for high-speed finishing up to 65 HRC."
                },
                {
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  ),
                  color: "text-violet-500 bg-violet-500/10 border-violet-500/20",
                  title: "Rigidity Control",
                  desc: `For deep cavities, use ${toolType === "endmill" ? "Long/Extra Long" : "Long"} series with conservative feeds to prevent deflection.`
                },
                {
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  ),
                  color: "text-cyan-500 bg-cyan-500/10 border-cyan-500/20",
                  title: "Tool Life & Coating",
                  desc: "TiAlN nano-coating provides thermal barrier up to 800°C — extends tool life 3× in hardened steels."
                }
              ].map((tip, idx) => (
                <div key={idx} className="flex gap-3 items-start group cursor-default">
                  <div className={`w-8 h-8 rounded-lg ${tip.color} border flex items-center justify-center shrink-0 transition-transform group-hover:scale-110`}>
                    {tip.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[11px] font-extrabold text-zinc-800 dark:text-zinc-200 block leading-tight">{tip.title}</span>
                    <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium leading-snug block mt-0.5">{tip.desc}</span>
                  </div>
                </div>
              ))}

              {/* Warning Callout */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-500/5 dark:to-orange-500/5 border border-amber-200/50 dark:border-amber-500/15 p-3.5 rounded-xl flex items-start gap-2.5 mt-1">
                <svg className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <span className="text-[9.5px] text-amber-800 dark:text-amber-300/90 font-bold leading-snug">
                  Never run 45 HRC tools on hardened steels (&gt;48 HRC). Use 65 HRC rated tools for hardened alloys.
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* ── PREMIUM FULL SPECIFICATIONS TABLE ── */}
        <div className="mt-10 rounded-2xl overflow-hidden border border-zinc-200/60 dark:border-zinc-800/60 bg-white dark:bg-charcoal/30">
          
          {/* Mini Hero Header with Scrolling Background */}
          <div className="relative overflow-hidden h-[130px] md:h-[150px] flex items-end select-none">
            {/* Background image slides */}
            <div className="absolute inset-0 z-0">
              {heroSlides.map((slide, idx) => {
                const isActive = idx === currentHeroSlide;
                return (
                  <div
                    key={`table-hero-${slide}`}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                      isActive ? "opacity-40" : "opacity-0"
                    }`}
                  >
                    <Image
                      src={slide}
                      alt="Catalog background"
                      fill
                      className="object-cover object-center"
                      sizes="100vw"
                    />
                  </div>
                );
              })}
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-charcoal/40 z-10" />
              <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#1294D2_1px,transparent_1px)] [background-size:14px_14px] z-20" />
            </div>

            {/* Content overlay */}
            <div className="relative z-30 w-full px-6 md:px-8 pb-4 flex flex-col sm:flex-row items-end sm:items-end justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
                    <i className="ri-list-settings-line text-primary text-sm" />
                  </div>
                  <span className="text-[8px] font-black uppercase tracking-[0.25em] text-primary">Full Product Catalog</span>
                </div>
                <h3 className="text-lg md:text-xl font-black text-white tracking-tight leading-tight">
                  {selectedSeries} Series — {toolType === "endmill" ? "End Mills" : "Ball Noses"}
                </h3>
                <p className="text-[10px] text-zinc-400 font-medium mt-0.5">
                  All {sizes.length} sizes • {selectedHardness} rated • {selectedFlutes} flutes • Click any row to configure
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[9px] font-black uppercase bg-white/10 text-white border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-md flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/60 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
                  </span>
                  {sizes.length} Configs
                </span>
                <span className={`text-[9px] font-black uppercase px-3 py-1.5 rounded-full backdrop-blur-md ${currentTheme.bg} ${currentTheme.text} ${currentTheme.border} border`}>
                  {selectedHardness}
                </span>
              </div>
            </div>

            {/* Slide indicators */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 flex gap-1.5">
              {heroSlides.map((_, idx) => (
                <div
                  key={`dot-${idx}`}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    idx === currentHeroSlide ? "bg-primary w-4" : "bg-white/25"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Top accent gradient bar */}
          <div className="h-[3px] w-full bg-gradient-to-r from-primary via-primary/60 to-accent" />

          {/* Premium Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse select-none">
              <thead>
                <tr className="bg-charcoal dark:bg-zinc-900">
                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400 w-10 text-center">
                    <span className="flex items-center justify-center gap-1"><i className="ri-hashtag text-primary/60 text-[9px]" />No.</span>
                  </th>
                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5"><i className="ri-barcode-line text-primary/60 text-[9px]" />SKU Code</span>
                  </th>
                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5"><i className="ri-focus-3-line text-primary/60 text-[9px]" />Cutting Ø</span>
                  </th>
                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5"><i className="ri-ruler-line text-primary/60 text-[9px]" />Shank Ø</span>
                  </th>
                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5"><i className="ri-bar-chart-grouped-line text-primary/60 text-[9px]" />Flute Length</span>
                  </th>
                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5"><i className="ri-expand-width-line text-primary/60 text-[9px]" />Overall (L)</span>
                  </th>
                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5"><i className="ri-compass-3-line text-primary/60 text-[9px]" />Helix</span>
                  </th>
                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400 text-right">Inquiry</th>
                </tr>
              </thead>
              <tbody>
                {sizes.map((sz, rowIdx) => {
                  const sizeDim = getToolDimensions(sz, selectedSeries);
                  const isCurrent = selectedSize === sz;
                  
                  const rowSKU = `${toolType === "endmill" ? "EM" : "BN"}-${
                    selectedSeries === "Standard" ? "STD" : selectedSeries === "Long" ? "LNG" : "XLG"
                  }-${sz.toString().padStart(2, "0")}-${selectedFlutes}-${selectedHardness.split(" ")[0]}`;
                  
                  return (
                    <tr
                      key={sz}
                      onClick={() => handleRowClick(sz)}
                      className={`cursor-pointer transition-all duration-200 group border-b border-zinc-100 dark:border-zinc-800/40 last:border-b-0 ${
                        isCurrent
                          ? "bg-primary/[0.06] dark:bg-primary/[0.08] border-l-[3px] border-l-primary"
                          : `${rowIdx % 2 === 0 ? 'bg-white dark:bg-transparent' : 'bg-zinc-50/70 dark:bg-white/[0.02]'} hover:bg-primary/[0.03] dark:hover:bg-primary/[0.04] border-l-[3px] border-l-transparent hover:border-l-primary/40`
                      }`}
                    >
                      <td className="py-3.5 px-5 text-center">
                        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-lg text-[10px] font-black transition-colors ${
                          isCurrent 
                            ? "bg-primary text-white" 
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500 group-hover:bg-primary/10 group-hover:text-primary"
                        }`}>
                          {String(rowIdx + 1).padStart(2, '0')}
                        </span>
                      </td>
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-2">
                          <span className={`text-[11px] font-mono tracking-tight ${isCurrent ? "text-primary font-black" : "text-charcoal dark:text-zinc-300 font-bold"}`}>
                            {rowSKU}
                          </span>
                          {isCurrent && (
                            <span className="relative flex h-2 w-2">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/60 opacity-75" />
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3.5 px-5">
                        <span className={`text-[13px] font-black tracking-tight ${isCurrent ? "text-primary" : "text-charcoal dark:text-white"}`}>{sizeDim.D}</span>
                      </td>
                      <td className="py-3.5 px-5">
                        <span className="text-[12px] font-bold text-zinc-500 dark:text-zinc-400">{sizeDim.d}</span>
                      </td>
                      <td className="py-3.5 px-5">
                        <span className="text-[13px] font-extrabold text-charcoal dark:text-white">{sizeDim.l}</span>
                      </td>
                      <td className="py-3.5 px-5">
                        <span className="text-[13px] font-extrabold text-charcoal dark:text-white">{sizeDim.L}</span>
                      </td>
                      <td className="py-3.5 px-5">
                        <span className="text-[12px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/60 px-2 py-0.5 rounded-md">{sizeDim.helix}</span>
                      </td>
                      <td className="py-3.5 px-5 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleRowClick(sz)}
                            className={`inline-flex items-center gap-1 font-black text-[10px] px-3 py-1.5 rounded-xl border cursor-pointer transition-all duration-200 active:scale-95 ${
                              isCurrent
                                ? "bg-primary/10 text-primary border-primary/20"
                                : "bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 border-zinc-200/50 dark:border-zinc-700/50"
                            }`}
                          >
                            {isCurrent ? (
                              <>
                                <i className="ri-checkbox-circle-fill text-[11px]" />
                                <span>Active</span>
                              </>
                            ) : (
                              <>
                                <i className="ri-cursor-line text-[10px]" />
                                <span>Select</span>
                              </>
                            )}
                          </button>
                          
                          <a
                            href={`/contact?subject=RFQ request for ${rowSKU}&message=Requesting price quote for solid carbide cutter SKU: ${rowSKU}. Qty: `}
                            className="inline-flex items-center gap-1 bg-gradient-to-r from-primary to-primary/85 hover:from-primary/90 hover:to-primary text-white font-black text-[10px] px-3.5 py-1.5 rounded-xl cursor-pointer transition-all duration-200 active:scale-95 hover:-translate-y-0.5 uppercase tracking-wider"
                          >
                            <i className="ri-mail-send-line text-[10px]" />
                            Quote
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          {/* Premium Table footer */}
          <div className="px-5 py-3 bg-zinc-50/80 dark:bg-zinc-900/40 border-t border-zinc-200/50 dark:border-zinc-800/50 flex items-center justify-between select-none">
            <span className="text-[9px] font-bold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest flex items-center gap-1.5">
              <i className="ri-shield-check-line text-primary/50 text-[10px]" />
              {sizes.length} products • {selectedSeries} • {selectedFlutes} • {selectedHardness}
            </span>
            <a
              href={`/contact?subject=Bulk RFQ for ${selectedSeries} Series ${toolType === "endmill" ? "End Mills" : "Ball Noses"}&message=Requesting bulk pricing for all ${sizes.length} sizes in ${selectedSeries} series, ${selectedHardness} rated, ${selectedFlutes}. `}
              className="text-[9px] font-black text-primary hover:text-primary/80 hover:underline flex items-center gap-1 cursor-pointer transition-colors"
            >
              <i className="ri-add-circle-line text-[10px]" />
              Request Bulk RFQ for All Sizes
            </a>
          </div>
        </div>

      </div>

      {/* ── SLIDE-OUT SPEC SHEET / DYNAMIC DRAWER ── */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex justify-end select-none">
          {/* Blur backdrop overlay */}
          <div
            onClick={() => setSelectedProduct(null)}
            className="absolute inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
          />

          {/* Side Drawer Content */}
          <div className="relative w-full max-w-[480px] h-full bg-white dark:bg-zinc-950 shadow-2xl border-l border-zinc-200/50 dark:border-zinc-800/50 flex flex-col z-10 transition-transform duration-300 animate-in slide-in-from-right overflow-y-auto">
            
            {/* HERO HEADER */}
            <div className="relative bg-gradient-to-br from-[#0c1d3a] via-[#09152b] to-[#040b17] px-6 pt-6 pb-7 text-white flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-blue-500 rounded-full animate-pulse" />
                  <span className="text-[9px] font-extrabold text-blue-400 uppercase tracking-[0.2em]">
                    Engineering Spec Sheet
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all cursor-pointer border border-white/5"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div>
                <h2 className="text-xl font-black tracking-tight leading-none text-white">
                  {selectedProduct.name}
                </h2>
                <span className="text-xs text-blue-400 font-bold mt-1.5 block font-mono">
                  SKU Reference: {selectedProduct.id}
                </span>
              </div>

              <div className="flex items-center gap-2 mt-1">
                <span className={`text-[8.5px] font-black px-2.5 py-1 rounded-md border ${currentTheme.bg} ${currentTheme.text} ${currentTheme.border}`}>
                  {selectedProduct.hardness}
                </span>
                <span className="text-[8.5px] font-black px-2.5 py-1 rounded-md border bg-zinc-800 text-zinc-300 border-zinc-700/50">
                  {selectedProduct.flutes} FLUTES
                </span>
                <span className="text-[8.5px] font-black px-2.5 py-1 rounded-md border bg-zinc-800 text-zinc-300 border-zinc-700/50">
                  Ø{selectedProduct.size}.0mm DIA
                </span>
              </div>

              {/* Glowing bottom theme bar */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[3px]"
                style={{ backgroundColor: currentTheme.hex }}
              />
            </div>

            {/* SCROLLABLE FORM & SPECS */}
            <div className="flex-1 flex flex-col gap-6 px-6 py-6 overflow-y-auto">
              
              {/* Product render visual wrapper */}
              <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/30 dark:border-zinc-850 p-6 rounded-2xl flex items-center justify-center relative select-none">
                <div
                  className="absolute w-28 h-28 rounded-full blur-[25px] opacity-10 pointer-events-none"
                  style={{ backgroundColor: currentTheme.hex }}
                />
                
                {selectedProduct.imagePaths.length > 1 ? (
                  <div className="flex gap-4">
                    {selectedProduct.imagePaths.map((p, i) => (
                      <Image
                        key={i}
                        src={p}
                        alt="Product render"
                        width={90}
                        height={130}
                        unoptimized
                        className="object-contain"
                      />
                    ))}
                  </div>
                ) : (
                  <Image
                    src={selectedProduct.imagePaths[0]}
                    alt="Product render"
                    width={150}
                    height={150}
                    unoptimized
                    className="object-contain"
                  />
                )}
              </div>

              {/* Geometry Specs Card */}
              <div className="border border-zinc-200/40 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-zinc-105 dark:bg-zinc-900/50 px-4 py-3 border-b border-zinc-200/30 dark:border-zinc-800 flex items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase text-zinc-500 tracking-wider">Geometric Details</span>
                </div>
                <div className="divide-y divide-zinc-100 dark:divide-zinc-900">
                  {[
                    { l: "Tool Type", v: toolType === "endmill" ? "Solid Carbide End Mill" : "Solid Carbide Ball Nose" },
                    { l: "Series Format", v: selectedProduct.series },
                    { l: "Helix Angle", v: specs.helix },
                    { l: "Tolerance Specification", v: specs.tolerance },
                    { l: "Shank Style", v: "Plain Cylindrical DIN 6535-HA" },
                    { l: "Length of Cut (l)", v: specs.l },
                    { l: "Overall Length (L)", v: specs.L },
                  ].map((x, idx) => (
                    <div key={idx} className="flex justify-between px-4 py-2.5 text-[11px] font-semibold">
                      <span className="text-zinc-500 dark:text-zinc-400">{x.l}</span>
                      <span className="text-zinc-800 dark:text-zinc-100 font-extrabold">{x.v}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* DYNAMIC SPECS CALCULATOR CARD */}
              <div className="border border-zinc-200/45 dark:border-zinc-850 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-zinc-105 dark:bg-zinc-900/50 px-4 py-3 border-b border-zinc-200/30 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <span className="text-[10px] font-extrabold uppercase text-zinc-500 tracking-wider flex items-center gap-1">
                    <svg className="w-3.5 h-3.5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    Cutting Speed Calculator
                  </span>
                </div>

                <div className="p-4 bg-zinc-50/50 dark:bg-zinc-900/20 flex flex-col gap-3">
                  {calculatorResults.incompatible ? (
                    <div className="p-4 text-center text-xs text-rose-500 font-bold bg-rose-500/10 border border-rose-500/20 rounded-xl">
                      Incompatible Tool: 45 HRC tools cannot machine hard/hardened materials. Please select a 55 HRC or 65 HRC rated tool.
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      {/* Vc */}
                      <div className="bg-white dark:bg-zinc-900 p-3 rounded-xl border border-zinc-200/40 dark:border-zinc-800 flex flex-col">
                        <span className="text-[9px] font-bold text-zinc-400 uppercase">Cutting Speed (Vc)</span>
                        <span className="text-base font-black text-emerald-500 mt-1">{calculatorResults.vc} m/min</span>
                      </div>
                      {/* Fz */}
                      <div className="bg-white dark:bg-zinc-900 p-3 rounded-xl border border-zinc-200/40 dark:border-zinc-800 flex flex-col">
                        <span className="text-[9px] font-bold text-zinc-400 uppercase">Feed per Tooth (fz)</span>
                        <span className="text-base font-black text-amber-500 mt-1">{calculatorResults.fz} mm/t</span>
                      </div>
                      {/* Calculated Spindle Speed RPM */}
                      <div className="bg-white dark:bg-zinc-900 p-3 rounded-xl border border-zinc-200/40 dark:border-zinc-800 flex flex-col">
                        <span className="text-[9px] font-bold text-zinc-400 uppercase">Spindle Speed (n)</span>
                        <span className="text-base font-black text-blue-500 mt-1">{calculatorResults.rpm.toLocaleString()} RPM</span>
                      </div>
                      {/* Calculated Feed Rate */}
                      <div className="bg-white dark:bg-zinc-900 p-3 rounded-xl border border-zinc-200/40 dark:border-zinc-800 flex flex-col">
                        <span className="text-[9px] font-bold text-zinc-400 uppercase">Table Feed Rate (Vf)</span>
                        <span className="text-base font-black text-purple-500 mt-1">{calculatorResults.feedRate.toLocaleString()} mm/min</span>
                      </div>
                    </div>
                  )}

                  <span className="text-[8.5px] text-zinc-400/80 font-bold leading-snug mt-1 block">
                    * Parameters calculated dynamically using standard engineering formulas: <br />
                    Spindle Speed $n = (V_c \times 1000) / (\pi \times D)$ • Table Feed Rate $V_f = n \times f_z \times z$.
                  </span>
                </div>
              </div>

            </div>

            {/* DRAWER CTA ACTIONS */}
            <div className="sticky bottom-0 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-t border-zinc-200/60 dark:border-zinc-850 px-6 py-4 flex flex-col gap-2.5 z-20">
              <a
                href={`/contact?subject=RFQ request for ${selectedProduct.name}&message=Hello LexusTec,%0D%0A%0D%0AI would like to receive pricing and availability information for the following tool:%0D%0A-%20Item:%20${selectedProduct.name}%0D%0A-%20SKU:%20${selectedProduct.id}%0D%0A-%20Hardness:%20${selectedProduct.hardness}%0D%0A-%20Flutes:%20${selectedProduct.flutes}%0D%0A-%20Series:%20${selectedProduct.series}%0D%0A%0D%0APlease%20quote%20me%20for%20Qty:%20`}
                onClick={() => setSelectedProduct(null)}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-550 hover:from-blue-700 hover:to-cyan-650 text-white font-extrabold text-xs py-3.5 rounded-xl transition-all text-center flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 active:scale-[0.98]"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Send Request for Quote
              </a>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="w-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800/60 dark:hover:bg-zinc-700/60 text-zinc-500 dark:text-zinc-400 font-extrabold text-[11px] py-3 rounded-xl transition-all text-center cursor-pointer"
              >
                Close Drawer
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default function SolidCarbideCatalog({ toolType }: SolidCarbideCatalogProps) {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <svg className="animate-spin h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-xs font-bold text-zinc-500">Loading catalog system...</span>
        </div>
      </div>
    }>
      <CatalogContent toolType={toolType} />
    </Suspense>
  );
}
