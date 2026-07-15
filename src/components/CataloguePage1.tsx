import React from "react";
import Image from "next/image";
import Link from 'next/link';

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   DATA
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

interface InsertRow {
  image: string;
  designation: string;
  grade: string;
  coating: string;
  dims: { L: string; IC: string; S: string; d: string; RE: string };
  apps: { P: boolean; M: boolean; K: boolean; N: boolean; S: boolean; H: boolean };
  price: string;
}

const turningInserts: InsertRow[] = [
  {
    image: "/turning_dcmt07.webp", designation: "DCMT 070204 - LF", grade: "LT 1125", coating: "PVD",
    dims: { L: "7.80", IC: "6.35", S: "2.38", d: "2.80", RE: "0.4" },
    apps: { P: true, M: true, K: false, N: true, S: false, H: false }, price: "160.00",
  },
  {
    image: "/turning_dcmt07.webp", designation: "DCMT 070208 - LF", grade: "LT 1125", coating: "PVD",
    dims: { L: "7.80", IC: "6.35", S: "2.38", d: "2.80", RE: "0.8" },
    apps: { P: true, M: true, K: false, N: true, S: false, H: false }, price: "160.00",
  },
  {
    image: "/turning_ccmt09_1.webp", designation: "CCMT 09T304 - MF", grade: "LT 1125", coating: "PVD",
    dims: { L: "9.70", IC: "9.525", S: "3.97", d: "4.40", RE: "0.4" },
    apps: { P: true, M: true, K: false, N: true, S: false, H: false }, price: "180.00",
  },
  {
    image: "/turning_ccmt09_1.webp", designation: "CCMT 09T308 - MF", grade: "LT 1125", coating: "PVD",
    dims: { L: "9.70", IC: "9.525", S: "3.97", d: "4.40", RE: "0.8" },
    apps: { P: true, M: true, K: false, N: true, S: false, H: false }, price: "180.00",
  },
  {
    image: "/turning_tnmg.webp", designation: "TNMG 160404 - MF", grade: "LT 1215", coating: "CVD",
    dims: { L: "16.50", IC: "9.525", S: "4.76", d: "3.81", RE: "0.4" },
    apps: { P: true, M: false, K: true, N: false, S: true, H: false }, price: "200.00",
  },
  {
    image: "/turning_tnmg.webp", designation: "TNMG 160408 - MF", grade: "LT 1215", coating: "CVD",
    dims: { L: "16.50", IC: "9.525", S: "4.76", d: "3.81", RE: "0.8" },
    apps: { P: true, M: false, K: true, N: false, S: true, H: false }, price: "200.00",
  },
  {
    image: "/turning_wnmg.webp", designation: "WNMG 080404 - MM", grade: "LT 1125", coating: "PVD",
    dims: { L: "8.70", IC: "12.70", S: "4.76", d: "5.16", RE: "0.4" },
    apps: { P: true, M: true, K: false, N: true, S: false, H: false }, price: "190.00",
  },
  {
    image: "/turning_wnmg.webp", designation: "WNMG 080408 - MM", grade: "LT 1125", coating: "PVD",
    dims: { L: "8.70", IC: "12.70", S: "4.76", d: "5.16", RE: "0.8" },
    apps: { P: true, M: true, K: false, N: true, S: false, H: false }, price: "190.00",
  },
  {
    image: "/turning_vnmg.webp", designation: "VNMG 160404 - MF", grade: "LT 1215", coating: "CVD",
    dims: { L: "16.60", IC: "9.525", S: "4.76", d: "3.81", RE: "0.4" },
    apps: { P: true, M: false, K: true, N: false, S: true, H: false }, price: "200.00",
  },
  {
    image: "/turning_vnmg.webp", designation: "VNMG 160408 - MF", grade: "LT 1215", coating: "CVD",
    dims: { L: "16.60", IC: "9.525", S: "4.76", d: "3.81", RE: "0.8" },
    apps: { P: true, M: false, K: true, N: false, S: true, H: false }, price: "200.00",
  },
  {
    image: "/turning_cnmg.webp", designation: "CNMG 120404 - MF", grade: "LT 1215", coating: "CVD",
    dims: { L: "12.90", IC: "12.70", S: "4.76", d: "5.16", RE: "0.4" },
    apps: { P: true, M: true, K: false, N: true, S: false, H: true }, price: "210.00",
  },
  {
    image: "/turning_cnmg.webp", designation: "CNMG 120408 - MF", grade: "LT 1215", coating: "CVD",
    dims: { L: "12.90", IC: "12.70", S: "4.76", d: "5.16", RE: "0.8" },
    apps: { P: true, M: true, K: false, N: true, S: false, H: true }, price: "210.00",
  },
];

