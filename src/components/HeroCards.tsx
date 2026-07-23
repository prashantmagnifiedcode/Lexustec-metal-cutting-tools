"use client";

import React from "react";

interface CardOption {
  title: string;
  subtitle: string;
  href: string;
  icon: React.ReactNode;
  iconColor: string;
  bgHover: string;
}

const cardOptions: CardOption[] = [
  {
    title: "View List Price",
    subtitle: "June 2026 Update",
    href: "#list-price",
    iconColor: "text-amber-500",
    bgHover: "hover:bg-amber-500/[0.04] dark:hover:bg-amber-500/[0.06]",
    icon: (
      <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      </svg>
    ),
  },
  {
    title: "Download Catalogue",
    subtitle: "PDF v4.2 // 14.8MB",
    href: "#catalogue",
    iconColor: "text-emerald-500",
    bgHover: "hover:bg-emerald-500/[0.04] dark:hover:bg-emerald-500/[0.06]",
    icon: (
      <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
  },
  {
    title: "Available on State",
    subtitle: "Branch Registry",
    href: "#availability",
    iconColor: "text-[#0B65C6]",
    bgHover: "hover:bg-blue-500/[0.04] dark:hover:bg-blue-500/[0.06]",
    icon: (
      <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      </svg>
    ),
  },
];

interface HeroCardsProps {
  onCardClick?: (section: "price" | "catalogue" | "availability") => void;
  activeSection?: "price" | "catalogue" | "availability" | null;
}

export default function HeroCards({
  onCardClick,
  activeSection = null,
}: HeroCardsProps) {
  return (
    <div className="relative z-30 w-full bg-slate-50 dark:bg-zinc-950 py-3 sm:py-4 px-3 sm:px-6 lg:px-8 border-b border-zinc-200 dark:border-zinc-800 font-sans">
      <div className="mx-auto max-w-6xl">
        <div className="bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md text-zinc-900 dark:text-white rounded-2xl md:rounded-full border border-zinc-200/90 dark:border-zinc-800 shadow-sm overflow-hidden">
          
          {/* 3-Column Grid on Mobile, Flex on Desktop */}
          <div className="grid grid-cols-3 md:flex md:flex-row items-stretch justify-between w-full h-auto md:h-14 divide-x divide-zinc-200/80 dark:divide-zinc-800">
            {cardOptions.map((option, idx) => {
              const sectionType = option.href === "#list-price"
                ? "price"
                : option.href === "#catalogue"
                ? "catalogue"
                : "availability";

              const isActive = activeSection === sectionType;

              return (
                <button
                  key={idx}
                  suppressHydrationWarning
                  type="button"
                  onClick={() => onCardClick?.(sectionType)}
                  className={`group flex-1 flex flex-col md:flex-row items-center justify-center px-2 sm:px-4 py-2.5 md:py-0 transition-all duration-200 cursor-pointer relative overflow-hidden text-center md:text-left ${
                    isActive 
                      ? "bg-blue-50/90 dark:bg-blue-950/50 shadow-inner" 
                      : "hover:bg-slate-50 dark:hover:bg-zinc-800/60"
                  }`}
                  aria-expanded={isActive}
                  aria-controls={option.href.substring(1)}
                >
                  <div className="relative z-10 flex flex-col md:flex-row items-center gap-1.5 md:gap-3">
                    
                    {/* Icon Circle */}
                    <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-amber-500/10 dark:bg-amber-500/20 text-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shrink-0">
                      <div>
                        {option.icon}
                      </div>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="flex flex-col md:flex-row md:items-baseline gap-0.5 md:gap-2 leading-tight">
                      <span className="text-[11px] sm:text-[13px] font-black tracking-tight text-zinc-900 dark:text-white group-hover:text-[#0B65C6] transition-colors duration-200">
                        {option.title}
                      </span>
                      <span className="hidden lg:inline text-[11px] font-bold text-zinc-400 dark:text-zinc-500 tracking-wider uppercase group-hover:text-[#0B65C6]/70 transition-colors">
                        {option.subtitle}
                      </span>
                    </div>

                  </div>
                  
                  {/* Active Bottom Indicator */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0B65C6]" />
                  )}
                </button>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
}
