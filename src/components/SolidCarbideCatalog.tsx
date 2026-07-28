"use client";

import React, { useState, useEffect, Suspense } from "react";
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

interface SolidCarbideRow {
  dia: number;
  fluteLength: number;
  shank: number;
  oal: number;
  price55Endmill?: number;
  price65Endmill?: number;
  price55Ball?: number;
  price65Ball?: number;
}

// Real Solid Carbide Endmill & Ball Nose Catalog & Pricing Dataset (from PDF specification sheet)
const solidCarbideData: SolidCarbideRow[] = [
  { dia: 1, fluteLength: 4, shank: 4, oal: 50, price55Endmill: 1020, price65Endmill: 1821, price55Ball: 1122, price65Ball: 2003 },
  { dia: 1.5, fluteLength: 4, shank: 4, oal: 50, price55Endmill: 1020, price65Endmill: 1821, price55Ball: 1122, price65Ball: 2003 },
  { dia: 2, fluteLength: 6, shank: 4, oal: 50, price55Endmill: 1020, price65Endmill: 1821, price55Ball: 1122, price65Ball: 2003 },
  { dia: 2.5, fluteLength: 8, shank: 4, oal: 50, price55Endmill: 1020, price65Endmill: 1821, price55Ball: 1122, price65Ball: 2003 },
  { dia: 3, fluteLength: 8, shank: 3, oal: 50, price55Endmill: 1020, price65Endmill: 1821, price55Ball: 1122, price65Ball: 2003 },
  { dia: 3, fluteLength: 12, shank: 4, oal: 75, price55Endmill: 1796, price65Endmill: 2354, price55Ball: 1975, price65Ball: 2589 },
  { dia: 3, fluteLength: 15, shank: 4, oal: 100, price55Endmill: 2296, price65Endmill: 2992, price55Ball: 2525, price65Ball: 3291 },
  { dia: 3.5, fluteLength: 10, shank: 4, oal: 50, price55Endmill: 1185, price65Endmill: 1980, price55Ball: 1303, price65Ball: 2178 },
  { dia: 4, fluteLength: 11, shank: 4, oal: 50, price55Endmill: 1020, price65Endmill: 1821, price55Ball: 1122, price65Ball: 2003 },
  { dia: 4, fluteLength: 15, shank: 4, oal: 75, price55Endmill: 1796, price65Endmill: 2420, price55Ball: 1975, price65Ball: 2662 },
  { dia: 4, fluteLength: 20, shank: 4, oal: 100, price55Endmill: 2296, price65Endmill: 2992, price55Ball: 2525, price65Ball: 3291 },
  { dia: 5, fluteLength: 13, shank: 6, oal: 50, price55Endmill: 1892, price65Endmill: 3269, price55Ball: 2081, price65Ball: 3595 },
  { dia: 5, fluteLength: 20, shank: 6, oal: 75, price55Endmill: 3408, price65Endmill: 4382, price55Ball: 3748, price65Ball: 4820 },
  { dia: 5, fluteLength: 25, shank: 6, oal: 100, price55Endmill: 4396, price65Endmill: 5658, price55Ball: 4396, price65Ball: 6223 },
  { dia: 5, fluteLength: 45, shank: 6, oal: 150, price55Endmill: 6812, price65Endmill: 9622, price55Ball: 7493, price65Ball: 10584 },
  { dia: 6, fluteLength: 15, shank: 6, oal: 50, price55Endmill: 1892, price65Endmill: 3269, price55Ball: 2081, price65Ball: 3595 },
  { dia: 6, fluteLength: 24, shank: 6, oal: 75, price55Endmill: 3408, price65Endmill: 4382, price55Ball: 3748, price65Ball: 420 },
  { dia: 6, fluteLength: 30, shank: 6, oal: 100, price55Endmill: 4396, price65Endmill: 5658, price55Ball: 4835, price65Ball: 6223 },
  { dia: 6, fluteLength: 50, shank: 6, oal: 150, price55Endmill: 6812, price65Endmill: 9622, price55Ball: 7439, price65Ball: 10584 },
  { dia: 6, fluteLength: 70, shank: 6, oal: 200, price55Ball: 11952, price65Ball: 13147 },
  { dia: 8, fluteLength: 20, shank: 8, oal: 60, price55Endmill: 3656, price65Endmill: 5786, price55Ball: 4021, price65Ball: 6364 },
  { dia: 8, fluteLength: 30, shank: 8, oal: 75, price55Endmill: 5636, price65Endmill: 7057, price55Ball: 6199, price65Ball: 7762 },
  { dia: 8, fluteLength: 30, shank: 8, oal: 100, price55Endmill: 7368, price65Endmill: 8857, price55Ball: 8104, price65Ball: 9742 },
  { dia: 8, fluteLength: 45, shank: 8, oal: 150, price55Endmill: 11100, price65Endmill: 14432, price55Ball: 12210, price65Ball: 15875 },
  { dia: 8, fluteLength: 70, shank: 8, oal: 200, price55Ball: 16544, price65Ball: 18198 },
  { dia: 10, fluteLength: 25, shank: 10, oal: 75, price55Endmill: 7052, price65Endmill: 9834, price55Ball: 7757, price65Ball: 10817 },
  { dia: 10, fluteLength: 40, shank: 10, oal: 100, price55Endmill: 10568, price65Endmill: 12711, price55Ball: 11624, price65Ball: 13982 },
  { dia: 10, fluteLength: 50, shank: 10, oal: 150, price55Endmill: 15656, price65Endmill: 18814, price55Ball: 17221, price65Ball: 20695 },
  { dia: 10, fluteLength: 70, shank: 10, oal: 200, price55Ball: 23540, price65Ball: 25894 },
  { dia: 12, fluteLength: 30, shank: 12, oal: 75, price55Endmill: 10052, price65Endmill: 13468, price55Ball: 11057, price65Ball: 14814 },
  { dia: 12, fluteLength: 45, shank: 12, oal: 100, price55Endmill: 14836, price65Endmill: 17432, price55Ball: 16319, price65Ball: 19175 },
  { dia: 12, fluteLength: 45, shank: 12, oal: 150, price55Endmill: 22116, price65Endmill: 25119, price55Ball: 24327, price65Ball: 27630 },
  { dia: 12, fluteLength: 70, shank: 12, oal: 200, price55Ball: 31596, price65Ball: 34755 },
  { dia: 14, fluteLength: 45, shank: 14, oal: 100, price55Endmill: 19376, price65Endmill: 22611, price55Ball: 21313, price65Ball: 24872 },
  { dia: 14, fluteLength: 50, shank: 14, oal: 150, price55Endmill: 29060, price65Endmill: 40088, price55Ball: 31966, price65Ball: 44096 },
  { dia: 14, fluteLength: 70, shank: 14, oal: 200, price55Ball: 47084, price65Ball: 51792 },
  { dia: 16, fluteLength: 40, shank: 16, oal: 100, price55Endmill: 24244, price65Endmill: 28327, price55Ball: 26668, price65Ball: 31159 },
  { dia: 16, fluteLength: 50, shank: 16, oal: 150, price55Endmill: 37468, price65Endmill: 47690, price55Ball: 41214, price65Ball: 52459 },
  { dia: 16, fluteLength: 70, shank: 16, oal: 200, price55Ball: 52445, price65Ball: 57689 },
  { dia: 20, fluteLength: 45, shank: 20, oal: 100, price55Endmill: 38464, price65Endmill: 41650, price55Ball: 42310, price65Ball: 45815 },
  { dia: 20, fluteLength: 45, shank: 20, oal: 150, price55Endmill: 57248, price65Endmill: 64138, price55Ball: 62972, price65Ball: 70551 },
];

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

  // URL state synchronization
  const initialSeries = (searchParams.get("series") as "ALL" | "Standard" | "Long" | "Extra Long") || "ALL";
  const initialHardness = (searchParams.get("hardness") as "ALL" | "55 HRC" | "65 HRC") || "ALL";
  const initialFlutes = (searchParams.get("flutes") as "ALL" | "2F" | "4F") || "ALL";
  const initialSize = (searchParams.get("size") ? (searchParams.get("size") === "ALL" ? "ALL" : Number(searchParams.get("size"))) : "ALL") as number | "ALL";

  // React State variables
  const [selectedSeries, setSelectedSeries] = useState<"ALL" | "Standard" | "Long" | "Extra Long">(initialSeries);
  const [selectedHardness, setSelectedHardness] = useState<"ALL" | "55 HRC" | "65 HRC">(initialHardness);
  const [selectedFlutes, setSelectedFlutes] = useState<"ALL" | "2F" | "4F">(initialFlutes);
  const [selectedSize, setSelectedSize] = useState<number | "ALL">(initialSize);

  // Price Display Mode: "BOTH" (List & 62% Net), "NET" (62% Discounted), "LIST" (List Price MRP)
  const [priceMode, setPriceMode] = useState<"BOTH" | "NET" | "LIST">("BOTH");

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

  // Derived active settings for fallback when filter is set to ALL
  const activeSeries = selectedSeries === "ALL" ? "Standard" : selectedSeries;
  const activeHardness = selectedHardness === "ALL" ? "55 HRC" : selectedHardness;
  const activeFlutes = selectedFlutes === "ALL" ? "4F" : selectedFlutes;
  const activeSize = selectedSize === "ALL" ? 6 : selectedSize;

  const currentTheme = hardnessTheme[activeHardness];

  // Compile active tool details based on selected filters
  const generateCurrentTool = (): ToolConfig => {
    const images = getProductImage(activeSeries);
    const prefix = toolType === "endmill" ? "EM" : "BN";
    const seriesShort = activeSeries === "Standard" ? "STD" : activeSeries === "Long" ? "LNG" : "XLG";
    const hardnessVal = activeHardness.split(" ")[0];
    const sizeFormatted = activeSize.toString().padStart(2, '0');
    
    return {
      id: `${prefix}-${seriesShort}-${sizeFormatted}-${activeFlutes}-${hardnessVal}`,
      name: `${activeSeries} Series Solid Carbide ${toolType === "endmill" ? "End Mill" : "Ball Nose"} - Ø${activeSize}.0mm`,
      type: toolType,
      series: activeSeries,
      size: activeSize,
      flutes: activeFlutes,
      hardness: activeHardness,
      imagePaths: images,
    };
  };

  const currentTool = generateCurrentTool();
  const specs = getToolDimensions(activeSize, activeSeries);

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
          <div className="absolute inset-0 bg-black/55 mix-blend-multiply z-1" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/25 to-black/75 z-2 pointer-events-none" />
          {/* Dot grid pattern */}
          <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:16px_16px] z-2 pointer-events-none" />
        </div>

        {/* Centered Minimal Professional Content Container */}
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10 w-full relative z-10">
          
          {/* Left Column: Text Details & Professional Badges */}
          <div className="flex-1 max-w-2xl flex flex-col gap-5 text-white">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[9px] font-black uppercase tracking-[0.25em] text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-full px-3.5 py-1 inline-flex items-center gap-1.5 select-none">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                {toolType === "endmill" ? "Solid Carbide End Mills" : "Solid Carbide Ball Noses"}
              </span>
              <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1 inline-flex items-center gap-1.5 uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Precision Milling Series
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight text-white leading-none">
                {toolType === "endmill" ? "Solid Carbide" : "Ball Nose"}{" "}
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-white bg-clip-text text-transparent">
                  {toolType === "endmill" ? "End Mills" : "Profilers"}
                </span>
              </h1>
              <p className="text-xs md:text-sm text-zinc-300 font-medium leading-relaxed max-w-xl">
                Industrial-grade ultra-fine micro-grain solid carbide milling cutters engineered for high-speed profiling, deep slotting, and finishing up to 65 HRC.
              </p>
            </div>

            {/* Quick Action Triggers */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#tool-configurator"
                className="bg-[#0B65C6] hover:bg-blue-600 text-white font-extrabold text-xs px-6 py-3.5 rounded-2xl transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25"
              >
                <span>Browse Catalogue & Specs</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
              <a
                href={`/contact?subject=Bulk RFQ for Solid Carbide ${toolType === "endmill" ? "End Mills" : "Ball Noses"}`}
                className="bg-white/10 hover:bg-white/15 text-white border border-white/15 font-extrabold text-xs px-6 py-3.5 rounded-2xl transition-all duration-300 active:scale-95 backdrop-blur-md"
              >
                Request Custom SLA Quote
              </a>
            </div>
          </div>

          {/* Right Column: Clean, Minimal Professional Specification Cards (Diagram Free) */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col gap-3 min-w-[280px]">
        

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4.5 backdrop-blur-xl flex items-center gap-4 hover:bg-white/10 transition-all shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold">
                <span className="font-mono text-xs font-black">h6</span>
              </div>
              <div>
                <span className="block text-[9px] font-extrabold uppercase text-zinc-400 tracking-wider">Shank Tolerance</span>
                <span className="block text-xs font-black text-white mt-0.5">h6 Precision Class</span>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-4.5 backdrop-blur-xl flex items-center gap-4 hover:bg-white/10 transition-all shadow-xl">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-bold">
                <span className="font-mono text-xs font-black">Nano</span>
              </div>
              <div>
                <span className="block text-[9px] font-extrabold uppercase text-zinc-400 tracking-wider">Coating Substrate</span>
                <span className="block text-xs font-black text-white mt-0.5">AlTiN / TiAlN Multi-Layer</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── MAIN CONFIGURATOR WORKSPACE ── */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-24 -mt-20 md:-mt-28 relative z-20">
        
        {/* ── PREMIUM ADVANCED FILTER CARD (SMART & ULTRA USER-FRIENDLY) ── */}
        <div className="w-full bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-white/50 dark:border-zinc-700/50 rounded-3xl p-6 md:p-8 shadow-2xl relative z-20 mb-8 select-none flex flex-col gap-6">
          
          {/* Top Row: 3 Smart Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
            
            {/* Column 1: Tool Series Classification */}
            <div className="md:border-r border-zinc-200/60 dark:border-zinc-800 md:pr-6 flex flex-col justify-between h-full">
              <div>
                <span className="text-[9px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-1">
                  Tool Series Classification
                </span>
                <h4 className="text-xl font-black text-charcoal dark:text-white mb-1">
                  {selectedSeries === "ALL" ? "All Tool Series" : `${selectedSeries} Series`}
                </h4>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mb-4 h-3">
                  {selectedSeries === "ALL" ? "Showing all tool series formats" : selectedSeries === "Standard" ? "General Profiling & Milling" : selectedSeries === "Long" ? "Deep Reach Machining" : "Extra Deep Pocket Clearance"}
                </p>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {(["ALL", "Standard", "Long", "Extra Long"] as const).map((ser) => (
                  <button
                    key={ser}
                    onClick={() => setSelectedSeries(ser)}
                    className={`px-3 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                      selectedSeries === ser
                        ? "bg-[#0B65C6] text-white shadow-md shadow-[#0B65C6]/30 scale-105"
                        : "bg-zinc-100 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 border border-zinc-200/60 dark:border-zinc-700/50"
                    }`}
                  >
                    {ser}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 2: Hardness & Flutes Specification */}
            <div className="md:border-r border-zinc-200/60 dark:border-zinc-800 md:pr-6 flex flex-col justify-between h-full">
              <div>
                <span className="text-[9px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-1">
                  Hardness Rating & Flutes
                </span>
                <h4 className="text-xl font-black text-charcoal dark:text-white mb-1">
                  {selectedHardness === "ALL" ? "All Hardness" : selectedHardness} • {selectedFlutes === "ALL" ? "All Flutes" : selectedFlutes}
                </h4>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mb-4 h-3">
                  Hardness rating and flute configuration
                </p>
              </div>

              <div className="space-y-2">
                {/* Hardness Row */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-black uppercase text-zinc-400 w-14 shrink-0">Grade:</span>
                  {(["ALL", "55 HRC", "65 HRC"] as const).map((hrc) => (
                    <button
                      key={hrc}
                      onClick={() => setSelectedHardness(hrc)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        selectedHardness === hrc
                          ? "bg-amber-500 text-white shadow-md scale-105"
                          : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700"
                      }`}
                    >
                      {hrc}
                    </button>
                  ))}
                </div>

                {/* Flutes Row */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[9px] font-black uppercase text-zinc-400 w-14 shrink-0">Flutes:</span>
                  {(["ALL", "2F", "4F"] as const).map((fl) => (
                    <button
                      key={fl}
                      onClick={() => setSelectedFlutes(fl)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all flex items-center justify-center cursor-pointer ${
                        selectedFlutes === fl
                          ? "bg-slate-900 dark:bg-white text-white dark:text-zinc-900 shadow-md scale-105"
                          : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700"
                      }`}
                    >
                      {fl}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 3: Cutting Diameter Matrix (Ø) */}
            <div className="flex flex-col justify-between h-full">
              <div>
                <span className="text-[9px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-1">
                  Cutting Diameter Matrix (Ø)
                </span>
                <h4 className="text-xl font-black text-charcoal dark:text-white mb-1">
                  {selectedSize === "ALL" ? "All Diameters" : `Ø${selectedSize} mm`}
                </h4>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mb-3 h-3">
                  Select preset size or enter custom Ø below
                </p>
              </div>

              {/* Preset Matrix Buttons & Input Field */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-1 flex-wrap">
                  <button
                    onClick={() => setSelectedSize("ALL")}
                    className={`px-2.5 py-1 rounded-lg text-xs font-sans font-black transition-all flex items-center justify-center cursor-pointer ${
                      selectedSize === "ALL"
                        ? "bg-[#0B65C6] text-white scale-105 shadow-md shadow-[#0B65C6]/30 font-extrabold"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:border-blue-400"
                    }`}
                  >
                    ALL
                  </button>
                  {sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`h-7 px-1.5 min-w-[28px] rounded-lg text-xs font-sans font-black transition-all flex items-center justify-center cursor-pointer ${
                        selectedSize === sz
                          ? "bg-[#0B65C6] text-white scale-110 shadow-md shadow-[#0B65C6]/30 font-extrabold"
                          : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 hover:border-blue-400"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>

                {/* Manual Input inline below matrix */}
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-[10px] font-extrabold text-zinc-500 dark:text-zinc-400 shrink-0">Custom Ø:</span>
                  <div className="relative flex-1 max-w-[140px]">
                    <input
                      type="number"
                      step="0.5"
                      min="1"
                      max="20"
                      placeholder="e.g. 3.5 or 6"
                      value={selectedSize === "ALL" ? "" : selectedSize}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val === "") {
                          setSelectedSize("ALL");
                        } else {
                          const num = parseFloat(val);
                          if (!isNaN(num)) setSelectedSize(num);
                        }
                      }}
                      className="w-full pl-2.5 pr-7 py-1 text-xs font-sans font-extrabold bg-zinc-100 dark:bg-zinc-800/80 text-charcoal dark:text-white border border-zinc-300 dark:border-zinc-700 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all placeholder:text-zinc-400 placeholder:text-[10px]"
                    />
                    <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-sans font-extrabold text-zinc-400 pointer-events-none">mm</span>
                  </div>
                  {selectedSize !== "ALL" && (
                    <button
                      onClick={() => setSelectedSize("ALL")}
                      className="text-[10px] font-extrabold text-rose-500 hover:underline cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* Full-Width Bottom Bar: Discount Banner & Price Mode Switcher */}
          <div className="pt-4 border-t border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl flex items-center gap-1.5 shadow-sm">
                <i className="ri-price-tag-3-fill text-emerald-500 text-sm" />
                62% Special Standard Discount Applied
              </span>
              <span className="text-[10px] font-bold text-zinc-400 hidden sm:inline-block">
                All prices calculated automatically from official 2026 price list
              </span>
            </div>

            {/* Price Display Mode Controls */}
            <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800/90 p-1 rounded-xl border border-zinc-200 dark:border-zinc-700">
              <span className="text-[9px] font-black uppercase text-zinc-400 px-2">Display Mode:</span>
              {(["BOTH", "NET", "LIST"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setPriceMode(mode)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                    priceMode === mode
                      ? "bg-[#0B65C6] text-white shadow-md shadow-[#0B65C6]/20 scale-105"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  {mode === "BOTH" ? "List & Net (62% OFF)" : mode === "NET" ? "Net Price (62% OFF)" : "List MRP"}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* ── FLOATING SEARCH & EXPLORE BRIDGE SECTION (MATCHES REFERENCE DESIGN) ── */}
        <div className="relative -mt-7 mb-10 flex flex-col items-center justify-center z-30 select-none">
          {/* Floating Search Pill Button */}
          <button
            onClick={() => {
              const tableElem = document.getElementById("specifications-table");
              if (tableElem) {
                tableElem.scrollIntoView({ behavior: "smooth", block: "start" });
              }
            }}
            className="group inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#0B65C6] via-[#1294D2] to-[#0091FF] hover:from-[#0954A5] hover:to-[#0B65C6] text-white font-black text-xs uppercase tracking-[0.2em] px-9 py-3.5 rounded-full shadow-xl shadow-[#0B65C6]/35 border-2 border-white dark:border-zinc-900 transition-all duration-300 active:scale-95 hover:scale-105 cursor-pointer"
          >
            <i className="ri-search-2-line text-sm transition-transform group-hover:scale-110" />
            <span>SEARCH CATALOG</span>
            <i className="ri-arrow-down-line text-sm transition-transform group-hover:translate-y-0.5" />
          </button>

          {/* Double Chevron "Explore More" Indicator */}
          <div className="flex items-center gap-2 mt-3 text-[10px] font-black uppercase text-zinc-500 dark:text-zinc-400 tracking-widest animate-bounce">
            <i className="ri-arrow-down-double-line text-primary text-xs" />
            <span>Explore Specifications</span>
            <i className="ri-arrow-down-double-line text-primary text-xs" />
          </div>

          {/* Quick Info Ribbon Bar with Direct Contact Navigation */}
          <div className="mt-4 max-w-5xl w-full bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800 rounded-2xl p-2.5 px-5 shadow-lg flex items-center justify-between flex-wrap gap-3">
            <a
              href="/contact?subject=Ready Stock Availability Inquiry"
              className="text-[10px] font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-primary transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <i className="ri-flashlight-line text-amber-500 text-xs" />
              Ready Stock Dispatch
            </a>
            <span className="text-zinc-300 dark:text-zinc-700 font-light">•</span>
            <a
              href="/contact?subject=Request Official 2026 Price List PDF (62% Discount Sheet)"
              className="text-[10px] font-black text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 transition-colors flex items-center gap-1.5 cursor-pointer bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20"
            >
              <i className="ri-price-tag-3-fill text-emerald-500 text-xs" />
              62% OFF Official Price List
            </a>
            <span className="text-zinc-300 dark:text-zinc-700 font-light">•</span>
            <a
              href="/contact?subject=Purchase Order Submission via Email or WhatsApp"
              className="text-[10px] font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-emerald-500 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <i className="ri-whatsapp-line text-emerald-500 text-xs" />
              PO via Email / WhatsApp
            </a>
            <span className="text-zinc-300 dark:text-zinc-700 font-light">•</span>
            <a
              href="/contact?subject=Bulk Purchase Order Quote (Min Order ₹50k)"
              className="text-[10px] font-extrabold text-zinc-600 dark:text-zinc-300 hover:text-primary transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <i className="ri-truck-line text-blue-500 text-xs" />
              Min Order: ₹50,000
            </a>
            <span className="text-zinc-300 dark:text-zinc-700 font-light">•</span>
            <a
              href="/contact?subject=General Inquiry & Order Request"
              className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-white bg-primary hover:bg-primary/90 px-3 py-1 rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
            >
              <i className="ri-mail-send-line text-xs" />
              Contact Page
              <i className="ri-arrow-right-s-line text-xs" />
            </a>
          </div>
        </div>

        {/* ── PREMIUM FULL SPECIFICATIONS TABLE ── */}
        <div id="specifications-table" className="mt-6 rounded-2xl overflow-hidden border border-zinc-200/60 dark:border-zinc-800/60 bg-white dark:bg-charcoal/30">
          
          {/* Mini Hero Header with Sleek Metallic Background */}
          <div className="relative overflow-hidden h-[110px] md:h-[135px] flex items-end select-none bg-gradient-to-r from-zinc-950 via-charcoal to-zinc-900 border-b border-zinc-800">
            {/* Background pattern & accent glow */}
            <div className="absolute inset-0 z-0">
              <div className="absolute inset-0 bg-[radial-gradient(#1294D2_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            </div>

            {/* Content overlay */}
            <div className="relative z-20 w-full px-6 md:px-8 pb-4 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-3">
              <div>
                <div className="flex items-center gap-2.5 mb-1.5">
                  <div className="w-7 h-7 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
                    <i className="ri-list-settings-line text-primary text-xs" />
                  </div>
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-primary">Full Product Specifications</span>
                </div>
                <h3 className="text-lg md:text-xl font-black text-white tracking-tight leading-tight">
                  {selectedSeries === "ALL" ? "All Series" : `${selectedSeries} Series`} — {toolType === "endmill" ? "Solid Carbide End Mills" : "Solid Carbide Ball Noses"}
                </h3>
                <p className="text-[10px] text-zinc-400 font-medium mt-0.5">
                  {solidCarbideData.length} catalog items • {selectedHardness === "ALL" ? "55 HRC & 65 HRC Grades" : selectedHardness} • {selectedFlutes === "ALL" ? "2F & 4F Flutes" : selectedFlutes}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[9px] font-black uppercase bg-white/10 text-white border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-md flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                  </span>
                  {solidCarbideData.length} Items Available
                </span>
              </div>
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
                    <span className="flex items-center justify-center gap-1"><i className="ri-hashtag text-primary/60 text-[9px]" />S.No</span>
                  </th>
                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5"><i className="ri-focus-3-line text-primary/60 text-[9px]" />Dia (mm)</span>
                  </th>
                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5"><i className="ri-bar-chart-2-line text-primary/60 text-[9px]" />Flutes</span>
                  </th>
                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5"><i className="ri-ruler-line text-primary/60 text-[9px]" />Shank Dia</span>
                  </th>
                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5"><i className="ri-expand-width-line text-primary/60 text-[9px]" />Overall Length</span>
                  </th>

                  {/* Hardness Price Columns based on Filter & Price Mode */}
                  {(selectedHardness === "ALL" || selectedHardness === "55 HRC") && (
                    <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">
                      <span className="flex items-center gap-1.5">
                        <i className="ri-money-rupee-circle-line text-emerald-500 text-[9px]" />
                        Price 55 HRC {priceMode === "BOTH" ? "(Net & List)" : priceMode === "NET" ? "(62% Net)" : "(List MRP)"}
                      </span>
                    </th>
                  )}
                  {(selectedHardness === "ALL" || selectedHardness === "65 HRC") && (
                    <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">
                      <span className="flex items-center gap-1.5">
                        <i className="ri-money-rupee-circle-line text-emerald-500 text-[9px]" />
                        Price 65 HRC {priceMode === "BOTH" ? "(Net & List)" : priceMode === "NET" ? "(62% Net)" : "(List MRP)"}
                      </span>
                    </th>
                  )}

                  <th className="py-4 px-5 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400 text-right">Quote</th>
                </tr>
              </thead>
              <tbody>
                {solidCarbideData
                  .filter((item) => {
                    if (selectedSize !== "ALL" && item.dia !== selectedSize) return false;
                    if (selectedSeries === "Standard" && item.oal > 60) return false;
                    if (selectedSeries === "Long" && (item.oal < 75 || item.oal > 100)) return false;
                    if (selectedSeries === "Extra Long" && item.oal < 150) return false;

                    const p55 = toolType === "endmill" ? item.price55Endmill : item.price55Ball;
                    const p65 = toolType === "endmill" ? item.price65Endmill : item.price65Ball;
                    if (!p55 && !p65) return false;

                    return true;
                  })
                  .map((item, rowIdx) => {
                    const p55 = toolType === "endmill" ? item.price55Endmill : item.price55Ball;
                    const p65 = toolType === "endmill" ? item.price65Endmill : item.price65Ball;

                    const rowSKU = `${toolType === "endmill" ? "EM" : "BN"}-${item.dia}-${item.oal}-${activeFlutes}`;

                    return (
                      <tr
                        key={`${item.dia}-${item.fluteLength}-${item.oal}-${rowIdx}`}
                        className={`transition-all duration-200 group border-b border-zinc-100 dark:border-zinc-800/40 last:border-b-0 ${
                          rowIdx % 2 === 0 ? 'bg-white dark:bg-transparent' : 'bg-zinc-50/70 dark:bg-white/[0.02]'
                        } hover:bg-primary/[0.03] dark:hover:bg-primary/[0.04]`}
                      >
                        <td className="py-3.5 px-5 text-center">
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg text-[10px] font-black bg-zinc-100 dark:bg-zinc-800 text-zinc-400 dark:text-zinc-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                            {String(rowIdx + 1).padStart(2, '0')}
                          </span>
                        </td>
                        <td className="py-3.5 px-5">
                          <span className="text-[13px] font-black tracking-tight text-charcoal dark:text-white">Ø{item.dia} mm</span>
                        </td>
                        <td className="py-3.5 px-5">
                          <span className="text-[11px] font-extrabold text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-md">{activeFlutes}</span>
                        </td>
                        <td className="py-3.5 px-5">
                          <span className="text-[12px] font-bold text-zinc-500 dark:text-zinc-400">Ø{item.shank}.0 mm</span>
                        </td>
                        <td className="py-3.5 px-5">
                          <span className="text-[13px] font-extrabold text-charcoal dark:text-white">{item.oal} mm</span>
                        </td>

                        {(selectedHardness === "ALL" || selectedHardness === "55 HRC") && (
                          <td className="py-3.5 px-5">
                            {p55 ? (
                              <div className="flex flex-col">
                                {(priceMode === "BOTH" || priceMode === "NET") && (
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-base font-sans font-black text-emerald-600 dark:text-emerald-400 tracking-tight">
                                      ₹{Math.round(p55 * 0.38).toLocaleString()}
                                    </span>
                                    {priceMode === "NET" && (
                                      <span className="text-[9px] font-black text-emerald-600 bg-emerald-500/10 px-1 py-0.5 rounded">
                                        62% OFF
                                      </span>
                                    )}
                                  </div>
                                )}
                                {(priceMode === "BOTH" || priceMode === "LIST") && (
                                  <span className={`font-sans tracking-tight ${
                                    priceMode === "BOTH" 
                                      ? "text-[11px] font-bold text-zinc-400 dark:text-zinc-500 line-through" 
                                      : "text-base font-black text-black dark:text-white"
                                  }`}>
                                    {priceMode === "BOTH" ? `List: ₹${p55.toLocaleString()}` : `₹${p55.toLocaleString()}`}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="text-sm text-zinc-400 font-sans">—</span>
                            )}
                          </td>
                        )}
                        {(selectedHardness === "ALL" || selectedHardness === "65 HRC") && (
                          <td className="py-3.5 px-5">
                            {p65 ? (
                              <div className="flex flex-col">
                                {(priceMode === "BOTH" || priceMode === "NET") && (
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-base font-sans font-black text-emerald-600 dark:text-emerald-400 tracking-tight">
                                      ₹{Math.round(p65 * 0.38).toLocaleString()}
                                    </span>
                                    {priceMode === "NET" && (
                                      <span className="text-[9px] font-black text-emerald-600 bg-emerald-500/10 px-1 py-0.5 rounded">
                                        62% OFF
                                      </span>
                                    )}
                                  </div>
                                )}
                                {(priceMode === "BOTH" || priceMode === "LIST") && (
                                  <span className={`font-sans tracking-tight ${
                                    priceMode === "BOTH" 
                                      ? "text-[11px] font-bold text-zinc-400 dark:text-zinc-500 line-through" 
                                      : "text-base font-black text-black dark:text-white"
                                  }`}>
                                    {priceMode === "BOTH" ? `List: ₹${p65.toLocaleString()}` : `₹${p65.toLocaleString()}`}
                                  </span>
                                )}
                              </div>
                            ) : (
                              <span className="text-sm text-zinc-400 font-sans">—</span>
                            )}
                          </td>
                        )}

                        <td className="py-3.5 px-5 text-right">
                          <div className="flex items-center justify-end">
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
              {solidCarbideData.length} catalog items • {selectedSeries} • {selectedFlutes} • {selectedHardness}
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

        {/* ── OFFICIAL COMMERCIAL TERMS & ORDERING INFORMATION ── */}
        <div className="mt-6 p-5 rounded-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 shadow-xl">
          <div className="flex items-center justify-between gap-3 mb-3 select-none pb-2 border-b border-zinc-100 dark:border-zinc-800/80">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-amber-500/10 flex items-center justify-center border border-amber-500/20">
                <i className="ri-file-shield-2-line text-amber-500 text-xs" />
              </div>
              <span className="text-xs font-black text-charcoal dark:text-white uppercase tracking-wider">
                Official Commercial Terms & Price List Conditions (2026)
              </span>
            </div>
            <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
              Verified Stock Sheet
            </span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 select-none">
            <div className="bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200/60 dark:border-zinc-800">
              <span className="text-[9px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-0.5">Minimum Order</span>
              <span className="text-sm font-sans font-black text-charcoal dark:text-white block">₹50,000</span>
              <span className="text-[9px] font-bold text-amber-600 dark:text-amber-400 block mt-0.5">Ready Stock</span>
            </div>
            
            <div className="bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200/60 dark:border-zinc-800">
              <span className="text-[9px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-0.5">Purchase Order</span>
              <span className="text-xs font-black text-charcoal dark:text-white block">Accepted via</span>
              <span className="text-[10px] font-bold text-primary block mt-0.5">Email or WhatsApp</span>
            </div>

            <div className="bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200/60 dark:border-zinc-800">
              <span className="text-[9px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-0.5">Freight & GST</span>
              <span className="text-xs font-black text-amber-600 dark:text-amber-400 block">Freight: Extra</span>
              <span className="text-[10px] font-extrabold text-rose-500 block mt-0.5">GST: Extra</span>
            </div>

            <div className="bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200/60 dark:border-zinc-800">
              <span className="text-[9px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-0.5">Price List</span>
              <span className="text-xs font-black text-charcoal dark:text-white block">Edition 2026</span>
              <span className="text-[9px] font-bold text-zinc-400 block mt-0.5">Official Sheet</span>
            </div>

            <div className="bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200/60 dark:border-zinc-800">
              <span className="text-[9px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-0.5">Effective From</span>
              <span className="text-xs font-sans font-black text-charcoal dark:text-white block">01-03-2026</span>
              <span className="text-[9px] font-bold text-zinc-400 block mt-0.5">Active Rate</span>
            </div>

            <div className="bg-zinc-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-zinc-200/60 dark:border-zinc-800">
              <span className="text-[9px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-0.5">Valid Upto</span>
              <span className="text-xs font-sans font-black text-emerald-600 dark:text-emerald-400 block">31-01-2026</span>
              <span className="text-[9px] font-bold text-emerald-600/70 block mt-0.5">Guaranteed Price</span>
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

    

    </div>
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
