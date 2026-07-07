"use client";

import React, { useState, FormEvent, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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
    <div className="relative min-h-screen dark:bg-zinc-950 font-sans flex flex-col overflow-hidden">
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
        @keyframes float-particle {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); opacity: 0.3; }
          25% { transform: translateY(-20px) translateX(10px) scale(1.2); opacity: 0.6; }
          50% { transform: translateY(-35px) translateX(-5px) scale(1); opacity: 0.4; }
          75% { transform: translateY(-15px) translateX(-15px) scale(0.8); opacity: 0.7; }
        }
        @keyframes hero-text-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes hero-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes stat-slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .hero-text-up {
          animation: hero-text-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .hero-text-up-delay-1 {
          animation: hero-text-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards;
          opacity: 0;
        }
        .hero-text-up-delay-2 {
          animation: hero-text-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
          opacity: 0;
        }
        .hero-text-up-delay-3 {
          animation: hero-text-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.45s forwards;
          opacity: 0;
        }
        .hero-fade-in {
          animation: hero-fade-in 1.2s ease forwards;
        }
        .hero-fade-in-delay {
          animation: hero-fade-in 1.2s ease 0.6s forwards;
          opacity: 0;
        }
        .stat-slide-up-1 { animation: stat-slide-up 0.6s ease 0.3s forwards; opacity: 0; }
        .stat-slide-up-2 { animation: stat-slide-up 0.6s ease 0.45s forwards; opacity: 0; }
        .stat-slide-up-3 { animation: stat-slide-up 0.6s ease 0.6s forwards; opacity: 0; }
        .stat-slide-up-4 { animation: stat-slide-up 0.6s ease 0.75s forwards; opacity: 0; }
        .shimmer-line {
          background: linear-gradient(90deg, transparent, rgba(18, 148, 210, 0.15), transparent);
          background-size: 200% 100%;
          animation: shimmer 3s ease-in-out infinite;
        }
      `}</style>

      {/* ═══════════ PREMIUM HERO SECTION ═══════════ */}
      <section className="relative w-full min-h-[480px] md:min-h-[520px] bg-zinc-950 flex items-center justify-center overflow-hidden">

        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src={`${IMAGE_BASE_URL}/dealership_bg.png`}
            alt="LexusTec Dealership Network"
            fill
            className="object-cover object-center opacity-20 dark:opacity-10 mix-blend-overlay grayscale"
            priority
          />
        </div>

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950/95 via-zinc-950/70 to-zinc-950/95 pointer-events-none z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950/60 pointer-events-none z-[1]" />

        {/* Rotating Calibration Circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-primary/10 rounded-full animate-spin-slow opacity-40 pointer-events-none z-[2]">
          <div className="absolute inset-14 border border-dashed border-zinc-600/10 rounded-full" />
          <div className="absolute inset-32 border border-zinc-600/5 rounded-full" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-primary/50 rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-indigo-400/40 rounded-full" />
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-2 h-2 bg-emerald-400/30 rounded-full" />
        </div>

        {/* Floating Particles */}
        {mounted && (
          <div className="absolute inset-0 z-[2] pointer-events-none hero-fade-in">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-primary/30"
                style={{
                  width: `${3 + (i % 3) * 2}px`,
                  height: `${3 + (i % 3) * 2}px`,
                  top: `${15 + i * 13}%`,
                  left: `${10 + i * 14}%`,
                  animation: `float-particle ${6 + i * 1.2}s ease-in-out infinite`,
                  animationDelay: `${i * 0.7}s`,
                }}
              />
            ))}
          </div>
        )}

        {/* Ambient Glow */}
        <div className="absolute top-8 left-1/4 w-[500px] h-[280px] bg-primary/8 rounded-full blur-[140px] animate-pulse-slow pointer-events-none z-[2]" />
        <div className="absolute bottom-16 right-1/4 w-[400px] h-[280px] bg-indigo-500/6 rounded-full blur-[120px] animate-pulse-slow pointer-events-none z-[2]" style={{ animationDelay: "3s" }} />

        {/* Dot Grid Overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#1294D2_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none z-[2]" />

        {/* Horizontal Shimmer Line */}
        <div className="absolute top-[55%] left-0 right-0 h-[1px] shimmer-line pointer-events-none z-[3]" />

        {/* LEXUSTEC Watermark */}
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[60px] sm:text-[90px] md:text-[130px] font-black tracking-[0.22em] text-white/[0.03] uppercase select-none leading-none pointer-events-none z-[2]">
          LEXUSTEC
        </span>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center justify-center pt-8 pb-36 sm:pb-40">

          {/* Breadcrumb */}
          <nav className="hero-text-up mb-6 flex items-center gap-2 text-[11px] font-semibold text-zinc-500 uppercase tracking-widest">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <svg className="w-3 h-3 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-zinc-300">Contact</span>
          </nav>

          {/* Badge */}
          <div className="hero-text-up-delay-1 mb-5">
            <span className="inline-flex items-center gap-2 text-[10px] md:text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              We&apos;re Ready to Connect
            </span>
          </div>

          {/* Heading */}
          <h1 className="hero-text-up-delay-2 text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1] mb-5 max-w-3xl text-white">
            Get in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-primary">
              Touch
            </span>
          </h1>

          {/* Subtitle */}
          <p className="hero-text-up-delay-3 text-sm md:text-base text-zinc-400 max-w-2xl leading-relaxed font-medium">
            Connect with our specialized engineering and dealer relations teams.
            We respond to every inquiry within 24 business hours with precision-grade attention.
          </p>
        </div>

        {/* Glassmorphic Stat Cards Footer */}
        <div className="absolute bottom-0 left-0 right-0 w-full z-20">
          {/* Top border shimmer */}
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          <div className="bg-zinc-950/80 backdrop-blur-xl border-t border-white/5 py-4 sm:py-5 px-6">
            <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">

              {/* Stat 1 */}
              <div className="stat-slide-up-1 group/stat flex items-center gap-3 sm:justify-center">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 group-hover/stat:bg-emerald-500/20 transition-colors">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <div>
                  <div className="text-sm sm:text-base font-black text-emerald-400 leading-none">ONLINE</div>
                  <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mt-0.5">Global Queue</div>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="stat-slide-up-2 group/stat flex items-center gap-3 sm:justify-center">
                <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover/stat:bg-primary/20 transition-colors">
                  <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <div className="text-sm sm:text-base font-black text-primary leading-none">&lt; 24h</div>
                  <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mt-0.5">Response SLA</div>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="stat-slide-up-3 group/stat flex items-center gap-3 sm:justify-center">
                <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover/stat:bg-primary/20 transition-colors">
                  <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div>
                  <div className="text-sm sm:text-base font-black text-primary leading-none">98.6%</div>
                  <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mt-0.5">Satisfaction</div>
                </div>
              </div>

              {/* Stat 4 */}
              <div className="stat-slide-up-4 group/stat flex items-center gap-3 sm:justify-center">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 group-hover/stat:bg-amber-500/20 transition-colors">
                  <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </div>
                <div>
                  <div className="text-sm sm:text-base font-black text-amber-400 leading-none">Gurugram</div>
                  <div className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-zinc-500 mt-0.5">HQ Office</div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </section>

      {/* ═══════════ PAGE BODY ═══════════ */}
      {/* Background decoration for body */}
      <div className="absolute top-[520px] inset-x-0 bottom-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[300px] bg-primary/8 dark:bg-primary/12 rounded-full blur-[120px]" />
        <div className="absolute top-2/3 right-1/4 w-[400px] h-[300px] bg-indigo-500/6 dark:bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.025] dark:opacity-[0.05] bg-[radial-gradient(#1294D2_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      {/* Section Header */}
      <div className="max-w-6xl mx-auto px-6 w-full pt-16 pb-2">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-1 h-8 rounded-full bg-gradient-to-b from-primary to-blue-600" />
          <h2 className="text-lg md:text-xl font-extrabold text-zinc-900 dark:text-zinc-100 tracking-tight">
            Reach Our Teams
          </h2>
        </div>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium ml-[19px] max-w-lg">
          Choose the right channel for your inquiry — sales, technical, or general — and we&apos;ll route you to the right specialist.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10 pt-6 pb-24">

        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* ── Left Column: Contact Cards ── */}
          <div className="lg:col-span-5 space-y-5">

            {/* Sales Card */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-0 relative overflow-hidden shadow-lg hover:shadow-xl hover:border-primary/30 transition-all duration-300 group">
              {/* Top accent stripe */}
              <div className="h-1 w-full bg-gradient-to-r from-primary via-blue-400 to-primary" />
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all duration-300 shrink-0 mt-0.5">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <h3 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100 group-hover:text-primary transition-colors">
                        Dealer Relations & Sales
                      </h3>
                      <span className="text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary shrink-0">
                        Channel
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium mb-3">
                      Discuss margins, order configurations, territorial exclusivity, and wholesale logistics SLAs.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                      <a href="mailto:partners@lexustec.com" className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        partners@lexustec.com
                      </a>
                      <a href="tel:+919217669145" className="text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:text-primary transition-colors inline-flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        +91 92176 69145
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Tooling Card */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-0 relative overflow-hidden shadow-lg hover:shadow-xl hover:border-emerald-500/30 transition-all duration-300 group">
              <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-500" />
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white group-hover:border-emerald-500 transition-all duration-300 shrink-0 mt-0.5">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <h3 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100 group-hover:text-emerald-500 transition-colors">
                        CAD/CAM & Technical Tooling
                      </h3>
                      <span className="text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 shrink-0">
                        Engineering
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium mb-3">
                      Speeds, feeds, carbide compatibility, workpiece recommendations, and custom blueprint reviews.
                    </p>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                      <a href="mailto:tech@lexustec.com" className="text-xs font-bold text-emerald-500 hover:underline inline-flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                        tech@lexustec.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Corporate Location Card */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-0 relative overflow-hidden shadow-lg hover:shadow-xl hover:border-amber-500/30 transition-all duration-300 group">
              <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-amber-400 to-orange-500" />
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-white group-hover:border-amber-500 transition-all duration-300 shrink-0 mt-0.5">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-1.5">
                      <h3 className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100 group-hover:text-amber-500 transition-colors">
                        Corporate Headquarters
                      </h3>
                      <span className="text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 shrink-0">
                        Office
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium mb-3">
                      Gurugram, Haryana, India<br />
                      Business Hours: Mon – Fri, 09:00 AM – 06:00 PM IST
                    </p>
                    <div className="flex items-center gap-2 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                      <svg className="w-3.5 h-3.5 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-500 uppercase tracking-widest">
                        Timezone: Asia/Kolkata (GMT+5:30)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Card */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-lg">
              <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center gap-2">
                <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" /></svg>
                <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Our Location</span>
              </div>
              <div className="relative w-full h-[180px] bg-zinc-100 dark:bg-zinc-800">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224346.54004870898!2d76.82493507!3d28.4594965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d19d582e38859%3A0x2cf5fe8e5c64b1e!2sGurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="180"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="LexusTec Office Location"
                  className="absolute inset-0"
                />
              </div>
            </div>

          </div>

          {/* ── Right Column: Contact Form ── */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-zinc-900/95 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl relative overflow-hidden transition-all duration-300 hover:border-primary/25">
              {/* Subtle form decoration */}
              <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />

              {/* Form Header */}
              <div className="px-6 md:px-10 pt-8 pb-0">
                {isSuccess ? null : (
                  <div className="mb-8">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-1 h-7 rounded-full bg-gradient-to-b from-primary to-blue-600" />
                      <h2 className="text-xl md:text-2xl font-extrabold text-zinc-900 dark:text-zinc-50 tracking-tight">
                        Send Us a Message
                      </h2>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium ml-[19px]">
                      All inquiries are reviewed and routed to the appropriate specialist team.
                    </p>
                  </div>
                )}
              </div>

              <div className="px-6 md:px-10 pb-8 md:pb-10">
                {isSuccess ? (
                  <div className="text-center py-12 px-4">
                    <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-50 mb-3">
                      Inquiry Dispatched
                    </h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md mx-auto leading-relaxed mb-8 font-medium">
                      Your message has been routed to the appropriate department. Our specialist team will respond within 24 business hours.
                    </p>
                    <button
                      onClick={handleResetForm}
                      className="px-6 py-2.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-xs rounded-xl transition-all duration-300 cursor-pointer"
                    >
                      Submit New Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div className="space-y-1.5">
                        <label htmlFor="name" className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                          Full Name <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="e.g. John Doe"
                          className={`w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600 ${
                            formErrors.name
                              ? "border-red-400 focus:ring-2 focus:ring-red-400/20"
                              : "border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                          }`}
                        />
                        {formErrors.name && (
                          <span className="text-[10px] text-red-500 font-semibold flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            {formErrors.name}
                          </span>
                        )}
                      </div>

                      {/* Email */}
                      <div className="space-y-1.5">
                        <label htmlFor="email" className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                          Corporate Email <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="e.g. j.doe@company.com"
                          className={`w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600 ${
                            formErrors.email
                              ? "border-red-400 focus:ring-2 focus:ring-red-400/20"
                              : "border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                          }`}
                        />
                        {formErrors.email && (
                          <span className="text-[10px] text-red-500 font-semibold flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            {formErrors.email}
                          </span>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label htmlFor="phone" className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                          Phone Number <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. +91 00000 00000"
                          className={`w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600 ${
                            formErrors.phone
                              ? "border-red-400 focus:ring-2 focus:ring-red-400/20"
                              : "border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                          }`}
                        />
                        {formErrors.phone && (
                          <span className="text-[10px] text-red-500 font-semibold flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            {formErrors.phone}
                          </span>
                        )}
                      </div>

                      {/* Company */}
                      <div className="space-y-1.5">
                        <label htmlFor="company" className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                          Company Name <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          placeholder="e.g. Acme Machining Ltd."
                          className={`w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all placeholder:text-zinc-400 dark:placeholder:text-zinc-600 ${
                            formErrors.company
                              ? "border-red-400 focus:ring-2 focus:ring-red-400/20"
                              : "border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                          }`}
                        />
                        {formErrors.company && (
                          <span className="text-[10px] text-red-500 font-semibold flex items-center gap-1">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            {formErrors.company}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Department dropdown */}
                    <div className="space-y-1.5">
                      <label htmlFor="department" className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                        Target Department <span className="text-red-400">*</span>
                      </label>
                      <select
                        id="department"
                        name="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all ${
                          formErrors.department
                            ? "border-red-400 focus:ring-2 focus:ring-red-400/20"
                            : "border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        }`}
                      >
                        <option value="">Select Department</option>
                        <option value="Sales">Dealer Relations & Wholesale Channel Sales</option>
                        <option value="Technical">Technical Tooling Design & CAD/CAM Specifications</option>
                        <option value="Logistics">Logistics SLA & Order Dispatch Center</option>
                        <option value="General">General Corporate Inquiry</option>
                      </select>
                      {formErrors.department && (
                        <span className="text-[10px] text-red-500 font-semibold flex items-center gap-1">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          {formErrors.department}
                        </span>
                      )}
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-[11px] font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wider">
                        Message Details <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Describe your product requirements, tooling specifications, or distributor regions..."
                        className={`w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-950 border rounded-xl text-sm text-zinc-900 dark:text-zinc-100 outline-none transition-all resize-none placeholder:text-zinc-400 dark:placeholder:text-zinc-600 ${
                          formErrors.message
                            ? "border-red-400 focus:ring-2 focus:ring-red-400/20"
                            : "border-zinc-200 dark:border-zinc-800 focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        }`}
                      />
                      {formErrors.message && (
                        <span className="text-[10px] text-red-500 font-semibold flex items-center gap-1">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          {formErrors.message}
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2 flex items-center justify-between gap-4">
                      <p className="text-[10px] text-zinc-400 dark:text-zinc-500 font-medium hidden sm:block">
                        <svg className="w-3 h-3 inline mr-1 -mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                        Your data is secured & encrypted
                      </p>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white text-xs font-extrabold tracking-wider uppercase rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2.5 cursor-pointer "
                      >
                        {isSubmitting ? (
                          <>
                            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ═══════════ TRUST BAR ═══════════ */}
      <div className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-100/50 dark:bg-zinc-900/50 py-6 px-6">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            ISO 9001:2015 Certified
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            Pan-India Dealer Network
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            24hr Response Guarantee
          </div>
        </div>
      </div>
    </div>
  );
}
