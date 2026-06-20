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
    <div className="relative z-30 -mt-5 md:-mt-6 mx-auto w-[calc(100%-2rem)] max-w-5xl px-2">
      <div className="w-full rounded-2xl overflow-hidden shadow-[0_15px_40px_-10px_rgba(0,0,0,0.5)]">
        {/* Top accent gradient bar */}
        <div className="h-[2.5px] w-full bg-gradient-to-r from-primary via-primary/60 to-blue-500/50" />
        
        {/* Premium Dark Glass Background */}
        <div className="bg-zinc-950/90 backdrop-blur-2xl border-x border-b border-white/10 rounded-b-2xl p-1.5 select-none">
          <div className="flex flex-col md:grid md:grid-cols-3 gap-1 w-full">
            {cardOptions.map((option, idx) => (
              <Link
                key={idx}
                href={option.href}
                className="group flex items-center justify-between px-4 py-2.5 rounded-xl transition-all duration-300 relative cursor-pointer hover:bg-white/5"
              >
                <div className="flex items-center gap-3.5">
                  {/* Slimmer icon background */}
                  <div className={`w-9 h-9 rounded-lg bg-white/5 border border-white/5 ${option.iconColor} flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:bg-primary/20 group-hover:text-primary group-hover:border-primary/30 shadow-inner`}>
                    {option.icon}
                  </div>

                  <div className="flex flex-col min-w-0 pr-2">
                    <span className="text-[13px] font-black text-white tracking-tight transition-colors duration-200 group-hover:text-primary leading-tight">
                      {option.title}
                    </span>
                    <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest mt-0.5 whitespace-nowrap">
                      {option.subtitle}
                    </span>
                  </div>
                </div>

                <div className="text-zinc-600 group-hover:text-primary transition-colors duration-200">
                  <svg className="w-4 h-4 transform group-hover:translate-x-1.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
