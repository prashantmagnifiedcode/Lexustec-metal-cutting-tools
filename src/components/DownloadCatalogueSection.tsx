"use client";

import React, { useState, useEffect } from "react";

interface CatalogItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  version: string;
  fileSize: string;
  pages: number;
  coverGradient: string;
  accentColor: string;
  glowColor: string;
}

const catalogs: CatalogItem[] = [
  {
    id: "master",
    title: "Master Catalogue 2026",
    subtitle: "Complete Portfolio",
    description: "The complete LexusTec cutting tools and workholding systems portfolio. Includes comprehensive specifications and dimensions.",
    version: "v4.2",
    fileSize: "14.8MB",
    pages: 320,
    coverGradient: "from-zinc-950 via-slate-900 to-zinc-900",
    accentColor: "border-primary text-primary",
    glowColor: "group-hover:shadow-primary/10 group-hover:border-primary/40"
  },
  {
    id: "inserts",
    title: "Indexable Inserts",
    subtitle: "Turning, Milling & Threading",
    description: "Detailed catalog for carbide, PCD, and PCBN indexable inserts, tool holders, boring bars, and threading solutions.",
    version: "v3.1",
    fileSize: "5.2MB",
    pages: 120,
    coverGradient: "from-blue-950 via-slate-900 to-zinc-900",
    accentColor: "border-blue-500 text-blue-500",
    glowColor: "group-hover:shadow-blue-500/10 group-hover:border-blue-500/40"
  },
  {
    id: "carbide",
    title: "Solid Carbide Tools",
    subtitle: "Endmills, drills & reamers",
    description: "High-performance solid carbide endmills, ball nose cutters, high-speed drills, and reaming tools for CNC precision milling.",
    version: "v2.8",
    fileSize: "4.1MB",
    pages: 85,
    coverGradient: "from-emerald-950 via-slate-900 to-zinc-900",
    accentColor: "border-emerald-500 text-emerald-500",
    glowColor: "group-hover:shadow-emerald-500/10 group-hover:border-emerald-500/40"
  },
  {
    id: "taps",
    title: "Thread Taps & Accessories",
    subtitle: "HSS Taps & CNC Tooling",
    description: "LexusTec HSS-E spiral taps, hand taps, roll form taps, along with ER collet chucks, adapters, pull studs, and locking devices.",
    version: "v2.2",
    fileSize: "3.5MB",
    pages: 64,
    coverGradient: "from-purple-950 via-slate-900 to-zinc-900",
    accentColor: "border-purple-500 text-purple-500",
    glowColor: "group-hover:shadow-purple-500/10 group-hover:border-purple-500/40"
  }
];

interface DownloadCatalogueSectionProps {
  isOpen: boolean;
  onClose?: () => void;
}

export default function DownloadCatalogueSection({ isOpen, onClose }: DownloadCatalogueSectionProps) {
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => setHasAnimated(true), 50);
      return () => window.clearTimeout(timer);
    }
    setHasAnimated(false);
  }, [isOpen]);

  const handleDownload = (catalogTitle: string) => {
    alert(`Initiating download for ${catalogTitle} PDF...`);
  };

  return (
    <section
      id="catalogue"
      aria-hidden={!isOpen}
      className={`relative z-20 mx-auto w-[calc(100%-2rem)] max-w-7xl px-2 scroll-mt-28 transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        isOpen
          ? "max-h-[1200px] opacity-100 mt-5 mb-8 pointer-events-auto"
          : "max-h-0 opacity-0 mt-0 mb-0 pointer-events-none overflow-hidden"
      }`}
    >
      <div
        className={`relative rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl shadow-2xl overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          hasAnimated ? "translate-y-0 scale-100" : "translate-y-6 scale-[0.98]"
        }`}
      >
        {/* Top accent gradient bar */}
        <div className="h-[3px] w-full bg-gradient-to-r from-emerald-500 via-emerald-500/60 to-primary" />

        <div className="p-6 lg:p-8">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200/50 dark:border-zinc-800/50">
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-emerald-500">
                <span className="w-5 h-[2px] bg-emerald-500 rounded-full" />
                Technical Library
              </span>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight text-zinc-900 dark:text-white leading-tight">
                LexusTec Product Catalogues
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium tracking-wide">
                Official high-resolution PDF catalogues with dimensional drawings and cutting parameters
              </p>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="self-start sm:self-center flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800/50 text-zinc-500 hover:text-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-all font-bold text-xs"
              >
                <span>Close</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Catalogues Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {catalogs.map((item) => (
              <div
                key={item.id}
                className={`group flex flex-col sm:flex-row gap-6 p-5 rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 bg-zinc-50/20 dark:bg-zinc-900/10 hover:bg-white dark:hover:bg-zinc-900/40 hover:shadow-xl transition-all duration-300 ${item.glowColor}`}
              >
                {/* Visual Cover Mock (Left) */}
                <div
                  className={`w-36 h-48 rounded-xl bg-gradient-to-br ${item.coverGradient} border border-white/10 shrink-0 shadow-lg relative overflow-hidden flex flex-col p-4 justify-between select-none mx-auto sm:mx-0 transform group-hover:scale-[1.03] transition-transform duration-300`}
                >
                  {/* Spine design line */}
                  <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-black/30 border-r border-white/5" />
                  
                  {/* Subtle logo background mark */}
                  <div className="absolute right-0 bottom-0 w-24 h-24 bg-white/[0.02] dark:bg-white/[0.01] rounded-full pointer-events-none filter blur-xl" />

                  {/* Cover Header */}
                  <div className="pl-2">
                    <span className="text-[7px] font-black uppercase tracking-[0.25em] text-zinc-400 block mb-0.5">
                      LEXUSTEC
                    </span>
                    <span className="text-[5px] font-mono text-zinc-500 block">
                      TOOLING SYSTEMS
                    </span>
                  </div>

                  {/* Cover Middle Title */}
                  <div className="pl-2 pr-1 my-auto">
                    <h3 className="text-sm font-black text-white leading-tight tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-[7px] font-bold text-zinc-400 tracking-wider mt-1 uppercase">
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Cover Footer */}
                  <div className="pl-2 flex items-end justify-between">
                    <span className="text-[6px] font-bold font-mono text-zinc-500">
                      {item.version}
                    </span>
                    <span className="text-[6px] font-bold font-mono text-zinc-500">
                      {item.pages} PGS
                    </span>
                  </div>
                </div>

                {/* Details (Right) */}
                <div className="flex flex-col flex-grow justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                        PDF CATALOG
                      </span>
                      <span className="text-[10px] font-mono font-bold text-zinc-400">
                        {item.fileSize}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-zinc-900 dark:text-white leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Download Action and Speed Chart Links */}
                  <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 mt-4 space-y-3">
                    <button
                      type="button"
                      onClick={() => handleDownload(item.title)}
                      className="flex items-center justify-center gap-2.5 w-full py-2.5 rounded-xl bg-zinc-900 dark:bg-zinc-800 hover:bg-zinc-800 dark:hover:bg-zinc-700 text-white text-xs font-extrabold transition-colors shadow-sm"
                    >
                      <svg className="w-4.5 h-4.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download High-Res PDF
                    </button>
                    
                    <div className="flex items-center justify-between text-[11px] font-bold text-zinc-400 dark:text-zinc-500 px-1">
                      <span>Pages: {item.pages}</span>
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          alert(`Downloading speed chart parameter guide for ${item.title}...`);
                        }}
                        className="text-primary hover:underline flex items-center gap-1"
                      >
                        Cutting Parameters
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
