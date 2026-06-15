"use client";

import React, { useState, FormEvent } from "react";
import Image from "next/image";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    department: "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Full name is required";
    if (!formData.email.trim()) {
      errors.email = "Corporate email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) errors.phone = "Phone number is required";
    if (!formData.company.trim()) errors.company = "Company name is required";
    if (!formData.department) errors.department = "Please select a department";
    if (!formData.message.trim()) errors.message = "Message details are required";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFormSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API request validation
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleResetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      department: "",
      message: "",
    });
    setFormErrors({});
    setIsSuccess(false);
  };

  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans flex flex-col overflow-hidden pb-24">
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 40s linear infinite;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.35; transform: scale(1.08); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }
        @keyframes laser-sweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-laser-sweep {
          animation: laser-sweep 4.5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>

      {/* ═══════════ FULL-WIDTH HERO SECTION ═══════════ */}
      <section className="relative w-full h-[360px] md:h-[400px] bg-zinc-950 flex items-center justify-center overflow-hidden border-b border-zinc-200/10 dark:border-zinc-800/50 animate-fade-in">

        {/* Background Layer 1: Cover Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/dealership_bg.png"
            alt="LexusTec CNC Precision Machining"
            fill
            className="object-cover object-center opacity-25 dark:opacity-15 mix-blend-overlay grayscale"
            priority
          />
        </div>

        {/* Background Layer 2: Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/95 via-zinc-950/75 to-zinc-950/95 pointer-events-none z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/40 pointer-events-none z-10" />

        {/* Background Layer 3: Rotating Calibration Dial */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] border border-primary/15 dark:border-primary/25 rounded-full animate-spin-slow opacity-50 pointer-events-none z-10">
          <div className="absolute inset-12 border border-dashed border-zinc-500/10 dark:border-zinc-700/20 rounded-full" />
          <div className="absolute inset-28 border border-zinc-500/5 dark:border-zinc-700/10 rounded-full" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-primary/40 dark:bg-primary/60 rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-indigo-500/40 dark:bg-indigo-500/60 rounded-full" />
        </div>

        {/* Ambient Radial Glow Blurs */}
        <div className="absolute top-12 left-1/4 w-[500px] h-[300px] bg-primary/10 rounded-full blur-[130px] animate-pulse-slow pointer-events-none z-10" />
        <div className="absolute bottom-12 right-1/4 w-[400px] h-[300px] bg-indigo-500/10 rounded-full blur-[110px] animate-pulse-slow pointer-events-none z-10" style={{ animationDelay: "2s" }} />

        {/* Horizontal Laser Line & Watermark */}
        <div className="absolute top-[45%] left-0 right-0 w-full pointer-events-none z-10 select-none overflow-hidden flex flex-col items-center justify-center">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent blur-[0.5px]" />
          <div className="absolute w-[300px] h-[30px] bg-primary/15 rounded-full blur-[20px]" />
          <span className="text-[55px] sm:text-[80px] md:text-[110px] font-black tracking-[0.18em] text-white/10 dark:text-white/[0.07] uppercase select-none leading-none -mt-[28px] sm:-mt-[40px] md:-mt-[55px]">
            LEXUSTEC
          </span>
        </div>

        {/* Technical Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08] bg-[radial-gradient(#1294D2_1.5px,transparent_1px)] [background-size:24px_24px] pointer-events-none z-10" />

        {/* Center Text Panel */}
        <div className="relative z-20 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center h-full text-white pb-28 sm:pb-36">
          <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.15] mb-5 max-w-3xl drop-shadow-md">
            Contact Us
          </h1>

          <p className="text-xs md:text-sm text-zinc-300 max-w-2xl mb-0 leading-relaxed font-semibold drop-shadow min-h-[40px] flex items-center justify-center">
            Connect directly with our specialized engineering divisions. Review live response times and routing compliance below.
          </p>
        </div>

        {/* Glassmorphic Telemetry Stats Footer Overlay */}
        <div className="absolute bottom-0 left-0 right-0 w-full bg-zinc-950/70 border-t border-white/10 backdrop-blur-md z-20 py-2.5 sm:py-3 px-6 select-none">
          <div className="max-w-5xl mx-auto grid grid-cols-4 gap-2 md:gap-4 text-center divide-x divide-white/5">
            {/* Stat 1 */}
            <div className="group/stat flex flex-col justify-center transition-all duration-300 hover:scale-[1.04]">
              <div className="text-sm sm:text-base md:text-2xl font-black text-emerald-400 transition-all duration-300 drop-shadow-sm group-hover/stat:text-emerald-300 flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping hidden sm:inline-block" />
                ONLINE
              </div>
              <div className="text-[7px] sm:text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-zinc-400 transition-colors group-hover/stat:text-white mt-0.5 sm:mt-1">Global Queue</div>
            </div>
            {/* Stat 2 */}
            <div className="group/stat flex flex-col justify-center transition-all duration-300 hover:scale-[1.04] pl-2">
              <div className="text-sm sm:text-base md:text-2xl font-black text-primary transition-all duration-300 drop-shadow-sm group-hover/stat:text-blue-400">&lt; 24h</div>
              <div className="text-[7px] sm:text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-zinc-400 transition-colors group-hover/stat:text-white mt-0.5 sm:mt-1">Dealer SLA</div>
            </div>
            {/* Stat 3 */}
            <div className="group/stat flex flex-col justify-center transition-all duration-300 hover:scale-[1.04] pl-2">
              <div className="text-sm sm:text-base md:text-2xl font-black text-primary transition-all duration-300 drop-shadow-sm group-hover/stat:text-blue-400">98.6%</div>
              <div className="text-[7px] sm:text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-zinc-400 transition-colors group-hover/stat:text-white mt-0.5 sm:mt-1">CAD Compliance</div>
            </div>
            {/* Stat 4 */}
            <div className="group/stat flex flex-col justify-center transition-all duration-300 hover:scale-[1.04] pl-2">
              <div className="text-sm sm:text-base md:text-2xl font-black text-primary transition-all duration-300 drop-shadow-sm group-hover/stat:text-blue-400">Live</div>
              <div className="text-[7px] sm:text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-zinc-400 transition-colors group-hover/stat:text-white mt-0.5 sm:mt-1">Office (Gurugram)</div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════ PAGE BODY CONTENT ═══════════ */}
      {/* Dynamic Grid Overlay & Glowing Orbs for body */}
      <div className="absolute top-[400px] inset-x-0 bottom-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[300px] bg-primary/10 dark:bg-primary/15 rounded-full blur-[110px]" />
        <div className="absolute top-2/3 right-1/4 w-[400px] h-[300px] bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.04] dark:opacity-[0.08] bg-[radial-gradient(#1294D2_1.5px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10 pt-16">

        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Contact info stack (Redesigned as Dark Telemetry Cards) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Sales Card */}
            <div className="bg-zinc-900 dark:bg-zinc-900/95 text-white border border-zinc-800 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between shadow-xl hover:border-primary/40 hover:scale-[1.01] transition-all duration-300 group">
              {/* Rotating Mini Calibration Dial backdrop */}
              <div className="absolute -right-12 -bottom-12 w-28 h-28 border border-primary/10 rounded-full animate-spin-slow pointer-events-none z-0" />
              
              <div className="relative z-10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-zinc-100 group-hover:text-primary transition-colors">
                      Dealer Relations & Sales
                    </h3>
                    <span className="text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400">
                      Channel
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-semibold">
                    Discuss margins, order configurations, territorial exclusivity, and wholesale logistics SLAs.
                  </p>
                  <div className="pt-2 text-xs font-bold space-y-1 border-t border-zinc-800/80">
                    <a href="mailto:partners@lexustec.com" className="text-primary hover:underline block">
                      partners@lexustec.com
                    </a>
                    <a href="tel:+919217669145" className="text-zinc-355 hover:text-white block transition-colors">
                      +91 92176 69145
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Tooling Card */}
            <div className="bg-zinc-900 dark:bg-zinc-900/95 text-white border border-zinc-800 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between shadow-xl hover:border-primary/40 hover:scale-[1.01] transition-all duration-300 group">
              {/* Rotating Mini Calibration Dial backdrop */}
              <div className="absolute -right-12 -bottom-12 w-28 h-28 border border-emerald-500/10 rounded-full animate-spin-slow pointer-events-none z-0" />
              
              <div className="relative z-10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-500 transition-all duration-300 shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-zinc-100 group-hover:text-emerald-400 transition-colors">
                      CAD/CAM & Technical Tooling
                    </h3>
                    <span className="text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      Engineering
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-semibold">
                    Speeds, feeds, carbide compatibility parameters, workpiece recommendations, and custom blueprint reviews.
                  </p>
                  <div className="pt-2 text-xs font-bold border-t border-zinc-800/80">
                    <a href="mailto:tech@lexustec.com" className="text-emerald-400 hover:underline block">
                      tech@lexustec.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Corporate Location Card */}
            <div className="bg-zinc-900 dark:bg-zinc-900/95 text-white border border-zinc-800 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between shadow-xl hover:border-primary/40 hover:scale-[1.01] transition-all duration-300 group">
              {/* Rotating Mini Calibration Dial backdrop */}
              <div className="absolute -right-12 -bottom-12 w-28 h-28 border border-amber-500/10 rounded-full animate-spin-slow pointer-events-none z-0" />
              
              <div className="relative z-10 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-white group-hover:border-amber-500 transition-all duration-300 shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div className="space-y-2 flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-black text-zinc-100 group-hover:text-amber-400 transition-colors">
                      Corporate Headquarters
                    </h3>
                    <span className="text-[8px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400">
                      Office
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-relaxed font-semibold">
                    Gurugram, Haryana, India.<br />
                    Business Operations: Mon - Fri (09:00 AM - 06:00 PM IST)
                  </p>
                  <div className="pt-2 text-[8px] font-bold text-zinc-500 uppercase tracking-widest border-t border-zinc-800/80">
                    Timezone: Asia/Kolkata (GMT+5:30)
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Input Form */}
          <div className="lg:col-span-7 bg-white/95 dark:bg-zinc-900/90 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800/80 rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-primary/30">
            {/* Subtle light decoration inside form */}
            <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

            {isSuccess ? (
              <div className="text-center py-12 px-4 animate-fade-in">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-extrabold text-zinc-950 dark:text-zinc-50 mb-3">
                  Inquiry Dispatched Successfully
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed mb-8 font-medium">
                  Your message has been routed to the appropriate department. Our specialist channel managers or tooling engineers will reach out to you within 24 business hours.
                </p>
                <button
                  onClick={handleResetForm}
                  className="px-6 py-2.5 bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-xs rounded-xl transition-all duration-300"
                >
                  Submit New Inquiry
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8 text-left">
                  <h2 className="text-2xl font-extrabold text-zinc-950 dark:text-zinc-50 mb-2">
                    Inquiry Submission Portal
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
                    Fill out the technical scope parameters below. All queries are audited and routed securely.
                  </p>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. John Doe"
                        className={`w-full px-4 py-2.5 bg-stone-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all ${
                          formErrors.name
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-zinc-200 dark:border-zinc-800/80 focus:ring-1 focus:ring-primary focus:border-primary"
                        }`}
                      />
                      {formErrors.name && (
                        <span className="text-[10px] text-red-500 font-bold block">{formErrors.name}</span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="e.g. j.doe@company.com"
                        className={`w-full px-4 py-2.5 bg-stone-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all ${
                          formErrors.email
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-zinc-200 dark:border-zinc-800/80 focus:ring-1 focus:ring-primary focus:border-primary"
                        }`}
                      />
                      {formErrors.email && (
                        <span className="text-[10px] text-red-500 font-bold block">{formErrors.email}</span>
                      )}
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        Phone Number *
                      </label>
                      <input
                        type="text"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="e.g. +91 00000 00000"
                        className={`w-full px-4 py-2.5 bg-stone-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all ${
                          formErrors.phone
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-zinc-200 dark:border-zinc-800/80 focus:ring-1 focus:ring-primary focus:border-primary"
                        }`}
                      />
                      {formErrors.phone && (
                        <span className="text-[10px] text-red-500 font-bold block">{formErrors.phone}</span>
                      )}
                    </div>

                    {/* Company */}
                    <div className="space-y-1.5">
                      <label htmlFor="company" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="e.g. Acme Machining Ltd."
                        className={`w-full px-4 py-2.5 bg-stone-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all ${
                          formErrors.company
                            ? "border-red-500 focus:ring-1 focus:ring-red-500"
                            : "border-zinc-200 dark:border-zinc-800/80 focus:ring-1 focus:ring-primary focus:border-primary"
                        }`}
                      />
                      {formErrors.company && (
                        <span className="text-[10px] text-red-500 font-bold block">{formErrors.company}</span>
                      )}
                    </div>
                  </div>

                  {/* Target Department dropdown */}
                  <div className="space-y-1.5">
                    <label htmlFor="department" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      Routing Target Department *
                    </label>
                    <select
                      id="department"
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-2.5 bg-stone-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all ${
                        formErrors.department
                          ? "border-red-500 focus:ring-1 focus:ring-red-500"
                          : "border-zinc-200 dark:border-zinc-800/80 focus:ring-1 focus:ring-primary focus:border-primary"
                      }`}
                    >
                      <option value="">Select Department</option>
                      <option value="Sales">Dealer Relations & Wholesale Channel Sales</option>
                      <option value="Technical">Technical Tooling Design & CAD/CAM Specifications</option>
                      <option value="Logistics">Logistics SLA & Order Dispatch Center</option>
                      <option value="General">General Corporate Inquiry</option>
                    </select>
                    {formErrors.department && (
                      <span className="text-[10px] text-red-500 font-bold block">{formErrors.department}</span>
                    )}
                  </div>

                  {/* Message details */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                      Message details *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please details your product requirements, tooling specifications, or distributor regions here."
                      className={`w-full px-4 py-2.5 bg-stone-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all resize-none ${
                        formErrors.message
                          ? "border-red-500 focus:ring-1 focus:ring-red-500"
                          : "border-zinc-200 dark:border-zinc-800/80 focus:ring-1 focus:ring-primary focus:border-primary"
                      }`}
                    />
                    {formErrors.message && (
                      <span className="text-[10px] text-red-500 font-bold block">{formErrors.message}</span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-primary hover:bg-primary/90 text-white border border-primary/20 hover:border-primary/50 text-xs font-extrabold tracking-wider uppercase rounded-xl transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Routing Message...
                        </>
                      ) : (
                        "Dispatch Inquiry"
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
