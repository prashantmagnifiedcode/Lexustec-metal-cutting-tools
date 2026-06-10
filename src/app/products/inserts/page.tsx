"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

interface Product {
  id: string;
  name: string;
  category: "turning" | "milling" | "threading" | "grooving" | "drilling" | "pcd" | "carbide";
  shape: "diamond" | "trigon" | "triangle" | "round" | "square" | "other";
  reliefAngle: string;
  thickness: string;
  edgePrep: string;
  noseRadius: string;
  grade: string;
  coating: string;
  description: string;
  materials: ("P" | "M" | "K" | "N" | "S" | "H")[];
  machiningSpecs: Record<string, { Vc: string; fn: string; ap: string }>;
  blueprintPath: string;
  glowColor: string; // The hex color for the neon drop shadow
  imagePath?: string; // Optional product photo path
  processType?: "turning" | "milling" | "drilling"; // Classifies solid carbide tools
}

const insertsProducts: Product[] = [

  // ── ALUMINUM PURPOSE TURNING INSERTS ──
  {
    id: "ccgt-lt10-akfl",
    name: "CCGT - AK/FL - Aluminum Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "3.97 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT10",
    coating: "Uncoated",
    description: "Precision ground single-sided turning insert with AK/FL chipbreaker for high-performance finishing of aluminum and non-ferrous alloys.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "300 - 800 m/min", fn: "0.05 - 0.25 mm/rev", ap: "0.1 - 2.5 mm" }
    },
    glowColor: "#10B981",
    blueprintPath: "M55,30 L85,50 L55,70 L25,50 Z",
    imagePath: "/turning_ccgt.webp"
  },
  {
    id: "cnmg-lt10-akfl",
    name: "CNMG - AK/FL - Aluminum Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT10",
    coating: "Uncoated",
    description: "Double-sided negative turning insert with AK/FL chipbreaker for general machining of aluminum and non-ferrous alloys.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "300 - 800 m/min", fn: "0.10 - 0.40 mm/rev", ap: "0.5 - 4.0 mm" }
    },
    glowColor: "#10B981",
    blueprintPath: "M55,30 L85,50 L55,70 L25,50 Z",
    imagePath: "/turning_cnmg.webp"
  },
  {
    id: "dcgt-lt10-akfl",
    name: "DCGT - AK/FL - Aluminum Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "3.18 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT10",
    coating: "Uncoated",
    description: "Positive 55° diamond insert with AK/FL chipbreaker for medium to finish turning of aluminum and non-ferrous alloys.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "300 - 800 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.1 - 2.0 mm" }
    },
    glowColor: "#10B981",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dcgt.webp"
  },
  {
    id: "dnmg-lt10-akfl",
    name: "DNMG - AK/FL - Aluminum Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT10",
    coating: "Uncoated",
    description: "Negative 55° diamond turning insert with AK/FL chipbreaker for roughing and semi-finishing of aluminum and non-ferrous alloys.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "300 - 800 m/min", fn: "0.10 - 0.35 mm/rev", ap: "0.5 - 3.5 mm" }
    },
    glowColor: "#10B981",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dnmg.webp"
  },
  {
    id: "scgt-lt10-akfl",
    name: "SCGT - AK/FL - Aluminum Purpose",
    category: "turning",
    shape: "square",
    reliefAngle: "7° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT10",
    coating: "Uncoated",
    description: "Positive square turning insert with AK/FL chipbreaker. Provides excellent chip control in light roughing and finishing of aluminum.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "300 - 800 m/min", fn: "0.10 - 0.30 mm/rev", ap: "0.2 - 3.0 mm" }
    },
    glowColor: "#10B981",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z",
    imagePath: "/turning_scgt.webp"
  },
  {
    id: "tcgt-lt10-akfl",
    name: "TCGT - AK/FL - Aluminum Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "7° (Positive)",
    thickness: "3.97 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT10",
    coating: "Uncoated",
    description: "Positive triangle turning insert with AK/FL chipbreaker. Designed for general machining and finishing of aluminum and non-ferrous materials.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "300 - 800 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.1 - 2.5 mm" }
    },
    glowColor: "#10B981",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tcgt.webp"
  },
  {
    id: "tnmg-lt10-akfl",
    name: "TNMG - AK/FL - Aluminum Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT10",
    coating: "Uncoated",
    description: "Negative triangle turning insert with AK/FL chipbreaker. Provides high stability for profiling and general machining of aluminum.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "300 - 800 m/min", fn: "0.10 - 0.35 mm/rev", ap: "0.5 - 3.5 mm" }
    },
    glowColor: "#10B981",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tnmg.webp"
  },
  {
    id: "vbgt-lt10-akfl",
    name: "VBGT - AK/FL - Aluminum Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "5° (Positive)",
    thickness: "3.18 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT10",
    coating: "Uncoated",
    description: "Positive 35° diamond profile turning insert with AK/FL chipbreaker for precise profiling of aluminum and non-ferrous alloys.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "350 - 900 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.1 - 1.5 mm" }
    },
    glowColor: "#10B981",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vbgt.webp"
  },
  {
    id: "vcgt-lt10-akfl",
    name: "VCGT - AK/FL - Aluminum Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "3.18 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT10",
    coating: "Uncoated",
    description: "Positive 35° diamond insert with AK/FL chipbreaker. Engineered for optimal chip flow in high-speed profiling of aluminum.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "350 - 900 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.1 - 1.5 mm" }
    },
    glowColor: "#10B981",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_ccgt.webp"
  },
  {
    id: "vnmg-lt10-ak",
    name: "VNMG - AK - Aluminum Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT10",
    coating: "Uncoated",
    description: "Negative 35° diamond insert with AK chipbreaker. Designed for stable profiling and finish turning of aluminum alloys.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "300 - 800 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.2 - 2.5 mm" }
    },
    glowColor: "#10B981",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vnmg.webp"
  },
  {
    id: "wnmg-lt10-akfl",
    name: "WNMG - AK/FL - Aluminum Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT10",
    coating: "Uncoated",
    description: "Negative trigon turning insert with AK/FL chipbreaker. Delivers maximum economy with 6 cutting edges for aluminum machining.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "300 - 800 m/min", fn: "0.10 - 0.35 mm/rev", ap: "0.5 - 3.5 mm" }
    },
    glowColor: "#10B981",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg.webp"
  },
  // ── STEEL PURPOSE TURNING INSERTS ──
  {
    id: "ccmt-060202-pc",
    name: "CCMT 06 - PC - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "2.38 mm",
    edgePrep: "Sharp Honed",
    noseRadius: "0.2 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Single-sided positive insert. Ideal for internal boring bars and finish turning of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "160 - 260 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.2 - 2.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M55,30 L85,50 L55,70 L25,50 Z",
    imagePath: "/turning_ccmt06_1.webp"
  },
  // {
  //   id: "ccmt-060204-pc",
  //   name: "CCMT 060204 - PC - Steel Purpose",
  //   category: "turning",
  //   shape: "diamond",
  //   reliefAngle: "7° (Positive)",
  //   thickness: "2.38 mm",
  //   edgePrep: "Sharp Honed",
  //   noseRadius: "0.4 mm",
  //   grade: "LT8070",
  //   coating: "PVD Coated",
  //   description: "Single-sided positive insert. Ideal for internal boring bars and finish turning of steel.",
  //   materials: ["P"],
  //   machiningSpecs: {
  //     P: { Vc: "160 - 260 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.2 - 2.0 mm" }
  //   },
  //   glowColor: "#1294D2",
  //   blueprintPath: "M55,30 L85,50 L55,70 L25,50 Z",
  //   imagePath: "/turning_ccmt06_2.webp"
  // },
  // {
  //   id: "ccmt-060208-pc",
  //   name: "CCMT 060208 - PC - Steel Purpose",
  //   category: "turning",
  //   shape: "diamond",
  //   reliefAngle: "7° (Positive)",
  //   thickness: "2.38 mm",
  //   edgePrep: "Sharp Honed",
  //   noseRadius: "0.8 mm",
  //   grade: "LT8070",
  //   coating: "PVD Coated",
  //   description: "Single-sided positive insert. Ideal for internal boring bars and finish turning of steel.",
  //   materials: ["P"],
  //   machiningSpecs: {
  //     P: { Vc: "160 - 260 m/min", fn: "0.12 - 0.30 mm/rev", ap: "0.3 - 2.5 mm" }
  //   },
  //   glowColor: "#1294D2",
  //   blueprintPath: "M55,30 L85,50 L55,70 L25,50 Z",
  //   imagePath: "/turning_ccmt06_3.webp"
  // },
  // {
  //   id: "ccmt-09t302-pc",
  //   name: "CCMT 09T302 - PC - Steel Purpose",
  //   category: "turning",
  //   shape: "diamond",
  //   reliefAngle: "7° (Positive)",
  //   thickness: "3.97 mm",
  //   edgePrep: "Sharp Honed",
  //   noseRadius: "0.2 mm",
  //   grade: "LT8070",
  //   coating: "PVD Coated",
  //   description: "Single-sided positive insert. Ideal for internal boring bars and finish turning of steel.",
  //   materials: ["P"],
  //   machiningSpecs: {
  //     P: { Vc: "160 - 260 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.2 - 2.5 mm" }
  //   },
  //   glowColor: "#1294D2",
  //   blueprintPath: "M55,30 L85,50 L55,70 L25,50 Z",
  //   imagePath: "/turning_ccmt09_1.webp"
  // },
  // {
  //   id: "ccmt-09t304-pc",
  //   name: "CCMT 09T304 - PC - Steel Purpose",
  //   category: "turning",
  //   shape: "diamond",
  //   reliefAngle: "7° (Positive)",
  //   thickness: "3.97 mm",
  //   edgePrep: "Sharp Honed",
  //   noseRadius: "0.4 mm",
  //   grade: "LT8070",
  //   coating: "PVD Coated",
  //   description: "Single-sided positive insert. Ideal for internal boring bars and finish turning of steel.",
  //   materials: ["P"],
  //   machiningSpecs: {
  //     P: { Vc: "160 - 260 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.2 - 2.5 mm" }
  //   },
  //   glowColor: "#1294D2",
  //   blueprintPath: "M55,30 L85,50 L55,70 L25,50 Z",
  //   imagePath: "/turning_ccmt09_2.webp"
  // },
  {
    id: "ccmt-09t308-pc",
    name: "CCMT 09 - PC - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "3.97 mm",
    edgePrep: "Sharp Honed",
    noseRadius: "0.8 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Single-sided positive insert. Ideal for internal boring bars and finish turning of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "160 - 260 m/min", fn: "0.12 - 0.30 mm/rev", ap: "0.3 - 3.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M55,30 L85,50 L55,70 L25,50 Z",
    imagePath: "/turning_ccmt09_3.webp"
  },
  {
    id: "cnmg-120408-lm",
    name: "CNMG 120408 - LM - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Double-sided negative turning insert with LM chipbreaker for medium turning of carbon steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.20 - 0.45 mm/rev", ap: "1.5 - 4.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L85,50 L50,75 L15,50 Z",
    imagePath: "/turning_cnmg12_lt2800_lm.webp"
  },
  {
    id: "cnmg-120408-lt3200-lm",
    name: "CNMG 120408 - LM - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT3200",
    coating: "CVD Multi-Layer",
    description: "Double-sided negative turning insert with LM chipbreaker for medium turning of carbon steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.20 - 0.45 mm/rev", ap: "1.5 - 4.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L85,50 L50,75 L15,50 Z",
    imagePath: "/turning_cnmg12_lt2800_lm.webp"
  },
  {
    id: "cnmg-120408-lt2800-lq",
    name: "CNMG 120408 - LQ - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Double-sided negative turning insert with LQ chipbreaker. Ideal for finish turning of steel alloys.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "200 - 300 m/min", fn: "0.10 - 0.30 mm/rev", ap: "0.5 - 2.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L85,50 L50,75 L15,50 Z",
    imagePath: "/turning_cnmg12_lt3200_lq.webp"
  },
  {
    id: "cnmg-120408-lt3200-lq",
    name: "CNMG 120408 - LQ - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT3200",
    coating: "CVD Multi-Layer",
    description: "Double-sided negative turning insert with LQ chipbreaker. Ideal for finish turning of steel alloys.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "200 - 300 m/min", fn: "0.10 - 0.30 mm/rev", ap: "0.5 - 2.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L85,50 L50,75 L15,50 Z",
    imagePath: "/turning_cnmg12_lt3200_lq.webp"
  },
  {
    id: "dcmt-070204-pc",
    name: "DCMT 070204 - PC - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "2.38 mm",
    edgePrep: "Honed",
    noseRadius: "0.4 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Positive 55° diamond turning insert with PC chipbreaker. Ideal for steel profiling.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "140 - 240 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.2 - 2.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dcmt07.webp"
  },
  {
    id: "dcmt-11t304-pc",
    name: "DCMT 11T304 - PC - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "3.97 mm",
    edgePrep: "Honed",
    noseRadius: "0.4 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Positive 55° diamond turning insert with PC chipbreaker. Ideal for steel profiling.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "140 - 240 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.2 - 2.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dcmt11.webp"
  },
  {
    id: "dcmt-11t304-ff",
    name: "DCMT 11T304 - FF - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "3.97 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LV2310",
    coating: "PVD Coated",
    description: "Positive 55° diamond turning insert with FF chipbreaker for super-fine finishing of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.04 - 0.15 mm/rev", ap: "0.1 - 1.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dcmt11_lv2310.webp"
  },
  {
    id: "dnmg-150408-lm",
    name: "DNMG 150408 - LM - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Negative 55° diamond turning insert with LM chipbreaker for medium turning of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "160 - 240 m/min", fn: "0.22 - 0.40 mm/rev", ap: "1.0 - 3.8 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dnmg.webp"
  },
  // {
  //   id: "dnmg-150408-pm",
  //   name: "DNMG 150408 - PM - Steel Purpose",
  //   category: "turning",
  //   shape: "diamond",
  //   reliefAngle: "0° (Negative)",
  //   thickness: "4.76 mm",
  //   edgePrep: "Rounded Honed",
  //   noseRadius: "0.8 mm",
  //   grade: "LT2800",
  //   coating: "CVD Multi-Layer",
  //   description: "Negative 55° diamond turning insert with PM chipbreaker for medium turning of steel.",
  //   materials: ["P"],
  //   machiningSpecs: {
  //     P: { Vc: "160 - 240 m/min", fn: "0.22 - 0.40 mm/rev", ap: "1.0 - 3.8 mm" }
  //   },
  //   glowColor: "#1294D2",
  //   blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
  //   imagePath: "/turning_dnmg.webp"
  // },
  {
    id: "dnmg-150608-lmpm",
    name: "DNMG 150608 - LM/PM - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "6.35 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Negative 55° diamond turning insert with LM/PM chipbreakers. Provides high tool life and versatile chip control.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "160 - 240 m/min", fn: "0.22 - 0.40 mm/rev", ap: "1.0 - 3.8 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dnmg.webp"
  },
  {
    id: "dnmg-150408-lt3200-lmpm",
    name: "DNMG 150408 - LM/PM - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT3200",
    coating: "CVD Multi-Layer",
    description: "Negative 55° diamond turning insert with LM/PM chipbreakers for medium turning under stable setups.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "170 - 250 m/min", fn: "0.22 - 0.40 mm/rev", ap: "1.0 - 3.8 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dnmg.webp"
  },
  {
    id: "dnmg-150608-lt3200-lmpm",
    name: "DNMG 150608 - LM/PM - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "6.35 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT3200",
    coating: "CVD Multi-Layer",
    description: "Negative 55° diamond turning insert with LM/PM chipbreakers for heavy medium profiling.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "170 - 250 m/min", fn: "0.22 - 0.40 mm/rev", ap: "1.0 - 3.8 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dnmg.webp"
  },
  {
    id: "snmg-120408-lm",
    name: "SNMG 120408 - LM - Steel Purpose",
    category: "turning",
    shape: "square",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Double-sided negative square turning insert with LM chipbreaker. Highly stable for steel roughing.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "160 - 260 m/min", fn: "0.15 - 0.45 mm/rev", ap: "1.0 - 4.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z",
    imagePath: "/turning_snmg1204.webp"
  },
  {
    id: "tcmt-110204-pc",
    name: "TCMT 110204 - PC - Steel Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "7° (Positive)",
    thickness: "2.38 mm",
    edgePrep: "Honed",
    noseRadius: "0.4 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Positive triangle turning insert with PC chipbreaker. Ideal for internal boring of steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "130 - 220 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.2 - 2.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tcmt11.webp"
  },
  {
    id: "tcmt-16t304-pc",
    name: "TCMT 16T304 - PC - Steel Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "7° (Positive)",
    thickness: "3.97 mm",
    edgePrep: "Honed",
    noseRadius: "0.4 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Positive triangle turning insert with PC chipbreaker. Ideal for internal boring of steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "130 - 220 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.2 - 2.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tcmt11.webp"
  },
  {
    id: "tcmt-16t304-mt",
    name: "TCMT 16T304 - MT - Steel Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "7° (Positive)",
    thickness: "3.97 mm",
    edgePrep: "Honed",
    noseRadius: "0.4 mm",
    grade: "LV3310",
    coating: "PVD Coated",
    description: "Positive triangle turning insert with MT chipbreaker for finish machining of alloy steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "160 - 260 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.2 - 2.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tcmt11.webp"
  },
  {
    id: "tnmg-160408-lm",
    name: "TNMG 160408 - LM - Steel Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Negative triangle turning insert with LM chipbreaker. Designed for profiling and general steel turning.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.15 - 0.40 mm/rev", ap: "0.5 - 3.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tnmg16_lt2800_lm.webp"
  },
  {
    id: "tnmg-160408-lt3200-lm",
    name: "TNMG 160408 - LM - Steel Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT3200",
    coating: "CVD Multi-Layer",
    description: "Negative triangle turning insert with LM chipbreaker. Designed for profiling and general steel turning.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.15 - 0.40 mm/rev", ap: "0.5 - 3.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tnmg16_lt3200_lm.webp"
  },
  {
    id: "tnmg-160408-lsrs",
    name: "TNMG 160408 - LS/RS - Steel Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Negative triangle turning insert with LS/RS chipbreakers. Optimized for profiling and copy turning of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.10 - 0.30 mm/rev", ap: "0.4 - 2.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tnmg16_lt2800_lr.webp"
  },
  {
    id: "tnmg-160408-lq",
    name: "TNMG 160408 - LQ - Steel Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Negative triangle turning insert with LQ chipbreaker for precision finish turning of steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "190 - 290 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.3 - 2.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tnmg16_lt2800_lq.webp"
  },
  {
    id: "tnmg-160408-lt3200-lq",
    name: "TNMG 160408 - LQ - Steel Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT3200",
    coating: "CVD Multi-Layer",
    description: "Negative triangle turning insert with LQ chipbreaker for precision finish turning of steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "190 - 290 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.3 - 2.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tnmg16_lt3200_lq_1.webp"
  },
  {
    id: "vbmt-110304-ff",
    name: "VBMT 110304 - FF - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "5° (Positive)",
    thickness: "3.18 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LV3310",
    coating: "PVD Coated",
    description: "Positive 35° diamond profile turning insert with FF chipbreaker for super-fine finishing of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.04 - 0.12 mm/rev", ap: "0.1 - 1.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vbmt11.webp"
  },
  {
    id: "vbmt-110304-lm",
    name: "VBMT 110304 - LM - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "5° (Positive)",
    thickness: "3.18 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Positive 35° diamond profile turning insert with LM chipbreaker for finish to medium profiling of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "140 - 240 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.1 - 1.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vbmt11.webp"
  },
  {
    id: "vbmt-160404-ff",
    name: "VBMT 160404 - FF - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "5° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LV3310",
    coating: "PVD Coated",
    description: "Positive 35° diamond profile turning insert with FF chipbreaker for super-fine finishing of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.04 - 0.12 mm/rev", ap: "0.1 - 1.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vbmt16.webp"
  },
  {
    id: "vbmt-160404-lm",
    name: "VBMT 160404 - LM - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "5° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Positive 35° diamond profile turning insert with LM chipbreaker for finish to medium profiling of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "140 - 240 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.1 - 1.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vbmt16.webp"
  },
  {
    id: "vbmt-160404-lt",
    name: "VBMT 160404 - LT - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "5° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT2800",
    coating: "PVD Coated",
    description: "Positive 35° diamond profile turning insert with LT chipbreaker. Engineered for optimal profiling of steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "160 - 260 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.1 - 2.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vbmt16_lt2800_lt.webp"
  },
  {
    id: "vnmg-120404-lf",
    name: "VNMG 120404 - LF - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT5080",
    coating: "PVD Coated",
    description: "Negative 35° diamond insert with LF chipbreaker for fine profiling of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "150 - 240 m/min", fn: "0.05 - 0.15 mm/rev", ap: "0.1 - 1.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vnmg12_lt5080.webp"
  },
  {
    id: "vnmg-120404-nf",
    name: "VNMG 120404 - NF - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT3200",
    coating: "CVD Multi-Layer",
    description: "Negative 35° diamond insert with NF chipbreaker for finish profiling of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.1 - 1.8 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vnmg12_lt3200.webp"
  },
  {
    id: "vnmg-160408-lm",
    name: "VNMG 160408 - LM - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Negative 35° diamond insert with LM chipbreaker for copy turning and general profiling of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "170 - 270 m/min", fn: "0.10 - 0.30 mm/rev", ap: "0.3 - 2.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vnmg16_lt2800.webp"
  },
  {
    id: "vnmg-160408-lt3200-lm",
    name: "VNMG 160408 - LM - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT3200",
    coating: "CVD Multi-Layer",
    description: "Negative 35° diamond insert with LM chipbreaker for copy turning and general profiling of steel.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "170 - 270 m/min", fn: "0.10 - 0.30 mm/rev", ap: "0.3 - 2.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vnmg16_lt3200.webp"
  },
  {
    id: "wnmg-060408-lm",
    name: "WNMG 060408 - LM - Steel Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Negative trigon turning insert with LM chipbreaker for medium turning of carbon steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.15 - 0.35 mm/rev", ap: "0.5 - 3.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg06.webp"
  },
  {
    id: "wnmg-060408-lt3200-lm",
    name: "WNMG 060408 - LM - Steel Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT3200",
    coating: "CVD Multi-Layer",
    description: "Negative trigon turning insert with LM chipbreaker for medium turning of carbon steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.15 - 0.35 mm/rev", ap: "0.5 - 3.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg06.webp"
  },
  {
    id: "wnmg-060408-lq",
    name: "WNMG 060408 - LQ - Steel Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Negative trigon turning insert with LQ chipbreaker for precision finish turning of steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "195 - 295 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.3 - 2.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg06.webp"
  },
  {
    id: "wnmg-060408-lt3200-lq",
    name: "WNMG 060408 - LQ - Steel Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT3200",
    coating: "CVD Multi-Layer",
    description: "Negative trigon turning insert with LQ chipbreaker for precision finish turning of steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "195 - 295 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.3 - 2.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg06_lt3200.webp"
  },
  {
    id: "wnmg-080408-lm",
    name: "WNMG 080408 - LM - Steel Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Negative trigon turning insert with LM chipbreaker. Designed for versatile steel machining.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.15 - 0.40 mm/rev", ap: "0.5 - 4.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg08_lt2800.webp"
  },
  {
    id: "wnmg-080408-lt3200-lm",
    name: "WNMG 080408 - LM - Steel Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "0.8 mm",
    grade: "LT3200",
    coating: "CVD Multi-Layer",
    description: "Negative trigon turning insert with LM chipbreaker. Designed for versatile steel machining.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "180 - 280 m/min", fn: "0.15 - 0.40 mm/rev", ap: "0.5 - 4.0 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg08_lt2800.webp"
  },
  {
    id: "wnmg-080408-lt2800-lq",
    name: "WNMG 080408 - LQ - Steel Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT2800",
    coating: "CVD Multi-Layer",
    description: "Negative trigon turning insert with LQ chipbreaker for precision finish turning of steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "195 - 295 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.3 - 2.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg08_lt2800.webp"
  },
  {
    id: "wnmg-080408-lt3200-lq",
    name: "WNMG 080408 - LQ - Steel Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT3200",
    coating: "CVD Multi-Layer",
    description: "Negative trigon turning insert with LQ chipbreaker for precision finish turning of steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "195 - 295 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.3 - 2.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg08_lt2800.webp"
  },
  {
    id: "vcmt-110304-pc",
    name: "VCMT 110304 - PC - Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "3.18 mm",
    edgePrep: "Honed",
    noseRadius: "0.4 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Positive 35° diamond profiling insert with PC chipbreaker. Highly efficient for copy turning of steels.",
    materials: ["P"],
    machiningSpecs: {
      P: { Vc: "140 - 240 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.1 - 1.5 mm" }
    },
    glowColor: "#1294D2",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vcmt11.webp"
  },
  // ── CAST IRON PURPOSE TURNING INSERTS ──
  {
    id: "cnmg-120408-lt1500-ch",
    name: "CNMG 12 - CH - Cast Iron Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT1500",
    coating: "CVD Coated",
    description: "Double-sided negative turning insert with CH chipbreaker for general machining of cast iron and nodular iron.",
    materials: ["K"],
    machiningSpecs: {
      K: { Vc: "150 - 250 m/min", fn: "0.15 - 0.45 mm/rev", ap: "1.0 - 4.5 mm" }
    },
    glowColor: "#EF4444",
    blueprintPath: "M50,25 L85,50 L50,75 L15,50 Z",
    imagePath: "/turning_cnmg12_castiron_lt1500.webp"
  },
  {
    id: "cnmg-120408-lt2500-ch",
    name: "CNMG 12 - CH - Cast Iron Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT2500",
    coating: "CVD Coated",
    description: "Double-sided negative turning insert with CH chipbreaker for general machining of cast iron and nodular iron.",
    materials: ["K"],
    machiningSpecs: {
      K: { Vc: "150 - 250 m/min", fn: "0.15 - 0.45 mm/rev", ap: "1.0 - 4.5 mm" }
    },
    glowColor: "#EF4444",
    blueprintPath: "M50,25 L85,50 L50,75 L15,50 Z",
    imagePath: "/turning_cnmg12_castiron_lt2500.webp"
  },
  {
    id: "dnmg-150608-lt1500-pmch",
    name: "DNMG 1506 - PM/CH - Cast Iron Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "6.35 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT1500",
    coating: "CVD Coated",
    description: "Negative 55° diamond turning insert with PM/CH chipbreaker configurations. Designed for copy turning and profiling of cast iron.",
    materials: ["K"],
    machiningSpecs: {
      K: { Vc: "140 - 230 m/min", fn: "0.15 - 0.40 mm/rev", ap: "0.8 - 3.8 mm" }
    },
    glowColor: "#EF4444",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dnmg1506_castiron_lt1500.webp"
  },
  {
    id: "dnmg-150408-lt1500-pmch",
    name: "DNMG 1504 - PM/CH - Cast Iron Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT1500",
    coating: "CVD Coated",
    description: "Negative 55° diamond turning insert with PM/CH chipbreaker configurations. Designed for copy turning and profiling of cast iron.",
    materials: ["K"],
    machiningSpecs: {
      K: { Vc: "140 - 230 m/min", fn: "0.15 - 0.40 mm/rev", ap: "0.8 - 3.8 mm" }
    },
    glowColor: "#EF4444",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dnmg1506_castiron_lt1500.webp"
  },
  {
    id: "tnmg-160408-lt1500-ch",
    name: "TNMG 16 - CH - Cast Iron Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT1500",
    coating: "CVD Coated",
    description: "Negative triangle turning insert with CH chipbreaker. Excellent choice for general machining and profiling of cast iron.",
    materials: ["K"],
    machiningSpecs: {
      K: { Vc: "150 - 240 m/min", fn: "0.15 - 0.40 mm/rev", ap: "0.5 - 3.5 mm" }
    },
    glowColor: "#EF4444",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tnmg16_castiron_lt1500.webp"
  },
  {
    id: "tnmg-160408-lt2500-ch",
    name: "TNMG 16 - CH - Cast Iron Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT2500",
    coating: "CVD Coated",
    description: "Negative triangle turning insert with CH chipbreaker. Excellent choice for general machining and profiling of cast iron.",
    materials: ["K"],
    machiningSpecs: {
      K: { Vc: "150 - 240 m/min", fn: "0.15 - 0.40 mm/rev", ap: "0.5 - 3.5 mm" }
    },
    glowColor: "#EF4444",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tnmg16_castiron_lt2500.webp"
  },
  {
    id: "vnmg-160408-lt1500-ch",
    name: "VNMG 16 - CH - Cast Iron Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT1500",
    coating: "CVD Coated",
    description: "Negative 35° diamond profile insert with CH chipbreaker for copy turning and profiling of cast iron and ductile iron.",
    materials: ["K"],
    machiningSpecs: {
      K: { Vc: "140 - 240 m/min", fn: "0.10 - 0.30 mm/rev", ap: "0.3 - 2.5 mm" }
    },
    glowColor: "#EF4444",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vnmg16_lt3200.webp"
  },
  {
    id: "vnmg-160408-lt2500-ch",
    name: "VNMG 16 - CH - Cast Iron Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT2500",
    coating: "CVD Coated",
    description: "Negative 35° diamond profile insert with CH chipbreaker for copy turning and profiling of cast iron and ductile iron.",
    materials: ["K"],
    machiningSpecs: {
      K: { Vc: "140 - 240 m/min", fn: "0.10 - 0.30 mm/rev", ap: "0.3 - 2.5 mm" }
    },
    glowColor: "#EF4444",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vnmg16_lt3200.webp"
  },
  {
    id: "wnmg-060408-lt1500-ch",
    name: "WNMG 06 - CH - Cast Iron Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT1500",
    coating: "CVD Coated",
    description: "Negative trigon turning insert with CH chipbreaker. Offers maximum economy with 6 cutting edges for cast iron machining.",
    materials: ["K"],
    machiningSpecs: {
      K: { Vc: "150 - 250 m/min", fn: "0.15 - 0.35 mm/rev", ap: "0.5 - 3.5 mm" }
    },
    glowColor: "#EF4444",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg06.webp"
  },
  {
    id: "wnmg-060408-lt2500-ch",
    name: "WNMG 06 - CH - Cast Iron Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT2500",
    coating: "CVD Coated",
    description: "Negative trigon turning insert with CH chipbreaker. Offers maximum economy with 6 cutting edges for cast iron machining.",
    materials: ["K"],
    machiningSpecs: {
      K: { Vc: "150 - 250 m/min", fn: "0.15 - 0.35 mm/rev", ap: "0.5 - 3.5 mm" }
    },
    glowColor: "#EF4444",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg06.webp"
  },
  {
    id: "wnmg-080408-lt1500-ch",
    name: "WNMG 08 - CH - Cast Iron Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT1500",
    coating: "CVD Coated",
    description: "Negative trigon turning insert with CH chipbreaker. Offers maximum economy with 6 cutting edges for cast iron machining.",
    materials: ["K"],
    machiningSpecs: {
      K: { Vc: "150 - 250 m/min", fn: "0.15 - 0.40 mm/rev", ap: "0.5 - 4.0 mm" }
    },
    glowColor: "#EF4444",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg08_lt2800.webp"
  },
  {
    id: "wnmg-080408-lt2500-ch",
    name: "WNMG 08 - CH - Cast Iron Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT2500",
    coating: "CVD Coated",
    description: "Negative trigon turning insert with CH chipbreaker. Offers maximum economy with 6 cutting edges for cast iron machining.",
    materials: ["K"],
    machiningSpecs: {
      K: { Vc: "150 - 250 m/min", fn: "0.15 - 0.40 mm/rev", ap: "0.5 - 4.0 mm" }
    },
    glowColor: "#EF4444",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg08_lt2800.webp"
  },
  // ── STAINLESS STEEL PURPOSE TURNING INSERTS ──
  {
    id: "cnmg-120408-lt2527-la",
    name: "CNMG 120408 - LA - Stainless Steel Purpose",
    category: "turning",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Double-sided negative turning insert with LA chipbreaker for general machining and finishing of stainless steels.",
    materials: ["M"],
    machiningSpecs: {
      M: { Vc: "120 - 220 m/min", fn: "0.15 - 0.40 mm/rev", ap: "1.0 - 4.0 mm" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,25 L85,50 L50,75 L15,50 Z",
    imagePath: "/turning_cnmg12_lt2527_la.webp"
  },
  {
    id: "tnmg-160408-lt2527-la",
    name: "TNMG 160408 - LA - Stainless Steel Purpose",
    category: "turning",
    shape: "triangle",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Negative triangle turning insert with LA chipbreaker for stable profiling and general-purpose cutting of stainless steel.",
    materials: ["M"],
    machiningSpecs: {
      M: { Vc: "110 - 210 m/min", fn: "0.12 - 0.35 mm/rev", ap: "0.8 - 3.5 mm" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tnmg16_lt2527_la.webp"
  },
  {
    id: "wnmg-080408-lt8070-bm",
    name: "WNMG 080408 - BM - Stainless Steel Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Negative trigon turning insert with BM chipbreaker, designed for medium roughing of stainless steel workpiece materials.",
    materials: ["M"],
    machiningSpecs: {
      M: { Vc: "130 - 230 m/min", fn: "0.15 - 0.40 mm/rev", ap: "1.0 - 4.0 mm" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg08_lt8070_bm.webp"
  },
  {
    id: "wnmg-080408-lt8070-fs",
    name: "WNMG 080408 - FS - Stainless Steel Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Negative trigon turning insert with FS chipbreaker, offering superior chip breaking for fine finishing of stainless steels.",
    materials: ["M"],
    machiningSpecs: {
      M: { Vc: "140 - 240 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.5 - 2.5 mm" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg08_lt8070_fs.webp"
  },
  {
    id: "wnmg-060408-lt8070-fs",
    name: "WNMG 060408 - FS - Stainless Steel Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Negative trigon turning insert with FS chipbreaker, offering superior chip breaking for fine finishing of stainless steels.",
    materials: ["M"],
    machiningSpecs: {
      M: { Vc: "140 - 240 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.5 - 2.5 mm" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg08_lt8070_fs.webp"
  },
  {
    id: "wnmg-060408-lt8070-bm",
    name: "WNMG 060408 - BM - Stainless Steel Purpose",
    category: "turning",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT8070",
    coating: "PVD Coated",
    description: "Negative trigon turning insert with BM chipbreaker, designed for medium roughing of stainless steel workpiece materials.",
    materials: ["M"],
    machiningSpecs: {
      M: { Vc: "130 - 230 m/min", fn: "0.15 - 0.40 mm/rev", ap: "1.0 - 4.0 mm" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wnmg08_lt8070_bm.webp"
  },
  // ── CERMET TURNING INSERTS ──
  {
    id: "ccmt-060204-lt2000-lgmt",
    name: "CCMT 060204 - LG/MT - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "2.38 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT2000",
    coating: "Uncoated Cermet",
    description: "High-quality uncoated cermet turning insert with LG/MT chipbreaker. Engineered for superior surface finish in steel and stainless steel finishing.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "180 - 320 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.2 - 1.5 mm" },
      M: { Vc: "150 - 280 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.2 - 1.2 mm" },
      K: { Vc: "160 - 300 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.2 - 1.5 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M55,30 L85,50 L55,70 L25,50 Z",
    imagePath: "/turning_ccmt06_lt2000_lgmt.webp"
  },
  {
    id: "ccmt-060204-lv2020-lg",
    name: "CCMT 060204 - LG - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "2.38 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LV2020",
    coating: "PVD Coated Cermet",
    description: "PVD coated cermet turning insert with LG chipbreaker. Designed for high-speed finishing and long tool life in steel finishing.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "200 - 350 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.15 - 1.2 mm" },
      M: { Vc: "160 - 300 m/min", fn: "0.05 - 0.15 mm/rev", ap: "0.15 - 1.0 mm" },
      K: { Vc: "180 - 320 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.15 - 1.2 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M55,30 L85,50 L55,70 L25,50 Z",
    imagePath: "/turning_ccmt06_lt2000_lgmt.webp"
  },
  {
    id: "ccmt-09t304-lt2000-lgmt",
    name: "CCMT 09T304 - LG/MT - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "3.97 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT2000",
    coating: "Uncoated Cermet",
    description: "Uncoated cermet turning insert with LG/MT chipbreaker. Engineered for superior surface finish in steel and stainless steel finishing.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "180 - 320 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.2 - 2.0 mm" },
      M: { Vc: "150 - 280 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.2 - 1.5 mm" },
      K: { Vc: "160 - 300 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.2 - 2.0 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M55,30 L85,50 L55,70 L25,50 Z",
    imagePath: "/turning_ccmt09_lt2000_lgmt.webp"
  },
  {
    id: "ccmt-09t304-lv2020-lg",
    name: "CCMT 09T304 - LG - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "3.97 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LV2020",
    coating: "PVD Coated Cermet",
    description: "PVD coated cermet turning insert with LG chipbreaker. Designed for high-speed finishing and long tool life in steel finishing.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "200 - 350 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.15 - 1.5 mm" },
      M: { Vc: "160 - 300 m/min", fn: "0.05 - 0.15 mm/rev", ap: "0.15 - 1.2 mm" },
      K: { Vc: "180 - 320 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.15 - 1.5 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M55,30 L85,50 L55,70 L25,50 Z",
    imagePath: "/turning_ccmt09_lv2020_lg.webp"
  },
  {
    id: "dcmt-070204-lv2020-lq",
    name: "DCMT 070204 - LQ - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "2.38 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LV2020",
    coating: "PVD Coated Cermet",
    description: "Positive 55° cermet profiling insert with LQ chipbreaker for precision copy turning and fine finishing of steels.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "190 - 330 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.2 - 1.5 mm" },
      M: { Vc: "150 - 280 m/min", fn: "0.05 - 0.15 mm/rev", ap: "0.2 - 1.2 mm" },
      K: { Vc: "160 - 300 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.2 - 1.5 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dcmt07_lv2020_lq.webp"
  },
  {
    id: "dcmt-11t304-lv2020-lg",
    name: "DCMT 11T304 - LG - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "3.97 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LV2020",
    coating: "PVD Coated Cermet",
    description: "Positive 55° cermet profiling insert with LG chipbreaker for high wear resistance and excellent surface finish.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "195 - 340 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.3 - 2.0 mm" },
      M: { Vc: "155 - 290 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.3 - 1.5 mm" },
      K: { Vc: "165 - 310 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.3 - 2.0 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dcmt11_lv2020_lg.webp"
  },
  {
    id: "dcmt-11t304-lv2030-lg",
    name: "DCMT 11T304 - LG - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "7° (Positive)",
    thickness: "3.97 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LV2030",
    coating: "PVD Coated Cermet",
    description: "Positive 55° profiling cermet insert with LG chipbreaker, featuring LV2030 grade for tough finish turning.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "180 - 300 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.3 - 2.0 mm" },
      M: { Vc: "140 - 260 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.3 - 1.5 mm" },
      K: { Vc: "150 - 280 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.3 - 2.0 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dcmt11_lv2020_lg.webp"
  },
  {
    id: "dnmg-150608-lv2310-lq",
    name: "DNMG 150608 - LQ - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "6.35 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LV2310",
    coating: "PVD Coated Cermet",
    description: "Negative 55° diamond cermet turning insert with LQ chipbreaker for precision finishing of steel alloys.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "170 - 280 m/min", fn: "0.10 - 0.35 mm/rev", ap: "0.5 - 2.5 mm" },
      M: { Vc: "135 - 240 m/min", fn: "0.10 - 0.30 mm/rev", ap: "0.5 - 2.0 mm" },
      K: { Vc: "145 - 260 m/min", fn: "0.10 - 0.35 mm/rev", ap: "0.5 - 2.5 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,50 L50,80 L20,50 Z",
    imagePath: "/turning_dnmg.webp"
  },
  {
    id: "tbgh-060102-lt2000-lf",
    name: "TBGH 060102 - LF - Cermet",
    category: "carbide",
    shape: "triangle",
    reliefAngle: "5° (Positive)",
    thickness: "1.59 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.2 mm",
    grade: "LT2000",
    coating: "Uncoated Cermet",
    description: "Positive triangle cermet insert with LF chipbreaker, optimized for ultra-fine finish turning of small-diameter steel components.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "160 - 280 m/min", fn: "0.02 - 0.10 mm/rev", ap: "0.1 - 1.0 mm" },
      M: { Vc: "130 - 240 m/min", fn: "0.02 - 0.08 mm/rev", ap: "0.1 - 0.8 mm" },
      K: { Vc: "140 - 260 m/min", fn: "0.02 - 0.10 mm/rev", ap: "0.1 - 1.0 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tbgh06_lt2000_lf.webp"
  },
  {
    id: "tcmt-110204-lt2000-lgfs",
    name: "TCMT 110204 - LG/FS - Cermet",
    category: "carbide",
    shape: "triangle",
    reliefAngle: "7° (Positive)",
    thickness: "2.38 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT2000",
    coating: "Uncoated Cermet",
    description: "Positive triangle cermet insert with LG/FS chipbreaker for general finish turning of steels and stainless steels.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "180 - 300 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.2 - 1.8 mm" },
      M: { Vc: "140 - 260 m/min", fn: "0.05 - 0.15 mm/rev", ap: "0.2 - 1.5 mm" },
      K: { Vc: "150 - 280 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.2 - 1.8 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tcmt11_lt2000_lgfs.webp"
  },
  {
    id: "tcmt-110204-lv2020-lglq",
    name: "TCMT 110204 - LG/LQ - Cermet",
    category: "carbide",
    shape: "triangle",
    reliefAngle: "7° (Positive)",
    thickness: "2.38 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LV2020",
    coating: "PVD Coated Cermet",
    description: "Positive triangle cermet insert with LG/LQ chipbreaker configurations for superior wear resistance and high-speed steel turning.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "200 - 340 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.2 - 1.8 mm" },
      M: { Vc: "160 - 300 m/min", fn: "0.05 - 0.15 mm/rev", ap: "0.2 - 1.5 mm" },
      K: { Vc: "170 - 320 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.2 - 1.8 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tcmt11_lv2020_lglq.webp"
  },
  {
    id: "tnmg-160408-lv2020-lqfx",
    name: "TNMG 160408 - LQ/FX - Cermet",
    category: "carbide",
    shape: "triangle",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LV2020",
    coating: "PVD Coated Cermet",
    description: "Negative triangle turning insert with LQ/FX chipbreaker for finishing and profile copy turning of steel workpiece materials.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "190 - 320 m/min", fn: "0.10 - 0.35 mm/rev", ap: "0.5 - 2.5 mm" },
      M: { Vc: "150 - 280 m/min", fn: "0.10 - 0.30 mm/rev", ap: "0.5 - 2.0 mm" },
      K: { Vc: "160 - 300 m/min", fn: "0.10 - 0.35 mm/rev", ap: "0.5 - 2.5 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tnmg16_lv2020_lqfx.webp"
  },
  {
    id: "tnmg-160408-lt2000-lg",
    name: "TNMG 160408 - LG - Cermet",
    category: "carbide",
    shape: "triangle",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT2000",
    coating: "Uncoated Cermet",
    description: "Negative triangle cermet insert with LG chipbreaker for stable finishing of carbon and alloy steels.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "180 - 300 m/min", fn: "0.10 - 0.35 mm/rev", ap: "0.5 - 2.5 mm" },
      M: { Vc: "140 - 260 m/min", fn: "0.10 - 0.30 mm/rev", ap: "0.5 - 2.0 mm" },
      K: { Vc: "150 - 280 m/min", fn: "0.10 - 0.35 mm/rev", ap: "0.5 - 2.5 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tnmg16_lv2020_lqfx.webp"
  },
  {
    id: "tnmg-160408-lv2010-tsf",
    name: "TNMG 160408 - TSF - Cermet",
    category: "carbide",
    shape: "triangle",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LV2010",
    coating: "PVD Coated Cermet",
    description: "Negative triangle cermet insert with TSF chipbreaker, optimized for finishing of steel and stainless steel alloys.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "190 - 320 m/min", fn: "0.10 - 0.35 mm/rev", ap: "0.5 - 2.5 mm" },
      M: { Vc: "150 - 280 m/min", fn: "0.10 - 0.30 mm/rev", ap: "0.5 - 2.0 mm" },
      K: { Vc: "160 - 300 m/min", fn: "0.10 - 0.35 mm/rev", ap: "0.5 - 2.5 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tnmg16_lv2020_lqfx.webp"
  },
  {
    id: "tpgx-090204-lv2010-ls",
    name: "TPGX 090204 - L-S - Cermet",
    category: "carbide",
    shape: "triangle",
    reliefAngle: "11° (Positive)",
    thickness: "2.38 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LV2010",
    coating: "PVD Coated Cermet",
    description: "High-precision positive triangle turning insert with L-S chipbreaker, designed for copy turning and boring of steel.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "180 - 300 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.2 - 1.5 mm" },
      M: { Vc: "140 - 260 m/min", fn: "0.05 - 0.15 mm/rev", ap: "0.2 - 1.2 mm" },
      K: { Vc: "150 - 280 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.2 - 1.5 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tpgx09_lv2010_ls.webp"
  },
  {
    id: "tpgx-090204-lt1000-ls",
    name: "TPGX 090204 - L-S - Cermet",
    category: "carbide",
    shape: "triangle",
    reliefAngle: "11° (Positive)",
    thickness: "2.38 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT1000",
    coating: "Uncoated Cermet",
    description: "High-precision positive triangle turning insert with L-S chipbreaker in uncoated LT1000 cermet grade.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "160 - 280 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.2 - 1.5 mm" },
      M: { Vc: "130 - 240 m/min", fn: "0.05 - 0.15 mm/rev", ap: "0.2 - 1.2 mm" },
      K: { Vc: "140 - 260 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.2 - 1.5 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tpgx09_lv2010_ls.webp"
  },
  {
    id: "tpgx-110304-lv2010-ls",
    name: "TPGX 110304 - L-S - Cermet",
    category: "carbide",
    shape: "triangle",
    reliefAngle: "11° (Positive)",
    thickness: "3.18 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LV2010",
    coating: "PVD Coated Cermet",
    description: "Positive 11° relief triangle cermet turning insert with L-S chipbreaker for internal boring operations.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "180 - 300 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.3 - 2.0 mm" },
      M: { Vc: "140 - 260 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.3 - 1.5 mm" },
      K: { Vc: "150 - 280 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.3 - 2.0 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tpgx11_lv2010_ls.webp"
  },
  {
    id: "tpgx-110304-lt1000-ls",
    name: "TPGX 110304 - L-S - Cermet",
    category: "carbide",
    shape: "triangle",
    reliefAngle: "11° (Positive)",
    thickness: "3.18 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "LT1000",
    coating: "Uncoated Cermet",
    description: "Positive 11° relief triangle cermet turning insert with L-S chipbreaker in uncoated LT1000 cermet grade.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "160 - 280 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.3 - 2.0 mm" },
      M: { Vc: "130 - 240 m/min", fn: "0.05 - 0.18 mm/rev", ap: "0.3 - 1.5 mm" },
      K: { Vc: "140 - 260 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.3 - 2.0 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,20 L80,75 L20,75 Z",
    imagePath: "/turning_tpgx11_lv2010_ls.webp"
  },
  {
    id: "vbmt-160408-lt2000-lg",
    name: "VBMT 160408 - LG - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "5° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT2000",
    coating: "Uncoated Cermet",
    description: "Positive 35° diamond profiling cermet insert with LG chipbreaker, providing excellent surface finish and profiling stability.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "170 - 290 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.5 - 2.5 mm" },
      M: { Vc: "135 - 240 m/min", fn: "0.08 - 0.20 mm/rev", ap: "0.5 - 2.0 mm" },
      K: { Vc: "145 - 260 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.5 - 2.5 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vbmt16_lt2000_lg.webp"
  },
  {
    id: "vnmg-160408-lv2020-fxlq",
    name: "VNMG 160408 - FX/LQ - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LV2020",
    coating: "PVD Coated Cermet",
    description: "Negative 35° diamond profiling cermet insert with FX/LQ chipbreaker configurations for finish copy turning of steels.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "160 - 280 m/min", fn: "0.08 - 0.30 mm/rev", ap: "0.3 - 2.0 mm" },
      M: { Vc: "130 - 240 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.3 - 1.5 mm" },
      K: { Vc: "140 - 260 m/min", fn: "0.08 - 0.30 mm/rev", ap: "0.3 - 2.0 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vnmg16_lv2020_fxlq.webp"
  },
  {
    id: "vnmg-160408-lv3310-tsf",
    name: "VNMG 160408 - TSF - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LV3310",
    coating: "PVD Coated Cermet",
    description: "Negative 35° diamond profiling cermet insert with TSF chipbreaker, designed for copy turning under medium finishing conditions.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "170 - 290 m/min", fn: "0.08 - 0.30 mm/rev", ap: "0.3 - 2.0 mm" },
      M: { Vc: "135 - 245 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.3 - 1.5 mm" },
      K: { Vc: "145 - 265 m/min", fn: "0.08 - 0.30 mm/rev", ap: "0.3 - 2.0 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vnmg16_lv2020_fxlq.webp"
  },
  {
    id: "vnmg-160408-lt2000-lg",
    name: "VNMG 160408 - LG - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT2000",
    coating: "Uncoated Cermet",
    description: "Negative 35° diamond profiling insert in uncoated cermet grade LT2000 with LG chipbreaker.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "160 - 280 m/min", fn: "0.08 - 0.30 mm/rev", ap: "0.3 - 2.0 mm" },
      M: { Vc: "130 - 240 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.3 - 1.5 mm" },
      K: { Vc: "140 - 260 m/min", fn: "0.08 - 0.30 mm/rev", ap: "0.3 - 2.0 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vnmg16_lt2000_lg.webp"
  },
  {
    id: "vnmg-160408-lv2020-lg",
    name: "VNMG 160408 - LG - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LV2020",
    coating: "PVD Coated Cermet",
    description: "Negative 35° diamond profiling insert in PVD coated cermet grade LV2020 with LG chipbreaker.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "170 - 290 m/min", fn: "0.08 - 0.30 mm/rev", ap: "0.3 - 2.0 mm" },
      M: { Vc: "135 - 245 m/min", fn: "0.08 - 0.25 mm/rev", ap: "0.3 - 1.5 mm" },
      K: { Vc: "145 - 265 m/min", fn: "0.08 - 0.30 mm/rev", ap: "0.3 - 2.0 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vnmg16_lt2000_lg.webp"
  },
  {
    id: "vnmg-160408-lv2010-pp",
    name: "VNMG 160408 - PP - Cermet",
    category: "carbide",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LV2010",
    coating: "PVD Coated Cermet",
    description: "Negative 35° diamond profiling cermet insert with PP chipbreaker for precision finish copy turning.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "170 - 290 m/min", fn: "0.08 - 0.28 mm/rev", ap: "0.2 - 1.8 mm" },
      M: { Vc: "135 - 245 m/min", fn: "0.08 - 0.22 mm/rev", ap: "0.2 - 1.5 mm" },
      K: { Vc: "145 - 265 m/min", fn: "0.08 - 0.28 mm/rev", ap: "0.2 - 1.8 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,25 L75,50 L50,75 L25,50 Z",
    imagePath: "/turning_vnmg16_lv2010_pp.webp"
  },
  {
    id: "wbgt-060102-lt2000-ls",
    name: "WBGT 060102 - L-S - Cermet",
    category: "carbide",
    shape: "trigon",
    reliefAngle: "5° (Positive)",
    thickness: "1.59 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.2 mm",
    grade: "LT2000",
    coating: "Uncoated Cermet",
    description: "Positive trigon cermet turning insert with L-S chipbreaker, optimized for precision finishing of miniature components.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "160 - 270 m/min", fn: "0.02 - 0.12 mm/rev", ap: "0.1 - 1.2 mm" },
      M: { Vc: "130 - 230 m/min", fn: "0.02 - 0.10 mm/rev", ap: "0.1 - 1.0 mm" },
      K: { Vc: "140 - 250 m/min", fn: "0.02 - 0.12 mm/rev", ap: "0.1 - 1.2 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wbgt06_lt2000_ls.webp"
  },
  {
    id: "wbgt-060102-lv2010-ls",
    name: "WBGT 060102 - L-S - Cermet",
    category: "carbide",
    shape: "trigon",
    reliefAngle: "5° (Positive)",
    thickness: "1.59 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.2 mm",
    grade: "LV2010",
    coating: "PVD Coated Cermet",
    description: "Positive trigon cermet turning insert with L-S chipbreaker in PVD coated LV2010 grade.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "180 - 300 m/min", fn: "0.02 - 0.12 mm/rev", ap: "0.1 - 1.2 mm" },
      M: { Vc: "140 - 250 m/min", fn: "0.02 - 0.10 mm/rev", ap: "0.1 - 1.0 mm" },
      K: { Vc: "150 - 270 m/min", fn: "0.02 - 0.12 mm/rev", ap: "0.1 - 1.2 mm" }
    },
    glowColor: "#A855F7",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z",
    imagePath: "/turning_wbgt06_lt2000_ls.webp"
  },
  // ── MILLING INSERTS ──
  {
    id: "apgt-11035",
    name: "APGT 11035 - Shoulder Milling",
    category: "milling",
    shape: "square",
    reliefAngle: "11° (Positive)",
    thickness: "3.50 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.5 mm",
    grade: "LT10",
    coating: "Uncoated Carbide",
    description: "Positive geometry milling insert for aluminium and non-ferrous machining. Sharp cutting edge ensures burr-free finish.",
    materials: ["N", "K"],
    machiningSpecs: {
      N: { Vc: "400 - 1000 m/min", fn: "0.08 - 0.20 mm/tooth", ap: "0.5 - 4.0 mm" },
      K: { Vc: "150 - 250 m/min", fn: "0.10 - 0.22 mm/tooth", ap: "0.5 - 4.5 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_apgt_11035.webp"
  },
  {
    id: "apgt-1604",
    name: "APGT 1604 - Shoulder Milling",
    category: "milling",
    shape: "square",
    reliefAngle: "11° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "LT10",
    coating: "Uncoated Carbide",
    description: "Larger format positive shoulder milling insert for high-speed aluminium machining with excellent surface quality.",
    materials: ["N", "K"],
    machiningSpecs: {
      N: { Vc: "400 - 1000 m/min", fn: "0.10 - 0.25 mm/tooth", ap: "0.5 - 5.0 mm" },
      K: { Vc: "150 - 250 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "0.5 - 5.5 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_apgt_1604.webp"
  },
  {
    id: "apmt-1135",
    name: "APMT 1135 - Shoulder Mill",
    category: "milling",
    shape: "square",
    reliefAngle: "11° (Positive)",
    thickness: "3.50 mm",
    edgePrep: "Double Honed",
    noseRadius: "0.8 mm",
    grade: "LT5080/LT2527",
    coating: "PVD AlTiN Multi-Layer",
    description: "90° shoulder indexable milling insert with high helical cutting edge design, ensuring clean finish on walls.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "140 - 200 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "1.0 - 5.5 mm" },
      M: { Vc: "110 - 170 m/min", fn: "0.10 - 0.22 mm/tooth", ap: "0.8 - 4.5 mm" },
      K: { Vc: "120 - 180 m/min", fn: "0.15 - 0.28 mm/tooth", ap: "1.0 - 6.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_apmt_1135.webp"
  },
  {
    id: "apmt-1604",
    name: "APMT 1604 - Shoulder Mill",
    category: "milling",
    shape: "square",
    reliefAngle: "11° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Double Honed",
    noseRadius: "0.8 mm",
    grade: "LT5080/LT2527",
    coating: "PVD AlTiN Multi-Layer",
    description: "Large-format 90° shoulder milling insert for heavy stock removal. Available in both LT5080 and LT2527 grades.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "130 - 190 m/min", fn: "0.15 - 0.30 mm/tooth", ap: "1.0 - 6.0 mm" },
      M: { Vc: "100 - 160 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "0.8 - 5.0 mm" },
      K: { Vc: "110 - 170 m/min", fn: "0.15 - 0.30 mm/tooth", ap: "1.0 - 6.5 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_apmt_1604.webp"
  },
  {
    id: "rpmt-10t3",
    name: "RPMT 10T3 - Round Milling",
    category: "milling",
    shape: "round",
    reliefAngle: "15° (Positive)",
    thickness: "3.59 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "Full radius",
    grade: "LT2527/LT5080",
    coating: "PVD AlTiN Multi-Layer",
    description: "Round positive milling insert for copy milling, ramping and plunging operations. Full radius profile for smooth surfaces.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "160 - 240 m/min", fn: "0.10 - 0.22 mm/tooth", ap: "0.5 - 3.5 mm" },
      M: { Vc: "130 - 200 m/min", fn: "0.08 - 0.18 mm/tooth", ap: "0.5 - 3.0 mm" },
      K: { Vc: "140 - 220 m/min", fn: "0.10 - 0.22 mm/tooth", ap: "0.5 - 3.5 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M50,50 C50,25 25,25 25,50 C25,75 50,75 50,50 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_rpmt_10t3.webp"
  },
  {
    id: "rpmt-1204",
    name: "RPMT 1204 - Round Milling",
    category: "milling",
    shape: "round",
    reliefAngle: "15° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "Full radius",
    grade: "LT2527/LT5080",
    coating: "PVD AlTiN Multi-Layer",
    description: "Larger round milling insert for heavy copy milling and 3D profiling. Ideal for mould and die applications.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "150 - 230 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "0.5 - 4.0 mm" },
      M: { Vc: "120 - 190 m/min", fn: "0.10 - 0.20 mm/tooth", ap: "0.5 - 3.5 mm" },
      K: { Vc: "130 - 210 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "0.5 - 4.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M50,50 C50,25 25,25 25,50 C25,75 50,75 50,50 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_rpmt_1204.webp"
  },
  {
    id: "hnmx-0906",
    name: "HNMX 0906 - High Feed Milling",
    category: "milling",
    shape: "other",
    reliefAngle: "0° (Negative)",
    thickness: "3.97 mm",
    edgePrep: "Chamfered Honed",
    noseRadius: "0.8 mm",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Hexagonal high feed milling insert for aggressive roughing with shallow depth of cut and extreme feed rates.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "120 - 200 m/min", fn: "0.8 - 2.0 mm/tooth", ap: "0.3 - 1.2 mm" },
      M: { Vc: "100 - 170 m/min", fn: "0.6 - 1.5 mm/tooth", ap: "0.3 - 1.0 mm" },
      K: { Vc: "110 - 190 m/min", fn: "0.8 - 2.0 mm/tooth", ap: "0.3 - 1.2 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_hnmx_0906.webp"
  },
  {
    id: "jdmt-0702",
    name: "JDMT 0702 - Economy Milling",
    category: "milling",
    shape: "other",
    reliefAngle: "11° (Positive)",
    thickness: "2.38 mm",
    edgePrep: "Honed",
    noseRadius: "0.4 mm",
    grade: "LT8070",
    coating: "PVD AlCrN",
    description: "Compact economy milling insert for light-duty shoulder and face milling on small tooling systems.",
    materials: ["P", "M"],
    machiningSpecs: {
      P: { Vc: "130 - 200 m/min", fn: "0.06 - 0.15 mm/tooth", ap: "0.5 - 3.5 mm" },
      M: { Vc: "100 - 160 m/min", fn: "0.05 - 0.12 mm/tooth", ap: "0.5 - 3.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_jdmt_0702.webp"
  },
  {
    id: "jdmt-10030",
    name: "JDMT 10030 - Economy Milling",
    category: "milling",
    shape: "other",
    reliefAngle: "11° (Positive)",
    thickness: "3.50 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Standard economy milling insert with versatile geometry for general-purpose face and shoulder milling.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "140 - 210 m/min", fn: "0.08 - 0.18 mm/tooth", ap: "0.5 - 4.0 mm" },
      M: { Vc: "110 - 170 m/min", fn: "0.06 - 0.15 mm/tooth", ap: "0.5 - 3.5 mm" },
      K: { Vc: "120 - 190 m/min", fn: "0.08 - 0.18 mm/tooth", ap: "0.5 - 4.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_jdmt_10030.webp"
  },
  {
    id: "sdmt-1205",
    name: "SDMT 1205 - Face Milling",
    category: "milling",
    shape: "square",
    reliefAngle: "7° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Double Honed",
    noseRadius: "0.8 mm",
    grade: "LT5080/LT2527",
    coating: "PVD AlTiN Multi-Layer",
    description: "Square face milling insert for high-efficiency face milling operations with excellent surface finish.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "150 - 230 m/min", fn: "0.15 - 0.30 mm/tooth", ap: "1.0 - 5.0 mm" },
      M: { Vc: "120 - 190 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "0.8 - 4.0 mm" },
      K: { Vc: "130 - 200 m/min", fn: "0.15 - 0.30 mm/tooth", ap: "1.0 - 5.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_sdmt_1205.webp"
  },
  {
    id: "lnmu-0303",
    name: "LNMU 0303 - High Feed Milling",
    category: "milling",
    shape: "other",
    reliefAngle: "0° (Negative)",
    thickness: "3.18 mm",
    edgePrep: "Chamfered",
    noseRadius: "0.4 mm",
    grade: "LT5080/LT2527",
    coating: "PVD AlTiN Multi-Layer",
    description: "Compact high feed milling insert for aggressive metal removal with very shallow depth of cut and high feed per tooth.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "120 - 200 m/min", fn: "0.5 - 1.5 mm/tooth", ap: "0.2 - 0.8 mm" },
      M: { Vc: "100 - 170 m/min", fn: "0.4 - 1.2 mm/tooth", ap: "0.2 - 0.7 mm" },
      K: { Vc: "110 - 190 m/min", fn: "0.5 - 1.5 mm/tooth", ap: "0.2 - 0.8 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_sdmt_1205.webp"
  },
  {
    id: "snmx-1205",
    name: "SNMX 1205 - Face Milling",
    category: "milling",
    shape: "square",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Double Honed",
    noseRadius: "0.8 mm",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Double-sided negative square milling insert offering 8 cutting edges for economical face milling operations.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "140 - 220 m/min", fn: "0.15 - 0.30 mm/tooth", ap: "1.0 - 5.0 mm" },
      M: { Vc: "110 - 180 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "0.8 - 4.0 mm" },
      K: { Vc: "120 - 200 m/min", fn: "0.15 - 0.30 mm/tooth", ap: "1.0 - 5.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z"
  },
  {
    id: "apkt-1135",
    name: "APKT 1135 - Shoulder Milling",
    category: "milling",
    shape: "square",
    reliefAngle: "11° (Positive)",
    thickness: "3.50 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.5 mm",
    grade: "LT10",
    coating: "Uncoated Carbide",
    description: "APGT 1135 positive geometry shoulder milling insert for aluminium and non-ferrous high-speed machining.",
    materials: ["N", "K"],
    machiningSpecs: {
      N: { Vc: "400 - 1000 m/min", fn: "0.08 - 0.20 mm/tooth", ap: "0.5 - 4.5 mm" },
      K: { Vc: "150 - 250 m/min", fn: "0.10 - 0.22 mm/tooth", ap: "0.5 - 5.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z"
  },
  {
    id: "onmu-060508",
    name: "ONMU 060508 - Octagonal Milling",
    category: "milling",
    shape: "other",
    reliefAngle: "0° (Negative)",
    thickness: "5.56 mm",
    edgePrep: "Chamfered Honed",
    noseRadius: "0.8 mm",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Octagonal double-sided face milling insert with 16 cutting edges for maximum economy in heavy face milling.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "140 - 220 m/min", fn: "0.15 - 0.30 mm/tooth", ap: "1.0 - 4.0 mm" },
      M: { Vc: "110 - 180 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "0.8 - 3.5 mm" },
      K: { Vc: "130 - 200 m/min", fn: "0.15 - 0.30 mm/tooth", ap: "1.0 - 4.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_odkt_060508.webp"
  },
  {
    id: "odkt-060508",
    name: "ODKT 060508 - Face Milling",
    category: "milling",
    shape: "other",
    reliefAngle: "0° (Negative)",
    thickness: "5.56 mm",
    edgePrep: "Chamfered Honed",
    noseRadius: "0.8 mm",
    grade: "LT5080",
    coating: "PVD AlTiN Multi-Layer",
    description: "Double-sided face milling insert for high-performance face milling with excellent wear resistance.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "140 - 220 m/min", fn: "0.15 - 0.30 mm/tooth", ap: "1.0 - 4.0 mm" },
      M: { Vc: "110 - 180 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "0.8 - 3.5 mm" },
      K: { Vc: "130 - 200 m/min", fn: "0.15 - 0.30 mm/tooth", ap: "1.0 - 4.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z"
  },
  {
    id: "rdmw-1204",
    name: "RDMW 1204 - Round Milling",
    category: "milling",
    shape: "round",
    reliefAngle: "15° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Rounded Honed",
    noseRadius: "Full radius",
    grade: "LT2527/LT5080",
    coating: "PVD AlTiN Multi-Layer",
    description: "Round milling insert for 3D profiling, copy milling and cavity roughing. Full radius for smooth surface transitions.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "150 - 230 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "0.5 - 4.0 mm" },
      M: { Vc: "120 - 190 m/min", fn: "0.10 - 0.20 mm/tooth", ap: "0.5 - 3.5 mm" },
      K: { Vc: "130 - 210 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "0.5 - 4.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M50,50 C50,25 25,25 25,50 C25,75 50,75 50,50 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z",
    imagePath: "/milling_rdmw_1204.webp"
  },
  {
    id: "seht-1204",
    name: "SEHT 1204 - Face Milling",
    category: "milling",
    shape: "square",
    reliefAngle: "7° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.4 mm",
    grade: "K10",
    coating: "Uncoated Carbide",
    description: "Positive square face milling insert for aluminium and non-ferrous metals. Uncoated for maximum sharpness.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "500 - 1200 m/min", fn: "0.10 - 0.25 mm/tooth", ap: "0.5 - 4.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M25,25 L75,25 L75,75 L25,75 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z"
  },
  {
    id: "rcgt-1204",
    name: "RCGT 1204 - Round Milling",
    category: "milling",
    shape: "round",
    reliefAngle: "7° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "Full radius",
    grade: "K10",
    coating: "Uncoated Carbide",
    description: "Round positive milling insert for aluminium profiling. Uncoated carbide for superior edge sharpness on non-ferrous materials.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "500 - 1200 m/min", fn: "0.08 - 0.20 mm/tooth", ap: "0.3 - 3.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M50,50 C50,25 25,25 25,50 C25,75 50,75 50,50 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z"
  },
  {
    id: "tpkn-1603",
    name: "TPKN 1603 - Face Milling",
    category: "milling",
    shape: "triangle",
    reliefAngle: "11° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Honed",
    noseRadius: "0.8 mm",
    grade: "LT5080",
    coating: "PVD AlTiN Multi-Layer",
    description: "Triangular positive milling insert for general-purpose face milling with 3 cutting edges per side.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "140 - 220 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "1.0 - 4.0 mm" },
      M: { Vc: "110 - 180 m/min", fn: "0.10 - 0.22 mm/tooth", ap: "0.8 - 3.5 mm" },
      K: { Vc: "120 - 200 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "1.0 - 4.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M50,20 L80,75 L20,75 Z M50,58 C50,55 47,53 45,53 C43,53 41,55 41,58 C41,61 43,63 45,63 C47,63 50,61 50,58 Z"
  },
  {
    id: "wnmu-08",
    name: "WNMU 08 - Face Milling",
    category: "milling",
    shape: "trigon",
    reliefAngle: "0° (Negative)",
    thickness: "3.97 mm",
    edgePrep: "Double Honed",
    noseRadius: "0.8 mm",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Double-sided trigon face milling insert with multiple cutting edges for economical general-purpose milling.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "140 - 220 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "1.0 - 4.0 mm" },
      M: { Vc: "110 - 180 m/min", fn: "0.10 - 0.22 mm/tooth", ap: "0.8 - 3.5 mm" },
      K: { Vc: "120 - 200 m/min", fn: "0.12 - 0.25 mm/tooth", ap: "1.0 - 4.0 mm" }
    },
    glowColor: "#6366F1",
    blueprintPath: "M50,15 L85,35 L85,65 L50,85 L15,65 L15,35 Z M50,50 C50,47 47,45 45,45 C43,45 41,47 41,50 C41,53 43,55 45,55 C47,55 50,53 50,50 Z"
  },
  {
    id: "16er-ag60",
    name: "16ER AG60 - Threading profile",
    category: "threading",
    shape: "triangle",
    reliefAngle: "10° (Positive)",
    thickness: "3.60 mm",
    edgePrep: "Sharp ground",
    noseRadius: "Full profile",
    grade: "LT800",
    coating: "PVD TiN",
    description: "External threading insert with 60° universal partial profile. Engineered for high pitch accuracy on lathe systems.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "120 - 180 m/min", fn: "6 - 12 passes", ap: "0.5 - 3.0 mm pitch" },
      M: { Vc: "90 - 140 m/min", fn: "8 - 14 passes", ap: "0.5 - 2.5 mm pitch" },
      K: { Vc: "100 - 160 m/min", fn: "6 - 12 passes", ap: "0.5 - 3.0 mm pitch" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,20 L80,75 L20,75 Z M50,58 C50,55 47,53 45,53 C43,53 41,55 41,58 C41,61 43,63 45,63 C47,63 50,61 50,58 Z"
  },
      // ── ADDITIONAL GROOVING INSERTS ──
    {
      id: "mgmn150-g",
      name: "MGMN150-G",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT5080",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_mgmn150.webp"
    },
    {
      id: "mgmn200-m",
      name: "MGMN200-M",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_mgmn200.webp"
    },
    {
      id: "mgmn300-m",
      name: "MGMN300-M",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_mgmn300.webp"
    },
    {
      id: "mgmn400-m",
      name: "MGMN400-M",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_mgmn400.webp"
    },
    {
      id: "mgmn500-m",
      name: "MGMN500-M",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_mgmn500.webp"
    },
    {
      id: "mgmn600-m",
      name: "MGMN600-M",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_mgmn600.webp"
    },
    {
      id: "mrmn200-m",
      name: "MRMN200-M",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_mrmn200.webp"
    },
    {
      id: "mrmn300-m",
      name: "MRMN300-M",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_mrmn300.webp"
    },
    {
      id: "mrmn400-m",
      name: "MRMN400-M",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_mrmn400.webp"
    },
    {
      id: "tdc2",
      name: "TDC-2",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_tdc2.webp"
    },
    {
      id: "tdc3",
      name: "TDC-3",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_tdc3.webp"
    },
    {
      id: "tdc4",
      name: "TDC-4",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT3200",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_tdc4.webp"
    },
    {
      id: "penta-grooving",
      name: "Penta Grooving",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_penta.webp"
    },
    {
      id: "ldt4e",
      name: "LDT 4E",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_ldt4e.webp"
    },
    {
      id: "ldt3e",
      name: "LDT 3E",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_ldt3e.webp"
    },
    {
      id: "ldt2e",
      name: "LDT 2E",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_ldt2e.webp"
    },
    {
      id: "gba22ll",
      name: "GBA 22LL",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_gba22ll.webp"
    },
    {
      id: "gba32ll",
      name: "GBA 32LL",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_gba32ll.webp"
    },
    {
      id: "gba42ll",
      name: "GBA 42LL",
      category: "grooving",
      shape: "other",
      reliefAngle: "0° (Neutral)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Grooving insert placeholder.",
      materials: ["P", "M"],
      machiningSpecs: { P: { Vc: "150 - 220 m/min", fn: "5 - 10 passes", ap: "0.5 - 1.0 mm" } },
      glowColor: "#A0A0A0",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/grooving_gba42ll.webp"
    },
    {
    id: "cnga-120408-pcd",
    name: "CNGA 120408 - Uncoated PCD",
    category: "pcd",
    shape: "diamond",
    reliefAngle: "0° (Negative)",
    thickness: "4.76 mm",
    edgePrep: "Sharp Ground",
    noseRadius: "0.8 mm",
    grade: "PCD100",
    coating: "Uncoated Polycrystalline Diamond",
    description: "Super-hard PCD tipped turning insert. Provides extreme tool life and high surface finish on aluminum and composites.",
    materials: ["N"],
    machiningSpecs: {
      N: { Vc: "600 - 1500 m/min", fn: "0.05 - 0.20 mm/rev", ap: "0.1 - 1.0 mm" }
    },
    glowColor: "#D1D5DB",
    blueprintPath: "M50,25 L85,50 L50,75 L15,50 Z"
  },
  // ── THREADING INSERTS ── Internal Threading ──
  {
    id: "08ir-lt2527",
    name: "08IR - Internal Threading",
    category: "threading",
    shape: "triangle",
    reliefAngle: "7° (Positive)",
    thickness: "2.40 mm",
    edgePrep: "Sharp ground",
    noseRadius: "Full profile",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Compact internal threading insert for small bore applications. Designed for precision thread profiles in confined spaces.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "100 - 160 m/min", fn: "4 - 10 passes", ap: "0.5 - 2.0 mm pitch" },
      M: { Vc: "80 - 130 m/min", fn: "6 - 12 passes", ap: "0.5 - 1.5 mm pitch" },
      K: { Vc: "90 - 150 m/min", fn: "4 - 10 passes", ap: "0.5 - 2.0 mm pitch" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,20 L80,75 L20,75 Z M50,58 C50,55 47,53 45,53 C43,53 41,55 41,58 C41,61 43,63 45,63 C47,63 50,61 50,58 Z",
    imagePath: "/threading_08ir.webp"
  },
  {
    id: "11ir-lt2527",
    name: "11IR - Internal Threading",
    category: "threading",
    shape: "triangle",
    reliefAngle: "7° (Positive)",
    thickness: "3.18 mm",
    edgePrep: "Sharp ground",
    noseRadius: "Full profile",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Medium-size internal threading insert for general bore threading. Excellent chip control and thread accuracy in alloy steels.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "110 - 170 m/min", fn: "5 - 11 passes", ap: "0.5 - 2.5 mm pitch" },
      M: { Vc: "85 - 140 m/min", fn: "6 - 13 passes", ap: "0.5 - 2.0 mm pitch" },
      K: { Vc: "100 - 160 m/min", fn: "5 - 11 passes", ap: "0.5 - 2.5 mm pitch" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,20 L80,75 L20,75 Z M50,58 C50,55 47,53 45,53 C43,53 41,55 41,58 C41,61 43,63 45,63 C47,63 50,61 50,58 Z",
    imagePath: "/threading_11ir.webp"
  },
  {
    id: "16ir-lt2527",
    name: "16IR - Internal Threading",
    category: "threading",
    shape: "triangle",
    reliefAngle: "7° (Positive)",
    thickness: "3.60 mm",
    edgePrep: "Sharp ground",
    noseRadius: "Full profile",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Standard 16mm internal threading insert. Versatile for a wide range of internal thread pitches and profiles.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "120 - 180 m/min", fn: "6 - 12 passes", ap: "0.5 - 3.0 mm pitch" },
      M: { Vc: "90 - 140 m/min", fn: "8 - 14 passes", ap: "0.5 - 2.5 mm pitch" },
      K: { Vc: "100 - 160 m/min", fn: "6 - 12 passes", ap: "0.5 - 3.0 mm pitch" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,20 L80,75 L20,75 Z M50,58 C50,55 47,53 45,53 C43,53 41,55 41,58 C41,61 43,63 45,63 C47,63 50,61 50,58 Z"
  },
  {
    id: "22ir-lt2527",
    name: "22IR - Internal Threading",
    category: "threading",
    shape: "triangle",
    reliefAngle: "7° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Sharp ground",
    noseRadius: "Full profile",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Large-format 22mm internal threading insert for heavy-duty bore threading. Engineered for deep bore stability and high pitch accuracy.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "120 - 180 m/min", fn: "6 - 12 passes", ap: "0.5 - 3.5 mm pitch" },
      M: { Vc: "90 - 140 m/min", fn: "8 - 14 passes", ap: "0.5 - 3.0 mm pitch" },
      K: { Vc: "100 - 160 m/min", fn: "6 - 12 passes", ap: "0.5 - 3.5 mm pitch" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,20 L80,75 L20,75 Z M50,58 C50,55 47,53 45,53 C43,53 41,55 41,58 C41,61 43,63 45,63 C47,63 50,61 50,58 Z",
    imagePath: "/threading_22ir.webp"
  },
  // ── THREADING INSERTS ── External Threading ──
  {
    id: "11er-lt2527",
    name: "11ER - External Threading",
    category: "threading",
    shape: "triangle",
    reliefAngle: "10° (Positive)",
    thickness: "3.18 mm",
    edgePrep: "Sharp ground",
    noseRadius: "Full profile",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Compact external threading insert for precision OD thread cutting. Suitable for metric and unified thread forms.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "110 - 170 m/min", fn: "5 - 11 passes", ap: "0.5 - 2.5 mm pitch" },
      M: { Vc: "85 - 140 m/min", fn: "6 - 13 passes", ap: "0.5 - 2.0 mm pitch" },
      K: { Vc: "100 - 160 m/min", fn: "5 - 11 passes", ap: "0.5 - 2.5 mm pitch" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,20 L80,75 L20,75 Z M50,58 C50,55 47,53 45,53 C43,53 41,55 41,58 C41,61 43,63 45,63 C47,63 50,61 50,58 Z"
  },
  {
    id: "16er-lt2527",
    name: "16ER - External Threading",
    category: "threading",
    shape: "triangle",
    reliefAngle: "10° (Positive)",
    thickness: "3.60 mm",
    edgePrep: "Sharp ground",
    noseRadius: "Full profile",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Standard 16mm external threading insert for general-purpose OD thread cutting. High pitch accuracy with excellent chip evacuation.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "120 - 180 m/min", fn: "6 - 12 passes", ap: "0.5 - 3.0 mm pitch" },
      M: { Vc: "90 - 140 m/min", fn: "8 - 14 passes", ap: "0.5 - 2.5 mm pitch" },
      K: { Vc: "100 - 160 m/min", fn: "6 - 12 passes", ap: "0.5 - 3.0 mm pitch" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,20 L80,75 L20,75 Z M50,58 C50,55 47,53 45,53 C43,53 41,55 41,58 C41,61 43,63 45,63 C47,63 50,61 50,58 Z",
    imagePath: "/threading_16er.webp"
  },
  {
    id: "22er-lt2527",
    name: "22ER - External Threading",
    category: "threading",
    shape: "triangle",
    reliefAngle: "10° (Positive)",
    thickness: "4.76 mm",
    edgePrep: "Sharp ground",
    noseRadius: "Full profile",
    grade: "LT2527",
    coating: "PVD TiAlN Multi-Layer",
    description: "Large 22mm external threading insert for heavy-duty OD threading operations. Maximum stability for large pitch thread forms.",
    materials: ["P", "M", "K"],
    machiningSpecs: {
      P: { Vc: "120 - 180 m/min", fn: "6 - 12 passes", ap: "0.5 - 3.5 mm pitch" },
      M: { Vc: "90 - 140 m/min", fn: "8 - 14 passes", ap: "0.5 - 3.0 mm pitch" },
      K: { Vc: "100 - 160 m/min", fn: "6 - 12 passes", ap: "0.5 - 3.5 mm pitch" }
    },
    glowColor: "#EAB308",
    blueprintPath: "M50,20 L80,75 L20,75 Z M50,58 C50,55 47,53 45,53 C43,53 41,55 41,58 C41,61 43,63 45,63 C47,63 50,61 50,58 Z",
    imagePath: "/threading_22er.webp"
  },
    // ── DRILL INSERTS ──
    {
      id: "spmg",
      name: "SPMG",
      category: "drilling",
      shape: "other",
      reliefAngle: "10° (Positive)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "Standard PSMG drill insert. Updated grade to LT2527 as per user request.",
      materials: ["P", "M", "K"],
      machiningSpecs: {
        P: { Vc: "180 - 250 m/min", fn: "4 - 8 passes", ap: "0.2 - 0.5 mm" },
        M: { Vc: "150 - 220 m/min", fn: "5 - 9 passes", ap: "0.2 - 0.5 mm" },
        K: { Vc: "170 - 240 m/min", fn: "4 - 8 passes", ap: "0.2 - 0.5 mm" }
      },
      glowColor: "#10B981",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/drill_spmg.webp"
    },
    {
      id: "wcmx",
      name: "WCMX",
      category: "drilling",
      shape: "other",
      reliefAngle: "10° (Positive)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2020",
      coating: "PVD",
      description: "WCMX drill insert, ready for use.",
      materials: ["P", "M", "K"],
      machiningSpecs: {
        P: { Vc: "180 - 250 m/min", fn: "4 - 8 passes", ap: "0.2 - 0.5 mm" },
        M: { Vc: "150 - 220 m/min", fn: "5 - 9 passes", ap: "0.2 - 0.5 mm" },
        K: { Vc: "170 - 240 m/min", fn: "4 - 8 passes", ap: "0.2 - 0.5 mm" }
      },
      glowColor: "#10B981",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/drill_wcmx.webp"
    },
    {
      id: "spgt",
      name: "SPGT",
      category: "drilling",
      shape: "other",
      reliefAngle: "10° (Positive)",
      thickness: "2.5 mm",
      edgePrep: "Sharp ground",
      noseRadius: "0.5 mm",
      grade: "LT2527",
      coating: "PVD",
      description: "SPGT drill insert for u-drill applications. Added per user request.",
      materials: ["P", "M", "K"],
      machiningSpecs: {
        P: { Vc: "180 - 250 m/min", fn: "4 - 8 passes", ap: "0.2 - 0.5 mm" },
        M: { Vc: "150 - 220 m/min", fn: "5 - 9 passes", ap: "0.2 - 0.5 mm" },
        K: { Vc: "170 - 240 m/min", fn: "4 - 8 passes", ap: "0.2 - 0.5 mm" }
      },
      glowColor: "#10B981",
      blueprintPath: "M30,30 L70,30 L70,70 L30,70 Z",
      imagePath: "/drill_spgt.webp"
    },
  ];

// Color markers mapping for ISO materials
const materialColors: Record<string, { bg: string; border: string; text: string }> = {
  P: { bg: "bg-blue-600", border: "border-blue-600", text: "text-white" },
  M: { bg: "bg-yellow-500", border: "border-yellow-500", text: "text-black" },
  K: { bg: "bg-red-600", border: "border-red-600", text: "text-white" },
  N: { bg: "bg-emerald-600", border: "border-emerald-600", text: "text-white" },
  S: { bg: "bg-orange-500", border: "border-orange-500", text: "text-white" },
  H: { bg: "bg-zinc-700", border: "border-zinc-700", text: "text-white" },
};

function InsertsCatalogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const activeCategoryParam = searchParams.get("category") || "all";
  
  const [activeCategory, setActiveCategory] = useState<string>(activeCategoryParam);
  const [selectedShape, setSelectedShape] = useState<string>("all");
  const [selectedMaterial, setSelectedMaterial] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedStandard, setSelectedStandard] = useState<"all" | "iso" | "ansi">("all");
  const [selectedCarbideProcess, setSelectedCarbideProcess] = useState<string>("all");
  
  const [cardCalculators, setCardCalculators] = useState<Record<string, "P" | "M" | "K" | "N" | "S" | "H">>({});
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const heroSlides = [
    "/hero_inserts.png",
    "/hero_cnc.png",
    "/hero_carbide.png"
  ];
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setActiveCategory(activeCategoryParam);
  }, [activeCategoryParam]);

  const handleCategorySelect = (category: string) => {
    setActiveCategory(category);
    // Reset process filter when moving away or onto carbide
    setSelectedCarbideProcess("all");
    const params = new URLSearchParams(searchParams.toString());
    if (category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    router.replace(`/products/inserts?${params.toString()}`, { scroll: false });
  };

  const filteredProducts = insertsProducts.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesCarbideProcess = activeCategory !== "carbide" || selectedCarbideProcess === "all" || product.processType === selectedCarbideProcess;
    const matchesShape = selectedShape === "all" || product.shape === selectedShape;
    const matchesMaterial = selectedMaterial === "all" || product.materials.includes(selectedMaterial as any);
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.grade.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesCarbideProcess && matchesShape && matchesMaterial && matchesSearch;
  });

  const categoryHeaders: Record<string, { title: string; subtitle: string; icon: React.ReactNode }> = {
    all: {
      title: "Tungsten Inserts",
      subtitle: "High Precision | Excellent Finish | Superior Performance",
      icon: (
        <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      )
    },
    turning: {
      title: "Turning Inserts",
      subtitle: "Accurate Profiles | Excellent Wear Resistance | Superior Performance",
      icon: (
        <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25" />
        </svg>
      )
    },
    milling: {
      title: "Milling Inserts",
      subtitle: "High Efficiency | Excellent Finish | Maximum Stability",
      icon: (
        <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001A9.506 9.506 0 0012 2.252V7.5m0 0a5.25 5.25 0 014.023 1.848c-.023.001-.046.002-.07.002z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.662 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    threading: {
      title: "Threading Inserts",
      subtitle: "High Precision | Excellent Finish | Superior Performance",
      icon: (
        <svg className="w-4.5 h-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.8}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6c1.5 0 3 1.5 4 3s1 3 2.5 3.5 3-.5 4-2c1.3-2 1.2-4.5 2.5-5.5s3 0 4.5 1" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 12c1.5 0 3 1.5 4 3s1 3 2.5 3.5 3-.5 4-2c1.3-2 1.2-4.5 2.5-5.5s3 0 4.5 1" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 18c1.5 0 3 1.5 4 3s1 3 2.5 3.5 3-.5 4-2c1.3-2 1.2-4.5 2.5-5.5s3 0 4.5 1" />
        </svg>
      )
    },
    grooving: {
      title: "Grooving Inserts",
      subtitle: "High Precision | Reliable Parting | Excellent Finish",
      icon: (
        <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5" />
        </svg>
      )
    },
    drilling: {
      title: "Drilling Inserts",
      subtitle: "High Performance | Accurate Holes | Stable Drilling",
      icon: (
        <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v12m0 0l-3-3m3 3l3-3m2.5-12a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
        </svg>
      )
    },
    pcd: {
      title: "PCD/PCBN Inserts",
      subtitle: "Extreme Hardness | Mirror Finish | Longest Tool Life",
      icon: (
        <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
        </svg>
      )
    },
    carbide: {
      title: "Solid Carbide Tooling",
      subtitle: "Premium micrograin solid carbide endmills, drills, and turning profiles",
      icon: (
        <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
    }
  };
  const activeHeader = categoryHeaders[activeCategory] || categoryHeaders.all;

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans flex flex-col pb-20">
      
      {/* Ambient Backdrop Mesh Glows */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-10 left-1/3 w-[500px] h-[220px] bg-primary/10 dark:bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute top-28 right-1/4 w-[300px] h-[180px] bg-indigo-500/5 dark:bg-indigo-500/5 rounded-full blur-[80px]" />
      </div>

      {/* Full-Width High-Tech Asymmetric Engineering Hero Section with Auto-Scrolling Background */}
      <div className="w-full relative pt-16 pb-28 md:pt-20 md:pb-36 px-6 md:px-12 lg:px-16 flex items-center select-none min-h-[400px] overflow-hidden bg-slate-950 border-b border-slate-900 dark:border-zinc-900">
        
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
                  alt="Background slide"
                  fill
                  className="object-cover object-center scale-105"
                  sizes="100vw"
                  priority={idx === 0}
                />
              </div>
            );
          })}
          {/* Black Overlay masks for readability & enhanced visibility */}
          <div className="absolute inset-0 bg-black/55 mix-blend-multiply z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/25 to-black/75 z-20 pointer-events-none" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#1294D2_1.5px,transparent_1.5px)] [background-size:16px_16px] z-30 pointer-events-none" />
        </div>

        {/* Centered Content Container */}
        <div className="max-w-7xl mx-auto flex flex-col items-start justify-center gap-8 w-full relative z-40">
          
          {/* Left Columns: Text Details & Live Telemetry Stats */}
          <div className="flex-1 max-w-3xl flex flex-col gap-5 text-white">
            <div className="flex items-center gap-2">
              <span className="text-[9px] font-black uppercase tracking-[0.25em] text-primary bg-primary/10 border border-primary/20 rounded-full px-3 py-1 inline-block select-none">
                High-Precision CNC Tooling
              </span>
              <span className="text-[8px] font-bold text-zinc-400 border border-zinc-800 rounded-full px-2 py-0.5 inline-block uppercase tracking-wider">
                🟢 Live Telemetry
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
                Tungsten Carbide Inserts
              </h1>
              <p className="text-xs md:text-sm text-zinc-300 font-semibold leading-relaxed max-w-xl">
                Engineered for extreme wear resistance and thermal stability. Optimized geometries for high-feed turning, milling, grooving, and high-accuracy thread profile operations.
              </p>
            </div>

            {/* Technical stats blocks */}
            <div className="grid grid-cols-3 gap-3 max-w-lg mt-1.5">
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Accuracy</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">± 0.02 mm</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Grades</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">CVD / PVD</span>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col justify-center">
                <span className="text-[8px] text-zinc-500 font-extrabold uppercase tracking-wide">Standards</span>
                <span className="text-zinc-100 font-black text-sm md:text-base">ISO / ANSI</span>
              </div>
            </div>

            {/* Action button triggers */}
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <a
                href="#contact"
                className="bg-primary hover:bg-primary/95 text-white font-extrabold text-xs px-5 py-3.5 rounded-xl transition-all duration-300 active:scale-95 flex items-center justify-center gap-1.5 shadow-md shadow-primary/20 hover:shadow-primary/30"
              >
                Download DXF CAD Models
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
              <a
                href="#contact"
                className="bg-white/5 hover:bg-white/10 text-zinc-300 border border-white/10 font-extrabold text-xs px-5 py-3.5 rounded-xl transition-all duration-300 active:scale-95"
              >
                Request Quick SLA Quote
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* Main Content Workspace Container (Filters & Table) */}
      <div className="relative max-w-7xl mx-auto px-6 pb-12 pt-0 md:px-12 flex flex-col gap-10 w-full -mt-20 md:-mt-28 z-10">
        
        {/* Category Tabs Selector (Floating on top of main card) */}
        <div className="flex items-center justify-start md:justify-center gap-1 overflow-x-auto scrollbar-none bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 shadow-xl rounded-2xl p-1.5 max-w-5xl mx-auto z-30 relative -mb-6 w-full">
          {[
            {
              id: "all",
              label: "All Inserts",
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              )
            },
            {
              id: "turning",
              label: "Turning",
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3L20 12L12 21L4 12Z" />
                </svg>
              )
            },
            {
              id: "milling",
              label: "Milling",
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 4h16v16H4z M12 4v16 M4 12h16" />
                </svg>
              )
            },
            {
              id: "threading",
              label: "Threading",
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3l9 15H3L12 3z" />
                </svg>
              )
            },
            {
              id: "grooving",
              label: "Grooving",
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 4h8v6l-4 3-4-3V4z M4 20h16" />
                </svg>
              )
            },
            {
              id: "drilling",
              label: "Drilling",
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 3v13M7 9l5 4 5-4M5 21h14" />
                </svg>
              )
            },
            {
              id: "pcd",
              label: "PCD/PCBN",
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 3v4M3 5h4M19 17v4M17 19h4M12 7l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
                </svg>
              )
            },
            {
              id: "carbide",
              label: "Carbide",
              icon: (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              )
            }
          ].map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => handleCategorySelect(category.id)}
                className={`flex flex-col items-center justify-center gap-1.5 py-2 px-5 rounded-xl transition-all duration-300 flex-shrink-0 cursor-pointer min-w-[70px] ${
                  isActive
                    ? "bg-primary/10 text-primary font-black scale-102"
                    : "bg-transparent text-zinc-400 dark:text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
                }`}
              >
                <div className={`transition-transform duration-300 ${isActive ? "scale-110 text-primary" : "text-zinc-400 dark:text-zinc-550"}`}>
                  {category.icon}
                </div>
                <span className="text-[9px] font-black tracking-wider uppercase">
                  {category.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Carbide Sub-Filters */}
        {activeCategory === "carbide" && (
          <div className="flex items-center justify-center gap-2.5 flex-wrap -mt-3 mb-1 relative z-20">
            {[
              { id: "all", label: "All Processes" },
              { id: "turning", label: "Turning" },
              { id: "milling", label: "Milling" },
              { id: "drilling", label: "Drilling" }
            ].map((proc) => {
              const isSelected = selectedCarbideProcess === proc.id;
              return (
                <button
                  key={proc.id}
                  onClick={() => setSelectedCarbideProcess(proc.id)}
                  className={`px-4 py-2 rounded-full text-[10px] uppercase tracking-wider font-extrabold border transition-all duration-200 cursor-pointer shadow-sm ${
                    isSelected
                      ? "bg-cyan-500 hover:bg-cyan-600 text-white border-cyan-500 shadow-cyan-500/10 scale-102"
                      : "bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
                  }`}
                >
                  {proc.label}
                </button>
              );
            })}
          </div>
        )}

        {/* MakeMyTrip-Style Booking Control Deck Card */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-6 pt-10 shadow-2xl dark:shadow-black/60 flex flex-col gap-6 select-none w-full relative z-20">
          
          {/* Radio Geometry Selectors */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800/80 pb-3">
            <div className="flex items-center gap-6">
              <label 
                className={`flex items-center gap-2 text-xs font-extrabold cursor-pointer select-none transition-colors duration-200 ${
                  selectedStandard === "all"
                    ? "text-primary"
                    : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                <input 
                  type="radio" 
                  name="geometry-std" 
                  checked={selectedStandard === "all"} 
                  onChange={() => setSelectedStandard("all")}
                  className="w-4 h-4 text-primary focus:ring-primary border-zinc-300 dark:border-zinc-700 bg-transparent cursor-pointer accent-primary" 
                />
                All Geometries
              </label>
              <label 
                className={`flex items-center gap-2 text-xs font-extrabold cursor-pointer select-none transition-colors duration-200 ${
                  selectedStandard === "iso"
                    ? "text-primary"
                    : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                <input 
                  type="radio" 
                  name="geometry-std" 
                  checked={selectedStandard === "iso"} 
                  onChange={() => setSelectedStandard("iso")}
                  className="w-4 h-4 text-primary focus:ring-primary border-zinc-300 dark:border-zinc-700 bg-transparent cursor-pointer accent-primary" 
                />
                ISO Standard (Metric)
              </label>
              <label 
                className={`flex items-center gap-2 text-xs font-extrabold cursor-pointer select-none transition-colors duration-200 ${
                  selectedStandard === "ansi"
                    ? "text-primary"
                    : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                }`}
              >
                <input 
                  type="radio" 
                  name="geometry-std" 
                  checked={selectedStandard === "ansi"} 
                  onChange={() => setSelectedStandard("ansi")}
                  className="w-4 h-4 text-primary focus:ring-primary border-zinc-300 dark:border-zinc-700 bg-transparent cursor-pointer accent-primary" 
                />
                ANSI Standard (Inch)
              </label>
            </div>
            <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500">
              Interactive Tooling Speeds & Feeds Registry
            </span>
          </div>

          {/* Three-Column Fields Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-zinc-50/30 dark:bg-zinc-950/20">
            
            {/* Field 1: Workpiece Material Selector */}
            <div className="p-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100/30 dark:hover:bg-zinc-800/10 transition-colors duration-200 cursor-pointer group">
              <div>
                <span className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-1">
                  Workpiece Material Suitability
                </span>
                <div className="text-xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight leading-none mt-1.5">
                  {selectedMaterial === "all" ? "All Materials" : selectedMaterial === "P" ? "Steel (P)" : selectedMaterial === "M" ? "Stainless (M)" : selectedMaterial === "K" ? "Cast Iron (K)" : selectedMaterial === "N" ? "Non-Ferrous (N)" : selectedMaterial === "S" ? "Superalloys (S)" : "High Hardness (H)"}
                </div>
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold mt-1 block">
                  {selectedMaterial === "all" ? "Select workpiece alloy category" : selectedMaterial === "P" ? "Carbon & alloy steels machining" : selectedMaterial === "M" ? "Stainless steel & high-temp alloys" : selectedMaterial === "K" ? "Cast iron & nodular iron tooling" : selectedMaterial === "N" ? "Aluminum, copper & non-metals" : selectedMaterial === "S" ? "Titanium & nickel-based superalloys" : "Hardened steel & chilled castings"}
                </span>
              </div>
              
              {/* Material ISO Selection Pills */}
              <div className="flex gap-1.5 mt-4 flex-wrap">
                {[
                  { id: "all", label: "ALL", activeStyle: "border-primary text-primary bg-primary/10" },
                  { id: "P", label: "P", activeStyle: "border-blue-500 text-blue-650 dark:text-blue-400 bg-blue-500/10" },
                  { id: "M", label: "M", activeStyle: "border-yellow-500 text-yellow-650 dark:text-yellow-500 bg-yellow-500/10" },
                  { id: "K", label: "K", activeStyle: "border-red-500 text-red-650 dark:text-red-400 bg-red-500/10" },
                  { id: "N", label: "N", activeStyle: "border-emerald-500 text-emerald-650 dark:text-emerald-400 bg-emerald-500/10" },
                  { id: "S", label: "S", activeStyle: "border-orange-500 text-orange-650 dark:text-orange-400 bg-orange-500/10" }
                ].map((mat) => {
                  const isSelected = selectedMaterial === mat.id;
                  return (
                    <button
                      key={mat.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedMaterial(mat.id);
                      }}
                      className={`w-6.5 h-6.5 rounded-lg border text-[9px] font-black flex items-center justify-center transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? mat.activeStyle
                          : "border-zinc-200 dark:border-zinc-800 text-zinc-400 dark:text-zinc-500 bg-zinc-100/50 dark:bg-zinc-900/30 hover:border-zinc-300 dark:hover:border-zinc-700 hover:text-zinc-700 dark:hover:text-zinc-300"
                      }`}
                    >
                      {mat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Field 2: Insert Shape Profile */}
            <div className="p-5 flex flex-col justify-between border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100/30 dark:hover:bg-zinc-800/10 transition-colors duration-200 cursor-pointer group">
              <div>
                <span className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-1">
                  Insert Shape Profile
                </span>
                <div className="text-xl font-black text-zinc-900 dark:text-zinc-100 tracking-tight leading-none mt-1.5">
                  {selectedShape === "all" ? "All Profiles" : selectedShape === "diamond" ? "Diamond (C/D)" : selectedShape === "trigon" ? "Trigon (W)" : selectedShape === "triangle" ? "Triangle (T)" : selectedShape === "square" ? "Square (S)" : selectedShape === "round" ? "Round (R)" : "Special Profile"}
                </div>
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold mt-1 block">
                  Select standard ISO shape angle
                </span>
              </div>
              <div className="mt-4 relative w-full">
                <select
                  value={selectedShape}
                  onChange={(e) => setSelectedShape(e.target.value)}
                  className="w-full bg-zinc-100/80 dark:bg-zinc-900/60 text-zinc-800 dark:text-zinc-200 border border-zinc-200/50 dark:border-zinc-800 rounded-xl py-1.5 px-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/60 transition-all cursor-pointer shadow-sm"
                >
                  <option value="all">All Profiles</option>
                  <option value="diamond">Diamond (C/D)</option>
                  <option value="trigon">Trigon (W)</option>
                  <option value="triangle">Triangle (T)</option>
                  <option value="square">Square (S)</option>
                  <option value="round">Round (R)</option>
                  <option value="other">Special Shapes</option>
                </select>
              </div>
            </div>

            {/* Field 3: Search Specifications */}
            <div className="p-5 flex flex-col justify-between hover:bg-zinc-100/30 dark:hover:bg-zinc-800/10 transition-colors duration-200 cursor-pointer group">
              <div>
                <span className="text-[9px] font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-1">
                  Specification Search
                </span>
                <div className="relative w-full mt-1.5">
                  <input
                    type="text"
                    placeholder="Search specifications..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent text-xl font-black text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none border-b border-transparent focus:border-primary/40 pb-1"
                  />
                </div>
                <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold mt-1 block leading-normal">
                  Type designation code (e.g. CNMG, WNMG, grade)
                </span>
              </div>
              
              <div className="flex justify-end mt-4">
                {(selectedShape !== "all" || selectedMaterial !== "all" || searchQuery !== "" || activeCategory !== "all") 
                &&
                  <button
                    onClick={() => {
                      handleCategorySelect("all");
                      setSelectedShape("all");
                      setSelectedMaterial("all");
                      setSearchQuery("");
                    }}
                    className="text-[10px] font-extrabold text-primary hover:text-primary/80 transition-colors cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                }
              </div>
            </div>

          </div>

          {/* Quick Presets Row */}
          <div className="flex flex-wrap items-center gap-3 text-xs select-none">
            <span className="text-[10px] font-extrabold text-zinc-400 dark:text-zinc-550 uppercase tracking-widest mr-1">
              Tooling Presets:
            </span>
            {[
              { label: "CVD Coated Series", active: searchQuery.includes("CVD"), action: () => setSearchQuery(searchQuery.includes("CVD") ? searchQuery.replace("CVD", "").trim() : (searchQuery + " CVD").trim()) },
              { label: "PVD Nanocoat Series", active: searchQuery.includes("PVD"), action: () => setSearchQuery(searchQuery.includes("PVD") ? searchQuery.replace("PVD", "").trim() : (searchQuery + " PVD").trim()) },
              { label: "Negative Geometry", active: searchQuery.includes("Negative"), action: () => setSearchQuery(searchQuery.includes("Negative") ? searchQuery.replace("Negative", "").trim() : (searchQuery + " Negative").trim()) },
              { label: "Positive Geometry", active: searchQuery.includes("Positive"), action: () => setSearchQuery(searchQuery.includes("Positive") ? searchQuery.replace("Positive", "").trim() : (searchQuery + " Positive").trim()) },
            ].map((preset, idx) => (
              <button
                key={idx}
                onClick={preset.action}
                className={`py-1.5 px-3 rounded-full text-[10px] font-bold border transition-all cursor-pointer ${
                  preset.active
                    ? "bg-primary/10 border-primary text-primary shadow-sm"
                    : "bg-zinc-100/50 dark:bg-zinc-800/40 border-zinc-200/60 dark:border-zinc-800 text-zinc-600 dark:text-zinc-455 hover:bg-zinc-100/50 dark:hover:bg-zinc-800/60"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Dynamic Apply Search CTA Button (Bottom Overlap) */}
          <button
            type="button"
            onClick={() => {
              const tableElement = document.querySelector("table");
              if (tableElement) {
                tableElement.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="bg-gradient-to-r from-primary to-blue-600 text-white font-extrabold text-xs tracking-wider uppercase px-12 py-3.5 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-300 hover:scale-105 active:scale-95 absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-30 cursor-pointer"
          >
            View {filteredProducts.length} Matching Inserts
          </button>

        </div>

        {/* Main List Workspace: Premium Technical Datasheet Table */}
      {filteredProducts.length > 0 ? (
        <div className="w-full max-w-full min-w-0 bg-white/60 dark:bg-zinc-900/40 backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/40 rounded-2xl shadow-sm relative z-10 overflow-x-auto scrollbar-thin flex flex-col">
          {/* PRINT CATALOG STYLE BROCHURE HEADER BANNER */}
          <div className="relative min-w-[1000px] bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 flex flex-col select-none overflow-hidden h-[240px]">
            {/* 1. Diagonal Sliced Photo Background + Angled Brand Block */}
            <div className="relative w-full h-[105px] overflow-hidden">
              {/* Deep Blue Angled Brand Block */}
              <div 
                className="absolute left-0 top-0 h-[105px] w-[290px] bg-[#003B7E] text-white flex flex-col justify-center pl-8 z-20"
                style={{ clipPath: "polygon(0 0, 100% 0, 85% 100%, 0 100%)" }}
              >
                <div className="flex flex-col -mt-1">
                  <div className="h-6 md:h-8 w-auto relative flex items-center">
                    <Image
                      src="/Lexustec_without_Logo.png"
                      alt="LexusTec"
                      width={180}
                      height={60}
                      className="h-full w-auto object-contain"
                      priority
                    />
                  </div>
                  <span className="text-[8px] text-zinc-300 font-extrabold uppercase tracking-widest mt-1">
                    Precision. Performance. Perfection.
                  </span>
                </div>
              </div>

              {/* Diagonal Photo Block */}
              <div 
                className="absolute right-0 top-0 bottom-0 w-[82%] h-full z-0 overflow-hidden"
                style={{ clipPath: "polygon(9% 0, 100% 0, 100% 100%, 0 100%)" }}
              >
                <div className="absolute inset-0 bg-[#00224b] z-0" />
                <Image
                  src="/hero_inserts.png"
                  alt="LexusTec machining detail"
                  fill
                  className="object-cover object-center scale-102 opacity-75 z-10"
                  sizes="70vw"
                  priority
                />
                
                {/* Visual Blue Divider Band */}
                <div 
                  className="absolute left-[9%] top-0 bottom-0 w-[5px] bg-[#003B7E] z-20"
                  style={{ transform: "skewX(-9deg)" }}
                />

                {/* Black Color Overlay Mask */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/45 z-15 pointer-events-none" />
              </div>

              {/* Price List Metadata Box */}
              <div className="absolute right-8 top-1/2 -translate-y-1/2 text-white z-20 flex flex-col items-end text-right font-sans">
                <span className="text-lg font-black tracking-widest leading-none">PRICE LIST</span>
                <span className="text-2xl font-black text-blue-400 tracking-tighter leading-none mt-1">2026</span>
                <div className="h-[1px] w-20 bg-blue-400/50 my-1.5" />
                <span className="text-[7px] text-zinc-300 font-bold uppercase tracking-wider">EFFECTIVE FROM 01ST JANUARY 2026</span>
              </div>
            </div>

            {/* 2. Middle Row: Title & Subtitle + 5 Badges */}
            <div className="relative w-full h-[95px] flex items-center justify-between px-8 bg-white dark:bg-zinc-950 z-10 mt-1">
              {/* Title Group */}
              <div className="flex flex-col gap-1 max-w-[280px]">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg md:text-xl font-black tracking-tight text-zinc-900 dark:text-white uppercase leading-none">
                    {activeHeader.title.split(" ")[0]}{" "}
                    <span className="text-[#003B7E] dark:text-blue-400">{activeHeader.title.split(" ")[1] || "INSERTS"}</span>
                  </h2>
                  
                  {/* Category-Specific Spiral or Matching Badge */}
                  <div className="w-6 h-6 rounded-full bg-[#003B7E] flex items-center justify-center text-white flex-shrink-0 shadow-sm">
                    {activeHeader.icon}
                  </div>
                </div>
                
                <span className="text-[8.5px] text-[#003B7E] dark:text-blue-400 font-extrabold uppercase tracking-wide">
                  {activeHeader.subtitle}
                </span>
              </div>

              {/* 5 Circular Outline Capability Badges (Exact Print Brochure Style!) */}
              <div className="flex items-center gap-4 text-[8px] select-none pl-4 border-l border-zinc-200 dark:border-zinc-800">
                {/* Badge 1: ACCURATE GEOMETRY / ACCURATE THREAD PROFILE */}
                <div className="flex flex-col items-center text-center w-[98px]">
                  <div className="w-7 h-7 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-[#003B7E] dark:text-blue-400 mb-1 flex-shrink-0 shadow-sm">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <circle cx="12" cy="12" r="9" />
                      <circle cx="12" cy="12" r="3" />
                      <path d="M12 2v3m0 14v3M2 12h3m14 0h3" />
                    </svg>
                  </div>
                  <span className="font-black text-zinc-900 dark:text-zinc-150 uppercase tracking-tight">
                    {activeCategory === "threading" ? "Accurate Profile" : "Accurate Geom"}
                  </span>
                  <span className="text-[6.5px] text-zinc-455 dark:text-zinc-500 font-semibold mt-0.5 leading-none">
                    {activeCategory === "threading" ? "Perfect thread forms" : "Tight form tolerances"}
                  </span>
                </div>

                {/* Badge 2: EXCELLENT WEAR RESISTANCE */}
                <div className="flex flex-col items-center text-center w-[98px]">
                  <div className="w-7 h-7 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-[#003B7E] dark:text-blue-400 mb-1 flex-shrink-0 shadow-sm">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <span className="font-black text-zinc-900 dark:text-zinc-150 uppercase tracking-tight">Wear Resistance</span>
                  <span className="text-[6.5px] text-zinc-455 dark:text-zinc-500 font-semibold mt-0.5 leading-none">Long stable tool life</span>
                </div>

                {/* Badge 3: CONSISTENT PERFORMANCE */}
                <div className="flex flex-col items-center text-center w-[98px]">
                  <div className="w-7 h-7 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-[#003B7E] dark:text-blue-400 mb-1 flex-shrink-0 shadow-sm">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <span className="font-black text-zinc-900 dark:text-zinc-150 uppercase tracking-tight">Consistent Perf</span>
                  <span className="text-[6.5px] text-zinc-455 dark:text-zinc-500 font-semibold mt-0.5 leading-none">Reliable in setups</span>
                </div>

                {/* Badge 4: PREMIUM COATING */}
                <div className="flex flex-col items-center text-center w-[98px]">
                  <div className="w-7 h-7 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-[#003B7E] dark:text-blue-400 mb-1 flex-shrink-0 shadow-sm">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <span className="font-black text-zinc-900 dark:text-zinc-150 uppercase tracking-tight">Premium Coat</span>
                  <span className="text-[6.5px] text-zinc-455 dark:text-zinc-500 font-semibold mt-0.5 leading-none">CVD/PVD layers</span>
                </div>

                {/* Badge 5: WIDE APPLICATION */}
                <div className="flex flex-col items-center text-center w-[98px]">
                  <div className="w-7 h-7 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center text-[#003B7E] dark:text-blue-400 mb-1 flex-shrink-0 shadow-sm">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3" />
                    </svg>
                  </div>
                  <span className="font-black text-zinc-900 dark:text-zinc-150 uppercase tracking-tight">Wide App</span>
                  <span className="text-[6.5px] text-zinc-455 dark:text-zinc-500 font-semibold mt-0.5 leading-none">For material classes</span>
                </div>
              </div>
            </div>

            {/* 3. Bottom Row: Work Material Color Indicator Bar */}
            <div className="relative w-full h-[36px] flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-550/[0.03] dark:bg-zinc-900/10 px-8 z-10">
              {/* Slanted blue work material tag */}
              <div 
                className="absolute left-8 top-0 bottom-0 w-[120px] bg-[#003B7E] text-white flex items-center justify-center font-black text-[9.5px] uppercase tracking-wider z-20"
                style={{ clipPath: "polygon(0 0, 100% 0, 90% 100%, 0 100%)" }}
              >
                Work Material
              </div>

              {/* Spacing alignment helper */}
              <div className="w-[130px] flex-shrink-0" />

              {/* Material class indicator pills */}
              <div className="flex items-center gap-3.5 select-none overflow-x-auto scrollbar-none py-1">
                {[
                  { class: "P", label: "Steel", bg: "bg-blue-600" },
                  { class: "M", label: "Stainless Steel", bg: "bg-yellow-500 text-zinc-900 font-extrabold" },
                  { class: "K", label: "Cast Iron", bg: "bg-red-600" },
                  { class: "N", label: "Non-Ferrous", bg: "bg-emerald-600" },
                  { class: "S", label: "Heat Resistant", bg: "bg-orange-500" },
                  { class: "H", label: "Hardened Steel", bg: "bg-zinc-700" }
                ].map((item) => (
                  <div key={item.class} className="flex items-center gap-1.5 text-[8.5px] font-bold text-zinc-705 dark:text-zinc-300">
                    <span className={`w-5.5 h-[15px] rounded flex items-center justify-center text-[8.5px] font-black text-white ${item.bg}`}>
                      {item.class}
                    </span>
                    <span className="font-extrabold uppercase tracking-wide text-[8.5px]">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <table className="w-full min-w-[1000px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-200/50 dark:border-zinc-800/50 bg-zinc-100/50 dark:bg-zinc-950/40 select-none">
                <th className="py-4 px-5 text-[9px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Geometry</th>
                <th className="py-4 px-4 text-[9px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Product Designation</th>
                <th className="py-4 px-4 text-[9px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Grade</th>
                <th className="py-4 px-4 text-[9px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">ISO Match</th>
                <th className="py-4 px-4 text-[9px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Dimensions</th>
                <th className="py-4 px-4 text-[9px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Live Recommend (Vc / fn / ap)</th>
                <th className="py-4 px-5 text-right text-[9px] font-black uppercase tracking-wider text-zinc-400 dark:text-zinc-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => {
                const defaultMat = product.materials[0];
                const activeMat = cardCalculators[product.id] || defaultMat;
                const activeSpec = product.machiningSpecs[activeMat];

                return (
                  <tr
                    key={product.id}
                    className="group border-b border-zinc-200/20 dark:border-zinc-800/30 hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors duration-200"
                  >
                    {/* Col 1: Geometry SVG thumbnail or Product Image */}
                    <td className="py-4 px-5 align-middle">
                      {product.imagePath ? (
                        <div className="rounded-xl overflow-hidden bg-white dark:bg-zinc-900 transition-all duration-300 select-none shadow-sm group-hover:shadow-md w-[140px] h-[85px]">
                          <Image
                            src={product.imagePath}
                            alt={product.name}
                            width={280}
                            height={170}
                            unoptimized
                            className="w-full h-full object-cover rounded-xl"
                          />
                        </div>
                      ) : (
                        <div className="rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 flex flex-col items-center justify-center w-[140px] h-[85px] select-none">
                          <svg className="w-6 h-6 text-zinc-300 dark:text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
                          </svg>
                          <span className="text-[7px] font-bold text-zinc-400 dark:text-zinc-600 uppercase tracking-wider mt-1">No Image</span>
                        </div>
                      )}
                    </td>

                    {/* Col 2: Designation / Details */}
                    <td className="py-4 px-4 align-middle">
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs md:text-sm font-extrabold tracking-wide text-zinc-900 dark:text-white transition-colors duration-300">
                          {product.name.split(" - ")[0]}
                        </span>
                        <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-semibold truncate max-w-[220px]">
                          {product.name.split(" - ")[1] || product.description}
                        </span>
                      </div>
                    </td>

                    {/* Col 3: Grade Tag */}
                    <td className="py-4 px-4 align-middle">
                      <span 
                        className="border font-extrabold text-[9px] tracking-wider px-2 py-0.5 rounded-full select-none inline-block text-center"
                        style={{
                          borderColor: `${product.glowColor}40`,
                          color: product.glowColor,
                          backgroundColor: `${product.glowColor}08`
                        }}
                      >
                        {product.grade}
                      </span>
                    </td>

                    {/* Col 4: ISO Match / Calculator Toggles */}
                    <td className="py-4 px-4 align-middle">
                      <div className="flex gap-0.5 select-none">
                        {product.materials.map((mat) => {
                          const isSelected = activeMat === mat;
                          const col = materialColors[mat];
                          return (
                            <button
                              key={mat}
                              onClick={(e) => {
                                e.stopPropagation();
                                setCardCalculators({
                                  ...cardCalculators,
                                  [product.id]: mat
                                });
                              }}
                              className={`w-5.5 h-5.5 rounded-md text-[9px] font-black flex items-center justify-center transition-all cursor-pointer ${
                                isSelected
                                  ? `${col.bg} ${col.text} border ${col.border}`
                                  : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700 border border-zinc-200/20 dark:border-zinc-800"
                              }`}
                            >
                              {mat}
                            </button>
                          );
                        })}
                      </div>
                    </td>

                    {/* Col 5: Dimensions Grid Inline */}
                    <td className="py-4 px-4 align-middle text-[10px] text-zinc-600 dark:text-zinc-300 font-bold">
                      <div className="flex flex-col gap-1">
                        <div>
                          <span className="text-[8px] text-zinc-400 font-medium mr-1 uppercase">Thk:</span>
                          <span className="text-zinc-800 dark:text-zinc-100 font-extrabold">{product.thickness}</span>
                        </div>
                        <div>
                          <span className="text-[8px] text-zinc-400 font-medium mr-1 uppercase">Rad:</span>
                          <span className="text-zinc-800 dark:text-zinc-100 font-extrabold">{product.noseRadius}</span>
                        </div>
                      </div>
                    </td>

                    {/* Col 6: Dynamic Live Recommends */}
                    <td className="py-4 px-4 align-middle">
                      {activeSpec ? (
                        <div className="flex items-center gap-2 text-[10px] font-extrabold select-none">
                          <div className="flex flex-col bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200/10 dark:border-zinc-800/20 px-2 py-0.5 rounded">
                            <span className="text-[7px] text-zinc-400 uppercase block">Vc</span>
                            <span className="text-zinc-800 dark:text-zinc-200 font-black">{activeSpec.Vc.split(" ")[0]}</span>
                          </div>
                          <div className="flex flex-col bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200/10 dark:border-zinc-800/20 px-2 py-0.5 rounded">
                            <span className="text-[7px] text-zinc-400 uppercase block">fn</span>
                            <span className="text-zinc-800 dark:text-zinc-200 font-black">{activeSpec.fn.split(" ")[0]}</span>
                          </div>
                          <div className="flex flex-col bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200/10 dark:border-zinc-800/20 px-2 py-0.5 rounded">
                            <span className="text-[7px] text-zinc-400 uppercase block">ap</span>
                            <span className="text-zinc-800 dark:text-zinc-200 font-black">{activeSpec.ap.split(" ")[0]}</span>
                          </div>
                        </div>
                      ) : (
                        <span className="text-[9px] text-zinc-400 font-bold">N/A</span>
                      )}
                    </td>

                    {/* Col 7: Actions */}
                    <td className="py-4 px-5 align-middle text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => setSelectedProduct(product)}
                          className="bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-750 text-zinc-700 dark:text-zinc-200 font-extrabold text-[10px] px-2.5 py-1.5 rounded-lg border border-zinc-200/20 dark:border-zinc-700/50 transition-all cursor-pointer"
                        >
                          Specs
                        </button>
                        <a
                          href="#contact"
                          className="bg-primary hover:bg-primary/95 text-white font-extrabold text-[10px] px-2.5 py-1.5 rounded-lg transition-all shadow-sm hover:shadow-primary/10 cursor-pointer"
                        >
                          RFQ
                        </a>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>      
      ) : (
        /* Empty search results screen */
        <div className="bg-white/80 dark:bg-zinc-900/80 border border-zinc-200/50 dark:border-zinc-800/80 rounded-2xl p-12 text-center max-w-md mx-auto relative z-10">
          <svg className="w-10 h-10 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white">No Profiles Found</h3>
          <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-semibold mt-1">
            We couldn't find inserts matching "{searchQuery}" with the selected filters.
          </p>
        </div>
      )}

      </div>

      {/* Slide-out Technical Details Drawer */}
      {selectedProduct && (() => {
        const drawerDefaultMat = selectedProduct.materials[0];
        const drawerActiveMat = cardCalculators[selectedProduct.id] || drawerDefaultMat;
        const drawerActiveSpec = selectedProduct.machiningSpecs[drawerActiveMat];
        return (
        <div className="fixed inset-0 z-[100] flex justify-end select-none">
          {/* Backdrop blur */}
          <div
            onClick={() => setSelectedProduct(null)}
            className="absolute inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-sm transition-opacity duration-300 animate-in fade-in"
          />

          {/* Side Drawer */}
          <div className="relative w-full max-w-[480px] h-full bg-white dark:bg-zinc-950 shadow-2xl border-l border-zinc-200/50 dark:border-zinc-800/50 flex flex-col z-10 transition-transform duration-300 animate-in slide-in-from-right overflow-y-auto">
            
            {/* ── HERO HEADER with gradient ── */}
            <div className="relative w-full bg-gradient-to-br from-[#003B7E] via-[#00296B] to-[#001845] px-6 pt-5 pb-6 flex flex-col gap-4">
              {/* Close button */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-6 bg-blue-400 rounded-full" />
                  <span className="text-[9px] font-extrabold text-blue-300 uppercase tracking-[0.2em]">
                    Technical Spec Sheet
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all cursor-pointer"
                  aria-label="Close details"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Product title */}
              <div>
                <h2 className="text-xl font-black text-white tracking-tight leading-tight">
                  {selectedProduct.name.split(" - ")[0]}
                </h2>
                <span className="text-sm font-bold text-blue-300/80 mt-0.5 block">
                  {selectedProduct.name.split(" - ")[1] || selectedProduct.category.toUpperCase()}
                </span>
              </div>

              {/* ISO Material badges row */}
              <div className="flex items-center gap-2 mt-1">
                {selectedProduct.materials.map((mat) => (
                  <div
                    key={mat}
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-black shadow-md ${materialColors[mat]?.bg || "bg-zinc-600"} ${materialColors[mat]?.text || "text-white"} ring-2 ring-white/20`}
                  >
                    {mat}
                  </div>
                ))}
                <span className="text-[8px] text-blue-200/60 font-bold uppercase tracking-wider ml-1">ISO Compatibility</span>
              </div>

              {/* Decorative line */}
              <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600" />
            </div>

            {/* ── SCROLLABLE CONTENT ── */}
            <div className="flex-1 flex flex-col gap-5 px-6 py-5">

              {/* Product Image or Blueprint */}
              <div className="w-full rounded-2xl overflow-hidden relative border border-zinc-200/30 dark:border-zinc-800/50 shadow-sm">
                {selectedProduct.imagePath ? (
                  <>
                    <Image
                      src={selectedProduct.imagePath}
                      alt={selectedProduct.name}
                      width={500}
                      height={350}
                      unoptimized
                      className="block w-full h-auto"
                    />
                  </>
                ) : (
                  <div className="bg-zinc-100 dark:bg-zinc-900 flex flex-col items-center justify-center min-h-[180px] p-8">
                    <svg className="w-12 h-12 text-zinc-300 dark:text-zinc-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
                    </svg>
                    <span className="text-[10px] font-bold text-zinc-400 dark:text-zinc-600 uppercase tracking-widest mt-2">No Image Available</span>
                    <span className="text-[8px] text-zinc-400/60 dark:text-zinc-600/60 font-medium mt-0.5">Product photo coming soon</span>
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-semibold leading-relaxed">
                {selectedProduct.description}
              </p>

              {/* ── SPECIFICATIONS GRID ── */}
              <div className="rounded-2xl overflow-hidden border border-zinc-200/40 dark:border-zinc-800/40">
                <div className="bg-zinc-100 dark:bg-zinc-900 px-4 py-2.5 flex items-center gap-2">
                  <svg className="w-3.5 h-3.5 text-[#003B7E] dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <span className="text-[9px] font-extrabold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest">
                    Profile Specifications
                  </span>
                </div>
                
                <div className="divide-y divide-zinc-100 dark:divide-zinc-800/40">
                  {[
                    { icon: "⬡", label: "Category", val: selectedProduct.category.toUpperCase() },
                    { icon: "◈", label: "ISO Code", val: selectedProduct.id.toUpperCase() },
                    { icon: "▤", label: "Thickness", val: selectedProduct.thickness },
                    { icon: "◎", label: "Nose Radius", val: selectedProduct.noseRadius },
                    { icon: "◇", label: "Relief Angle", val: selectedProduct.reliefAngle },
                    { icon: "△", label: "Edge Prep", val: selectedProduct.edgePrep },
                    { icon: "⬢", label: "Coating", val: selectedProduct.coating },
                    { icon: "●", label: "Grade", val: selectedProduct.grade }
                  ].map((row, i) => (
                    <div key={row.label} className={`flex items-center justify-between px-4 py-2.5 text-[10.5px] ${i % 2 === 0 ? "bg-white dark:bg-zinc-950" : "bg-zinc-50/50 dark:bg-zinc-900/30"}`}>
                      <span className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 font-bold">
                        <span className="text-[10px] text-[#003B7E] dark:text-blue-400 w-4 text-center">{row.icon}</span>
                        {row.label}
                      </span>
                      <span className="text-zinc-900 dark:text-white font-extrabold">{row.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── MACHINING PARAMETERS ── */}
              <div className="rounded-2xl overflow-hidden border border-zinc-200/40 dark:border-zinc-800/40">
                <div className="bg-zinc-100 dark:bg-zinc-900 px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 text-[#003B7E] dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span className="text-[9px] font-extrabold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest">
                      Cutting Parameters
                    </span>
                  </div>
                  {/* Material selector tabs */}
                  <div className="flex items-center gap-1">
                    {selectedProduct.materials.map((mat) => (
                      <button
                        key={mat}
                        onClick={() => setCardCalculators(prev => ({ ...prev, [selectedProduct.id]: mat }))}
                        className={`px-2 py-1 rounded-md text-[9px] font-extrabold transition-all cursor-pointer ${
                          drawerActiveMat === mat
                            ? `${materialColors[mat]?.bg || "bg-zinc-600"} ${materialColors[mat]?.text || "text-white"} shadow-sm`
                            : "bg-zinc-200/50 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
                        }`}
                      >
                        {mat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-white dark:bg-zinc-950 flex flex-col gap-3">
                  {[
                    { label: "Cutting Speed (Vc)", val: drawerActiveSpec?.Vc || "—", unit: "m/min", color: "text-emerald-600 dark:text-emerald-400" },
                    { label: "Feed Rate (fn)", val: drawerActiveSpec?.fn || "—", unit: "", color: "text-amber-600 dark:text-amber-400" },
                    { label: "Depth of Cut (ap)", val: drawerActiveSpec?.ap || "—", unit: "", color: "text-blue-600 dark:text-blue-400" },
                  ].map((param) => (
                    <div key={param.label} className="flex items-center justify-between bg-zinc-50 dark:bg-zinc-900/50 rounded-xl px-4 py-3 border border-zinc-100 dark:border-zinc-800/30">
                      <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400">{param.label}</span>
                      <span className={`text-xs font-black ${param.color}`}>
                        {param.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* ── BOTTOM CTA SECTION ── */}
            <div className="sticky bottom-0 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-t border-zinc-200/50 dark:border-zinc-800/50 px-6 py-4 flex flex-col gap-2.5">
              <a
                href="#contact"
                onClick={() => setSelectedProduct(null)}
                className="w-full bg-gradient-to-r from-[#003B7E] to-blue-600 hover:from-[#00296B] hover:to-blue-700 text-white font-extrabold text-xs py-3.5 rounded-xl transition-all active:scale-[0.98] text-center flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Add to Quote Request
              </a>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="w-full bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800/60 dark:hover:bg-zinc-700/60 text-zinc-500 dark:text-zinc-400 font-extrabold text-[11px] py-2.5 rounded-xl transition-all text-center cursor-pointer"
              >
                Close
              </button>
            </div>

          </div>
        </div>
        );
      })()}

    </div>
  );
}

export default function InsertsCatalogPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-2">
          <svg className="animate-spin h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <span className="text-xs font-bold text-zinc-500">Loading Inserts Catalog...</span>
        </div>
      </div>
    }>
      <InsertsCatalogContent />
    </Suspense>
  );
}
