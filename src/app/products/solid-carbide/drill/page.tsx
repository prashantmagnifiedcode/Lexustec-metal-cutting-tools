"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

const drillTypes = [
  {
    id: "high-performance",
    number: "01",
    name: "HIGH PERFORMANCE DRILL",
    shortName: "HIGH PERFORMANCE DRILL",
    tagline: "Maximum Penetration. Unrivalled Life.",
    description:
      "Built for demanding industrial environments. HP Drills deliver 3× faster cutting speeds, superior hole finish, and extended tool life through TiAlN multi-layer coating and optimised flute geometry.",
    image: `${IMAGE_BASE_URL}/Lexustec_carbide_drills.png`,
    href: "/products/solid-carbide/drill/high-performance",
    accentHex: "#0068E6",
    accentLight: "#EFF6FF",
    accentBorder: "#BFDBFE",
    specs: [
      { icon: "ri-expand-width-line", label: "Max Diameter", value: "Ø32 mm" },
      { icon: "ri-compass-3-line", label: "Point Angle", value: "130° – 140°" },
      { icon: "ri-shield-star-line", label: "Coating", value: "TiAlN Multi-Layer" },
      { icon: "ri-hammer-line", label: "Application", value: "Steel / CI / SS" },
    ],
    features: [
      "3× higher cutting speed vs standard",
      "Self-centering split-point geometry",
      "Outstanding hole straightness & finish",
      "Extended tool life & re-grinding capacity",
    ],
  },
  {
    id: "jobber",
    number: "02",
    name: "JOBBER DRILL",
    shortName: "Jobber",
    tagline: "Versatile. Precise. Economical.",
    description:
      "The industry benchmark for everyday precision drilling. Lexustec Jobber Drills handle a wide spectrum of materials with consistent accuracy, reliable chip evacuation, and class-leading repeatability.",
    image: `${IMAGE_BASE_URL}/Lexustec_carbide_drills.png`,
    href: "/products/solid-carbide/drill/jobber",
    accentHex: "#0047B8",
    accentLight: "#EFF6FF",
    accentBorder: "#BFDBFE",
    specs: [
      { icon: "ri-expand-width-line", label: "Max Diameter", value: "Ø20 mm" },
      { icon: "ri-compass-3-line", label: "Point Angle", value: "118° – 135°" },
      { icon: "ri-shield-check-line", label: "Coating", value: "TiN Coated" },
      { icon: "ri-apps-line", label: "Application", value: "Universal" },
    ],
    features: [
      "Universal material compatibility",
      "Consistent tight-tolerance holes",
      "Economical for high-volume operations",
      "Available in full metric/inch range",
    ],
  },
];

const drillInserts = [
  { name: "SPGT Insert", image: `${IMAGE_BASE_URL}/drill_spgt.webp`, href: "/products/inserts/upgrade?category=drilling" },
  { name: "SPMG Insert", image: `${IMAGE_BASE_URL}/drill_spmg.webp`, href: "/products/inserts/upgrade?category=drilling" },
  { name: "WCMX Insert", image: `${IMAGE_BASE_URL}/drill_wcmx.webp`, href: "/products/inserts/upgrade?category=drilling" },
];