const materialMeta: Record<string, { color: string; fadedColor: string; label: string }> = {
  P: { color: "bg-blue-600", fadedColor: "bg-blue-600/20", label: "Steel" },
  M: { color: "bg-yellow-500", fadedColor: "bg-yellow-500/20", label: "Stainless Steel" },
  K: { color: "bg-red-500", fadedColor: "bg-red-500/20", label: "Cast Iron" },
  N: { color: "bg-green-500", fadedColor: "bg-green-500/20", label: "Non-Ferrous" },
  S: { color: "bg-orange-500", fadedColor: "bg-orange-500/20", label: "Heat Resistant" },
  H: { color: "bg-gray-500", fadedColor: "bg-gray-500/20", label: "Hardened Steel" },
};

const materialKeys = ["P", "M", "K", "N", "S", "H"] as const;

const sidebarFeatures = [
  { icon: "ri-shield-star-fill", label: "SUPERIOR\nPERFORMANCE" },
  { icon: "ri-sparkling-fill", label: "EXCELLENT\nSURFACE FINISH" },
  { icon: "ri-focus-3-fill", label: "PRECISE &\nCONSISTENT" },
  { icon: "ri-coins-fill", label: "COST EFFECTIVE\nSOLUTIONS" },
  { icon: "ri-global-fill", label: "GLOBAL QUALITY\nSTANDARDS" },
];

const featuresBadges = [
  { icon: "ri-shield-check-fill", title: "PREMIUM GRADE CARBIDE", desc: "Long tool life & wear resistance" },
  { icon: "ri-settings-3-fill", title: "PRECISION ENGINEERED", desc: "Tight tolerance for consistent results" },
  { icon: "ri-bar-chart-box-fill", title: "RELIABLE PERFORMANCE", desc: "Stable machining in various applications" },
  { icon: "ri-speed-fill", title: "HIGH SPEED & FEED CAPABILITY", desc: "Maximize productivity & efficiency" },
];

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   COMPONENT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

