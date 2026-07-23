"use client";

import React, { useState, useMemo, useEffect } from "react";

interface PriceItem {
  code: string;
  category: "Inserts" | "Solid Carbide" | "Tool Holder" | "HSS Tap";
  description: string;
  price: string;
  status: "Stocked" | "Rapid Dispatch" | "Pre-order";
}

const mockPriceData: PriceItem[] = [
  // Inserts
  { code: "CNMG 120408-PM", category: "Inserts", description: "Carbide Turning Insert for Steel & Stainless Steel", price: "₹420", status: "Stocked" },
  { code: "APKT 160408-PDER", category: "Inserts", description: "90° Shoulder Milling Insert, AlTiN Coated", price: "₹385", status: "Stocked" },
  { code: "TNMG 160404-DF", category: "Inserts", description: "Precision Finishing Turning Insert", price: "₹390", status: "Rapid Dispatch" },
  { code: "16ER AG60-PR", category: "Inserts", description: "External ISO Threading Insert, General Purpose", price: "₹450", status: "Stocked" },
  { code: "CCMT 09T304-HQ", category: "Inserts", description: "Boring and Finishing Carbide Insert", price: "₹340", status: "Stocked" },

  // Solid Carbide
  { code: "SCEM-4F-D10.0-R0.5", category: "Solid Carbide", description: "4-Flute Solid Carbide Corner Radius Endmill (AlTiN)", price: "₹1,450", status: "Stocked" },
  { code: "SCBN-2F-R3.0-L60", category: "Solid Carbide", description: "2-Flute Solid Carbide Ball Nose Endmill", price: "₹1,280", status: "Stocked" },
  { code: "SCD-3D-D8.5-AH", category: "Solid Carbide", description: "High-Performance Solid Carbide Drill (Internal Coolant)", price: "₹2,100", status: "Pre-order" },
  { code: "SCR-6F-D12.0", category: "Solid Carbide", description: "Precision Solid Carbide Reamer, Spiral Flute", price: "₹2,850", status: "Pre-order" },

  // Tool Holders
  { code: "BT40-ER32-70", category: "Tool Holder", description: "CNC BT40 Spring Collet Chuck Adapter", price: "₹2,450", status: "Stocked" },
  { code: "ER32 Collet Set (18pcs)", category: "Tool Holder", description: "High-Precision Spring Collet Set (2mm - 20mm)", price: "₹8,500", status: "Rapid Dispatch" },
  { code: "BT40 Pull Stud (10pcs)", category: "Tool Holder", description: "High-Strength CNC Pull Stud Retention Knobs", price: "₹1,200", status: "Stocked" },
  { code: "HSK63A-ER25-100", category: "Tool Holder", description: "Precision HSK Tool Holder Adapter", price: "₹5,200", status: "Rapid Dispatch" },

  // HSS Taps
  { code: "HSS-M8x1.25-SP", category: "HSS Tap", description: "HSS Spiral Flute Machine Tap for blind holes", price: "₹620", status: "Stocked" },
  { code: "HSS-M12x1.75-PO", category: "HSS Tap", description: "HSS Spiral Point Machine Tap for through holes", price: "₹890", status: "Stocked" },
  { code: "HSS-G-1/2-PIPE", category: "HSS Tap", description: "HSS Ground Thread Pipe Tap (BSP/NPT)", price: "₹1,450", status: "Pre-order" },
  { code: "HSS-Hand-Tap-M6-Set", category: "HSS Tap", description: "General Purpose HSS Hand Tap Set (3pcs)", price: "₹480", status: "Stocked" }
];

interface ListPriceSectionProps {
  isOpen: boolean;
  onClose?: () => void;
}

