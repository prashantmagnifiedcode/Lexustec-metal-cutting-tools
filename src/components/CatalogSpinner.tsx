import React from "react";

interface CatalogSpinnerProps {
  label?: string;
}

export default function CatalogSpinner({ label = "Loading Catalog..." }: CatalogSpinnerProps) {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex items-center justify-center font-sans">
      <div className="flex flex-col items-center gap-3">
        <div className="relative w-10 h-10">
          {/* Soft ambient background glow */}
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-[8px] animate-pulse" />
          
          {/* Main spinner SVG */}
          <svg className="animate-spin h-10 w-10 text-primary relative z-10" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
            <path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </div>
        
        {/* Loading text */}
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-zinc-500/80 mt-1 animate-pulse">
          {label}
        </span>
      </div>
    </div>
  );
}