export default function SolidCarbideDrillPage() {
  const [activeTab, setActiveTab] = useState<string>("high-performance");
  const activeType = drillTypes.find((d) => d.id === activeTab)!;

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#1F2937]">

      {/* ══════════════════════════════════════════
          HERO — Blue Background with Image Watermark
      ══════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden bg-[#F7F9FC] flex items-center min-h-[450px] lg:min-h-[520px]">
        
        {/* ── Right side Rich Blue Dynamic Shape ── */}
        <div 
          className="absolute top-0 right-0 w-[90%] md:w-[62%] h-full pointer-events-none z-0 shadow-[-20px_0_40px_rgba(0,0,0,0.05)]"
          style={{
            background: "linear-gradient(135deg, #0068E6 0%, #003680 100%)",
            clipPath: "polygon(18% 0%, 100% 0%, 100% 100%, 0% 100%)",
          }}
        >
          {/* Soft inner glow */}
          <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_top_right,#4D9AFF,transparent_60%)]" />
        </div>

        {/* ── Giant Background Product Image ── */}
        <div className="absolute inset-y-0 right-0 w-[120%] md:w-[70%] h-full pointer-events-none z-0 flex items-center justify-center">
          <div className="relative w-full h-[150%] opacity-[0.25] md:opacity-[0.35] translate-x-[15%] md:translate-x-[20%] mix-blend-luminosity">
            <Image
              src={`${IMAGE_BASE_URL}/Lexustec_carbide_drills.png`}
              alt="Drills Background"
              fill
              unoptimized
              className="object-contain object-center scale-[1.2] md:scale-[1.3] -rotate-[12deg]"
              priority
            />
          </div>
        </div>

        {/* Gradient overlay to ensure text readability on the left */}
        {/* <div className="absolute inset-0 bg-gradient-to-r from-[#F7F9FC] via-[#F7F9FC]/90 to-transparent z-10 pointer-events-none" /> */}

        {/* ── Main Content ── */}
        <div className="relative z-20 max-w-[88rem] mx-auto px-6 md:px-14 flex flex-col justify-center w-full h-full py-20 md:py-24">
          
          <div className="max-w-3xl flex flex-col items-start z-20">
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <div className="w-10 h-[2px] bg-primary rounded-full shadow-[0_0_10px_rgba(0,104,230,0.5)]" />
              <span className="text-xs md:text-sm font-black uppercase tracking-[0.4em] text-primary">
                Solid Carbide
              </span>
            </div>
            
            <h1 className="text-[72px] md:text-[100px] lg:text-[140px] font-black tracking-tighter leading-[0.85] mb-6">
              <span className="text-[#2B3138]">S.C</span><br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-[#003680] drop-shadow-sm">
                Drills
              </span>
            </h1>
          </div>
          
        </div>
        
      </section>

      {/* ══════════════════════════════════════════
          DRILL TYPES — TABBED SHOWCASE
      ══════════════════════════════════════════ */}
      <section id="drill-types" className="py-10 px-6 md:px-14 max-w-[88rem] mx-auto">

        {/* ── Premium Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10 pb-6 border-b border-[#E5EAF0]">
          {/* Header Text */}
          <div className="flex items-center gap-5">
            {/* Elegant vertical accent */}
            <div className="w-2 h-10 md:h-12 rounded-full bg-gradient-to-b from-primary to-[#003680]" />
            
            <h2 className="text-4xl md:text-5xl tracking-tighter">
              <span className="font-black text-[#2B3138]">Drill</span>
              <span className="font-light text-[#828F9E] ml-2">Series</span>
            </h2>
          </div>
          
          {/* Header Tabs */}
          <div className="flex items-center gap-1.5 p-1.5 bg-[#F0F4F8]/80 backdrop-blur-sm rounded-[20px] border border-[#E5EAF0]">
            {drillTypes.map((d) => (
              <button
                key={d.id}
                onClick={() => setActiveTab(d.id)}
                className={`group relative flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-500 overflow-hidden ${
                  activeTab === d.id
                    ? "text-[#2B3138] bg-white border border-[#E5EAF0]/80"
                    : "text-[#828F9E] hover:text-[#505C68] hover:bg-[#E5EAF0]/50 border border-transparent"
                }`}
              >
                {/* Active Glowing Bottom Line */}
                {activeTab === d.id && (
                  <div 
                    className="absolute left-1/2 bottom-0 -translate-x-1/2 w-12 h-1 rounded-t-full" 
                    style={{ background: d.accentHex }} 
                  />
                )}
                
                {/* Animated Status Dot */}
                <span 
                  className={`w-2 h-2 rounded-full transition-all duration-500 ${
                    activeTab === d.id ? "scale-100 opacity-100" : "scale-0 opacity-0 group-hover:scale-75 group-hover:opacity-40"
                  }`}
                  style={{ background: activeTab === d.id ? d.accentHex : "#828F9E" }}
                />
                
                <span className="relative z-10 mt-px">{d.shortName}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Type — Split Panel */}
        <div
          key={activeTab}
          className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-[#E5EAF0] animate-fade-in bg-white"
        >
          {/* Image Side */}
          <div
            className="relative min-h-[300px] lg:min-h-[420px] flex items-center justify-center overflow-hidden"
            style={{ background: activeType.accentLight }}
          >
            {/* Ghost number */}
            <span
              className="absolute bottom-2 right-4 text-[120px] font-black leading-none select-none pointer-events-none"
              style={{ color: `${activeType.accentHex}07` }}
            >
              {activeType.number}
            </span>
            {/* Product Image */}
            <div className="relative w-[280px] md:w-[380px] lg:w-[440px] h-[280px] md:h-[380px] lg:h-[440px] z-10">
              <Image
                src={activeType.image}
                alt={activeType.name}
                fill
                unoptimized
                className="object-contain drop-shadow-xl scale-110 transition-transform duration-700 hover:scale-125"
              />
            </div>
          </div>

          {/* Content Side */}
          <div className="flex flex-col p-7 md:p-9">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-2" style={{ color: activeType.accentHex }}>
              {activeType.tagline}
            </p>
            <h3 className="text-2xl md:text-3xl font-black text-[#2B3138] tracking-tight leading-tight mb-3">
              {activeType.name}
            </h3>
            <p className="text-sm text-[#505C68] font-medium leading-relaxed mb-6">
              {activeType.description}
            </p>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-2.5 mb-6">
              {activeType.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-xl border p-3"
                  style={{ background: activeType.accentLight, borderColor: activeType.accentBorder }}
                >
                  <i className={`${spec.icon} text-sm mb-1.5 block`} style={{ color: activeType.accentHex }} />
                  <p className="text-[9px] font-black uppercase tracking-widest text-[#505C68] mb-0.5">{spec.label}</p>
                  <p className="text-sm font-black text-[#2B3138]">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Features */}
            <div className="flex flex-col gap-2 mb-7">
              {activeType.features.map((feat, i) => (
                <div key={i} className="flex items-center gap-2.5">
                  <div
                    className="w-4 h-4 rounded flex items-center justify-center shrink-0"
                    style={{ background: activeType.accentHex }}
                  >
                    <i className="ri-check-line text-white text-[10px]" />
                  </div>
                  <span className="text-sm text-[#2B3138] font-semibold">{feat}</span>
                </div>
              ))}
            </div>

            {/* CTA Row */}
            <div className="flex flex-wrap gap-3 pt-5 border-t border-[#F0F4F8]">
              <Link
                href={activeType.href}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-black text-sm text-white transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: activeType.accentHex }}
              >
                <i className="ri-arrow-right-up-line" />
                Explore {activeType.shortName}
              </Link>
              <a
                href="mailto:sales@lexustec.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-[#2B3138] border border-[#C9D3DD] bg-white hover:border-primary hover:text-primary hover:-translate-y-0.5 transition-all duration-300"
              >
                <i className="ri-mail-line" />
                Get Quote
              </a>
            </div>
          </div>
        </div>

        {/* Quick-Select mini cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
          {drillTypes.map((d) => (
            <button
              key={d.id}
              onClick={() => setActiveTab(d.id)}
              className={`group flex items-center gap-4 p-4 rounded-xl border bg-white cursor-pointer transition-all duration-300 text-left ${
                activeTab === d.id ? "border-primary" : "border-[#E5EAF0] hover:border-primary/40"
              }`}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0 overflow-hidden relative"
                style={{ background: d.accentLight }}
              >
                <Image src={d.image} alt={d.name} fill unoptimized className="object-contain p-1.5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-black text-[#2B3138] truncate">{d.name}</p>
                <p className="text-[11px] text-[#505C68] font-medium">{d.tagline}</p>
              </div>
              <i
                className="ri-arrow-right-s-line text-lg shrink-0"
                style={{ color: activeTab === d.id ? d.accentHex : "#C9D3DD" }}
              />
            </button>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          DRILL INSERTS — Compact
      ══════════════════════════════════════════ */}
      <section className="py-8 px-6 md:px-14 bg-white border-t border-[#E5EAF0]">
        <div className="max-w-[88rem] mx-auto">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-[#E5EAF0]">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-6 md:h-8 rounded-full bg-gradient-to-b from-primary to-[#003680]" />
              <h2 className="text-2xl md:text-3xl tracking-tighter">
                <span className="font-black text-[#2B3138]">Drill</span>
                <span className="font-light text-[#828F9E] ml-1.5">Inserts</span>
              </h2>
            </div>
            <Link
              href="/products/inserts/upgrade?category=drilling"
              className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-xl border border-[#E5EAF0] bg-white text-[#2B3138] font-black text-xs uppercase tracking-widest hover:border-primary hover:text-primary transition-all duration-300"
            >
              View All <i className="ri-arrow-right-line transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Insert Cards — compact, name only, no shadow */}
          <div className="grid grid-cols-3 gap-3">
            {drillInserts.map((insert) => (
              <Link
                key={insert.name}
                href={insert.href}
                className="group flex flex-col rounded-xl border border-[#E5EAF0] bg-[#F7F9FC] overflow-hidden hover:border-primary/50 transition-all duration-300"
              >
                {/* Image area */}
                <div className="relative w-full h-36 bg-white flex items-center justify-center border-b border-[#E5EAF0] p-4">
                  <Image
                    src={insert.image}
                    alt={insert.name}
                    fill
                    unoptimized
                    className="object-contain p-4 transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                {/* Name only */}
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="text-xs font-black text-[#2B3138]">{insert.name}</span>
                  <i className="ri-arrow-right-up-line text-sm text-[#C9D3DD] group-hover:text-primary transition-colors duration-300" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          BOTTOM CTA BANNER
      ══════════════════════════════════════════ */}
      <section className="px-6 md:px-14 bg-[#F7F9FC] py-10">
        <div className="max-w-[88rem] mx-auto">
          <div className="relative rounded-2xl overflow-hidden border border-[#E5EAF0]">
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #003B7E 0%, #0068E6 55%, #0A79F7 100%)" }} />
            <Image
              src={`${IMAGE_BASE_URL}/lexustec_product_section.png`}
              alt="Blueprint Graphic"
              fill
              unoptimized
              className="object-cover opacity-[0.07] pointer-events-none mix-blend-luminosity"
              aria-hidden
            />
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.05]"
              style={{
                backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 px-8 md:px-12 py-10">
              <div className="flex-1 text-white">
                <h3 className="text-xl md:text-2xl font-black leading-tight mb-2">
                  Not Sure Which Drill Is Right?
                </h3>
                <p className="text-sm text-blue-100 font-medium leading-relaxed max-w-md">
                  Our engineers will recommend the perfect drill geometry, grade, and coating for your application.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href="mailto:sales@lexustec.com"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-primary font-black text-sm hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
                >
                  <i className="ri-mail-send-line" />
                  Email Experts
                </a>
                <Link
                  href="/catalogue"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-white/30 text-white font-bold text-sm hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
                >
                  <i className="ri-file-list-3-line" />
                  Catalogue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
