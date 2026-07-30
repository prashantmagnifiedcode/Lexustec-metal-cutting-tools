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
  { id: "tap-1", size: "M1.6", pitch: "0.35", standard: "ISO-529 IS-6175-I", uncoatedStraight: 1448, uncoatedSpiralPoint: 1715, uncoatedSpiralFlute: 1560, tinStraight: 1560, tinSpiralPoint: 1835, tinSpiralFlute: 1674, tialnStraight: 1612, tialnSpiralPoint: 1887, tialnSpiralFlute: 1726 },
  { id: "tap-2", size: "M1.8", pitch: "0.35", standard: "ISO-529 IS-6175-I", uncoatedStraight: 1370, uncoatedSpiralPoint: 1715, uncoatedSpiralFlute: 1438, tinStraight: 1477, tinSpiralPoint: 1835, tinSpiralFlute: 1545, tialnStraight: 1530, tialnSpiralPoint: 1887, tialnSpiralFlute: 1600 },
  { id: "tap-3", size: "M2.0", pitch: "0.40", standard: "ISO-529 IS-6175-I", uncoatedStraight: 802, uncoatedSpiralPoint: 950, uncoatedSpiralFlute: 1025, tinStraight: 892, tinSpiralPoint: 1045, tinSpiralFlute: 1122, tialnStraight: 948, tialnSpiralPoint: 1100, tialnSpiralFlute: 1175 },
  { id: "tap-4", size: "M2.2", pitch: "0.45", standard: "ISO-529 IS-6175-I", uncoatedStraight: 802, uncoatedSpiralPoint: 950, uncoatedSpiralFlute: 1047, tinStraight: 892, tinSpiralPoint: 1045, tinSpiralFlute: 1145, tialnStraight: 948, tialnSpiralPoint: 1100, tialnSpiralFlute: 1197 },
  { id: "tap-4b", size: "M2.3", pitch: "0.40", standard: "ISO-529 IS-6175-I", uncoatedStraight: 802, uncoatedSpiralPoint: 950, uncoatedSpiralFlute: 1047, tinStraight: 892, tinSpiralPoint: 1045, tinSpiralFlute: 1145, tialnStraight: 948, tialnSpiralPoint: 1100, tialnSpiralFlute: 1197 },
  { id: "tap-5", size: "M2.5", pitch: "0.45", standard: "ISO-529 IS-6175-I", uncoatedStraight: 802, uncoatedSpiralPoint: 785, uncoatedSpiralFlute: 812, tinStraight: 892, tinSpiralPoint: 875, tinSpiralFlute: 905, tialnStraight: 948, tialnSpiralPoint: 928, tialnSpiralFlute: 957 },
  { id: "tap-5b", size: "M2.6", pitch: "0.45", standard: "ISO-529 IS-6175-I", uncoatedStraight: 802, uncoatedSpiralPoint: 785, uncoatedSpiralFlute: 812, tinStraight: 892, tinSpiralPoint: 875, tinSpiralFlute: 905, tialnStraight: 948, tialnSpiralPoint: 928, tialnSpiralFlute: 957 },
  
  // Metric Coarse ISO-529 / IS-6175-II
  { id: "tap-17", size: "M3.0", pitch: "0.50", standard: "ISO-529 IS-6175-II", uncoatedStraight: 507, uncoatedSpiralPoint: 578, uncoatedSpiralFlute: 665, tinStraight: 590, tinSpiralPoint: 662, tinSpiralFlute: 750, tialnStraight: 642, tialnSpiralPoint: 715, tialnSpiralFlute: 802 },
  { id: "tap-18", size: "M3.5", pitch: "0.60", standard: "ISO-529 IS-6175-II", uncoatedStraight: 507, uncoatedSpiralPoint: 572, uncoatedSpiralFlute: 665, tinStraight: 590, tinSpiralPoint: 655, tinSpiralFlute: 750, tialnStraight: 642, tialnSpiralPoint: 710, tialnSpiralFlute: 802 },
  { id: "tap-19", size: "M4.0", pitch: "0.70", standard: "ISO-529 IS-6175-II", uncoatedStraight: 507, uncoatedSpiralPoint: 572, uncoatedSpiralFlute: 665, tinStraight: 590, tinSpiralPoint: 655, tinSpiralFlute: 750, tialnStraight: 642, tialnSpiralPoint: 710, tialnSpiralFlute: 802 },
  { id: "tap-20", size: "M5.0", pitch: "0.80", standard: "ISO-529 IS-6175-II", uncoatedStraight: 530, uncoatedSpiralPoint: 612, uncoatedSpiralFlute: 697, tinStraight: 612, tinSpiralPoint: 658, tinSpiralFlute: 783, tialnStraight: 665, tialnSpiralPoint: 750, tialnSpiralFlute: 838 },
  { id: "tap-20b", size: "M6.0", pitch: "1.00", standard: "ISO-529 IS-6175-II", uncoatedStraight: 530, uncoatedSpiralPoint: 625, uncoatedSpiralFlute: 697, tinStraight: 612, tinSpiralPoint: 710, tinSpiralFlute: 783, tialnStraight: 665, tialnSpiralPoint: 760, tialnSpiralFlute: 838 },
  { id: "tap-20c", size: "M7.0", pitch: "1.00", standard: "ISO-529 IS-6175-II", uncoatedStraight: 685, uncoatedSpiralPoint: 792, uncoatedSpiralFlute: 900, tinStraight: 797, tinSpiralPoint: 910, tinSpiralFlute: 1018, tialnStraight: 870, tialnSpiralPoint: 982, tialnSpiralFlute: 1090 },
  { id: "tap-20d", size: "M8.0", pitch: "1.25", standard: "ISO-529 IS-6175-II", uncoatedStraight: 590, uncoatedSpiralPoint: 697, uncoatedSpiralFlute: 780, tinStraight: 700, tinSpiralPoint: 810, tinSpiralFlute: 895, tialnStraight: 775, tialnSpiralPoint: 882, tialnSpiralFlute: 968 },
  { id: "tap-20e", size: "M9.0", pitch: "1.25", standard: "ISO-529 IS-6175-II", uncoatedStraight: 755, uncoatedSpiralPoint: 885, uncoatedSpiralFlute: 985, tinStraight: 893, tinSpiralPoint: 1030, tinSpiralFlute: 1132, tialnStraight: 985, tialnSpiralPoint: 1122, tialnSpiralFlute: 1228 },
  { id: "tap-20f", size: "M10.0", pitch: "1.50", standard: "ISO-529 IS-6175-II", uncoatedStraight: 755, uncoatedSpiralPoint: 885, uncoatedSpiralFlute: 785, tinStraight: 893, tinSpiralPoint: 1030, tinSpiralFlute: 1132, tialnStraight: 985, tialnSpiralPoint: 1122, tialnSpiralFlute: 1228 },

  // Metric Coarse ISO-529 / IS-6175-III
  { id: "tap-21", size: "M3.0", pitch: "0.50", standard: "ISO-529 IS-6175-III", uncoatedStraight: 555, uncoatedSpiralPoint: 662, uncoatedSpiralFlute: 760, tinStraight: 640, tinSpiralPoint: 748, tinSpiralFlute: 850, tialnStraight: 690, tialnSpiralPoint: 800, tialnSpiralFlute: 905 },
  { id: "tap-21b", size: "M3.5", pitch: "0.60", standard: "ISO-529 IS-6175-III", uncoatedStraight: 578, uncoatedSpiralPoint: 705, uncoatedSpiralFlute: 780, tinStraight: 660, tinSpiralPoint: 792, tinSpiralFlute: 870, tialnStraight: 712, tialnSpiralPoint: 845, tialnSpiralFlute: 922 },
  { id: "tap-21c", size: "M4.0", pitch: "0.70", standard: "ISO-529 IS-6175-III", uncoatedStraight: 555, uncoatedSpiralPoint: 662, uncoatedSpiralFlute: 760, tinStraight: 640, tinSpiralPoint: 748, tinSpiralFlute: 850, tialnStraight: 690, tialnSpiralPoint: 800, tialnSpiralFlute: 905 },
  { id: "tap-21d", size: "M5.0", pitch: "0.80", standard: "ISO-529 IS-6175-III", uncoatedStraight: 592, uncoatedSpiralPoint: 680, uncoatedSpiralFlute: 748, tinStraight: 675, tinSpiralPoint: 765, tinSpiralFlute: 838, tialnStraight: 730, tialnSpiralPoint: 820, tialnSpiralFlute: 890 },
  { id: "tap-21e", size: "M6.0", pitch: "1.00", standard: "ISO-529 IS-6175-III", uncoatedStraight: 592, uncoatedSpiralPoint: 680, uncoatedSpiralFlute: 750, tinStraight: 675, tinSpiralPoint: 765, tinSpiralFlute: 840, tialnStraight: 730, tialnSpiralPoint: 820, tialnSpiralFlute: 890 },
  { id: "tap-21f", size: "M7.0", pitch: "1.00", standard: "ISO-529 IS-6175-III", uncoatedStraight: 755, uncoatedSpiralPoint: 912, uncoatedSpiralFlute: 1035, tinStraight: 870, tinSpiralPoint: 1032, tinSpiralFlute: 1158, tialnStraight: 942, tialnSpiralPoint: 1105, tialnSpiralFlute: 1230 },
  { id: "tap-22", size: "M8.0", pitch: "1.25", standard: "ISO-529 IS-6175-III", uncoatedStraight: 705, uncoatedSpiralPoint: 825, uncoatedSpiralFlute: 885, tinStraight: 818, tinSpiralPoint: 940, tinSpiralFlute: 1002, tialnStraight: 890, tialnSpiralPoint: 1015, tialnSpiralFlute: 1078 },
  { id: "tap-22b", size: "M9.0", pitch: "1.25", standard: "ISO-529 IS-6175-III", uncoatedStraight: 802, uncoatedSpiralPoint: 1008, uncoatedSpiralFlute: 1180, tinStraight: 942, tinSpiralPoint: 1155, tinSpiralFlute: 1332, tialnStraight: 1035, tialnSpiralPoint: 1250, tialnSpiralFlute: 1428 },
  { id: "tap-23", size: "M10.0", pitch: "1.50", standard: "ISO-529 IS-6175-III", uncoatedStraight: 802, uncoatedSpiralPoint: 1008, uncoatedSpiralFlute: 1180, tinStraight: 942, tinSpiralPoint: 1155, tinSpiralFlute: 1332, tialnStraight: 1035, tialnSpiralPoint: 1250, tialnSpiralFlute: 1428 },
  { id: "tap-23b", size: "M11.0", pitch: "1.50", standard: "ISO-529 IS-6175-III", uncoatedStraight: 1308, uncoatedSpiralPoint: 1640, uncoatedSpiralFlute: 1787, tinStraight: 1492, tinSpiralPoint: 1832, tinSpiralFlute: 1985, tialnStraight: 1658, tialnSpiralPoint: 1948, tialnSpiralFlute: 2100 },
  { id: "tap-24", size: "M12.0", pitch: "1.75", standard: "ISO-529 IS-6175-III", uncoatedStraight: 1152, uncoatedSpiralPoint: 1388, uncoatedSpiralFlute: 1565, tinStraight: 1330, tinSpiralPoint: 1572, tinSpiralFlute: 1755, tialnStraight: 1448, tialnSpiralPoint: 1688, tialnSpiralFlute: 1872 },
  { id: "tap-24b", size: "M14.0", pitch: "2.00", standard: "ISO-529 IS-6175-III", uncoatedStraight: 1650, uncoatedSpiralPoint: 1980, uncoatedSpiralFlute: 2375, tinStraight: 1895, tinSpiralPoint: 2232, tinSpiralFlute: 2640, tialnStraight: 2050, tialnSpiralPoint: 2388, tialnSpiralFlute: 2798 },
  { id: "tap-24c", size: "M16.0", pitch: "2.00", standard: "ISO-529 IS-6175-III", uncoatedStraight: 1662, uncoatedSpiralPoint: 2035, uncoatedSpiralFlute: 2375, tinStraight: 1915, tinSpiralPoint: 2300, tinSpiralFlute: 2650, tialnStraight: 2078, tialnSpiralPoint: 2465, tialnSpiralFlute: 2815 },
  { id: "tap-24d", size: "M18.0", pitch: "2.50", standard: "ISO-529 IS-6175-III", uncoatedStraight: 2550, uncoatedSpiralPoint: 3272, uncoatedSpiralFlute: 3790, tinStraight: 2912, tinSpiralPoint: 3658, tinSpiralFlute: 4190, tialnStraight: 3142, tialnSpiralPoint: 3885, tialnSpiralFlute: 4425 },
  { id: "tap-24e", size: "M20.0", pitch: "2.50", standard: "ISO-529 IS-6175-III", uncoatedStraight: 3278, uncoatedSpiralPoint: 4168, uncoatedSpiralFlute: 4540, tinStraight: 3760, tinSpiralPoint: 4678, tinSpiralFlute: 5165, tialnStraight: 4070, tialnSpiralPoint: 4985, tialnSpiralFlute: 5472 },
  { id: "tap-24f", size: "M22.0", pitch: "2.50", standard: "ISO-529 IS-6175-III", uncoatedStraight: 4700, uncoatedSpiralPoint: 5178, uncoatedSpiralFlute: 5828, tinStraight: 5292, tinSpiralPoint: 5785, tinSpiralFlute: 6485, tialnStraight: 5655, tialnSpiralPoint: 6148, tialnSpiralFlute: 6848 },
  { id: "tap-24g", size: "M24.0", pitch: "3.00", standard: "ISO-529 IS-6175-III", uncoatedStraight: 5042, uncoatedSpiralPoint: 5742, uncoatedSpiralFlute: 7162, tinStraight: 5645, tinSpiralPoint: 6368, tinSpiralFlute: 7828, tialnStraight: 6008, tialnSpiralPoint: 6728, tialnSpiralFlute: 8190 },
  { id: "tap-24h", size: "M25.0", pitch: "3.00", standard: "ISO-529 IS-6175-III", uncoatedStraight: 5068, uncoatedSpiralPoint: 6275, uncoatedSpiralFlute: 7902, tinStraight: 5670, tinSpiralPoint: 6915, tinSpiralFlute: 8590, tialnStraight: 6035, tialnSpiralPoint: 7275, tialnSpiralFlute: 8982 },

  // Metric Coarse ISO-2283 / IS-6175-IV (IS-7821)
  { id: "tap-25a", size: "M4.0", pitch: "0.70", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 1075, uncoatedSpiralPoint: 1185, uncoatedSpiralFlute: 1325, tinStraight: 1172, tinSpiralPoint: 1288, tinSpiralFlute: 1432, tialnStraight: 1228, tialnSpiralPoint: 1340, tialnSpiralFlute: 1485 },
  { id: "tap-25b", size: "M5.0", pitch: "0.80", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 708, uncoatedSpiralPoint: 802, uncoatedSpiralFlute: 950, tinStraight: 795, tinSpiralPoint: 892, tinSpiralFlute: 1048, tialnStraight: 848, tialnSpiralPoint: 945, tialnSpiralFlute: 1100 },
  { id: "tap-25c", size: "M6.0", pitch: "1.00", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 775, uncoatedSpiralPoint: 1010, uncoatedSpiralFlute: 1035, tinStraight: 865, tinSpiralPoint: 1105, tinSpiralFlute: 1135, tialnStraight: 916, tialnSpiralPoint: 1160, tialnSpiralFlute: 1188 },
  { id: "tap-25d", size: "M7.0", pitch: "1.00", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 938, uncoatedSpiralPoint: 1098, uncoatedSpiralFlute: 1362, tinStraight: 1058, tinSpiralPoint: 1225, tinSpiralFlute: 1495, tialnStraight: 1130, tialnSpiralPoint: 1296, tialnSpiralFlute: 1570 },
  { id: "tap-25e", size: "M8.0", pitch: "1.25", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 890, uncoatedSpiralPoint: 1052, uncoatedSpiralFlute: 1128, tinStraight: 1010, tinSpiralPoint: 1175, tinSpiralFlute: 1255, tialnStraight: 1082, tialnSpiralPoint: 1250, tialnSpiralFlute: 1327 },
  { id: "tap-25f", size: "M9.0", pitch: "1.25", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 1112, uncoatedSpiralPoint: 1318, uncoatedSpiralFlute: 1410, tinStraight: 1265, tinSpiralPoint: 1475, tinSpiralFlute: 1568, tialnStraight: 1358, tialnSpiralPoint: 1568, tialnSpiralFlute: 1662 },
  { id: "tap-25g", size: "M10.0", pitch: "1.50", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 1112, uncoatedSpiralPoint: 1318, uncoatedSpiralFlute: 1410, tinStraight: 1265, tinSpiralPoint: 1475, tinSpiralFlute: 1568, tialnStraight: 1358, tialnSpiralPoint: 1568, tialnSpiralFlute: 1662 },
  { id: "tap-25h", size: "M12.0", pitch: "1.75", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 1498, uncoatedSpiralPoint: 1842, uncoatedSpiralFlute: 2080, tinStraight: 1688, tinSpiralPoint: 2042, tinSpiralFlute: 2288, tialnStraight: 1793, tialnSpiralPoint: 2158, tialnSpiralFlute: 2402 },
  { id: "tap-25", size: "M14.0", pitch: "2.00", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 2360, uncoatedSpiralPoint: 2725, uncoatedSpiralFlute: 3120, tinStraight: 2628, tinSpiralPoint: 3000, tinSpiralFlute: 3405, tialnStraight: 2780, tialnSpiralPoint: 3155, tialnSpiralFlute: 3562 },
  { id: "tap-26", size: "M16.0", pitch: "2.00", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 2330, uncoatedSpiralPoint: 2725, uncoatedSpiralFlute: 3120, tinStraight: 2605, tinSpiralPoint: 3010, tinSpiralFlute: 3415, tialnStraight: 2767, tialnSpiralPoint: 3175, tialnSpiralFlute: 3576 },
  { id: "tap-27", size: "M18.0", pitch: "2.50", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 3570, uncoatedSpiralPoint: 4068, uncoatedSpiralFlute: 5552, tinStraight: 3962, tinSpiralPoint: 4478, tinSpiralFlute: 6005, tialnStraight: 4192, tialnSpiralPoint: 4708, tialnSpiralFlute: 6235 },
  { id: "tap-28", size: "M20.0", pitch: "2.50", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 4865, uncoatedSpiralPoint: 5308, uncoatedSpiralFlute: 6670, tinStraight: 5395, tinSpiralPoint: 5852, tinSpiralFlute: 7255, tialnStraight: 5702, tialnSpiralPoint: 6160, tialnSpiralFlute: 7562 },
  { id: "tap-29", size: "M22.0", pitch: "2.50", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 5690, uncoatedSpiralPoint: 6270, uncoatedSpiralFlute: 7078, tinStraight: 6312, tinSpiralPoint: 6910, tinSpiralFlute: 7742, tialnStraight: 6675, tialnSpiralPoint: 7270, tialnSpiralFlute: 8102 },
  { id: "tap-30", size: "M24.0", pitch: "3.00", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 6105, uncoatedSpiralPoint: 7165, uncoatedSpiralFlute: 8885, tinStraight: 6740, tinSpiralPoint: 7835, tinSpiralFlute: 9605, tialnStraight: 7102, tialnSpiralPoint: 8195, tialnSpiralFlute: 9965 },
  { id: "tap-30b", size: "M25.0", pitch: "3.00", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 6772, uncoatedSpiralPoint: 8035, uncoatedSpiralFlute: 10395, tinStraight: 7425, tinSpiralPoint: 8730, tinSpiralFlute: 11158, tialnStraight: 7788, tialnSpiralPoint: 9090, tialnSpiralFlute: 11520 },
  { id: "tap-31", size: "M27.0", pitch: "3.00", standard: "ISO-2283 IS-6175-IV", uncoatedStraight: 9715, uncoatedSpiralPoint: 11115, uncoatedSpiralFlute: 12620, tinStraight: 10458, tinSpiralPoint: 11900, tinSpiralFlute: 13452, tialnStraight: 10820, tialnSpiralPoint: 12260, tialnSpiralFlute: 13812 },

  // Metric Coarse DIN-371 (Reinforced Shank Machine Tap)
  { id: "tap-32a", size: "M1.6", pitch: "0.35", standard: "DIN-371", uncoatedStraight: 1568, uncoatedSpiralPoint: 1855, uncoatedSpiralFlute: 1600, tinStraight: 1680, tinSpiralPoint: 1980, tinSpiralFlute: 1755, tialnStraight: 1738, tialnSpiralPoint: 2035, tialnSpiralFlute: 1812 },
  { id: "tap-32b", size: "M1.8", pitch: "0.35", standard: "DIN-371", uncoatedStraight: 1482, uncoatedSpiralPoint: 1855, uncoatedSpiralFlute: 1588, tinStraight: 1595, tinSpiralPoint: 1980, tinSpiralFlute: 1705, tialnStraight: 1650, tialnSpiralPoint: 2035, tialnSpiralFlute: 1758 },
  { id: "tap-32c", size: "M2.0", pitch: "0.40", standard: "DIN-371", uncoatedStraight: 868, uncoatedSpiralPoint: 1028, uncoatedSpiralFlute: 1132, tinStraight: 962, tinSpiralPoint: 1128, tinSpiralFlute: 1235, tialnStraight: 1020, tialnSpiralPoint: 1182, tialnSpiralFlute: 1290 },
  { id: "tap-32d", size: "M2.2", pitch: "0.45", standard: "DIN-371", uncoatedStraight: 868, uncoatedSpiralPoint: 1028, uncoatedSpiralFlute: 1158, tinStraight: 962, tinSpiralPoint: 1128, tinSpiralFlute: 1260, tialnStraight: 1020, tialnSpiralPoint: 1182, tialnSpiralFlute: 1315 },
  { id: "tap-32e", size: "M2.3", pitch: "0.40", standard: "DIN-371", uncoatedStraight: 868, uncoatedSpiralPoint: 1028, uncoatedSpiralFlute: 1158, tinStraight: 962, tinSpiralPoint: 1128, tinSpiralFlute: 1260, tialnStraight: 1020, tialnSpiralPoint: 1182, tialnSpiralFlute: 1315 },
  { id: "tap-32f", size: "M2.5", pitch: "0.45", standard: "DIN-371", uncoatedStraight: 868, uncoatedSpiralPoint: 850, uncoatedSpiralFlute: 962, tinStraight: 962, tinSpiralPoint: 942, tinSpiralFlute: 1060, tialnStraight: 1020, tialnSpiralPoint: 1000, tialnSpiralFlute: 1118 },
  { id: "tap-32g", size: "M2.6", pitch: "0.45", standard: "DIN-371", uncoatedStraight: 868, uncoatedSpiralPoint: 850, uncoatedSpiralFlute: 900, tinStraight: 962, tinSpiralPoint: 942, tinSpiralFlute: 905, tialnStraight: 1020, tialnSpiralPoint: 1000, tialnSpiralFlute: 1050 },
  { id: "tap-32", size: "M3.0", pitch: "0.50", standard: "DIN-371", uncoatedStraight: 550, uncoatedSpiralPoint: 625, uncoatedSpiralFlute: 718, tinStraight: 635, tinSpiralPoint: 715, tinSpiralFlute: 810, tialnStraight: 690, tialnSpiralPoint: 770, tialnSpiralFlute: 865 },
  { id: "tap-32h", size: "M3.5", pitch: "0.60", standard: "DIN-371", uncoatedStraight: 550, uncoatedSpiralPoint: 620, uncoatedSpiralFlute: 718, tinStraight: 635, tinSpiralPoint: 708, tinSpiralFlute: 810, tialnStraight: 690, tialnSpiralPoint: 762, tialnSpiralFlute: 865 },
  { id: "tap-33", size: "M4.0", pitch: "0.70", standard: "DIN-371", uncoatedStraight: 550, uncoatedSpiralPoint: 620, uncoatedSpiralFlute: 718, tinStraight: 635, tinSpiralPoint: 708, tinSpiralFlute: 810, tialnStraight: 690, tialnSpiralPoint: 762, tialnSpiralFlute: 865 },
  { id: "tap-34", size: "M5.0", pitch: "0.80", standard: "DIN-371", uncoatedStraight: 575, uncoatedSpiralPoint: 665, uncoatedSpiralFlute: 752, tinStraight: 660, tinSpiralPoint: 752, tinSpiralFlute: 845, tialnStraight: 715, tialnSpiralPoint: 815, tialnSpiralFlute: 900 },
  { id: "tap-35", size: "M6.0", pitch: "1.00", standard: "DIN-371", uncoatedStraight: 575, uncoatedSpiralPoint: 675, uncoatedSpiralFlute: 752, tinStraight: 660, tinSpiralPoint: 765, tinSpiralFlute: 845, tialnStraight: 715, tialnSpiralPoint: 820, tialnSpiralFlute: 900 },
  { id: "tap-35b", size: "M7.0", pitch: "1.00", standard: "DIN-371", uncoatedStraight: 762, uncoatedSpiralPoint: 885, uncoatedSpiralFlute: 1000, tinStraight: 868, tinSpiralPoint: 990, tinSpiralFlute: 1108, tialnStraight: 945, tialnSpiralPoint: 1065, tialnSpiralFlute: 1185 },
  { id: "tap-36", size: "M8.0", pitch: "1.25", standard: "DIN-371", uncoatedStraight: 658, uncoatedSpiralPoint: 775, uncoatedSpiralFlute: 868, tinStraight: 760, tinSpiralPoint: 880, tinSpiralFlute: 972, tialnStraight: 840, tialnSpiralPoint: 958, tialnSpiralFlute: 1050 },
  { id: "tap-36b", size: "M9.0", pitch: "1.25", standard: "DIN-371", uncoatedStraight: 818, uncoatedSpiralPoint: 985, uncoatedSpiralFlute: 1098, tinStraight: 950, tinSpiralPoint: 1118, tinSpiralFlute: 1230, tialnStraight: 1050, tialnSpiralPoint: 1218, tialnSpiralFlute: 1330 },
  { id: "tap-37", size: "M10.0", pitch: "1.50", standard: "DIN-371", uncoatedStraight: 818, uncoatedSpiralPoint: 985, uncoatedSpiralFlute: 1098, tinStraight: 950, tinSpiralPoint: 1118, tinSpiralFlute: 1230, tialnStraight: 1050, tialnSpiralPoint: 1218, tialnSpiralFlute: 1330 },
];

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/Lexustec_Metal_Cutting_Tools/Product%20Image";

