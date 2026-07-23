"use client";

import React from "react";

export default function TrustSection() {
  const stats = [
    {
      icon: "ri-group-line",
      value: "40+",
      label: "Industry Leaders\nTrust Us"
    },
    {
      icon: "ri-box-3-line",
      value: "1200+",
      label: "Premium\nProducts"
    },
    {
      icon: "ri-map-pin-line",
      value: "18+",
      label: "States\nServed"
    },
    {
      icon: "ri-medal-line",
      value: "98%",
      label: "Customer\nSatisfaction"
    }
  ];

  const logos = [
    { id: "tata", content: <span className="font-sans font-black text-xl sm:text-[22px] tracking-tighter text-zinc-800 dark:text-zinc-200">TATA</span> },
    { id: "lnt", content: <div className="w-9 sm:w-10 h-9 sm:h-10 border-[2.5px] border-zinc-800 dark:border-zinc-200 rounded-full flex items-center justify-center font-serif font-bold text-sm sm:text-[15px] text-zinc-800 dark:text-zinc-200">L&T</div> },
    { id: "maruti", content: <span className="font-sans font-black text-base sm:text-lg tracking-tight text-zinc-800 dark:text-zinc-200">MARUTI SUZUKI</span> },
    { id: "bosch", content: <div className="flex items-center gap-1 font-sans font-black text-lg sm:text-xl tracking-tighter text-zinc-800 dark:text-zinc-200"><i className="ri-steering-2-line text-xl sm:text-2xl"></i>BOSCH</div> },
    { id: "mahindra", content: <span className="font-sans font-bold text-lg sm:text-xl tracking-tight text-zinc-800 dark:text-zinc-200">Mahindra</span> },
    { id: "hero", content: <span className="font-sans font-black italic text-xl sm:text-2xl tracking-tighter text-zinc-800 dark:text-zinc-200">Hero</span> },
    { id: "ashok", content: <span className="font-sans font-bold text-xs sm:text-[15px] tracking-tight text-zinc-800 dark:text-zinc-200">ASHOK LEYLAND</span> },
    { id: "bhel", content: <span className="font-sans font-black italic text-lg sm:text-xl tracking-tighter text-zinc-800 dark:text-zinc-200">BHEL</span> }
  ];

  return (
    <section className="w-full bg-white dark:bg-zinc-950 font-sans relative pb-12 sm:pb-16 z-20">
      
      {/* Subtle background pattern matching screenshot */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#0D66D0 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Clean Light Stats Section (2x2 Grid on Mobile, 4-Col Flex on Desktop) */}
      <div className="w-full relative py-6 sm:py-10 md:py-14 mb-10 sm:mb-14 bg-slate-50 dark:bg-zinc-900/80 border-y border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 relative z-10">
          
          {/* Mobile 2x2 Grid, Desktop Flex Row */}
          <div className="grid grid-cols-2 md:flex md:flex-row items-center justify-between gap-3 sm:gap-6 md:gap-0 divide-y-0 md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="flex flex-1 items-center justify-start md:justify-center gap-3 sm:gap-4 w-full md:w-auto p-3 sm:p-4 md:py-0 bg-white dark:bg-zinc-900 md:bg-transparent rounded-2xl md:rounded-none border border-zinc-200/80 dark:border-zinc-800 md:border-none shadow-xs md:shadow-none"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-[58px] md:h-[58px] rounded-xl sm:rounded-full bg-[#0B65C6]/10 dark:bg-[#0B65C6]/20 text-[#0B65C6] dark:text-blue-400 border border-[#0B65C6]/20 flex items-center justify-center shrink-0 shadow-xs">
                  <i className={`${stat.icon} text-lg sm:text-2xl md:text-[26px] font-medium`}></i>
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-xl sm:text-2xl md:text-[32px] font-black text-zinc-900 dark:text-white tracking-tight leading-none mb-0.5 sm:mb-1">
                    {stat.value}
                  </span>
                  <span className="text-[10px] sm:text-[12px] md:text-[13px] font-bold text-zinc-500 dark:text-zinc-400 leading-[1.25] whitespace-pre-line">
                    {stat.label}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Logos Section Title */}
        <div className="text-center mb-6 sm:mb-10">
          <h3 className="text-[11px] sm:text-[12px] font-black text-[#0B65C6] dark:text-blue-400 uppercase tracking-[0.2em] sm:tracking-[0.25em]">
            Trusted By Industry Leaders
          </h3>
        </div>

        {/* Logos Grid */}
        <div className="w-full flex flex-wrap justify-center items-center gap-x-6 sm:gap-x-10 gap-y-6 sm:gap-y-10 md:gap-x-16 opacity-75 hover:opacity-100 transition-opacity duration-500">
          {logos.map((logo, idx) => (
            <div key={idx} className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 transform hover:scale-105 cursor-pointer">
              {logo.content}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
