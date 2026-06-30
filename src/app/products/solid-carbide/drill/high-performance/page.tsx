"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function HighPerformanceDrillPage() {
  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#1F2937] flex flex-col items-center justify-center pt-28 pb-24 px-6">
      <div className="w-full max-w-3xl text-center">
        {/* Breadcrumb */}
        <nav className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#505C68] uppercase tracking-[0.2em] mb-8">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <i className="ri-arrow-right-s-line text-[#C9D3DD]" />
          <Link href="/products/solid-carbide/drill" className="hover:text-primary transition-colors">Drill</Link>
          <i className="ri-arrow-right-s-line text-[#C9D3DD]" />
          <span className="text-primary font-bold">High Performance</span>
        </nav>

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200 text-primary text-[11px] font-black uppercase tracking-[0.22em] w-fit mb-7 shadow-sm mx-auto">
          <i className="ri-circle-fill text-[7px] text-primary animate-pulse" />
          HP Drill Series
        </div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-[#2B3138] mb-6 leading-tight">
          High Performance <span className="text-primary">Drill</span>
        </h1>
        <p className="text-sm md:text-base text-[#505C68] font-medium leading-relaxed max-w-xl mx-auto mb-10">
          Detailed product catalogue for Lexustec High Performance Drills — coming soon. Contact our team for specifications and availability.
        </p>

        <div className="relative w-full max-w-md h-64 mx-auto mb-10 rounded-3xl overflow-hidden border border-[#E5EAF0] shadow-lg bg-white flex items-center justify-center p-8">
          <Image src="/drill_card.jpeg" alt="High Performance Drill" fill unoptimized className="object-contain p-6 hover:scale-105 transition-transform duration-500" />
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/products/solid-carbide/drill" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-white font-black text-sm shadow-lg hover:-translate-y-0.5 transition-all duration-300">
            <i className="ri-arrow-left-line" /> Back to Drill Series
          </Link>
          <a href="mailto:sales@lexustec.com" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white border border-[#C9D3DD] text-[#2B3138] font-bold text-sm hover:border-primary hover:text-primary hover:-translate-y-0.5 shadow-sm hover:shadow-md transition-all duration-300">
            <i className="ri-mail-send-line" /> Request a Quote
          </a>
        </div>
      </div>
    </div>
  );
}
