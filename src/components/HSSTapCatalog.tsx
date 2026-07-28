"use client";

import React, { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

// ── TYPES & DATA STRUCTURES FOR HSS-E GROUND THREAD TAPS ──
export interface HSSTapRecord {
  id: string;
  size: string; // e.g. "M8"
  pitch: string; // e.g. "1.25"
  standard: "ISO-529 IS-6175-I" | "ISO-529 IS-6175-II" | "ISO-529 IS-6175-III" | "ISO-2283 IS-6175-IV" | "DIN-371";
  
  // Uncoated Prices
  uncoatedStraight: number;
  uncoatedSpiralPoint: number;
  uncoatedSpiralFlute: number;
  
  // TiN Coated Prices
  tinStraight: number;
  tinSpiralPoint: number;
  tinSpiralFlute: number;
  
  // TiCN / TiAlN Coated Prices
  tialnStraight: number;
  tialnSpiralPoint: number;
  tialnSpiralFlute: number;
}

export type HSSStandardType = 
  | "ALL"
  | "ISO-529 IS-6175-I"
  | "ISO-529 IS-6175-II"
  | "ISO-529 IS-6175-III"
  | "ISO-2283 IS-6175-IV"
  | "DIN-371";

export type CoatingFilterType = "ALL" | "UNCOATED" | "TiN" | "TiCN / TiAlN";

interface TapCategoryData {
  id: string;
  name: string;
  processType: string;
  series: string;
  material: string;
}

type TabType = "roll-tap" | "hand-tap" | "machine-tap" | "pipe-tap" | "price-list";

// ── LEGACY CATEGORY DATASETS (100% PRESERVED) ──
const ROLL_TAP_DATA: TapCategoryData[] = [
  { id: "rt-1", name: "Roll Form Tap", processType: "Machine", series: "Fluteless Chipless Rolling", material: "M35 HSS-E / M2 HSS" },
];

const HAND_TAP_DATA: TapCategoryData[] = [
  { id: "ht-1", name: "Hand Tap Set", processType: "Manual", series: "Tap Set (Taper, Second, Bottoming)", material: "M2 HSS" },
];

const MACHINE_TAP_DATA: TapCategoryData[] = [
  { id: "mt-1", name: "Machine Tap Bottoming", processType: "Bottoming", series: "Straight Flute ISO-529", material: "M35 HSS-E / M2 HSS" },
  { id: "mt-2", name: "Machine Tap Spiral Flute", processType: "Spiral Flute", series: "Blind Hole Threading", material: "M35 HSS-E / M2 HSS" },
  { id: "mt-3", name: "Machine Tap Gun Tap", processType: "Spiral Point", series: "Through Hole (Gun Tap)", material: "M35 HSS-E / M2 HSS" },
  { id: "mt-4", name: "Machine Tap UNC/UNF", processType: "Unified Thread", series: "UNC / UNF Standard", material: "M35 HSS-E / M2 HSS" },
  { id: "mt-5", name: "Machine Tap BSW/BSF", processType: "British Thread", series: "BSW / BSF Standard", material: "M35 HSS-E / M2 HSS" },
];

const PIPE_TAP_DATA: TapCategoryData[] = [
  { id: "pt-1", name: "Pipe Tap Gas/Taper", processType: "Gas Thread", series: "BSP / BSPT Threading", material: "M35 HSS-E / M2 HSS" },
  { id: "pt-2", name: "Pipe Tap NPT/NPSF", processType: "American Pipe", series: "NPT / NPTF / NPSF", material: "M35 HSS-E / M2 HSS" },
];

const DATA_MAP: Record<string, TapCategoryData[]> = {
  "roll-tap": ROLL_TAP_DATA,
  "hand-tap": HAND_TAP_DATA,
  "machine-tap": MACHINE_TAP_DATA,
  "pipe-tap": PIPE_TAP_DATA,
};

const CATEGORY_DETAILS: Record<string, { title: string; description: string; icon: string }> = {
  "roll-tap": { title: "Roll Form Taps", description: "Fluteless thread rolling taps for chipless thread generation.", icon: "ri-restart-line" },
  "hand-tap": { title: "Hand Taps", description: "General purpose manual thread tap sets.", icon: "ri-hand-coin-line" },
  "machine-tap": { title: "Machine Taps", description: "High-efficiency machine threading taps for CNC machines.", icon: "ri-settings-4-line" },
  "pipe-tap": { title: "Pipe Taps", description: "Pipe thread taps for gas, taper, and American standards.", icon: "ri-water-flash-line" },
  "price-list": { title: "2026 Price List", description: "9-Column Technical Price Matrix with ISO & DIN standards.", icon: "ri-file-list-3-line" },
};

// ── REAL LEXUSTEC HSS-E GROUND THREAD TAPS PRICE DATA ──
const HSS_TAPS_DATASET: HSSTapRecord[] = [
  // Metric Coarse ISO-529 / IS-6175-I
  { id: "tap-1", size: "M1.6", pitch: "0.35", standard: "ISO-529 IS-6175-I", uncoatedStraight: 410, uncoatedSpiralPoint: 460, uncoatedSpiralFlute: 510, tinStraight: 560, tinSpiralPoint: 620, tinSpiralFlute: 680, tialnStraight: 710, tialnSpiralPoint: 780, tialnSpiralFlute: 850 },
  { id: "tap-2", size: "M1.8", pitch: "0.35", standard: "ISO-529 IS-6175-I", uncoatedStraight: 410, uncoatedSpiralPoint: 460, uncoatedSpiralFlute: 510, tinStraight: 560, tinSpiralPoint: 620, tinSpiralFlute: 680, tialnStraight: 710, tialnSpiralPoint: 780, tialnSpiralFlute: 850 },
  { id: "tap-3", size: "M2.0", pitch: "0.40", standard: "ISO-529 IS-6175-I", uncoatedStraight: 390, uncoatedSpiralPoint: 440, uncoatedSpiralFlute: 490, tinStraight: 530, tinSpiralPoint: 590, tinSpiralFlute: 650, tialnStraight: 680, tialnSpiralPoint: 750, tialnSpiralFlute: 820 },
  { id: "tap-4", size: "M2.2", pitch: "0.45", standard: "ISO-529 IS-6175-I", uncoatedStraight: 390, uncoatedSpiralPoint: 440, uncoatedSpiralFlute: 490, tinStraight: 530, tinSpiralPoint: 590, tinSpiralFlute: 650, tialnStraight: 680, tialnSpiralPoint: 750, tialnSpiralFlute: 820 },
  { id: "tap-5", size: "M2.5", pitch: "0.45", standard: "ISO-529 IS-6175-I", uncoatedStraight: 370, uncoatedSpiralPoint: 420, uncoatedSpiralFlute: 470, tinStraight: 510, tinSpiralPoint: 570, tinSpiralFlute: 630, tialnStraight: 650, tialnSpiralPoint: 720, tialnSpiralFlute: 790 },
  { id: "tap-6", size: "M3.0", pitch: "0.50", standard: "ISO-529 IS-6175-I", uncoatedStraight: 310, uncoatedSpiralPoint: 360, uncoatedSpiralFlute: 400, tinStraight: 430, tinSpiralPoint: 490, tinSpiralFlute: 540, tialnStraight: 560, tialnSpiralPoint: 620, tialnSpiralFlute: 680 },
  { id: "tap-7", size: "M3.5", pitch: "0.60", standard: "ISO-529 IS-6175-I", uncoatedStraight: 330, uncoatedSpiralPoint: 380, uncoatedSpiralFlute: 420, tinStraight: 450, tinSpiralPoint: 510, tinSpiralFlute: 570, tialnStraight: 580, tialnSpiralPoint: 650, tialnSpiralFlute: 720 },
  { id: "tap-8", size: "M4.0", pitch: "0.70", standard: "ISO-529 IS-6175-I", uncoatedStraight: 330, uncoatedSpiralPoint: 380, uncoatedSpiralFlute: 420, tinStraight: 450, tinSpiralPoint: 510, tinSpiralFlute: 570, tialnStraight: 580, tialnSpiralPoint: 650, tialnSpiralFlute: 720 },
  { id: "tap-9", size: "M5.0", pitch: "0.80", standard: "ISO-529 IS-6175-I", uncoatedStraight: 350, uncoatedSpiralPoint: 400, uncoatedSpiralFlute: 440, tinStraight: 480, tinSpiralPoint: 540, tinSpiralFlute: 600, tialnStraight: 610, tialnSpiralPoint: 680, tialnSpiralFlute: 750 },
  { id: "tap-10", size: "M6.0", pitch: "1.00", standard: "ISO-529 IS-6175-I", uncoatedStraight: 380, uncoatedSpiralPoint: 430, uncoatedSpiralFlute: 480, tinStraight: 520, tinSpiralPoint: 590, tinSpiralFlute: 650, tialnStraight: 660, tialnSpiralPoint: 740, tialnSpiralFlute: 810 },
  { id: "tap-11", size: "M7.0", pitch: "1.00", standard: "ISO-529 IS-6175-I", uncoatedStraight: 440, uncoatedSpiralPoint: 500, uncoatedSpiralFlute: 550, tinStraight: 600, tinSpiralPoint: 680, tinSpiralFlute: 750, tialnStraight: 760, tialnSpiralPoint: 850, tialnSpiralFlute: 930 },
  { id: "tap-12", size: "M8.0", pitch: "1.25", standard: "ISO-529 IS-6175-I", uncoatedStraight: 490, uncoatedSpiralPoint: 550, uncoatedSpiralFlute: 610, tinStraight: 670, tinSpiralPoint: 750, tinSpiralFlute: 830, tialnStraight: 850, tialnSpiralPoint: 940, tialnSpiralFlute: 1030 },
  { id: "tap-13", size: "M9.0", pitch: "1.25", standard: "ISO-529 IS-6175-I", uncoatedStraight: 570, uncoatedSpiralPoint: 640, uncoatedSpiralFlute: 710, tinStraight: 780, tinSpiralPoint: 870, tinSpiralFlute: 960, tialnStraight: 990, tialnSpiralPoint: 1100, tialnSpiralFlute: 1200 },
  { id: "tap-14", size: "M10.0", pitch: "1.50", standard: "ISO-529 IS-6175-I", uncoatedStraight: 620, uncoatedSpiralPoint: 700, uncoatedSpiralFlute: 770, tinStraight: 850, tinSpiralPoint: 950, tinSpiralFlute: 1050, tialnStraight: 1080, tialnSpiralPoint: 1200, tialnSpiralFlute: 1320 },
  { id: "tap-15", size: "M11.0", pitch: "1.50", standard: "ISO-529 IS-6175-I", uncoatedStraight: 760, uncoatedSpiralPoint: 850, uncoatedSpiralFlute: 940, tinStraight: 1035, tinSpiralPoint: 1150, tinSpiralFlute: 1270, tialnStraight: 1315, tialnSpiralPoint: 1460, tialnSpiralFlute: 1600 },
  { id: "tap-16", size: "M12.0", pitch: "1.75", standard: "ISO-529 IS-6175-I", uncoatedStraight: 850, uncoatedSpiralPoint: 950, uncoatedSpiralFlute: 1050, tinStraight: 1160, tinSpiralPoint: 1290, tinSpiralFlute: 1420, tialnStraight: 1475, tialnSpiralPoint: 1640, tialnSpiralFlute: 1800 },
  
  // Metric Fine ISO-529 / IS-6175-II
  { id: "tap-17", size: "M14.0", pitch: "1.50", standard: "ISO-529 IS-6175-II", uncoatedStraight: 1120, uncoatedSpiralPoint: 1250, uncoatedSpiralFlute: 1380, tinStraight: 1530, tinSpiralPoint: 1700, tinSpiralFlute: 1870, tialnStraight: 1940, tialnSpiralPoint: 2150, tialnSpiralFlute: 2365 },
  { id: "tap-18", size: "M16.0", pitch: "1.50", standard: "ISO-529 IS-6175-II", uncoatedStraight: 1380, uncoatedSpiralPoint: 1540, uncoatedSpiralFlute: 1700, tinStraight: 1885, tinSpiralPoint: 2095, tinSpiralFlute: 2300, tialnStraight: 2390, tialnSpiralPoint: 2650, tialnSpiralFlute: 2910 },
  { id: "tap-19", size: "M18.0", pitch: "1.50", standard: "ISO-529 IS-6175-II", uncoatedStraight: 1750, uncoatedSpiralPoint: 1960, uncoatedSpiralFlute: 2160, tinStraight: 2390, tinSpiralPoint: 2660, tinSpiralFlute: 2920, tialnStraight: 3040, tialnSpiralPoint: 3380, tialnSpiralFlute: 3715 },
  { id: "tap-20", size: "M20.0", pitch: "1.50", standard: "ISO-529 IS-6175-II", uncoatedStraight: 2200, uncoatedSpiralPoint: 2460, uncoatedSpiralFlute: 2720, tinStraight: 3000, tinSpiralPoint: 3345, tinSpiralFlute: 3680, tialnStraight: 3820, tialnSpiralPoint: 4240, tialnSpiralFlute: 4660 },

  // Metric Coarse ISO-529 / IS-6175-III (Hand Taps)
  { id: "tap-21", size: "M6.0", pitch: "1.00", standard: "ISO-529 IS-6175-III", uncoatedStraight: 360, uncoatedSpiralPoint: 410, uncoatedSpiralFlute: 450, tinStraight: 490, tinSpiralPoint: 560, tinSpiralFlute: 615, tialnStraight: 630, tialnSpiralPoint: 700, tialnSpiralFlute: 770 },
  { id: "tap-22", size: "M8.0", pitch: "1.25", standard: "ISO-529 IS-6175-III", uncoatedStraight: 470, uncoatedSpiralPoint: 530, uncoatedSpiralFlute: 580, tinStraight: 640, tinSpiralPoint: 720, tinSpiralFlute: 790, tialnStraight: 810, tialnSpiralPoint: 900, tialnSpiralFlute: 990 },
  { id: "tap-23", size: "M10.0", pitch: "1.50", standard: "ISO-529 IS-6175-III", uncoatedStraight: 590, uncoatedSpiralPoint: 660, uncoatedSpiralFlute: 730, tinStraight: 805, tinSpiralPoint: 900, tinSpiralFlute: 990, tialnStraight: 1025, tialnSpiralPoint: 1140, tialnSpiralFlute: 1250 },
  { id: "tap-24", size: "M12.0", pitch: "1.75", standard: "ISO-529 IS-6175-III", uncoatedStraight: 810, uncoatedSpiralPoint: 905, uncoatedSpiralFlute: 995, tinStraight: 1100, tinSpiralPoint: 1230, tinSpiralFlute: 1350, tialnStraight: 1400, tialnSpiralPoint: 1560, tialnSpiralFlute: 1715 },

  // Metric Coarse ISO-2283 / IS-6175-IV (IS-7821)
  { id: "tap-25", size: "M14.0", pitch: "2.00", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 1180, uncoatedSpiralPoint: 1320, uncoatedSpiralFlute: 1450, tinStraight: 1610, tinSpiralPoint: 1790, tinSpiralFlute: 1970, tialnStraight: 2050, tialnSpiralPoint: 2280, tialnSpiralFlute: 2500 },
  { id: "tap-26", size: "M16.0", pitch: "2.00", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 1450, uncoatedSpiralPoint: 1620, uncoatedSpiralFlute: 1780, tinStraight: 1980, tinSpiralPoint: 2200, tinSpiralFlute: 2420, tialnStraight: 2515, tialnSpiralPoint: 2795, tialnSpiralFlute: 3070 },
  { id: "tap-27", size: "M18.0", pitch: "2.50", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 1850, uncoatedSpiralPoint: 2070, uncoatedSpiralFlute: 2280, tinStraight: 2525, tinSpiralPoint: 2810, tinSpiralFlute: 3090, tialnStraight: 3210, tialnSpiralPoint: 3570, tialnSpiralFlute: 3925 },
  { id: "tap-28", size: "M20.0", pitch: "2.50", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 2320, uncoatedSpiralPoint: 2590, uncoatedSpiralFlute: 2850, tinStraight: 3160, tinSpiralPoint: 3520, tinSpiralFlute: 3870, tialnStraight: 4025, tialnSpiralPoint: 4480, tialnSpiralFlute: 4920 },
  { id: "tap-29", size: "M22.0", pitch: "2.50", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 2950, uncoatedSpiralPoint: 3300, uncoatedSpiralFlute: 3630, tinStraight: 4020, tinSpiralPoint: 4480, tinSpiralFlute: 4920, tialnStraight: 5120, tialnSpiralPoint: 5700, tialnSpiralFlute: 6270 },
  { id: "tap-30", size: "M24.0", pitch: "3.00", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 3600, uncoatedSpiralPoint: 4030, uncoatedSpiralFlute: 4430, tinStraight: 4910, tinSpiralPoint: 5470, tinSpiralFlute: 6010, tialnStraight: 6250, tialnSpiralPoint: 6960, tialnSpiralFlute: 7650 },
  { id: "tap-31", size: "M27.0", pitch: "3.00", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 4650, uncoatedSpiralPoint: 5200, uncoatedSpiralFlute: 5720, tinStraight: 6340, tinSpiralPoint: 7060, tinSpiralFlute: 7765, tialnStraight: 8080, tialnSpiralPoint: 9000, tialnSpiralFlute: 9900 },

  // Metric Coarse DIN-371 (Reinforced Shank Machine Tap)
  { id: "tap-32", size: "M3.0", pitch: "0.50", standard: "DIN-371", uncoatedStraight: 360, uncoatedSpiralPoint: 410, uncoatedSpiralFlute: 450, tinStraight: 490, tinSpiralPoint: 550, tinSpiralFlute: 610, tialnStraight: 630, tialnSpiralPoint: 700, tialnSpiralFlute: 770 },
  { id: "tap-33", size: "M4.0", pitch: "0.70", standard: "DIN-371", uncoatedStraight: 380, uncoatedSpiralPoint: 430, uncoatedSpiralFlute: 470, tinStraight: 510, tinSpiralPoint: 575, tinSpiralFlute: 630, tialnStraight: 650, tialnSpiralPoint: 730, tialnSpiralFlute: 800 },
  { id: "tap-34", size: "M5.0", pitch: "0.80", standard: "DIN-371", uncoatedStraight: 410, uncoatedSpiralPoint: 460, uncoatedSpiralFlute: 505, tinStraight: 555, tinSpiralPoint: 620, tinSpiralFlute: 680, tialnStraight: 710, tialnSpiralPoint: 790, tialnSpiralFlute: 870 },
  { id: "tap-35", size: "M6.0", pitch: "1.00", standard: "DIN-371", uncoatedStraight: 440, uncoatedSpiralPoint: 495, uncoatedSpiralFlute: 540, tinStraight: 600, tinSpiralPoint: 670, tinSpiralFlute: 735, tialnStraight: 760, tialnSpiralPoint: 850, tialnSpiralFlute: 935 },
  { id: "tap-36", size: "M8.0", pitch: "1.25", standard: "DIN-371", uncoatedStraight: 560, uncoatedSpiralPoint: 625, uncoatedSpiralFlute: 685, tinStraight: 760, tinSpiralPoint: 850, tinSpiralFlute: 935, tialnStraight: 970, tialnSpiralPoint: 1080, tialnSpiralFlute: 1185 },
  { id: "tap-37", size: "M10.0", pitch: "1.50", standard: "DIN-371", uncoatedStraight: 710, uncoatedSpiralPoint: 795, uncoatedSpiralFlute: 875, tinStraight: 970, tinSpiralPoint: 1080, tinSpiralFlute: 1190, tialnStraight: 1235, tialnSpiralPoint: 1375, tialnSpiralFlute: 1510 },
];

const heroSlides = ["/hero_inserts.png", "/hero_cnc.png", "/hero_carbide.png"];

export default function HSSTapCatalog({ initialTab = "roll-tap" }: { initialTab?: string }) {
  const router = useRouter();

  // Active Tab: "roll-tap" | "hand-tap" | "machine-tap" | "pipe-tap" | "price-list"
  const [activeTab, setActiveTab] = useState<TabType>((initialTab as TabType) || "roll-tap");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  // Price List Matrix filters
  const [selectedStandard, setSelectedStandard] = useState<HSSStandardType>("ALL");
  const [coatingFilter, setCoatingFilter] = useState<CoatingFilterType>("ALL");
  const [priceMode, setPriceMode] = useState<"BOTH" | "NET" | "LIST">("BOTH");

  // RFQ Basket state
  const [inquiryBasket, setInquiryBasket] = useState<{ category: TabType; data: TapCategoryData }[]>([]);

  useEffect(() => {
    if (initialTab) setActiveTab(initialTab as TabType);
  }, [initialTab]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleAddToBasket = (category: TabType, item: TapCategoryData) => {
    setInquiryBasket((prev) => {
      if (prev.some((i) => i.data.id === item.id)) return prev;
      return [...prev, { category, data: item }];
    });
  };

  const isItemInBasket = (id: string) => {
    return inquiryBasket.some((i) => i.data.id === id);
  };

  // Standard details for MATRIX mode
  const standardsList: { id: HSSStandardType; label: string; desc: string; icon: string }[] = [
    { id: "ALL", label: "All Standards", desc: "Complete Threading Range", icon: "ri-apps-fill" },
    { id: "ISO-529 IS-6175-I", label: "ISO-529 / IS-6175-I", desc: "Metric Coarse Short Shank", icon: "ri-shield-flash-line" },
    { id: "ISO-529 IS-6175-II", label: "ISO-529 / IS-6175-II", desc: "Metric Fine Short Shank", icon: "ri-focus-2-line" },
    { id: "ISO-529 IS-6175-III", label: "ISO-529 / IS-6175-III", desc: "Hand Tap Sets", icon: "ri-hand-coin-line" },
    { id: "ISO-2283 IS-6175-IV", label: "ISO-2283 / IS-6175-IV", desc: "Long Shank Machine Taps", icon: "ri-settings-5-line" },
    { id: "DIN-371", label: "DIN-371", desc: "Reinforced Shank Machine", icon: "ri-tools-line" },
  ];

  // Filtered dataset for MATRIX mode
  const filteredTaps = useMemo(() => {
    return HSS_TAPS_DATASET.filter((tap) => {
      if (selectedStandard !== "ALL" && tap.standard !== selectedStandard) return false;

      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchesSize = tap.size.toLowerCase().includes(query);
        const matchesPitch = tap.pitch.toLowerCase().includes(query);
        const matchesStd = tap.standard.toLowerCase().includes(query);
        if (!matchesSize && !matchesPitch && !matchesStd) return false;
      }

      return true;
    });
  }, [selectedStandard, searchQuery]);

  // Filtered dataset for CATEGORY mode
  const filteredCategoryData = useMemo(() => {
    if (activeTab === "price-list") return [];
    const data = DATA_MAP[activeTab] || [];
    return data.filter(
      (item) =>
        item.series.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.processType.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.material.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [activeTab, searchQuery]);

  const activeCategory = CATEGORY_DETAILS[activeTab] || CATEGORY_DETAILS["roll-tap"];

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans pb-24 select-none">
      
      {/* ── ORIGINAL FULL-WIDTH HERO SECTION (REVERTED AS DEFAULT) ── */}
      <div className="w-full relative pt-16 pb-28 md:pt-20 md:pb-36 px-6 md:px-12 lg:px-16 flex items-center select-none min-h-[420px] overflow-hidden bg-slate-950 border-b border-slate-900 dark:border-zinc-900">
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
                  alt="HSS Tap background"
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
                Threading Solutions — HSS Taps
              </span>
              <span className="text-[8px] font-bold text-zinc-400 border border-zinc-800 rounded-full px-2 py-0.5 inline-block uppercase tracking-wider">
                🟢 Live Catalog
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
                Precision HSS Taps
              </h1>
              <p className="text-xs md:text-sm text-zinc-300 font-semibold leading-relaxed max-w-xl">
                High-performance threading taps made from premium M2 and M35 HSS-E materials. Ranging from roll form taps for chipless threading to specialized machine and pipe taps for demanding applications.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-lg mt-1.5">
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Material</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">HSS-E / M2</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Durability</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">High Wear Res.</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Standard</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">Metric/UNC/BSP</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-2">
              <a
                href="#catalog-workspace"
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
      <div id="catalog-workspace" className="max-w-7xl mx-auto px-4 md:px-8 py-12 relative z-20 flex flex-col gap-10 -mt-16 md:-mt-24">
        
        {/* ── INTEGRATED 5-TAB NAVIGATION (INCLUDES NEW 2026 PRICE LIST TAB) ── */}
        <div className="w-full rounded-2xl overflow-hidden shadow-[0_4px_24px_-4px_rgba(0,0,0,0.1)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.4)]">
          <div className="h-[3px] w-full bg-gradient-to-r from-primary via-primary/60 to-accent" />
          
          <div className="bg-white dark:bg-charcoal border-x border-b border-zinc-200/60 dark:border-zinc-800/60 rounded-b-2xl p-2 select-none">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 w-full">
              
              {/* Tabs 1 to 4: Original Categories */}
              {(["roll-tap", "hand-tap", "machine-tap", "pipe-tap"] as const).map((tab) => {
                const isActive = activeTab === tab;
                const details = CATEGORY_DETAILS[tab];
                
                return (
                  <button
                    key={tab}
                    onClick={() => {
                      setActiveTab(tab);
                      setSearchQuery("");
                      router.push(`/products/hss-tap/${tab}`, { scroll: false });
                    }}
                    className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative cursor-pointer text-left ${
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

              {/* 5th TAB: NEW 2026 PRICE LIST & MATRIX (NAVIGATES TO NEW DESIGN) */}
              <button
                onClick={() => {
                  setActiveTab("price-list");
                  setSearchQuery("");
                }}
                className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 relative cursor-pointer text-left border ${
                  activeTab === "price-list"
                    ? "bg-[#0B65C6] text-white border-[#0B65C6] shadow-lg shadow-[#0B65C6]/30 scale-[1.02]"
                    : "bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20"
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0 transition-all duration-300 ${
                  activeTab === "price-list" ? "bg-white/20 text-white" : "bg-amber-500/20 text-amber-500"
                }`}>
                  <i className="ri-file-list-3-fill text-lg" />
                </div>
                <div className="flex flex-col pr-2 min-w-0">
                  <span className="font-black text-[11px] tracking-tight leading-tight uppercase flex items-center gap-1">
                    2026 PRICE LIST
                    <span className="text-[8px] bg-amber-500 text-white font-black px-1 rounded">62% OFF</span>
                  </span>
                  <span className={`text-[9px] font-extrabold truncate ${activeTab === "price-list" ? "text-blue-100" : "text-amber-600/80 dark:text-amber-400/80"}`}>
                    9-Column PDF Matrix
                  </span>
                </div>
                {activeTab === "price-list" && (
                  <div className="absolute top-0 left-3 right-3 h-[2.5px] bg-white rounded-b-full" />
                )}
              </button>

            </div>
          </div>
        </div>

        {/* ── CONDITIONAL RENDERING BASED ON ACTIVE TAB ── */}
        {activeTab === "price-list" ? (
          
          /* ── NEW DESIGN: 9-COLUMN PDF PRICE LIST MATRIX ── */
          <div className="flex flex-col gap-8">
            
            {/* STANDARDS SELECTION TABS */}
            <div className="w-full bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-white/60 dark:border-zinc-700/60 rounded-3xl p-4 md:p-6 shadow-2xl select-none">
              <div className="flex items-center justify-between gap-4 mb-4 pb-3 border-b border-zinc-200/60 dark:border-zinc-800">
                <div>
                  <span className="text-[9px] font-black uppercase text-zinc-400 tracking-widest block">
                    Product Specification Standard
                  </span>
                  <h3 className="text-lg font-black text-charcoal dark:text-white">
                    Select Thread Standard Category
                  </h3>
                </div>
                <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-xl">
                  🔥 62% Special Standard Discount Applied
                </span>
              </div>

              {/* Standard Tab Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {standardsList.map((std) => {
                  const isActive = selectedStandard === std.id;
                  return (
                    <button
                      key={std.id}
                      onClick={() => setSelectedStandard(std.id)}
                      className={`flex flex-col items-start gap-1 p-3 rounded-2xl transition-all cursor-pointer text-left border ${
                        isActive
                          ? "bg-[#0B65C6] text-white border-[#0B65C6] shadow-lg shadow-[#0B65C6]/30 scale-[1.02]"
                          : "bg-zinc-100 dark:bg-zinc-800/60 text-zinc-700 dark:text-zinc-300 border-zinc-200/80 dark:border-zinc-700/60 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                      }`}
                    >
                      <i className={`${std.icon} text-base ${isActive ? "text-white" : "text-[#0B65C6]"}`} />
                      <span className="text-xs font-black tracking-tight leading-snug">{std.label}</span>
                      <span className={`text-[9px] font-bold ${isActive ? "text-blue-100" : "text-zinc-400"}`}>
                        {std.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* FILTER & CONTROL BAR */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md p-4 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-lg">
              
              {/* Coating Filter */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] font-black uppercase text-zinc-400 mr-1">Coating Group:</span>
                {(["ALL", "UNCOATED", "TiN", "TiCN / TiAlN"] as const).map((coat) => (
                  <button
                    key={coat}
                    onClick={() => setCoatingFilter(coat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                      coatingFilter === coat
                        ? "bg-slate-900 dark:bg-white text-white dark:text-zinc-900 shadow-md scale-105"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700"
                    }`}
                  >
                    {coat}
                  </button>
                ))}
              </div>

              {/* Search Box & Price Mode Toggle */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className="relative flex-1 min-w-[200px]">
                  <input
                    type="text"
                    placeholder="Search size (e.g. M8, M10, 1.25)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-xs font-sans font-extrabold bg-zinc-100 dark:bg-zinc-800 text-charcoal dark:text-white border border-zinc-300 dark:border-zinc-700 rounded-xl focus:outline-none focus:border-primary transition-all placeholder:text-zinc-400"
                  />
                  <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-xs" />
                </div>

                {/* Price Display Mode Toggle */}
                <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl border border-zinc-200 dark:border-zinc-700">
                  {(["BOTH", "NET", "LIST"] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setPriceMode(mode)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-black transition-all cursor-pointer ${
                        priceMode === mode
                          ? "bg-[#0B65C6] text-white shadow-sm"
                          : "text-zinc-500 hover:text-zinc-900 dark:hover:text-white"
                      }`}
                    >
                      {mode === "BOTH" ? "List & Net (62% OFF)" : mode === "NET" ? "Net (62% OFF)" : "List MRP"}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* TECHNICAL PRODUCT PRICING MATRIX TABLE */}
            <div className="w-full overflow-hidden rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 shadow-2xl">
              
              {/* Table Header Bar with LexusTec Brand Blue */}
              <div className="bg-gradient-to-r from-[#094892] via-[#0B65C6] to-[#094892] p-5 border-b border-blue-400/20 text-white flex items-center justify-between flex-wrap gap-3 shadow-md">
                <div>
                  <span className="text-[9px] font-black uppercase text-cyan-200 tracking-widest block">
                    Official Engineering Price Catalogue
                  </span>
                  <h2 className="text-xl font-black tracking-tight text-white">
                    HSS-E Ground Thread Taps Pricing Matrix
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-blue-100">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Showing {filteredTaps.length} Metric Tap Specifications
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse select-none">
                  
                  {/* Multi-Level Engineering Table Header */}
                  <thead>
                    {/* Level 1 Group Header */}
                    <tr className="bg-[#083A76] text-white text-[10px] font-black uppercase tracking-widest border-b border-blue-400/20">
                      <th colSpan={2} className="py-3 px-4 text-center border-r border-blue-400/20 bg-[#073062]">
                        Product Spec
                      </th>
                      {(coatingFilter === "ALL" || coatingFilter === "UNCOATED") && (
                        <th colSpan={3} className="py-3 px-4 text-center bg-[#0B65C6] border-r border-blue-400/20 text-white font-black">
                          UNCOATED (BRIGHT FINISH)
                        </th>
                      )}
                      {(coatingFilter === "ALL" || coatingFilter === "TiN") && (
                        <th colSpan={3} className="py-3 px-4 text-center bg-[#3D2C02] border-r border-amber-500/20 text-amber-300 font-black">
                          TiN COATED (TITANIUM NITRIDE)
                        </th>
                      )}
                      {(coatingFilter === "ALL" || coatingFilter === "TiCN / TiAlN") && (
                        <th colSpan={3} className="py-3 px-4 text-center bg-[#074D9A] border-r border-blue-400/20 text-cyan-200 font-black">
                          TiCN / TiAlN NANO COATED
                        </th>
                      )}
                      <th className="py-3 px-4 text-center bg-[#073062]">RFQ</th>
                    </tr>

                    {/* Level 2 Sub-Header Columns */}
                    <tr className="bg-[#07366E] text-blue-100 text-[9px] font-black uppercase tracking-wider border-b border-blue-400/20">
                      <th className="py-3.5 px-4">Size</th>
                      <th className="py-3.5 px-4 border-r border-blue-400/20">Pitch</th>

                      {/* UNCOATED SUB-COLUMNS */}
                      {(coatingFilter === "ALL" || coatingFilter === "UNCOATED") && (
                        <>
                          <th className="py-3.5 px-3 bg-[#0A56A9]">Straight Cut</th>
                          <th className="py-3.5 px-3 bg-[#0A56A9]">Spiral Point</th>
                          <th className="py-3.5 px-3 bg-[#0A56A9] border-r border-blue-400/20">Spiral Flute</th>
                        </>
                      )}

                      {/* TiN SUB-COLUMNS */}
                      {(coatingFilter === "ALL" || coatingFilter === "TiN") && (
                        <>
                          <th className="py-3.5 px-3 bg-[#2D2001]">Straight Cut</th>
                          <th className="py-3.5 px-3 bg-[#2D2001]">Spiral Point</th>
                          <th className="py-3.5 px-3 bg-[#2D2001] border-r border-amber-500/20">Spiral Flute</th>
                        </>
                      )}

                      {/* TiCN/TiAlN SUB-COLUMNS */}
                      {(coatingFilter === "ALL" || coatingFilter === "TiCN / TiAlN") && (
                        <>
                          <th className="py-3.5 px-3 bg-[#064284]">Straight Cut</th>
                          <th className="py-3.5 px-3 bg-[#064284]">Spiral Point</th>
                          <th className="py-3.5 px-3 bg-[#064284] border-r border-blue-400/20">Spiral Flute</th>
                        </>
                      )}

                      <th className="py-3.5 px-4 text-center bg-[#073062]">Action</th>
                    </tr>
                  </thead>

                  {/* Table Rows Body */}
                  <tbody>
                    {filteredTaps.length > 0 ? (
                      filteredTaps.map((row, idx) => {
                        
                        const renderPriceCell = (listPrice: number) => {
                          const netPrice = Math.round(listPrice * 0.38); // 62% discount
                          
                          if (priceMode === "BOTH") {
                            return (
                              <div className="flex flex-col">
                                <span className="text-xs font-sans font-black text-emerald-600 dark:text-emerald-400">
                                  ₹{netPrice.toLocaleString()}
                                </span>
                                <span className="text-[10px] font-sans text-zinc-400 line-through">
                                  List: ₹{listPrice.toLocaleString()}
                                </span>
                              </div>
                            );
                          } else if (priceMode === "NET") {
                            return (
                              <span className="text-xs font-sans font-black text-emerald-600 dark:text-emerald-400">
                                ₹{netPrice.toLocaleString()}
                              </span>
                            );
                          } else {
                            return (
                              <span className="text-xs font-sans font-black text-charcoal dark:text-white">
                                ₹{listPrice.toLocaleString()}
                              </span>
                            );
                          }
                        };

                        return (
                          <tr
                            key={row.id}
                            className={`border-b border-zinc-100 dark:border-zinc-800/60 last:border-b-0 transition-colors ${
                              idx % 2 === 0 ? "bg-white dark:bg-transparent" : "bg-zinc-50/60 dark:bg-white/[0.02]"
                            } hover:bg-blue-500/5`}
                          >
                            {/* Size & Pitch */}
                            <td className="py-3.5 px-4 text-xs font-sans font-black text-charcoal dark:text-white">
                              {row.size}
                            </td>
                            <td className="py-3.5 px-4 text-xs font-sans font-bold text-zinc-600 dark:text-zinc-400 border-r border-zinc-200 dark:border-zinc-800">
                              {row.pitch} mm
                            </td>

                            {/* UNCOATED PRICES */}
                            {(coatingFilter === "ALL" || coatingFilter === "UNCOATED") && (
                              <>
                                <td className="py-3.5 px-3">{renderPriceCell(row.uncoatedStraight)}</td>
                                <td className="py-3.5 px-3">{renderPriceCell(row.uncoatedSpiralPoint)}</td>
                                <td className="py-3.5 px-3 border-r border-zinc-200 dark:border-zinc-800">{renderPriceCell(row.uncoatedSpiralFlute)}</td>
                              </>
                            )}

                            {/* TiN PRICES */}
                            {(coatingFilter === "ALL" || coatingFilter === "TiN") && (
                              <>
                                <td className="py-3.5 px-3">{renderPriceCell(row.tinStraight)}</td>
                                <td className="py-3.5 px-3">{renderPriceCell(row.tinSpiralPoint)}</td>
                                <td className="py-3.5 px-3 border-r border-zinc-200 dark:border-zinc-800">{renderPriceCell(row.tinSpiralFlute)}</td>
                              </>
                            )}

                            {/* TiCN / TiAlN PRICES */}
                            {(coatingFilter === "ALL" || coatingFilter === "TiCN / TiAlN") && (
                              <>
                                <td className="py-3.5 px-3">{renderPriceCell(row.tialnStraight)}</td>
                                <td className="py-3.5 px-3">{renderPriceCell(row.tialnSpiralPoint)}</td>
                                <td className="py-3.5 px-3 border-r border-zinc-200 dark:border-zinc-800">{renderPriceCell(row.tialnSpiralFlute)}</td>
                              </>
                            )}

                            {/* RFQ ACTION BUTTON */}
                            <td className="py-3.5 px-4 text-center">
                              <a
                                href={`/contact?subject=RFQ for HSS Tap ${row.size}x${row.pitch} (${row.standard})`}
                                className="inline-flex items-center gap-1 bg-[#0B65C6] hover:bg-blue-600 text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-lg transition-all shadow-sm active:scale-95"
                              >
                                <span>Quote</span>
                                <i className="ri-arrow-right-s-line" />
                              </a>
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={13} className="py-12 text-center text-zinc-400 font-bold text-xs">
                          No matching HSS Tap specifications found. Try adjusting your search query or standard filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

            </div>
          </div>
        ) : (
          
          /* ── ORIGINAL PAGE DESIGN (REVERTED 100% AS DEFAULT FOR TABS 1-4) ── */
          <div id="catalog-table" className="w-full flex flex-col gap-5 scroll-mt-24">
            
            {/* Header info bar */}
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

              {/* Search box */}
              <div className="flex items-center gap-3">
                <div className="relative w-full md:w-80 group">
                  <input
                    type="text"
                    placeholder="Search series or types..."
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

            {/* Original Category Table */}
            <div className="w-full overflow-hidden rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white dark:bg-charcoal/30 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_24px_-4px_rgba(0,0,0,0.3)]">
              <div className="h-[3px] w-full bg-gradient-to-r from-primary via-primary/60 to-accent" />
              
              <div className="w-full overflow-x-auto">
                <table className="w-full text-left border-collapse select-none">
                  <thead>
                    <tr className="bg-charcoal dark:bg-zinc-900">
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">No.</th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">Process / Type</th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">Series / Standard</th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400">Material</th>
                      <th className="px-5 py-4 text-[10px] font-black uppercase tracking-[0.15em] text-zinc-300 dark:text-zinc-400 text-right">Inquiry</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCategoryData.length > 0 ? (
                      filteredCategoryData.map((item, idx) => {
                        const inBasket = isItemInBasket(item.id);
                        return (
                          <tr key={item.id} className={`${idx % 2 === 0 ? 'bg-white dark:bg-transparent' : 'bg-zinc-50/70 dark:bg-white/[0.02]'} hover:bg-primary/[0.04] dark:hover:bg-primary/[0.06] border-b border-zinc-100 dark:border-zinc-800/40 last:border-b-0 transition-all duration-200 group`}>
                            <td className="px-5 py-4">
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-[10px] font-black text-zinc-400 dark:text-zinc-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">{String(idx + 1).padStart(2, '0')}</span>
                            </td>
                            <td className="px-5 py-4">
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-primary/8 text-primary border border-primary/15 rounded-lg font-extrabold text-[10px] tracking-wider uppercase">
                                <i className="ri-settings-3-line text-[9px]" />
                                {item.processType}
                              </span>
                            </td>
                            <td className="px-5 py-4 text-[13px] font-black text-charcoal dark:text-zinc-100 tracking-tight">{item.series}</td>
                            <td className="px-5 py-4">
                              <span className="text-[12px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/60 px-2.5 py-1 rounded-lg">{item.material}</span>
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
                        <td colSpan={5} className="px-6 py-16 text-center text-zinc-400 font-bold text-xs">
                          No matching items found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ── OFFICIAL COMMERCIAL TERMS & ORDERING CONDITIONS CARD ── */}
        <div className="w-full bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1 max-w-xl">
            <span className="text-[9px] font-black uppercase text-amber-500 tracking-widest">
              LexusTec Official Commercial Policy
            </span>
            <h4 className="text-base font-black text-charcoal dark:text-white">
              Terms & Ordering Conditions for HSS-E Thread Taps
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 font-semibold leading-relaxed">
              Minimum Order Value: ₹50,000 (Ready Stock). Purchase Orders accepted via Email & WhatsApp. Freight & GST extra as applicable. Edition 2026, Effective 1st January 2026.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap shrink-0">
            <a
              href="/contact?subject=Purchase Order Submission for HSS Taps"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider px-5 py-3 rounded-2xl shadow-lg shadow-emerald-600/20 transition-all active:scale-95 flex items-center gap-2"
            >
              <i className="ri-whatsapp-line text-sm" />
              <span>Send PO / WhatsApp</span>
            </a>
            <a
              href="/contact?subject=Request HSS Tap Catalog PDF"
              className="bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-charcoal dark:text-white font-black text-xs uppercase tracking-wider px-5 py-3 rounded-2xl border border-zinc-300 dark:border-zinc-700 transition-all active:scale-95 flex items-center gap-2"
            >
              <i className="ri-download-2-line text-sm" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

      </div>

    </div>
  );
}
