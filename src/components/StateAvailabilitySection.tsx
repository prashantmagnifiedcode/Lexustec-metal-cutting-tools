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

            <div className="mt-auto">
              <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-3">
                Quick Select Region
              </p>
              <div className="flex flex-wrap gap-2">
                {availabilityStates.map((state) => {
                  const isActive = selectedStateId === state.id;
                  return (
                    <button
                      key={state.id}
                      type="button"
                      onClick={() => setSelectedStateId(state.id)}
                      className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-primary text-white border-primary shadow-md shadow-primary/20"
                          : "bg-zinc-50 dark:bg-zinc-900/60 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-primary/40 hover:text-primary"
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? "bg-white" : "bg-primary"}`} />
                      {state.name}
                    </button>
                  );
                })}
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

            <div
              key={selectedState?.id ?? "empty"}
              className="rounded-2xl transition-all duration-500 animate-fade-in flex-grow flex flex-col overflow-hidden"
            >
              <div className="h-[3px] w-full bg-gradient-to-r from-primary via-primary/60 to-accent" />
              
              <div className="p-6 lg:p-8 flex flex-col flex-grow justify-center">
              {selectedState ? (
                <>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center shrink-0 shadow-sm shadow-primary/10">
                      <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-primary mb-0.5">
                        {selectedState.region}
                      </p>
                      <h3 className="text-xl lg:text-2xl font-black text-zinc-900 dark:text-white leading-tight">
                        {selectedState.name} Hub
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-baseline gap-2 pb-3 border-b border-primary/10 dark:border-primary/20">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">City Location</span>
                      <span className="text-sm font-extrabold text-zinc-800 dark:text-zinc-100">
                        {selectedState.hub}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-medium">
                      {selectedState.description}
                    </p>
                  </div>

                </>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-70">
                  <svg className="w-12 h-12 text-zinc-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  <p className="text-sm text-zinc-500 font-medium max-w-[250px]">
                    Select a blue state on the map to view regional hub information.
                  </p>
                </div>
              )}
              </div>
            </div>
          </div>

        </div>
      </div>
      </div>
    </section>
  );
}
