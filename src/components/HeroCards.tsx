import React from "react";
import Link from "next/link";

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
      <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
      <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
  },
  {
    title: "Available on State",
    subtitle: "Branch Registry",
    href: "#availability",
    iconColor: "text-primary",
    bgHover: "hover:bg-primary/[0.04] dark:hover:bg-primary/[0.06]",
    icon: (
      <svg className="w-4.5 h-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      </svg>
    ),
  },
];

export default function HeroCards() {
  return (
    <div className="relative z-35 -mt-7 md:-mt-9 mx-auto w-[calc(100%-2rem)] max-w-4xl px-4">
      {/* Unified Multi-Action Dock (No border, clean shadow-lg backdrop) */}
      <div className="bg-white/95 dark:bg-zinc-900/90 backdrop-blur-xl rounded-2xl shadow-[0_15px_50px_-15px_rgba(0,0,0,0.08)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] p-2 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-1">
        
        {cardOptions.map((option, idx) => (
          <React.Fragment key={idx}>
            {/* Interactive Link segment */}
            <Link
              href={option.href}
              className={`group flex-1 flex items-center justify-between py-3 px-4 rounded-xl transition-all duration-300 ${option.bgHover} cursor-pointer`}
            >
              <div className="flex items-center gap-3">
                {/* Clean, low-profile icon background */}
                <div className={`w-9 h-9 rounded-lg bg-zinc-100/60 dark:bg-zinc-800/40 ${option.iconColor} flex items-center justify-center transition-all duration-300 group-hover:scale-105`}>
                  {option.icon}
                </div>

                <div className="flex flex-col">
                  <span className="text-xs font-black text-zinc-800 dark:text-zinc-100 tracking-tight transition-colors duration-200 group-hover:text-primary">
                    {option.title}
                  </span>
                  <span className="text-[9px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest mt-0.5">
                    {option.subtitle}
                  </span>
                </div>
              </div>

              {/* Minimal right caret, slides slightly on hover */}
              <div className="text-zinc-350 dark:text-zinc-650 group-hover:text-primary transition-colors duration-200 pl-2">
                <svg className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>

            {/* Subtle dividing line in horizontal layout */}
            {idx < cardOptions.length - 1 && (
              <div className="hidden md:block w-[1px] h-7 bg-zinc-100 dark:bg-zinc-800/80 shrink-0 self-center" />
            )}
          </React.Fragment>
        ))}

      </div>
    </div>
  );
}
