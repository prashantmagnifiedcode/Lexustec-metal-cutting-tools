"use client";

import React from "react";
import Link from "next/link";

export default function CustomToolBanner() {
  return (
    <section className="w-full py-4 md:py-6 bg-transparent font-sans">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        
        {/* Flat Minimal Container (No drop shadow, matches user request) */}
        <div className="relative w-full rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          {/* Subtle Primary Blue Left Accent Bar */}
          <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#0068E6]" />
          
          {/* Left Side: Icon & Copy Details */}
          <div className="flex items-start gap-4 flex-1">
            {/* Soft Primary Blue Icon Base */}
            <div className="w-12 h-12 rounded-xl bg-[#0068E6]/10 text-[#0068E6] dark:text-blue-400 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M11 4a2 2 0 114 0v1a2 2 0 002 2h3a2 2 0 012 2v3a2 2 0 01-2 2h-1a2 2 0 00-2 2v4a2 2 0 01-2 2h-3a2 2 0 01-2-2v-1a2 2 0 00-2-2H7a2 2 0 00-2 2v1a2 2 0 01-2 2H2a2 2 0 01-2-2v-3a2 2 0 012-2h1a2 2 0 002-2V7a2 2 0 012-2h3a2 2 0 002-2V4z" />
              </svg>
            </div>
            
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5">
                <span className="text-[9px] font-black uppercase tracking-[0.2em] text-[#0068E6] dark:text-blue-400">Custom Manufacturing</span>
              </div>
              
              <h3 className="text-base md:text-lg font-extrabold text-slate-900 dark:text-white leading-tight">
                Precision Customized Reamers & Hole Mills
              </h3>
              
              <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed max-w-2xl">
                LexusTec manufactures solid carbide custom tooling engineered precisely to your application. Define your diameters, flutes, tolerances, and coatings online for evaluation within 24 hours.
              </p>
            </div>
          </div>
          
          {/* Right Side: Action Button */}
          <div className="shrink-0 flex items-center">
            <Link 
              href="/products/solid-carbide/custom-tools"
              className="inline-flex items-center justify-center gap-2 bg-[#0068E6] hover:bg-[#0047B8] text-white font-bold text-[11px] tracking-wider uppercase px-5 py-3 rounded-xl transition-all cursor-pointer whitespace-nowrap active:scale-[0.98]"
            >
              Configure Specifications
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
