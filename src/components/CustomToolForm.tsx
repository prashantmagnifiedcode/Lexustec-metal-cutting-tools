"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

// Form Interface matching professional engineering requirements
interface SpecFormData {
  dia: string;
  fluteLength: string;
  overallLength: string;
  shankDia: string;
  hardness: string;
  etch: string;
  flutes: string;
  shankType: string;
  coolant: string;
  coating: string;
  tolerance: string;
  helixType: string;
  materialGroup: string;
  companyName: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  quantity: string;
  notes: string;
}

export default function CustomToolForm() {
  const searchParams = useSearchParams();
  const [toolType, setToolType] = useState<"reamer" | "hole-mill">("reamer");
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync with search URL parameters
  useEffect(() => {
    const typeParam = searchParams.get("type");
    if (typeParam === "hole-mill") {
      setToolType("hole-mill");
    } else {
      setToolType("reamer");
    }
  }, [searchParams]);

  // Form State
  const [formData, setFormData] = useState<SpecFormData>({
    dia: "10.00",
    fluteLength: "22.0",
    overallLength: "75.0",
    shankDia: "10.0",
    hardness: "HRC < 45",
    etch: "LEXUSTEC 10.00 H7",
    flutes: "6",
    shankType: "DIN 6535-HA (Straight Cylindrical)",
    coolant: "Solid (External Coolant)",
    coating: "AlTiN (Nano-Coated)",
    tolerance: "H7 (Standard ISO Fit)",
    helixType: "Right-Hand Spiral, Left-Hand Cut (Standard)",
    materialGroup: "Steel & Alloys (<30 HRC)",
    companyName: "",
    contactName: "",
    contactEmail: "",
    contactPhone: "",
    quantity: "10",
    notes: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof SpecFormData, string>>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof SpecFormData]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name as keyof SpecFormData];
        return updated;
      });
    }
  };

  const validate = () => {
    const tempErrors: Partial<Record<keyof SpecFormData, string>> = {};
    if (!formData.dia || parseFloat(formData.dia) <= 0) tempErrors.dia = "Specify cutting diameter (d1)";
    if (!formData.fluteLength || parseFloat(formData.fluteLength) <= 0) tempErrors.fluteLength = "Specify flute length (l2)";
    if (!formData.overallLength || parseFloat(formData.overallLength) <= 0) tempErrors.overallLength = "Specify overall length (l1)";
    if (!formData.shankDia || parseFloat(formData.shankDia) <= 0) tempErrors.shankDia = "Specify shank diameter (d2)";
    if (!formData.companyName.trim()) tempErrors.companyName = "Company name is required";
    if (!formData.contactName.trim()) tempErrors.contactName = "Contact person name is required";
    if (!formData.contactEmail.trim()) {
      tempErrors.contactEmail = "Corporate email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
      tempErrors.contactEmail = "Provide a valid business email";
    }
    if (!formData.contactPhone.trim()) tempErrors.contactPhone = "Contact number is required";
    if (!formData.quantity || parseInt(formData.quantity) <= 0) tempErrors.quantity = "Specify target quantity";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate engineering quote submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const resetForm = () => {
    setIsSuccess(false);
    setFormData({
      dia: "10.00",
      fluteLength: "22.0",
      overallLength: "75.0",
      shankDia: "10.0",
      hardness: "HRC < 45",
      etch: "LEXUSTEC 10.00 H7",
      flutes: "6",
      shankType: "DIN 6535-HA (Straight Cylindrical)",
      coolant: "Solid (External Coolant)",
      coating: "AlTiN (Nano-Coated)",
      tolerance: "H7 (Standard ISO Fit)",
      helixType: "Right-Hand Spiral, Left-Hand Cut (Standard)",
      materialGroup: "Steel & Alloys (<30 HRC)",
      companyName: "",
      contactName: "",
      contactEmail: "",
      contactPhone: "",
      quantity: "10",
      notes: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] dark:bg-zinc-950 font-sans text-zinc-900 dark:text-zinc-100 transition-colors duration-300">
      
      {/* ── COMPACT PREMIUM HERO SECTION ── */}
      <section className="bg-gradient-to-br from-slate-950 via-[#0B132B] to-slate-900 text-white relative overflow-hidden pt-28 pb-10 border-b border-slate-800/40">
        
        {/* Absolute positioned background image on the right side */}
        <div className="absolute right-0 top-0 bottom-0 w-1/2 hidden md:flex items-center justify-end pr-12 lg:pr-24 pointer-events-none opacity-20 lg:opacity-40 z-0">
          <img 
            src={toolType === "reamer" ? `${IMAGE_BASE_URL}/Lexustec_Reamer.png` : `${IMAGE_BASE_URL}/Lexustec_Hole_Mill.png`} 
            alt="LexusTec Custom Carbide Tools" 
            className="h-full max-h-[250px] lg:max-h-[350px] scale-110 lg:scale-125 object-contain filter drop-shadow-2xl translate-y-4"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-2">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Solid Carbide <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-[#0A79F7]">Custom Engineering</span>
            </h1>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-2xl">
              Define your exact geometrical specifications—diameters, flutes, tolerances, and coatings. Our engineering team reviews, runs stress calculations, and produces custom carbide cutters tailored to your specific application limits.
            </p>
          </div>
        </div>
      </section>
      
      {/* ── MAIN CONFIGURATOR CONTAINER ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">

        {/* ── ADAPTIVE SMOOTH WAVE TABS (Using global background/surface color) ── */}
        <div className="flex justify-center items-end space-x-1 mb-[-1px] relative z-20">
          
          {/* Reamer Mode Tab */}
          <button
            onClick={() => setToolType("reamer")}
            className={`relative px-10 py-4 text-xs font-bold uppercase tracking-wider transition-all duration-300 rounded-t-2xl border-t border-l border-r cursor-pointer ${
              toolType === "reamer"
                ? "bg-white dark:bg-zinc-900 text-[#0068E6] dark:text-blue-400 border-zinc-200 dark:border-zinc-800"
                : "bg-transparent text-zinc-550 hover:text-zinc-855 dark:text-zinc-400 dark:hover:text-zinc-200 border-transparent"
            }`}
          >
            Reamer Mode
            {toolType === "reamer" && (
              <>
                {/* Smooth left swoop corner */}
                <div 
                  className="w-4 h-4 absolute bottom-0 -left-4 pointer-events-none"
                  style={{
                    borderBottomRightRadius: "12px",
                    boxShadow: "4px 4px 0 0 var(--color-tab-bg, #ffffff)"
                  }}
                />
                {/* Smooth right swoop corner */}
                <div 
                  className="w-4 h-4 absolute bottom-0 -right-4 pointer-events-none"
                  style={{
                    borderBottomLeftRadius: "12px",
                    boxShadow: "-4px 4px 0 0 var(--color-tab-bg, #ffffff)"
                  }}
                />
              </>
            )}
          </button>

          {/* Hole Mill Mode Tab */}
          <button
            onClick={() => setToolType("hole-mill")}
            className={`relative px-10 py-4 text-xs font-bold uppercase tracking-wider transition-all duration-300 rounded-t-2xl border-t border-l border-r cursor-pointer ${
              toolType === "hole-mill"
                ? "bg-white dark:bg-zinc-900 text-[#0068E6] dark:text-blue-400 border-zinc-200 dark:border-zinc-800"
                : "bg-transparent text-zinc-550 hover:text-zinc-855 dark:text-zinc-400 dark:hover:text-zinc-200 border-transparent"
            }`}
          >
            Hole Mill Mode
            {toolType === "hole-mill" && (
              <>
                {/* Smooth left swoop corner */}
                <div 
                  className="w-4 h-4 absolute bottom-0 -left-4 pointer-events-none"
                  style={{
                    borderBottomRightRadius: "12px",
                    boxShadow: "4px 4px 0 0 var(--color-tab-bg, #ffffff)"
                  }}
                />
                {/* Smooth right swoop corner */}
                <div 
                  className="w-4 h-4 absolute bottom-0 -right-4 pointer-events-none"
                  style={{
                    borderBottomLeftRadius: "12px",
                    boxShadow: "-4px 4px 0 0 var(--color-tab-bg, #ffffff)"
                  }}
                />
              </>
            )}
          </button>
        </div>

        {/* CSS custom variable helper to dynamically pass background color to swoops in dark/light mode */}
        <style jsx global>{`
          :root {
            --color-tab-bg: #ffffff;
          }
          .dark {
            --color-tab-bg: #18181b; /* matches zinc-900 */
          }
        `}</style>

        {/* ── CARD CONTAINER (Using global surface: bg-white dark:bg-zinc-900, flat border, no shadow) ── */}
        <div className="bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 rounded-3xl p-6 md:p-8 relative z-10 border border-zinc-200 dark:border-zinc-800">
          
          {isSuccess ? (
            <div className="border border-zinc-200 dark:border-zinc-800 rounded-2xl p-12 text-center max-w-2xl mx-auto my-12 animate-fade-in bg-zinc-50 dark:bg-zinc-950/20">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-950/50 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600 dark:text-emerald-400">
                <i className="ri-checkbox-circle-line text-4xl" />
              </div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">Specification Sheet Received</h2>
              <p className="text-zinc-655 dark:text-zinc-400 mb-6">
                Thank you for submitting your custom design. Our engineering team has assigned reference ID <strong className="text-[#0068E6] dark:text-blue-400">LT-2026-REQ</strong> to your spec sheet. We will run feasibility checks and follow up within 24 hours.
              </p>
              <div className="bg-zinc-50/50 dark:bg-zinc-950/30 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 text-left mb-8 max-w-md mx-auto">
                <h4 className="text-xs uppercase font-bold text-zinc-400 tracking-wider mb-3">Submission Summary</h4>
                <ul className="text-xs space-y-2 text-zinc-600 dark:text-zinc-300">
                  <li>• Tool Category: <span className="font-semibold text-zinc-800 dark:text-zinc-200 capitalize">{toolType}</span></li>
                  <li>• Outer Diameter (d1): <span className="font-semibold text-zinc-800 dark:text-zinc-200">{formData.dia} mm</span></li>
                  <li>• Flute Length (l2): <span className="font-semibold text-zinc-800 dark:text-zinc-200">{formData.fluteLength} mm</span></li>
                  <li>• Overall Length (l1): <span className="font-semibold text-zinc-800 dark:text-zinc-200">{formData.overallLength} mm</span></li>
                  <li>• Shank Style: <span className="font-semibold text-zinc-800 dark:text-zinc-200">{formData.shankType.split(" ")[0]}</span></li>
                  <li>• Corporate Contact: <span className="font-semibold text-zinc-800 dark:text-zinc-200">{formData.contactName} ({formData.companyName})</span></li>
                </ul>
              </div>
              <button
                onClick={resetForm}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition-all active:scale-[0.98] cursor-pointer"
              >
                Configure New Tool
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Panel: Real-time SVG Schematic Blueprint & Spec Table */}
              <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
                
                {/* Technical Schematic */}
                <div className="bg-zinc-50 dark:bg-zinc-950/40 border border-zinc-200 dark:border-zinc-855 rounded-2xl p-6 relative overflow-hidden">
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0068E6] dark:bg-blue-500 animate-pulse" />
                    <span className="text-[10px] uppercase font-bold tracking-widest text-zinc-400 dark:text-zinc-500">Dynamic Blueprint</span>
                  </div>

                  <div className="h-64 flex items-center justify-center mt-4">
                    {/* Interactive SVG Blueprint representing Solid Carbide Reamer/Hole Mill */}
                    <svg viewBox="0 0 450 180" className="w-full h-full text-zinc-405 dark:text-zinc-600">
                      <defs>
                        <linearGradient id="metal-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#8e9bb0" />
                          <stop offset="50%" stopColor="#d1d9e6" />
                          <stop offset="100%" stopColor="#5d6b7d" />
                        </linearGradient>
                        <linearGradient id="flute-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#7c8a9e" />
                          <stop offset="100%" stopColor="#3d4957" />
                        </linearGradient>
                        <pattern id="flutes-pattern" width="16" height="40" patternUnits="userSpaceOnUse">
                          <path d="M 0,10 Q 8,0 16,10 T 32,10" fill="none" stroke="currentColor" strokeWidth="2.5" />
                        </pattern>
                      </defs>

                      {/* Overall Length reference line l1 */}
                      <line 
                        x1="30" y1="150" x2="420" y2="150" 
                        stroke={focusedField === "overallLength" ? "#0068E6" : "currentColor"} 
                        strokeWidth={focusedField === "overallLength" ? "2.5" : "1.5"} 
                        strokeDasharray="4 4"
                      />
                      <path 
                        d="M 30,145 L 30,155 M 420,145 L 420,155 M 30,150 L 40,147 M 30,150 L 40,153 M 420,150 L 410,147 M 420,150 L 410,153" 
                        stroke={focusedField === "overallLength" ? "#0068E6" : "currentColor"} 
                        strokeWidth="1.5"
                      />
                      <text 
                        x="225" y="165" 
                        className={`text-[10px] font-bold text-center uppercase tracking-wider ${focusedField === "overallLength" ? "fill-[#0068E6] dark:fill-blue-400 text-xs" : "fill-zinc-400 dark:fill-zinc-500"}`}
                        textAnchor="middle"
                      >
                        l1: Overall Length ({formData.overallLength || "0"} mm)
                      </text>

                      {/* Flute Length reference line l2 */}
                      <line 
                        x1="270" y1="25" x2="420" y2="25" 
                        stroke={focusedField === "fluteLength" ? "#0068E6" : "currentColor"} 
                        strokeWidth={focusedField === "fluteLength" ? "2.5" : "1.5"} 
                        strokeDasharray="4 4"
                      />
                      <path 
                        d="M 270,20 L 270,30 M 420,20 L 420,30 M 270,25 L 280,22 M 270,25 L 280,28 M 420,25 L 410,22 M 420,25 L 410,28" 
                        stroke={focusedField === "fluteLength" ? "#0068E6" : "currentColor"} 
                        strokeWidth="1.5"
                      />
                      <text 
                        x="345" y="16" 
                        className={`text-[10px] font-bold uppercase tracking-wider ${focusedField === "fluteLength" ? "fill-[#0068E6] dark:fill-blue-400" : "fill-zinc-400 dark:fill-zinc-500"}`}
                        textAnchor="middle"
                      >
                        l2: Flutes ({formData.fluteLength || "0"} mm)
                      </text>

                      {/* Shank Dia reference line d2 */}
                      <line 
                        x1="15" y1="45" x2="15" y2="125" 
                        stroke={focusedField === "shankDia" ? "#0068E6" : "currentColor"} 
                        strokeWidth={focusedField === "shankDia" ? "2.5" : "1.5"} 
                        strokeDasharray="4 4"
                      />
                      <path 
                        d="M 10,45 L 20,45 M 10,125 L 20,125 M 15,45 L 12,55 M 15,45 L 18,55 M 15,125 L 12,115 M 15,125 L 18,115" 
                        stroke={focusedField === "shankDia" ? "#0068E6" : "currentColor"} 
                        strokeWidth="1.5"
                      />
                      <text 
                        x="8" y="90" 
                        className={`text-[10px] font-bold uppercase tracking-wider ${focusedField === "shankDia" ? "fill-[#0068E6] dark:fill-blue-400" : "fill-zinc-400 dark:fill-zinc-500"}`}
                        textAnchor="end"
                        alignmentBaseline="middle"
                      >
                        d2: Ø {formData.shankDia || "0"}
                      </text>

                      {/* Cutting Dia reference line d1 */}
                      <line 
                        x1="435" y1="35" x2="435" y2="135" 
                        stroke={focusedField === "dia" ? "#0068E6" : "currentColor"} 
                        strokeWidth={focusedField === "dia" ? "2.5" : "1.5"} 
                        strokeDasharray="4 4"
                      />
                      <path 
                        d="M 430,35 L 440,35 M 430,135 L 440,135 M 435,35 L 432,45 M 435,35 L 438,45 M 435,135 L 432,125 M 435,135 L 438,125" 
                        stroke={focusedField === "dia" ? "#0068E6" : "currentColor"} 
                        strokeWidth="1.5"
                      />
                      <text 
                        x="442" y="90" 
                        className={`text-[10px] font-bold uppercase tracking-wider ${focusedField === "dia" ? "fill-[#0068E6] dark:fill-blue-400" : "fill-zinc-400 dark:fill-zinc-500"}`}
                        textAnchor="start"
                        alignmentBaseline="middle"
                      >
                        d1: Ø {formData.dia || "0"}
                      </text>

                      {/* Tool Body drawing */}
                      {/* Shank */}
                      <rect x="30" y="45" width="160" height="80" fill="url(#metal-grad)" stroke="#C9D3DD" strokeWidth="1" />
                      
                      {/* Neck / Taper */}
                      <path d="M 190,45 L 230,42 L 270,35 L 270,135 L 230,128 L 190,125 Z" fill="url(#metal-grad)" stroke="#C9D3DD" strokeWidth="1" />
                      
                      {/* Cutting section (Flutes) */}
                      <rect x="270" y="35" width="150" height="100" fill="url(#flute-grad)" stroke="#C9D3DD" strokeWidth="1" />

                      {/* Tool specific visuals (Reamer lead vs Hole mill teeth) */}
                      {toolType === "reamer" ? (
                        // Beveled Reamer lead
                        <path d="M 410,35 L 420,40 L 420,130 L 410,135 Z" fill="#9CA3AF" />
                      ) : (
                        // Flat Hole Mill corner chamfer
                        <path d="M 415,35 L 420,38 L 420,132 L 415,135 Z" fill="#D1D5DB" />
                      )}

                      {/* Helical Flute lines */}
                      <path 
                        d="M 270,45 C 310,48 350,55 420,50 
                           M 270,65 C 310,68 350,75 420,70 
                           M 270,85 C 310,88 350,95 420,90 
                           M 270,105 C 310,108 350,115 420,110 
                           M 270,125 C 310,128 350,135 420,130" 
                        fill="none" 
                        stroke="#ffffff" 
                        strokeWidth="1.5" 
                        opacity="0.4"
                      />

                      {/* Etch Text simulation */}
                      <text 
                        x="110" y="90" 
                        fill="#374151" 
                        className="font-mono text-[6px] tracking-wide dark:fill-zinc-300" 
                        textAnchor="middle" 
                        opacity="0.7"
                      >
                        {formData.etch || "LASER MARKING"}
                      </text>
                    </svg>
                  </div>
                </div>

                {/* Engineering Tolerance fit chart & Reference Info */}
                <div className="bg-zinc-50/50 dark:bg-zinc-955/20 border border-zinc-200/80 dark:border-zinc-800/60 rounded-2xl p-6 space-y-4">
                  <h3 className="text-xs uppercase font-bold tracking-wider text-zinc-500 border-b border-zinc-200 dark:border-zinc-800 pb-2 flex items-center justify-between">
                    <span>Standard ISO Fits Reference</span>
                    <span className="text-[10px] text-[#0068E6] dark:text-blue-400 font-semibold font-mono">ISO 286</span>
                  </h3>
                  <div className="text-xs text-zinc-600 dark:text-zinc-400 space-y-3 font-mono">
                    <div className="flex justify-between border-b border-zinc-200/40 dark:border-zinc-800/40 pb-1.5">
                      <span>Reaming Tolerance:</span>
                      <span className="text-zinc-900 dark:text-white font-semibold">H7 / H8 (Precision Fits)</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-200/40 dark:border-zinc-800/40 pb-1.5">
                      <span>Shank Tolerance:</span>
                      <span className="text-zinc-900 dark:text-white font-semibold">h6 (ISO standard)</span>
                    </div>
                    <div className="flex justify-between border-b border-zinc-200/40 dark:border-zinc-800/40 pb-1.5">
                      <span>Recommended Helix:</span>
                      <span className="text-zinc-900 dark:text-white font-semibold">Spiral for blind holes, Straight for through</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Target Hardness Limit:</span>
                      <span className="text-zinc-900 dark:text-white font-semibold">Up to 65 HRC (Coated)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Panel: Technical Request Form utilizing space smartly */}
              <div className="lg:col-span-7">
                <div className="bg-zinc-50/30 dark:bg-zinc-950/10 border border-zinc-200/60 dark:border-zinc-800/40 rounded-2xl p-6 md:p-8 space-y-8">
                  <form onSubmit={handleSubmit} className="space-y-8">
                    
                    {/* Geometrical Parameters Section */}
                    <div className="space-y-5">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-550 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                        <span className="text-[#0068E6] dark:text-blue-400 font-mono">01.</span> Geometrical Dimensions
                      </h3>
                      
                      {/* Dimension input fields grouped to utilize space */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        
                        {/* Cutting Diameter */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                            Cutting Ø (d1) <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type="number"
                              name="dia"
                              step="0.01"
                              required
                              value={formData.dia}
                              onChange={handleChange}
                              onFocus={() => setFocusedField("dia")}
                              onBlur={() => setFocusedField(null)}
                              className={`w-full text-sm font-mono px-3 py-2.5 bg-white dark:bg-zinc-950 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white ${
                                errors.dia ? "border-red-500" : "border-zinc-200 dark:border-zinc-800"
                              }`}
                            />
                            <span className="absolute right-3 top-2.5 text-xs text-zinc-400 dark:text-zinc-500 font-mono">mm</span>
                          </div>
                          {errors.dia && <p className="text-[10px] text-red-500 font-semibold">{errors.dia}</p>}
                        </div>

                        {/* Shank Diameter */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                            Shank Ø (d2) <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type="number"
                              name="shankDia"
                              step="0.1"
                              required
                              value={formData.shankDia}
                              onChange={handleChange}
                              onFocus={() => setFocusedField("shankDia")}
                              onBlur={() => setFocusedField(null)}
                              className={`w-full text-sm font-mono px-3 py-2.5 bg-white dark:bg-zinc-955 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white ${
                                errors.shankDia ? "border-red-500" : "border-zinc-200 dark:border-zinc-800"
                              }`}
                            />
                            <span className="absolute right-3 top-2.5 text-xs text-zinc-400 dark:text-zinc-500 font-mono">mm</span>
                          </div>
                          {errors.shankDia && <p className="text-[10px] text-red-500 font-semibold">{errors.shankDia}</p>}
                        </div>

                        {/* Flute Length */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-350">
                            Flutes (l2) <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type="number"
                              name="fluteLength"
                              step="0.1"
                              required
                              value={formData.fluteLength}
                              onChange={handleChange}
                              onFocus={() => setFocusedField("fluteLength")}
                              onBlur={() => setFocusedField(null)}
                              className={`w-full text-sm font-mono px-3 py-2.5 bg-white dark:bg-zinc-955 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white ${
                                errors.fluteLength ? "border-red-500" : "border-zinc-200 dark:border-zinc-800"
                              }`}
                            />
                            <span className="absolute right-3 top-2.5 text-xs text-zinc-405 dark:text-zinc-500 font-mono">mm</span>
                          </div>
                          {errors.fluteLength && <p className="text-[10px] text-red-500 font-semibold">{errors.fluteLength}</p>}
                        </div>

                        {/* Overall Length */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                            Overall (l1) <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <input
                              type="number"
                              name="overallLength"
                              step="0.1"
                              required
                              value={formData.overallLength}
                              onChange={handleChange}
                              onFocus={() => setFocusedField("overallLength")}
                              onBlur={() => setFocusedField(null)}
                              className={`w-full text-sm font-mono px-3 py-2.5 bg-white dark:bg-zinc-955 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white ${
                                errors.overallLength ? "border-red-500" : "border-zinc-200 dark:border-zinc-800"
                              }`}
                            />
                            <span className="absolute right-3 top-2.5 text-xs text-zinc-400 dark:text-zinc-500 font-mono">mm</span>
                          </div>
                          {errors.overallLength && <p className="text-[10px] text-red-500 font-semibold">{errors.overallLength}</p>}
                        </div>

                      </div>
                    </div>

                    {/* Technical Specifications Section */}
                    <div className="space-y-5">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                        <span className="text-[#0068E6] dark:text-blue-400 font-mono">02.</span> Cutting Configuration
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Helix/Cutting Type */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">Helix Geometry</label>
                          <select
                            name="helixType"
                            value={formData.helixType}
                            onChange={handleChange}
                            className="w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white"
                          >
                            <option value="Right-Hand Spiral, Left-Hand Cut (Standard)">Right-Hand Spiral, Left-Hand Cut (Standard)</option>
                            <option value="Left-Hand Spiral, Left-Hand Cut">Left-Hand Spiral, Left-Hand Cut</option>
                            <option value="Straight Flute (Standard for Cast Iron)">Straight Flute</option>
                          </select>
                        </div>

                        {/* Number of Flutes */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">Number of Flutes (z)</label>
                          <select
                            name="flutes"
                            value={formData.flutes}
                            onChange={handleChange}
                            className="w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white"
                          >
                            <option value="2">2 Flutes</option>
                            <option value="3">3 Flutes</option>
                            <option value="4">4 Flutes (Standard Hole Mill)</option>
                            <option value="6">6 Flutes (Standard Reamer)</option>
                            <option value="8">8 Flutes</option>
                            <option value="10">10 Flutes</option>
                          </select>
                        </div>

                        {/* Shank Configuration */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">Shank Standard</label>
                          <select
                            name="shankType"
                            value={formData.shankType}
                            onChange={handleChange}
                            className="w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white"
                          >
                            <option value="DIN 6535-HA (Straight Cylindrical)">DIN 6535-HA (Cylindrical)</option>
                            <option value="DIN 6535-HB (Weldon Flat)">DIN 6535-HB (Weldon Flat)</option>
                            <option value="DIN 6535-HE (Whistle Notch)">DIN 6535-HE (Whistle Notch)</option>
                          </select>
                        </div>

                        {/* Internal Coolant Options */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">Coolant Flow</label>
                          <select
                            name="coolant"
                            value={formData.coolant}
                            onChange={handleChange}
                            className="w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white"
                          >
                            <option value="Solid (External Coolant)">Solid (External Coolant)</option>
                            <option value="Axial Through-Coolant">Axial Through-Coolant</option>
                            <option value="Radial/Lateral Through-Coolant">Radial/Lateral Through-Coolant</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Tolerance & Material Specifications */}
                    <div className="space-y-5">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                        <span className="text-[#0068E6] dark:text-blue-400 font-mono">03.</span> Fits, Materials & Coatings
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* H7 Tolerance */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">Hole Tolerance Fit</label>
                          <input
                            type="text"
                            name="tolerance"
                            value={formData.tolerance}
                            onChange={handleChange}
                            placeholder="e.g. H7, H8 or exact range in mm"
                            className="w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white"
                          />
                        </div>

                        {/* Hardness */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">Workpiece Hardness</label>
                          <input
                            type="text"
                            name="hardness"
                            value={formData.hardness}
                            onChange={handleChange}
                            required
                            placeholder="e.g. Up to 45 HRC"
                            className="w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white"
                          />
                        </div>

                        {/* Premium Coatings */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">Coating Preference</label>
                          <select
                            name="coating"
                            value={formData.coating}
                            onChange={handleChange}
                            className="w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white"
                          >
                            <option value="Uncoated/Bright Finish">Uncoated/Bright Finish</option>
                            <option value="AlTiN (Nano-Coated)">AlTiN (High Thermo-Stability)</option>
                            <option value="TiAlN (Multilayer)">TiAlN (High Wear-Resistance)</option>
                            <option value="TiN (Titanium Nitride)">TiN (General Purpose)</option>
                            <option value="DLC (Diamond-Like Carbon)">DLC (Aluminum & Non-Ferrous)</option>
                          </select>
                        </div>

                        {/* Workpiece ISO Group */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">Workpiece ISO Group</label>
                          <select
                            name="materialGroup"
                            value={formData.materialGroup}
                            onChange={handleChange}
                            className="w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white"
                          >
                            <option value="Steel & Alloys (<30 HRC)">Steel & Alloys (&lt;30 HRC) [ISO P]</option>
                            <option value="Stainless Steels [ISO M]">Stainless Steels [ISO M]</option>
                            <option value="Cast Iron (GG / GGG) [ISO K]">Cast Iron (GG / GGG) [ISO K]</option>
                            <option value="Alloys & Non-Ferrous [ISO N]">Aluminum, Copper & Non-Ferrous [ISO N]</option>
                            <option value="Superalloys / Titanium [ISO S]">Superalloys & Titanium [ISO S]</option>
                            <option value="Hardened Steel (>50 HRC) [ISO H]">Hardened Steels [ISO H]</option>
                          </select>
                        </div>

                        {/* Custom Etch */}
                        <div className="sm:col-span-2 space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">Laser Etching Label</label>
                          <input
                            type="text"
                            name="etch"
                            value={formData.etch}
                            onChange={handleChange}
                            onFocus={() => setFocusedField("etch")}
                            onBlur={() => setFocusedField(null)}
                            placeholder="Text to laser mark on the shank (e.g. part number, company logo ID)"
                            className="w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Corporate Account Details */}
                    <div className="space-y-5">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
                        <span className="text-[#0068E6] dark:text-blue-400 font-mono">04.</span> Corporate / Contact Details
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Company Name */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                            Company Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            className={`w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white ${
                              errors.companyName ? "border-red-500" : "border-zinc-200 dark:border-zinc-850"
                            }`}
                          />
                          {errors.companyName && <p className="text-[10px] text-red-500 font-semibold">{errors.companyName}</p>}
                        </div>

                        {/* Contact Person Name */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                            Contact Person <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="contactName"
                            value={formData.contactName}
                            onChange={handleChange}
                            className={`w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white ${
                              errors.contactName ? "border-red-500" : "border-zinc-200 dark:border-zinc-850"
                            }`}
                          />
                          {errors.contactName && <p className="text-[10px] text-red-500 font-semibold">{errors.contactName}</p>}
                        </div>

                        {/* Corporate Email */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                            Business Email <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="email"
                            name="contactEmail"
                            value={formData.contactEmail}
                            onChange={handleChange}
                            className={`w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white ${
                              errors.contactEmail ? "border-red-500" : "border-zinc-200 dark:border-zinc-855"
                            }`}
                          />
                          {errors.contactEmail && <p className="text-[10px] text-red-500 font-semibold">{errors.contactEmail}</p>}
                        </div>

                        {/* Contact Phone */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                            Phone Number <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            name="contactPhone"
                            value={formData.contactPhone}
                            onChange={handleChange}
                            className={`w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white ${
                              errors.contactPhone ? "border-red-500" : "border-zinc-200 dark:border-zinc-850"
                            }`}
                          />
                          {errors.contactPhone && <p className="text-[10px] text-red-500 font-semibold">{errors.contactPhone}</p>}
                        </div>

                        {/* Order Quantity */}
                        <div className="space-y-1">
                          <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                            Required Quantity <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="number"
                            name="quantity"
                            min="1"
                            value={formData.quantity}
                            onChange={handleChange}
                            className={`w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-zinc-900 dark:text-white ${
                              errors.quantity ? "border-red-500" : "border-zinc-200 dark:border-zinc-850"
                            }`}
                          />
                          {errors.quantity && <p className="text-[10px] text-red-500 font-semibold">{errors.quantity}</p>}
                        </div>
                      </div>
                    </div>

                    {/* Additional notes textarea */}
                    <div className="space-y-2">
                      <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">Engineering Remarks / Special Chamfer Requirements</label>
                      <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Include specific geometries like corner radii, step reamer requirements, back taper ratios, clearance angles, or high precision fit requirements..."
                        className="w-full text-sm px-3 py-2.5 bg-white dark:bg-zinc-955 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none font-sans text-zinc-900 dark:text-white"
                      />
                    </div>

                    {/* Submit Action */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[#0068E6] hover:bg-[#0047B8] text-white font-bold text-sm tracking-wider uppercase py-4 rounded-lg transition-all active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            <span>Validating Spec Sheet...</span>
                          </>
                        ) : (
                          <>
                            <i className="ri-send-plane-fill" />
                            <span>Submit Specification Sheet for Evaluation</span>
                          </>
                        )}
                      </button>
                    </div>

                  </form>
                </div>
              </div>
              
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