const getHeroImage = (tab: string) => {
  switch (tab) {
    case "hand-tap": return `${IMAGE_BASE_URL}/Lexustec_Hand_Taps.png`;
    case "machine-tap": return `${IMAGE_BASE_URL}/Lexustec_Machine_Taps.png`;
    case "pipe-tap": return `${IMAGE_BASE_URL}/Lexustec_Pipe_Taps.png`;
    case "roll-tap":
    default: return `${IMAGE_BASE_URL}/Lexustec_Roll_Taps.png`;
  }
};

export default function HSSTapCatalog({ initialTab = "roll-tap" }: { initialTab?: string }) {
  const router = useRouter();

  // Active Tab: "roll-tap" | "hand-tap" | "machine-tap" | "pipe-tap" | "price-list"
  const [activeTab, setActiveTab] = useState<TabType>((initialTab as TabType) || "roll-tap");
  const [searchQuery, setSearchQuery] = useState("");
  const [heroLoaded, setHeroLoaded] = useState(false);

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
    setHeroLoaded(true);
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
          <div
            key={activeTab}
            className={`absolute inset-0 w-full h-full transform transition-all duration-[1500ms] ease-out ${
              heroLoaded ? "opacity-80 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-105 pointer-events-none"
            }`}
          >
            <Image
              src={getHeroImage(activeTab)}
              alt={`${activeTab} background`}
              fill
              className="object-cover object-[100%_40%] scale-105"
              sizes="100vw"
              priority
            />
          </div>
          <div className="absolute inset-0 bg-black/40 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/20 to-black/60 z-20 pointer-events-none" />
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
                        
                        const renderPriceCell = (listPrice?: number | null) => {
                          if (listPrice === undefined || listPrice === null || typeof listPrice !== "number" || isNaN(listPrice)) {
                            return <span className="text-xs font-sans text-zinc-400 font-medium">-</span>;
                          }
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
