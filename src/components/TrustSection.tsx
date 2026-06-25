"use client";

import React from "react";

export default function TrustSection() {
  const row1 = [
    {
      id: "nestle",
      content: (
        <div className="flex items-center gap-2 text-[#2b373e] dark:text-zinc-200">
          <span className="font-sans font-black tracking-normal text-sm">Nestlé</span>
        </div>
      ),
    },
    {
      id: "loreal",
      content: (
        <span className="font-serif tracking-[0.25em] text-[#2b373e] dark:text-zinc-200 text-[10px] font-bold pl-[0.25em]">
          L&apos;ORÉAL
        </span>
      ),
    },
    {
      id: "medtronic",
      content: (
        <div className="flex items-center gap-2 text-[#2b373e] dark:text-zinc-200">
          <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="12" cy="7" r="3" />
            <path d="M6 21v-1.5a3.5 3.5 0 013.5-3.5h5a3.5 3.5 0 013.5 3.5v1.5" />
          </svg>
          <span className="font-sans font-black tracking-tight text-xs">Medtronic</span>
        </div>
      ),
    },
    {
      id: "mercedes-1",
      content: (
        <div className="flex items-center gap-2 text-[#2b373e] dark:text-zinc-200">
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3v9M12 12l-7.79 4.5M12 12l7.79 4.5" />
          </svg>
          <span className="font-sans font-semibold tracking-tight text-[10px]">Mercedes-Benz</span>
        </div>
      ),
    },
  ];

  const row2 = [
    {
      id: "capgemini",
      content: (
        <div className="flex items-center gap-2 text-[#2b373e] dark:text-zinc-200">
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.8 14.5c-.8 0-1.4-.6-1.4-1.4s.6-1.4 1.4-1.4 1.4.6 1.4 1.4-.6 1.4-1.4 1.4zm0-3.6c-.8 0-1.4-.6-1.4-1.4s.6-1.4 1.4-1.4 1.4.6 1.4 1.4-.6 1.4-1.4 1.4zm3.6 3.6c-.8 0-1.4-.6-1.4-1.4s.6-1.4 1.4-1.4 1.4.6 1.4 1.4-.6 1.4-1.4 1.4zm0-3.6c-.8 0-1.4-.6-1.4-1.4s.6-1.4 1.4-1.4 1.4.6 1.4 1.4-.6 1.4-1.4 1.4zm-1.8-3.6c-.8 0-1.4-.6-1.4-1.4s.6-1.4 1.4-1.4 1.4.6 1.4 1.4-.6 1.4-1.4 1.4z" />
          </svg>
          <span className="font-sans font-extrabold tracking-tight text-xs">Capgemini</span>
        </div>
      ),
    },
    {
      id: "accenture",
      content: (
        <div className="flex items-center text-[#2b373e] dark:text-zinc-200">
          <span className="font-sans font-black tracking-tighter text-sm">accenture</span>
          <span className="font-extrabold text-sm -translate-y-[2px] ml-0.5">&gt;</span>
        </div>
      ),
    },
    {
      id: "mercedes-2",
      content: (
        <div className="flex items-center gap-2 text-[#2b373e] dark:text-zinc-200">
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3v9M12 12l-7.79 4.5M12 12l7.79 4.5" />
          </svg>
          <span className="font-sans font-semibold tracking-tight text-[10px]">Mercedes-Benz</span>
        </div>
      ),
    },
    {
      id: "novonordisk",
      content: (
        <div className="flex items-center gap-1.5 text-[#2b373e] dark:text-zinc-200">
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 12a7 7 0 11-7-7 7 7 0 017 7zm-7-9a9 9 0 109 9 9 9 0 00-9-9z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span className="font-sans font-black tracking-tighter text-xs">novo nordisk</span>
        </div>
      ),
    },
    {
      id: "trane",
      content: (
        <div className="flex flex-col items-start leading-none shrink-0 text-[#2b373e] dark:text-zinc-200">
          <span className="font-sans font-black tracking-[0.25em] text-[10px]">TRANE</span>
          <span className="font-sans font-extrabold tracking-[0.12em] text-[#2b373e]/60 dark:text-zinc-500 text-[6.5px] uppercase mt-0.5">TECHNOLOGIES</span>
        </div>
      ),
    },
  ];

  // Double lists for seamless looping in the marquee
  const row1Doubled = [...row1, ...row1, ...row1, ...row1];
  const row2Doubled = [...row2, ...row2, ...row2, ...row2];

  return (
    <section className="w-full py-16 md:py-20 bg-transparent overflow-hidden font-sans relative">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(-33.33%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee-loop {
          animation: marquee 30s linear infinite;
        }
        .animate-marquee-loop-reverse {
          animation: marquee-reverse 30s linear infinite;
        }
        .mask-gradient {
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
      `}</style>

      {/* Decorative subtle background overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center">
        
        {/* Title Section */}
        <div className="text-center mb-14 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            Trusted by 40+ Industry Leaders
          </h2>
          <div className="w-12 h-1 bg-primary/70 rounded-full mx-auto mt-4" />
        </div>

        {/* Horizontal Marquee Grid Container */}
        <div className="w-full relative py-6 overflow-hidden">
          
          <div className="flex flex-col gap-5 md:gap-7 w-full">
            
            {/* Row 1 - Left to Right scrolling */}
            <div className="flex w-full overflow-hidden select-none mask-gradient">
              <div className="flex gap-4 md:gap-6 animate-marquee-loop whitespace-nowrap min-w-full">
                {row1Doubled.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="inline-flex items-center justify-center bg-[#e2e5e8] dark:bg-zinc-800/75 rounded-2xl px-7 md:px-9 py-4 md:py-4.5 border-none shadow-[0_2px_8px_rgba(0,0,0,0.015)] hover:shadow-md hover:-translate-y-1 hover:bg-[#d8dbde] dark:hover:bg-zinc-700/80 transition-all duration-300 cursor-pointer shrink-0"
                  >
                    {item.content}
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2 - Right to Left scrolling */}
            <div className="flex w-full overflow-hidden select-none mask-gradient">
              <div className="flex gap-4 md:gap-6 animate-marquee-loop-reverse whitespace-nowrap min-w-full">
                {row2Doubled.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="inline-flex items-center justify-center bg-[#e2e5e8] dark:bg-zinc-800/75 rounded-2xl px-7 md:px-9 py-4 md:py-4.5 border-none shadow-[0_2px_8px_rgba(0,0,0,0.015)] hover:shadow-md hover:-translate-y-1 hover:bg-[#d8dbde] dark:hover:bg-zinc-700/80 transition-all duration-300 cursor-pointer shrink-0"
                  >
                    {item.content}
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
