"use client";

import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { IndexableInsertsBanner, IndexableInsertsGrid } from "./IndexableInsertsSection";
import { SolidCarbideToolsBanner, SolidCarbideToolsGrid } from "./SolidCarbideToolsSection";
import { ToolHoldersBanner, ToolHoldersGrid } from "./ToolHoldersSection";
import { HSSTapsBanner, HSSTapsGrid } from "./HSSTapsSection";
import { insertsItems, solidCarbideItems, toolHolderItems, hssTapItems } from "./navData";

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/Lexustec_Metal_Cutting_Tools/Product%20Image";

const gridImages = [
  IMAGE_BASE_URL + "/Turning_inserts.png",
  IMAGE_BASE_URL + "/Grooving_parting_insert.png",
  IMAGE_BASE_URL + "/threading_insert_card.jpeg",
  IMAGE_BASE_URL + "/Lexustec_Drilling_Inserts.png",
  IMAGE_BASE_URL + "/PCBN_PCD_Inserts.png",
  IMAGE_BASE_URL + "/Lexustec_milling_Inserts.png",
  IMAGE_BASE_URL + "/carbide_insert_card.jpeg",
  IMAGE_BASE_URL + "/Lexustec_Endmill.png",
  IMAGE_BASE_URL + "/ball_nose_card.png",
  IMAGE_BASE_URL + "/Lexustec_Reamer.png",
  IMAGE_BASE_URL + "/Lexustec_Hole_Mill.png",
  IMAGE_BASE_URL + "/Lexustec_carbide_drills.png",
  IMAGE_BASE_URL + "/Adaptor.png",
  IMAGE_BASE_URL + "/Collets.png",
  IMAGE_BASE_URL + "/Lexustec_Roll_Taps.png",
  IMAGE_BASE_URL + "/Lexustec_Hand_Taps.png",
  IMAGE_BASE_URL + "/Lexustec_Machine_Taps.png",
  IMAGE_BASE_URL + "/Lexustec_Pipe_Taps.png",
];

// Map images back to items based on order
let globalImageIndex = 0;
const mapWithImages = (items: any[]) => {
  return items.map(item => ({
    ...item,
    image: gridImages[globalImageIndex++ % gridImages.length]
  }));
};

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
    <section className="w-full bg-gradient-to-b from-zinc-50 via-slate-50 to-zinc-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 relative border-t border-zinc-200 dark:border-zinc-800 font-sans pb-16 md:pb-24">
      
      {/* Subtle Background Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#0B65C6 1px, transparent 1px)', backgroundSize: '32px 32px' }}
      />

      {/* ── Full-Width Edge-to-Edge Executive Split Stage Banner (w-full) ── */}
      <div className="w-full relative overflow-hidden bg-gradient-to-r from-[#0B65C6] via-[#0070E0] to-[#0A58B0] border-y border-white/20 shadow-xl py-14 md:py-20 mb-0 text-white">
        {/* Background Industrial Overlay Image */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-35 mix-blend-overlay"
          style={{ backgroundImage: `url('${IMAGE_BASE_URL}/lexustec_product_section.png')` }}
        />
        
        {/* Knurled Texture Lines */}
        <div 
          className="absolute inset-0 opacity-[0.06] pointer-events-none" 
          style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 8px)' }}
        />

        {/* Studio Center Spotlight Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.22),transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
          
          {/* Left Column: Brand Logo & Title Stage */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left shrink-0">
            {/* Clean White LexusTec Brand Logo */}
            <div className="mb-4 inline-flex">
              <Logo size="md" forceDarkAsset={true} />
            </div>

            {/* Main Pure White Headline */}
            <h2 className="text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-none mb-3 drop-shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
              OUR PRODUCTS
            </h2>

            {/* Titanium Insert Gold Accent Bar */}
            <div className="h-[4px] w-28 bg-gradient-to-r from-amber-400 via-amber-300 to-transparent rounded-full mt-3 shadow-[0_0_12px_rgba(245,158,11,0.6)]" />
          </div>

          {/* Right Column: 3 Executive Capability Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-3xl">
            
            {/* Capability 1: Inserts */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex flex-col justify-between hover:bg-white/15 transition-all">
              <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center mb-3">
                <i className="ri-shape-2-line text-lg" />
              </div>
              <h4 className="text-xs font-black uppercase tracking-wider text-white mb-1">
                CNC Inserts
              </h4>
              <p className="text-[11px] font-medium text-blue-100 leading-snug">
                Precision turning, milling & threading carbide inserts.
              </p>
            </div>

            {/* Capability 2: Solid Carbide */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex flex-col justify-between hover:bg-white/15 transition-all">
              <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center mb-3">
                <i className="ri-compass-drafting-line text-lg" />
              </div>
              <h4 className="text-xs font-black uppercase tracking-wider text-white mb-1">
                Solid Carbide
              </h4>
              <p className="text-[11px] font-medium text-blue-100 leading-snug">
                High-feed micro-grain carbide endmills & drills.
              </p>
            </div>

            {/* Capability 3: Tool Holders & Taps */}
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex flex-col justify-between hover:bg-white/15 transition-all">
              <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 flex items-center justify-center mb-3">
                <i className="ri-instance-line text-lg" />
              </div>
              <h4 className="text-xs font-black uppercase tracking-wider text-white mb-1">
                Tooling Systems
              </h4>
              <p className="text-[11px] font-medium text-blue-100 leading-snug">
                Swiss CNC precision collets, holders & HSS taps.
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* ── Sequential Edge-to-Edge Showcase Stages & 3D Category Grids ── */}
      <div className="flex flex-col gap-10 md:gap-16">
        {categories.map((category) => (
          <div key={category.id} className="flex flex-col">
            {category.id === 'inserts' ? (
              <>
                <IndexableInsertsBanner />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <IndexableInsertsGrid />
                </div>
              </>
            ) : category.id === 'solid-carbide' ? (
              <>
                <SolidCarbideToolsBanner />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <SolidCarbideToolsGrid />
                </div>
              </>
            ) : category.id === 'tool-holder' ? (
              <>
                <ToolHoldersBanner />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <ToolHoldersGrid />
                </div>
              </>
            ) : category.id === 'hss-tap' ? (
              <>
                <HSSTapsBanner />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <HSSTapsGrid />
                </div>
              </>
            ) : null}
          </div>
        ))}
      </div>
    </section>
  );
}
