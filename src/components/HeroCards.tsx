import React from "react";
import Link from "next/link";

interface CardOption {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  hoverTextClass: string;
  hoverBorderClass: string;
  iconBgClass: string;
  iconTextClass: string;
  iconHoverBgClass: string;
}

const cardOptions: CardOption[] = [
  {
    title: "View List Price",
    description: "Access official industrial pricing lists for all tooling categories.",
    href: "#list-price",
    hoverTextClass: "group-hover:text-accent",
    hoverBorderClass: "hover:border-accent/40",
    iconBgClass: "bg-accent/10",
    iconTextClass: "text-accent",
    iconHoverBgClass: "group-hover:bg-accent",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
      </svg>
    ),
  },
  {
    title: "Download Catalogue",
    description: "Get comprehensive PDF tooling catalogues for detailed specifications.",
    href: "#catalogue",
    hoverTextClass: "group-hover:text-teal-400",
    hoverBorderClass: "hover:border-teal-500/40",
    iconBgClass: "bg-teal-500/10",
    iconTextClass: "text-teal-400",
    iconHoverBgClass: "group-hover:bg-teal-500",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
  },
  {
    title: "Available on State",
    description: "Find authorized dealers and real-time inventory levels by region.",
    href: "#availability",
    hoverTextClass: "group-hover:text-primary",
    hoverBorderClass: "hover:border-primary/40",
    iconBgClass: "bg-primary/10",
    iconTextClass: "text-primary",
    iconHoverBgClass: "group-hover:bg-primary",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function HeroCards() {
  return (
    <div className="relative z-30 -mt-6 md:-mt-8 mx-auto w-[calc(100%-2rem)] max-w-4xl px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cardOptions.map((option, idx) => (
          <Link
            key={idx}
            href={option.href}
            className={`group flex items-center justify-between bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl rounded-xl border border-zinc-200/80 dark:border-zinc-800/80 py-3.5 px-4.5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${option.hoverBorderClass}`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg ${option.iconBgClass} ${option.iconTextClass} flex items-center justify-center transition-all duration-300 group-hover:text-white ${option.iconHoverBgClass}`}>
                {option.icon}
              </div>
              <span className={`text-xs font-extrabold text-zinc-850 dark:text-zinc-100 ${option.hoverTextClass} transition-colors duration-300`}>
                {option.title}
              </span>
            </div>
            <div className={`text-zinc-400 dark:text-zinc-500 ${option.hoverTextClass} transition-colors duration-300`}>
              <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