export default function CataloguePage1() {
  return (
    <div className="w-full max-w-[960px] mx-auto bg-white shadow-2xl border border-zinc-200 text-zinc-900 print:shadow-none print:border-0">

      {/* ═══════════════════════ HEADER BANNER ═══════════════════════ */}
      <header className="relative bg-[#003478] overflow-hidden">
        {/* Background insert image */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <Image src={`${IMAGE_BASE_URL}/hero_inserts.png`} alt="" fill className="object-cover object-center" priority />
        </div>

        <div className="relative z-10 flex items-stretch">
          {/* Left: Logo + Title */}
          <div className="flex-1 px-6 py-5 md:px-8 md:py-6">
            <div className="flex h-10 items-center gap-3 mb-3 -ml-4">
              <Image
                src="/lexustec_blue_text_transparent.png"
                alt="LexusTec Logo"
                width={180}
                height={80}
                className=" w-auto brightness-0 invert"
                priority
              />
            </div>
            <p className="text-white/70 text-[10px] md:text-xs font-medium italic tracking-wider mb-4">
              Precision. Performance. Perfection.
            </p>
            <h1 className="text-white text-2xl md:text-[2.2rem] font-black leading-[1.1] tracking-tight uppercase">
              Indexable<br />Cutting Inserts
            </h1>
          </div>

          {/* Right: Price List badge */}
          <div className="w-[200px] md:w-[240px] bg-[#002A5C]/60 border-l border-white/10 flex flex-col items-center justify-center px-4 py-5 text-center">
            <p className="text-white/70 uppercase text-[10px] font-bold tracking-[0.2em] mb-1">
              Price List
            </p>
            <p className="text-[#D4A843] text-5xl md:text-6xl font-black leading-none mb-2">
              2026
            </p>
            <div className="w-12 h-[2px] bg-[#D4A843]/50 rounded-full mb-2" />
            <p className="text-white/50 uppercase text-[8px] font-bold tracking-wider">
              Effective From
            </p>
            <p className="text-white text-[11px] font-bold tracking-wide">
              01<sup className="text-[7px]">ST</sup> January 2026
            </p>
          </div>
        </div>
      </header>

      {/* ═══════════════════════ FEATURES ROW ═══════════════════════ */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-zinc-200">
        {featuresBadges.map((f, i) => (
          <div
            key={i}
            className={`flex items-start gap-2.5 px-4 py-3 ${
              i < featuresBadges.length - 1 ? "border-r border-zinc-100" : ""
            }`}
          >
            <div className="w-7 h-7 rounded-full bg-[#003478] flex items-center justify-center shrink-0 mt-0.5">
              <i className={`${f.icon} text-white text-xs`} />
            </div>
            <div>
              <p className="text-[9px] font-black uppercase text-zinc-800 tracking-wide leading-tight">
                {f.title}
              </p>
              <p className="text-[8px] text-zinc-500 font-medium mt-0.5 leading-snug">
                {f.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ═══════════════════════ MATERIAL LEGEND ═══════════════════════ */}
      <div className="flex items-center justify-end gap-3 md:gap-4 px-4 py-2 border-b border-zinc-200 bg-zinc-50/50 flex-wrap">
        {materialKeys.map((key) => (
          <div key={key} className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center justify-center w-4 h-4 rounded-full ${materialMeta[key].color} text-white text-[7px] font-black leading-none`}
            >
              {key}
            </span>
            <span className="text-[8px] font-semibold text-zinc-600">
              {materialMeta[key].label}
            </span>
          </div>
        ))}
      </div>

      {/* ═══════════════════════ MAIN CONTENT: SIDEBAR + TABLE ═══════════════════════ */}
      <div className="flex">
        {/* ─── Left Sidebar: WHY LEXUSTEC? ─── */}
        <aside className="w-[110px] md:w-[130px] shrink-0 border-r border-zinc-200 flex flex-col bg-white">
          {/* Sidebar header */}
          <div className="bg-[#003478] px-2 py-2.5 text-center">
            <p className="text-white text-[8px] font-black uppercase tracking-wider leading-tight">
              Why<br />LexusTec?
            </p>
          </div>

          {/* Feature items */}
          <div className="flex-1 flex flex-col">
            {sidebarFeatures.map((feat, i) => (
              <div
                key={i}
                className="flex flex-col items-center text-center px-2 py-3 border-b border-zinc-100"
              >
                <div className="w-8 h-8 rounded-full bg-[#D4A843]/15 flex items-center justify-center mb-1.5">
                  <i className={`${feat.icon} text-[#D4A843] text-sm`} />
                </div>
                <p className="text-[7px] font-black uppercase text-zinc-700 tracking-wide leading-tight whitespace-pre-line">
                  {feat.label}
                </p>
              </div>
            ))}

            {/* QR Code / Scan section */}
            <div className="flex flex-col items-center text-center px-2 py-3 mt-auto">
              <p className="text-[6px] font-black uppercase text-zinc-500 tracking-wider leading-tight mb-2">
                Scan For<br />Technical<br />Catalogue
              </p>
              {/* QR Code placeholder */}
              <div className="w-14 h-14 bg-zinc-100 border border-zinc-200 rounded-sm flex items-center justify-center mb-1.5">
                <svg viewBox="0 0 100 100" className="w-11 h-11">
                  <rect x="5" y="5" width="30" height="30" fill="#222" />
                  <rect x="10" y="10" width="20" height="20" fill="white" />
                  <rect x="14" y="14" width="12" height="12" fill="#222" />
                  <rect x="65" y="5" width="30" height="30" fill="#222" />
                  <rect x="70" y="10" width="20" height="20" fill="white" />
                  <rect x="74" y="14" width="12" height="12" fill="#222" />
                  <rect x="5" y="65" width="30" height="30" fill="#222" />
                  <rect x="10" y="70" width="20" height="20" fill="white" />
                  <rect x="14" y="74" width="12" height="12" fill="#222" />
                  <rect x="40" y="5" width="5" height="5" fill="#222" />
                  <rect x="50" y="5" width="5" height="5" fill="#222" />
                  <rect x="40" y="15" width="5" height="5" fill="#222" />
                  <rect x="50" y="15" width="5" height="5" fill="#222" />
                  <rect x="45" y="10" width="5" height="5" fill="#222" />
                  <rect x="40" y="40" width="5" height="5" fill="#222" />
                  <rect x="50" y="40" width="5" height="5" fill="#222" />
                  <rect x="45" y="45" width="5" height="5" fill="#222" />
                  <rect x="55" y="45" width="5" height="5" fill="#222" />
                  <rect x="40" y="50" width="5" height="5" fill="#222" />
                  <rect x="65" y="45" width="10" height="5" fill="#222" />
                  <rect x="80" y="45" width="10" height="5" fill="#222" />
                  <rect x="70" y="50" width="5" height="5" fill="#222" />
                  <rect x="85" y="55" width="5" height="5" fill="#222" />
                  <rect x="65" y="60" width="5" height="5" fill="#222" />
                  <rect x="75" y="60" width="5" height="5" fill="#222" />
                  <rect x="85" y="65" width="5" height="5" fill="#222" />
                  <rect x="65" y="70" width="10" height="5" fill="#222" />
                  <rect x="80" y="75" width="10" height="5" fill="#222" />
                  <rect x="70" y="80" width="5" height="5" fill="#222" />
                  <rect x="85" y="85" width="10" height="10" fill="#222" />
                  <rect x="5" y="45" width="5" height="5" fill="#222" />
                  <rect x="15" y="45" width="5" height="5" fill="#222" />
                  <rect x="25" y="45" width="5" height="5" fill="#222" />
                  <rect x="10" y="50" width="5" height="5" fill="#222" />
                  <rect x="20" y="50" width="5" height="5" fill="#222" />
                </svg>
              </div>
              <p className="text-[7px] font-bold text-[#003478]">
                www.lexustec.in
              </p>
            </div>
          </div>
        </aside>

        {/* ─── Right: Table Area ─── */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* TURNING INSERTS section tab */}
          <div className="bg-[#003478] px-4 py-2">
            <p className="text-white text-[10px] font-black uppercase tracking-[0.15em]">
              <i className="ri-settings-3-fill mr-1.5 text-[#D4A843]" />
              Turning Inserts
            </p>
          </div>

          {/* Data table */}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[8px] md:text-[9px] min-w-[700px]">
              {/* Table header – two rows with colspan */}
              <thead>
                <tr className="bg-[#003478] text-white">
                  <th rowSpan={2} className="px-1.5 py-1.5 border border-[#1A4A8A] text-center font-bold uppercase text-[7px] tracking-wide w-[55px]">
                    Insert<br/>Shape
                  </th>
                  <th rowSpan={2} className="px-1.5 py-1.5 border border-[#1A4A8A] text-center font-bold uppercase text-[7px] tracking-wide">
                    Designation
                  </th>
                  <th rowSpan={2} className="px-1.5 py-1.5 border border-[#1A4A8A] text-center font-bold uppercase text-[7px] tracking-wide w-[55px]">
                    Grade<br/>Coating
                  </th>
                  <th colSpan={5} className="px-1.5 py-1 border border-[#1A4A8A] text-center font-bold uppercase text-[7px] tracking-wide">
                    Dimensions (mm)
                  </th>
                  <th colSpan={6} className="px-1.5 py-1 border border-[#1A4A8A] text-center font-bold uppercase text-[7px] tracking-wide">
                    Application
                  </th>
                  <th rowSpan={2} className="px-1.5 py-1.5 border border-[#1A4A8A] text-center font-bold uppercase text-[7px] tracking-wide w-[65px]">
                    Price /<br/>PC (INR)
                  </th>
                </tr>
                <tr className="bg-[#003478] text-white">
                  {["L", "IC", "S", "d", "RE"].map((h) => (
                    <th key={h} className="px-1 py-1 border border-[#1A4A8A] text-center font-bold text-[7px]">
                      {h}
                    </th>
                  ))}
                  {materialKeys.map((h) => (
                    <th key={h} className="px-0.5 py-1 border border-[#1A4A8A] text-center font-bold text-[7px] w-[18px]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>

              {/* Table body */}
              <tbody>
                {turningInserts.map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-zinc-50/80"}>
                    {/* Insert shape image */}
                    <td className="px-1 py-1.5 border border-zinc-200 text-center align-middle">
                      <div className="w-10 h-10 mx-auto relative">
                        <Image
                          src={row.image}
                          alt={row.designation}
                          fill
                          className="object-contain"
                          sizes="40px"
                        />
                      </div>
                    </td>

                    {/* Designation */}
                    <td className="px-2 py-1.5 border border-zinc-200 font-bold text-zinc-800 whitespace-nowrap">
                      {row.designation}
                    </td>

                    {/* Grade / Coating */}
                    <td className="px-1.5 py-1.5 border border-zinc-200 text-center font-semibold text-zinc-700 leading-tight">
                      {row.grade}<br/>
                      <span className="text-zinc-500 text-[7px]">{row.coating}</span>
                    </td>

                    {/* Dimensions */}
                    {(["L", "IC", "S", "d", "RE"] as const).map((dim) => (
                      <td key={dim} className="px-1 py-1.5 border border-zinc-200 text-center font-medium text-zinc-700 tabular-nums">
                        {row.dims[dim]}
                      </td>
                    ))}

                    {/* Application dots */}
                    {materialKeys.map((mat) => {
                      const isActive = row.apps[mat as keyof typeof row.apps];
                      return (
                        <td key={mat} className="px-0.5 py-1.5 border border-zinc-200 text-center align-middle">
                          <span
                            className={`inline-block w-3 h-3 rounded-full ${
                              isActive ? materialMeta[mat].color : materialMeta[mat].fadedColor
                            }`}
                          />
                        </td>
                      );
                    })}

                    {/* Price */}
                    <td className="px-2 py-1.5 border border-zinc-200 text-right font-black text-zinc-900 whitespace-nowrap">
                      ₹ {row.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ═══════════════════════ BOTTOM BANNER ═══════════════════════ */}
      <div className="bg-[#003478] px-4 py-2 text-center">
        <p className="text-white text-[9px] md:text-[10px] font-black uppercase tracking-[0.15em]">
          Complete Range of 320+ Inserts
          <span className="mx-2 text-[#D4A843]">|</span>
          Multiple Grades
          <span className="mx-2 text-[#D4A843]">|</span>
          Wide Applications
        </p>
      </div>

      {/* ═══════════════════════ INFO GRID ═══════════════════════ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-zinc-200">
        {/* Grade Guide */}
        <div className="px-4 py-3 border-r border-zinc-100">
          <p className="text-[8px] font-black uppercase text-[#003478] tracking-wider mb-2 border-b border-[#003478]/20 pb-1">
            Grade Guide
          </p>
          <div className="space-y-2">
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="inline-flex px-1.5 py-0.5 bg-[#003478] text-white text-[7px] font-black rounded-sm">
                  LT 1125 (PVD)
                </span>
              </div>
              <p className="text-[7px] text-zinc-600 leading-snug">
                Universal grade for Steel, Stainless Steel &amp; Cast Iron.
                Good wear resistance with excellent surface finish.
              </p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="inline-flex px-1.5 py-0.5 bg-[#003478] text-white text-[7px] font-black rounded-sm">
                  LT 1215 (CVD)
                </span>
              </div>
              <p className="text-[7px] text-zinc-600 leading-snug">
                Tough substrate with CVD coating for Cast Iron
                and interrupted machining.
              </p>
            </div>
          </div>
        </div>

        {/* Application Guide */}
        <div className="px-4 py-3 border-r border-zinc-100">
          <p className="text-[8px] font-black uppercase text-[#003478] tracking-wider mb-2 border-b border-[#003478]/20 pb-1">
            Application Guide
          </p>
          <div className="grid grid-cols-2 gap-x-3 gap-y-1">
            {materialKeys.map((key) => (
              <div key={key} className="flex items-center gap-1.5">
                <span
                  className={`inline-flex items-center justify-center w-3.5 h-3.5 rounded-full ${materialMeta[key].color} text-white text-[6px] font-black`}
                >
                  {key}
                </span>
                <span className="text-[7px] font-semibold text-zinc-600">
                  {materialMeta[key].label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="px-4 py-3 border-r border-zinc-100">
          <p className="text-[8px] font-black uppercase text-[#003478] tracking-wider mb-2 border-b border-[#003478]/20 pb-1">
            Features
          </p>
          <ul className="space-y-1">
            {[
              "High wear resistance",
              "Excellent dimensional accuracy",
              "Superior surface finish",
              "Consistent performance in all conditions",
            ].map((feat, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <i className="ri-check-double-fill text-green-600 text-[9px] mt-0.5 shrink-0" />
                <span className="text-[7px] font-medium text-zinc-600 leading-snug">
                  {feat}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Customer Care */}
        <div className="px-4 py-3">
          <p className="text-[8px] font-black uppercase text-[#003478] tracking-wider mb-2 border-b border-[#003478]/20 pb-1">
            Customer Care
          </p>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-full bg-[#003478] flex items-center justify-center">
              <i className="ri-phone-fill text-white text-xs" />
            </div>
            <p className="text-[13px] font-black text-[#003478] tracking-wide">
              +91 98765 43210
            </p>
          </div>
          <p className="text-[7px] text-zinc-500 leading-snug">
            For bulk orders &amp; special grades,<br />
            contact your nearest<br />
            LEXUSTEC dealer.
          </p>
        </div>
      </div>

      {/* ═══════════════════════ FOOTER BAR ═══════════════════════ */}
      <footer className="bg-zinc-100 border-t border-zinc-200">
        {/* Certification badges */}
        <div className="flex items-center justify-between px-4 py-2.5 flex-wrap gap-3">
          {/* Made in India */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white border border-zinc-200 flex items-center justify-center overflow-hidden">
              <span className="text-[7px] font-black text-[#003478] leading-none text-center">
                🇮🇳
              </span>
            </div>
            <div>
              <p className="text-[8px] font-black text-zinc-800 uppercase tracking-wider">
                Made in
              </p>
              <p className="text-[10px] font-black text-[#003478] uppercase tracking-wider -mt-0.5">
                India
              </p>
            </div>
          </div>

          {/* ISO Certification */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white border border-zinc-200 flex items-center justify-center">
              <i className="ri-medal-fill text-[#D4A843] text-sm" />
            </div>
            <div>
              <p className="text-[8px] font-black text-zinc-800 uppercase tracking-wider">
                ISO 9001:2015
              </p>
              <p className="text-[7px] font-semibold text-zinc-500 uppercase tracking-wide -mt-0.5">
                Certified Company
              </p>
            </div>
          </div>

          {/* Strict Quality Control */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white border border-zinc-200 flex items-center justify-center">
              <i className="ri-shield-check-fill text-green-600 text-sm" />
            </div>
            <div>
              <p className="text-[8px] font-black text-zinc-800 uppercase tracking-wider">
                Strict Quality
              </p>
              <p className="text-[7px] font-semibold text-zinc-500 uppercase tracking-wide -mt-0.5">
                Control
              </p>
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-[6px] text-zinc-400 font-medium max-w-[220px] leading-snug">
            All prices are per piece in INR. | GST Extra as applicable.
            Prices are subject to change without prior notice.
          </p>
        </div>
      </footer>
    </div>
  );
}
