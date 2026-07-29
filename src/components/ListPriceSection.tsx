"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

interface ListPriceSectionProps {
  isOpen: boolean;
  onClose?: () => void;
}

export default function ListPriceSection({ isOpen, onClose }: ListPriceSectionProps) {
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => setHasAnimated(true), 50);
      return () => window.clearTimeout(timer);
    }
    setHasAnimated(false);
  }, [isOpen]);

  if (!isOpen && !hasAnimated) return null;

  return (
    <section
      id="list-price"
      aria-hidden={!isOpen}
      className={`relative z-20 mx-auto w-full max-w-5xl px-4 scroll-mt-28 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        isOpen
          ? "max-h-[800px] opacity-100 mt-6 mb-8 pointer-events-auto"
          : "max-h-0 opacity-0 mt-0 mb-0 pointer-events-none overflow-hidden"
      }`}
    >
      <div
        className={`flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          hasAnimated ? "translate-y-0 scale-100" : "translate-y-4 scale-[0.98]"
        }`}
      >
        {/* Button 1: Endmill */}
        <Link href="/products/solid-carbide/endmill" className="flex items-center gap-3 bg-[#0B65C6] rounded-2xl p-2.5 pr-6 shadow-lg shadow-blue-600/20 hover:scale-[1.02] transition-transform duration-300 w-full sm:w-auto">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
            <i className="ri-file-text-fill text-white text-lg"></i>
          </div>
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-white text-[13px] font-black tracking-wide">ENDMILL PRICE LIST</span>
              <span className="bg-[#FF8A00] text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded shadow-sm leading-none">62% OFF</span>
            </div>
            <span className="text-blue-100 text-[10px] font-bold mt-0.5">9-Column PDF Matrix</span>
          </div>
        </Link>

        {/* Button 2: Ball Nose */}
        <Link href="/products/solid-carbide/ball-nose" className="flex items-center gap-3 bg-[#0B65C6] rounded-2xl p-2.5 pr-6 shadow-lg shadow-blue-600/20 hover:scale-[1.02] transition-transform duration-300 w-full sm:w-auto">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
            <i className="ri-file-text-fill text-white text-lg"></i>
          </div>
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-white text-[13px] font-black tracking-wide">BALL NOSE PRICE LIST</span>
              <span className="bg-[#FF8A00] text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded shadow-sm leading-none">62% OFF</span>
            </div>
            <span className="text-blue-100 text-[10px] font-bold mt-0.5">9-Column PDF Matrix</span>
          </div>
        </Link>

        {/* Button 3: HSS Taps */}
        <Link href="/products/hss-tap/machine-tap" className="flex items-center gap-3 bg-[#0B65C6] rounded-2xl p-2.5 pr-6 shadow-lg shadow-blue-600/20 hover:scale-[1.02] transition-transform duration-300 w-full sm:w-auto">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
            <i className="ri-file-text-fill text-white text-lg"></i>
          </div>
          <div className="flex flex-col text-left">
            <div className="flex items-center gap-1.5">
              <span className="text-white text-[13px] font-black tracking-wide">HSS TAPS PRICE LIST</span>
              <span className="bg-[#FF8A00] text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded shadow-sm leading-none">62% OFF</span>
            </div>
            <span className="text-blue-100 text-[10px] font-bold mt-0.5">9-Column PDF Matrix</span>
          </div>
        </Link>

      </div>
    </section>
  );
}