export default function ListPriceSection({ isOpen, onClose }: ListPriceSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => setHasAnimated(true), 50);
      return () => window.clearTimeout(timer);
    }
    setHasAnimated(false);
  }, [isOpen]);

  const categories = ["All", "Inserts", "Solid Carbide", "Tool Holder", "HSS Tap"];

  // Filter items in real time
  const filteredItems = useMemo(() => {
    return mockPriceData.filter((item) => {
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      const matchesSearch =
        item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section
      id="list-price"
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
        <div className="h-[3px] w-full bg-gradient-to-r from-amber-500 via-amber-500/60 to-primary" />

        <div className="p-6 lg:p-8">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200/50 dark:border-zinc-800/50">
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-amber-500">
                <span className="w-5 h-[2px] bg-amber-500 rounded-full" />
                Pricing Index
              </span>
              <h2 className="text-2xl md:text-3xl font-black tracking-tight text-zinc-900 dark:text-white leading-tight">
                LexusTec Standard List Price
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium tracking-wide">
                Effective: June 2026 // Subject to standard commercial terms
              </p>
            </div>
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="self-start sm:self-center flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800/50 text-zinc-500 hover:text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-500/10 transition-all font-bold text-xs"
              >
                <span>Close</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filter and Download panel (Col 1) */}
            <div className="flex flex-col gap-6 lg:col-span-1 border-b lg:border-b-0 lg:border-r border-zinc-100 dark:border-zinc-800/80 pb-6 lg:pb-0 lg:pr-8">
              {/* Search Box */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Search Products
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Enter code or keyword..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 text-xs font-medium text-zinc-800 dark:text-zinc-100 focus:outline-none focus:border-amber-500 transition-colors placeholder:text-zinc-400"
                  />
                  <svg
                    className="absolute right-3.5 top-3 w-4 h-4 text-zinc-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              {/* Category selector */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  Product Category
                </label>
                <div className="flex flex-wrap lg:flex-col gap-2">
                  {categories.map((cat) => {
                    const isActive = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all duration-300 ${
                          isActive
                            ? "bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/25"
                            : "bg-zinc-50/50 dark:bg-zinc-900/30 border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-amber-500/30 hover:text-amber-500"
                        }`}
                      >
                        <span>{cat}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-white hidden lg:inline-block" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Download Call to Action Card */}
              <div className="mt-auto rounded-2xl bg-zinc-950 p-5 text-white border border-white/5 relative overflow-hidden group shadow-lg">
                {/* Background light pulse */}
                <div className="absolute -right-16 -top-16 w-36 h-36 rounded-full bg-amber-500/10 blur-3xl transition-transform duration-500 group-hover:scale-125" />
                
                <h4 className="text-xs font-black uppercase tracking-widest text-amber-500 mb-2">
                  Complete Price Sheet
                </h4>
                <p className="text-[11px] text-zinc-400 font-medium leading-relaxed mb-4">
                  Download the complete LexusTec pricelist with standard technical grades, codes, and dealer terms.
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert("Downloading complete PDF price list...");
                    }}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-amber-500 text-black text-xs font-black hover:bg-amber-400 transition-colors shadow-md shadow-amber-500/15"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download PDF List
                  </a>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert("Downloading complete Excel price list...");
                    }}
                    className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-black hover:bg-white/10 transition-colors"
                  >
                    <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Download Excel (XLSX)
                  </a>
                </div>
              </div>
            </div>

            {/* List Table (Col 2-4) */}
            <div className="lg:col-span-3 flex flex-col h-[500px] overflow-hidden rounded-2xl border border-zinc-200/60 dark:border-zinc-800/80 bg-zinc-50/30 dark:bg-zinc-950/20">
              <div className="overflow-y-auto flex-grow scrollbar-thin">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="sticky top-0 bg-white dark:bg-zinc-900 border-b border-zinc-200/80 dark:border-zinc-800 z-10">
                      <th className="px-5 py-3.5 text-[10px] font-black uppercase tracking-wider text-zinc-500">Product Code</th>
                      <th className="px-5 py-3.5 text-[10px] font-black uppercase tracking-wider text-zinc-500">Description</th>
                      <th className="px-5 py-3.5 text-[10px] font-black uppercase tracking-wider text-zinc-500">Category</th>
                      <th className="px-5 py-3.5 text-[10px] font-black uppercase tracking-wider text-zinc-500">List Price</th>
                      <th className="px-5 py-3.5 text-[10px] font-black uppercase tracking-wider text-zinc-500 text-right">Availability</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
                    {filteredItems.length > 0 ? (
                      filteredItems.map((item, index) => (
                        <tr
                          key={index}
                          className="hover:bg-zinc-100/40 dark:hover:bg-zinc-900/20 transition-colors"
                        >
                          <td className="px-5 py-4 font-mono text-xs font-bold text-zinc-950 dark:text-zinc-50 select-all">
                            {item.code}
                          </td>
                          <td className="px-5 py-4 text-xs font-semibold text-zinc-600 dark:text-zinc-300">
                            {item.description}
                          </td>
                          <td className="px-5 py-4 text-xs font-bold">
                            <span className="inline-flex px-2 py-0.5 rounded text-[10px] bg-zinc-100 dark:bg-zinc-900 text-zinc-500 font-bold uppercase tracking-wider">
                              {item.category}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-xs font-black text-amber-500 dark:text-amber-400">
                            {item.price}
                          </td>
                          <td className="px-5 py-4 text-xs font-bold text-right">
                            <span
                              className={`inline-flex items-center gap-1 text-[10px] tracking-wide uppercase px-2 py-0.5 rounded-full ${
                                item.status === "Stocked"
                                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                  : item.status === "Rapid Dispatch"
                                  ? "bg-primary/10 text-primary dark:text-primary"
                                  : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                              }`}
                            >
                              <span className="w-1 h-1 rounded-full bg-current" />
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="px-5 py-24 text-center">
                          <svg className="w-10 h-10 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <p className="text-sm font-semibold text-zinc-400 dark:text-zinc-500">
                            No products found matching "{searchQuery}"
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
