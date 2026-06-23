"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import IndiaAvailabilityMap from "@/components/IndiaAvailabilityMap";
import {
  availabilityStates,
  type AvailableStateId,
} from "@/data/availabilityStates";

interface StateAvailabilitySectionProps {
  isOpen: boolean;
  onClose?: () => void;
}

export default function StateAvailabilitySection({
  isOpen,
  onClose,
}: StateAvailabilitySectionProps) {
  const [selectedStateId, setSelectedStateId] = useState<AvailableStateId | null>("hr");
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => setHasAnimated(true), 50);
      return () => window.clearTimeout(timer);
    }
    setHasAnimated(false);
  }, [isOpen]);

  const selectedState = selectedStateId
    ? availabilityStates.find((state) => state.id === selectedStateId) ?? null
    : null;

  return (
    <section
      id="availability"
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
        {/* ToolAccessories table header border gradient */}
        <div className="h-[3px] w-full bg-gradient-to-r from-primary via-primary/60 to-accent" />
        
        <div className="p-6 lg:p-8">
          <div className="flex flex-col lg:grid lg:grid-cols-3 gap-8 lg:gap-12 items-center lg:items-stretch w-full">
          
          {/* Column 1: Title, Description & Selection Pills */}
          <div className="flex flex-col gap-6 w-full h-full lg:py-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.15em] text-primary">
                  <span className="w-5 h-[2px] bg-primary rounded-full" />
                  Branch Registry
                </span>
                {onClose && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex lg:hidden items-center justify-center w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-primary transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight text-zinc-900 dark:text-white leading-tight">
                LexusTec Availability Across India
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 font-medium leading-relaxed mt-4 max-w-sm">
                Click a highlighted state to view regional hub details. Blue regions indicate active LexusTec distribution coverage.
              </p>

              {/* Map Legend */}
              <div className="inline-flex items-center gap-5 py-2.5 px-4 rounded-[14px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 mt-6 shadow-sm w-max">
                <div className="flex items-center gap-2.5">
                  <span className="w-3.5 h-3.5 rounded bg-[#0ea5e9]"></span>
                  <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 tracking-wide">LEXUSTEC AVAILABLE</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-3.5 h-3.5 rounded bg-[#e2e8f0] dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"></span>
                  <span className="text-[11px] font-bold text-zinc-500 dark:text-zinc-400 tracking-wide">OTHER STATES</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Map */}
          <div className="w-full flex items-center justify-center relative py-4 lg:py-0 border-y lg:border-y-0 lg:border-x border-zinc-100 dark:border-zinc-800/60">
            <div className="w-full max-w-[380px] lg:max-w-full lg:px-6">
              <IndiaAvailabilityMap
                selectedStateId={selectedStateId}
                onStateSelect={setSelectedStateId}
              />
            </div>
          </div>

          {/* Column 3: Content Panel */}
          <div className="flex flex-col w-full h-full relative lg:py-6">
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="hidden lg:flex absolute -top-4 -right-4 items-center justify-center w-9 h-9 rounded-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-400 hover:text-primary transition-colors z-50 shadow-sm"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}

            <div className="flex flex-col gap-3 flex-grow justify-start">
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                LexusTec Active Hubs
              </p>
              <div className="space-y-3">
                {availabilityStates.map((state) => {
                  const isActive = selectedStateId === state.id;
                  return (
                    <div
                      key={state.id}
                      onClick={() => setSelectedStateId(state.id)}
                      className={`group relative rounded-2xl border p-4 transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-primary/5 dark:bg-primary/10 border-primary shadow-sm"
                          : "bg-zinc-50/50 dark:bg-zinc-900/30 border-zinc-100 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
                      }`}
                    >
                      {/* Top Row: Name and Region/Hub name */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              isActive ? "bg-primary scale-110 shadow-sm shadow-primary/50" : "bg-zinc-300 dark:bg-zinc-600 group-hover:bg-primary/50"
                            }`}
                          />
                          <h4 className={`text-sm font-extrabold transition-colors duration-300 ${
                            isActive ? "text-zinc-900 dark:text-white" : "text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-white"
                          }`}>
                            {state.name}
                          </h4>
                        </div>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          isActive
                            ? "bg-primary/15 text-primary border border-primary/20"
                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
                        }`}>
                          {state.hub} Hub
                        </span>
                      </div>

                      {/* Expandable Content for Selected State */}
                      <div
                        className={`grid transition-all duration-300 ease-in-out ${
                          isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="mt-3 pt-3 border-t border-zinc-200/60 dark:border-zinc-800/80 space-y-2">
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-400 dark:text-zinc-500">
                              <span className="uppercase">{state.region}</span>
                              <span>•</span>
                              <span>CITY: {state.hub}</span>
                            </div>
                            <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
                              {state.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
      </div>
    </section>
  );
}
