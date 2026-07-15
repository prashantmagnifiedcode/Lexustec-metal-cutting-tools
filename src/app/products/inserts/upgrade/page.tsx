"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Product, insertsProducts } from "../page";

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

const categoriesList = [
  { id: "all", name: "All Inserts", icon: "❖" },
  { id: "turning", name: "Turning", icon: "⬡" },
  { id: "milling", name: "Milling", icon: "▤" },
  { id: "threading", name: "Threading", icon: "≋" },
  { id: "grooving", name: "Grooving", icon: "⎍" },
  { id: "drilling", name: "Drilling", icon: "⌖" },
  { id: "pcd", name: "PCD/PCBN", icon: "✧" },
  { id: "carbide", name: "Carbide", icon: "▣" },
];

const materialColors: Record<string, { bg: string; text: string; border: string }> = {
  P: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-200" },
  M: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200" },
  K: { bg: "bg-red-50", text: "text-red-700", border: "border-red-200" },
  N: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
  S: { bg: "bg-orange-50", text: "text-orange-700", border: "border-orange-200" },
  H: { bg: "bg-zinc-100", text: "text-zinc-700", border: "border-zinc-300" },
};

function DashboardContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const activeCategoryParam = searchParams.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState<string>(activeCategoryParam);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // New Filter States
  const [activeMaterial, setActiveMaterial] = useState<string>("ALL");
  const [activeShape, setActiveShape] = useState<string>("all");

  useEffect(() => {
    setActiveCategory(activeCategoryParam);
  }, [activeCategoryParam]);

  const handleCategorySelect = (categoryId: string) => {
    setActiveCategory(categoryId);
    const params = new URLSearchParams(searchParams.toString());
    if (categoryId === "all") {
      params.delete("category");
    } else {
      params.set("category", categoryId);
    }
    router.replace(`/products/inserts/upgrade?${params.toString()}`, { scroll: false });
  };

  const filteredProducts = insertsProducts.filter((product) => {
    const matchesCategory = activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.id.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesMaterial = activeMaterial === "ALL" || product.materials.includes(activeMaterial as any);
    const matchesShape = activeShape === "all" || product.shape.toLowerCase() === activeShape.toLowerCase();
    
    return matchesCategory && matchesSearch && matchesMaterial && matchesShape;
  });

  return (
    <div className="bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 selection:bg-primary/20 font-sans border-t-[4px] border-primary">
      <style>{`
        footer { display: none !important; }
        #floating-enquiry-button { display: none !important; }
        @media (min-width: 768px) {
          body { overflow: hidden !important; }
        }
      `}</style>
      
      {/* Decorative Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 dark:bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent/10 dark:bg-accent/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 flex flex-row h-[calc(100dvh-96px)] max-w-[1920px] mx-auto">
        
        {/* ── LEFT SIDEBAR (DASHBOARD NAVIGATION) ── */}
        <aside className="w-[84px] flex-shrink-0 border-r border-zinc-200 dark:border-zinc-800/60 bg-white dark:bg-charcoal h-full overflow-y-auto shadow-[4px_0_24px_rgba(0,0,0,0.02)] dark:shadow-[4px_0_24px_rgba(0,0,0,0.2)] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          <div className="py-2">
            <div className="space-y-0.5">
              {categoriesList.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat.id)}
                    className={`group w-full flex flex-col items-center justify-center gap-1 py-3 transition-all cursor-pointer text-center relative
                      ${isActive 
                        ? "bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary" 
                        : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 hover:text-zinc-900 dark:hover:text-zinc-100"
                      }`}
                  >
                    {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-primary/80 to-accent" />}
                    <span className={`text-2xl transition-transform duration-300 ${isActive ? "text-primary scale-110" : "text-zinc-400 group-hover:scale-105"}`}>{cat.icon}</span>
                    <span className={`text-[9px] leading-tight ${isActive ? "font-black" : "font-bold"} tracking-wide w-full px-1 truncate mt-0.5`}>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* ── MAIN CONTENT (PRODUCT GRID) ── */}
        <main className="flex-1 p-3 sm:p-6 md:p-8 lg:p-10 h-full overflow-y-auto relative">
          
          {/* ── PREMIUM ADVANCED FILTER ── */}
          <div className="-mx-3 sm:-mx-6 md:-mx-8 lg:-mx-10 -mt-3 sm:-mt-6 md:-mt-8 lg:-mt-10 mb-16 md:mb-10 relative overflow-hidden border-b border-zinc-200/60 dark:border-zinc-800/20 shadow-md">
            {/* Background Image & Overlays */}
            <div 
              className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-100"
              style={{ backgroundImage: `url(${IMAGE_BASE_URL}/Lexustec_insert.png)` }}
            />
            <div className="absolute inset-0 z-0 bg-black/20" />

            <div className="relative z-10 p-6 sm:p-8 md:p-10 lg:p-12 max-w-[1600px] mx-auto flex flex-col items-center">
              {/* Main Filter Card */}
              <div className="w-full bg-white/95 dark:bg-charcoal/95 backdrop-blur-xl border border-white/50 dark:border-zinc-700/50 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col xl:flex-row gap-6 md:gap-8 relative">
                
                {/* Materials */}
                <div className="hidden md:block flex-1 border-b xl:border-b-0 xl:border-r border-zinc-200/50 dark:border-zinc-700/50 pb-6 xl:pb-0 xl:pr-8">
                  <span className="text-[9px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-1">Workpiece Material Suitability</span>
                  <h4 className="text-xl font-black text-charcoal dark:text-white mb-1">
                    {activeMaterial === "ALL" ? "All Materials" : 
                     activeMaterial === "P" ? "Steel (P)" : 
                     activeMaterial === "M" ? "Stainless (M)" : 
                     activeMaterial === "K" ? "Cast Iron (K)" : 
                     activeMaterial === "N" ? "Aluminum (N)" : 
                     activeMaterial === "S" ? "Superalloys (S)" : 
                     activeMaterial === "H" ? "Hardened (H)" : activeMaterial}
                  </h4>
                  <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mb-4 h-3">
                    {activeMaterial === "ALL" ? "Showing inserts for all material groups" : "Filtered for optimal performance"}
                  </p>
                  
                  <div className="flex items-center gap-2 flex-wrap">
                    {["ALL", "P", "M", "K", "N", "S", "H"].map(mat => (
                      <button
                        key={mat}
                        onClick={() => setActiveMaterial(mat)}
                        className={`w-9 h-9 rounded-xl text-xs font-black transition-all flex items-center justify-center ${
                          activeMaterial === mat 
                            ? (mat === "ALL" ? "bg-zinc-800 dark:bg-white text-white dark:text-zinc-900 shadow-md" : "bg-white dark:bg-zinc-800 border-2 border-primary text-primary shadow-sm")
                            : "bg-white/50 dark:bg-black/20 border border-zinc-200/60 dark:border-zinc-700/50 text-zinc-400 dark:text-zinc-500 hover:border-primary/50 hover:text-primary"
                        }`}
                      >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shape Profile */}
              <div className="hidden md:block flex-1 border-b xl:border-b-0 xl:border-r border-zinc-200/50 dark:border-zinc-700/50 pb-6 xl:pb-0 xl:px-8">
                <span className="text-[9px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-1">Insert Shape Profile</span>
                <h4 className="text-xl font-black text-charcoal dark:text-white mb-1">
                  {activeShape === "all" ? "All Profiles" : activeShape.charAt(0).toUpperCase() + activeShape.slice(1)}
                </h4>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mb-4 h-3">Select standard ISO shape angle</p>
                
                <div className="relative">
                  <select 
                    value={activeShape}
                    onChange={(e) => setActiveShape(e.target.value)}
                    className="w-full appearance-none bg-white/50 dark:bg-black/20 border border-zinc-200/60 dark:border-zinc-700/50 rounded-xl px-4 py-3.5 text-sm font-bold text-charcoal dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary cursor-pointer transition-colors"
                  >
                    <option value="all">All Profiles</option>
                    <option value="diamond">Diamond (C, D, V)</option>
                    <option value="triangle">Triangle (T)</option>
                    <option value="trigon">Trigon (W)</option>
                    <option value="square">Square (S)</option>
                    <option value="round">Round (R)</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Specification Search */}
              <div className="flex-1 xl:pl-8 flex flex-col">
                <span className="text-[9px] font-extrabold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest block mb-1">Specification Search</span>
                <input
                  type="text"
                  placeholder="Search specifications..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none text-2xl font-black text-charcoal dark:text-white placeholder:text-zinc-300 dark:placeholder:text-zinc-700 focus:outline-none mb-2 px-0"
                />
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mb-auto">
                  Type designation code (e.g. CNMG, WNMG, grade)
                </p>
                <div className="flex justify-start xl:justify-end mt-4">
                  <button 
                    onClick={() => {
                      setActiveMaterial("ALL");
                      setActiveShape("all");
                      setSearchQuery("");
                    }}
                    className="text-[11px] font-black text-primary hover:text-primary/80 transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              </div>

              </div>
              
              {/* Results Banner */}
              <div className="flex justify-center -mt-5 relative z-40">
                <div className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-black text-xs tracking-widest uppercase shadow-[0_8px_30px_rgba(0,59,126,0.3)] border-[6px] border-white/80 dark:border-charcoal/80 cursor-pointer transition-colors">
                  View {filteredProducts.length} Matching Inserts
                </div>
              </div>
            </div>
          </div>
          
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 px-4 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-charcoal/50 rounded-3xl">
              <div className="w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-zinc-300 dark:text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-lg font-black text-charcoal dark:text-white mb-1">No inserts found</h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">Try adjusting your search or selected category.</p>
              <button 
                onClick={() => { setSearchQuery(""); handleCategorySelect("all"); }}
                className="mt-6 px-5 py-2.5 bg-primary/10 hover:bg-primary/20 text-primary dark:bg-primary/20 dark:hover:bg-primary/30 rounded-xl text-xs font-bold transition-all"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3 mt-6 md:mt-0">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  className="group relative bg-white dark:bg-charcoal border border-zinc-200/80 dark:border-zinc-700/60 overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 dark:hover:border-primary/40 shadow-sm hover:shadow-[0_8px_30px_-4px_rgba(18,148,210,0.15)] dark:hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.5)] flex flex-col rounded-2xl"
                >
                  {/* Top Accent Gradient */}
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary via-primary/60 to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />

                  {/* Image Area */}
                  <div className="h-32 flex items-center justify-center p-3 bg-zinc-50/50 dark:bg-zinc-900/40 group-hover:bg-primary/5 dark:group-hover:bg-primary/10 transition-colors relative">
                    {product.imagePath ? (
                      <Image 
                        src={IMAGE_BASE_URL + product.imagePath} 
                        alt={product.name} 
                        width={180} 
                        height={180} 
                        className="object-contain w-full h-full drop-shadow-md mix-blend-multiply dark:mix-blend-normal group-hover:scale-105 transition-transform duration-500 ease-out"
                        unoptimized
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center opacity-20">
                        <svg className="w-10 h-10 mb-2 text-charcoal dark:text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-charcoal dark:text-zinc-500">No Image</span>
                      </div>
                    )}
                  </div>

                  {/* Info Area */}
                  <div className="p-4 border-t border-zinc-100 dark:border-zinc-800/60 bg-white dark:bg-charcoal/30 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="inline-flex items-center px-2 py-0.5 bg-primary/10 text-primary border border-primary/20 rounded-md font-extrabold text-[8px] tracking-wider uppercase">
                        {product.category}
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 rounded-md font-bold text-[8px] tracking-wider uppercase">
                        {product.grade}
                      </span>
                    </div>
                    
                    <h3 className="text-sm font-black text-charcoal dark:text-white group-hover:text-primary dark:group-hover:text-primary transition-colors line-clamp-1 uppercase tracking-tight">
                      {product.name}
                    </h3>
                    <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed flex-1">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/60">
                      <div className="flex flex-col">
                        <span className="text-[8px] text-zinc-400 dark:text-zinc-500 uppercase font-bold tracking-widest leading-none">ISO Code</span>
                        <span className="text-[11px] font-black text-charcoal dark:text-zinc-200 mt-1">{product.id.toUpperCase()}</span>
                      </div>
                      <div className="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center group-hover:bg-primary group-hover:shadow-md group-hover:shadow-primary/30 transition-all duration-300">
                        <svg className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

        </main>
      </div>

      {/* ── PRODUCT DETAILS MODAL ── */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-900/60 backdrop-blur-sm">
          <div 
            className="absolute inset-0 cursor-pointer" 
            onClick={() => setSelectedProduct(null)} 
          />
          <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-charcoal border border-zinc-200 dark:border-zinc-700/60 rounded-3xl shadow-[0_12px_60px_-12px_rgba(0,0,0,0.2)] dark:shadow-[0_12px_60px_-12px_rgba(0,0,0,0.6)] flex flex-col md:flex-row overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            {/* Top Accent Gradient */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary via-primary/60 to-accent z-50" />
            
            {/* Modal Left: Image */}
            <div className="w-full md:w-1/2 p-8 lg:p-12 bg-zinc-50 dark:bg-zinc-900/40 border-r border-zinc-200 dark:border-zinc-800/60 flex flex-col items-center justify-center relative">
              <div className="absolute top-6 left-6 flex gap-1.5">
                {selectedProduct.materials.map(mat => (
                  <span 
                    key={mat} 
                    className={`w-6 h-6 flex items-center justify-center rounded-full text-[10px] font-black border bg-white dark:bg-charcoal shadow-sm ${materialColors[mat]?.text} ${materialColors[mat]?.border}`}
                  >
                    {mat}
                  </span>
                ))}
              </div>
              {selectedProduct.imagePath ? (
                <Image 
                  src={IMAGE_BASE_URL + selectedProduct.imagePath} 
                  alt={selectedProduct.name} 
                  width={400} 
                  height={400} 
                  className="object-contain w-full drop-shadow-xl dark:mix-blend-normal mix-blend-multiply"
                  unoptimized
                />
              ) : (
                <div className="text-zinc-300 dark:text-zinc-600 flex flex-col items-center">
                  <svg className="w-20 h-20 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>

            {/* Modal Right: Details */}
            <div className="w-full md:w-1/2 flex flex-col max-h-full overflow-y-auto">
              <div className="p-8 lg:p-10 flex-1">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-[9px] font-bold text-primary uppercase tracking-widest bg-primary/10 px-2.5 py-1 rounded-md border border-primary/20">
                    {selectedProduct.category}
                  </span>
                  <button 
                    onClick={() => setSelectedProduct(null)}
                    className="p-1.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 dark:text-zinc-400 rounded-full transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                
                <h2 className="text-2xl font-black text-charcoal dark:text-white tracking-tight mb-3">
                  {selectedProduct.name}
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-8">
                  {selectedProduct.description}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  {[
                    { label: "Grade", val: selectedProduct.grade },
                    { label: "Coating", val: selectedProduct.coating },
                    { label: "ISO Code", val: selectedProduct.id.toUpperCase() },
                    { label: "Edge Prep", val: selectedProduct.edgePrep },
                    { label: "Nose Radius", val: selectedProduct.noseRadius },
                    { label: "Thickness", val: selectedProduct.thickness },
                  ].map(stat => (
                    <div key={stat.label} className="bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800/60 p-3 rounded-xl">
                      <span className="text-[9px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest block mb-0.5">{stat.label}</span>
                      <span className="text-xs font-black text-charcoal dark:text-white">{stat.val}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="p-6 bg-zinc-50 dark:bg-zinc-900/60 border-t border-zinc-200 dark:border-zinc-800/60 mt-auto">
                <a 
                  href="#contact"
                  className="w-full py-3.5 bg-gradient-to-r from-primary to-primary/85 hover:from-primary/90 hover:to-primary text-white text-sm font-bold rounded-xl transition-all shadow-[0_4px_14px_rgba(18,148,210,0.3)] flex items-center justify-center gap-2"
                >
                  Request Quote
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default function UpgradeInsertsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-zinc-50 flex items-center justify-center text-zinc-900">
        <div className="w-8 h-8 border-4 border-[#003B7E]/20 border-t-[#003B7E] rounded-full animate-spin"></div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
