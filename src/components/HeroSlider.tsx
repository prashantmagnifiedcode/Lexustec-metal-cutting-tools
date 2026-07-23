"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
}

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

const slides: Slide[] = [
  {
    image: IMAGE_BASE_URL + "/lexustec_product_section.png",
    title: "Premium Indexable Inserts",
    subtitle: "Precision-engineered cutting inserts for turning, milling, and threading. Advanced geometries and PVD coatings for superior tool life.",
    ctaText: "View Inserts",
    ctaHref: "#inserts",
  },
  {
    image: IMAGE_BASE_URL + "/hero_image2.png",
    title: "Indexable Drill Inserts",
    subtitle: "Premium drill inserts engineered for high-feed metal machining applications.",
    ctaText: "View Drill Inserts",
    ctaHref: "#inserts",
  },
  {
    image: IMAGE_BASE_URL + "/threading_22er.webp",
    title: "Precision Threading Inserts",
    subtitle: "High-precision threading inserts engineered for exact thread pitch accuracy.",
    ctaText: "View Threading Inserts",
    ctaHref: "#inserts",
  },
  {
    image: IMAGE_BASE_URL + "/lexustec_solid_carbide.png",
    title: "Solid Carbide Tooling",
    subtitle: "High-performance micro-grain solid carbide endmills, ballnose cutters, and drills.",
    ctaText: "Explore Carbide",
    ctaHref: "#solid-carbide",
  },
  {
    image: IMAGE_BASE_URL + "/lexustec_pcd_pcbn_inserts.png",
    title: "Advanced PCD & PCBN Inserts",
    subtitle: "Super-hard cutting solutions engineered for extreme alloy and non-ferrous machining.",
    ctaText: "View PCD Tooling",
    ctaHref: "#pcd",
  },
  {
    image: IMAGE_BASE_URL + "/lexustec_Adaptor.png",
    title: "Collet Chuck Systems",
    subtitle: "Rigid collet chuck adapters engineered for maximum clamping force and minimal runout.",
    ctaText: "Explore Tool Holders",
    ctaHref: "#tool-holder",
  },
  {
    image: IMAGE_BASE_URL + "/lexustec_hydro_grip.png",
    title: "Hydraulic Holder Systems",
    subtitle: "High-precision hydraulic holders designed for ultra-tight runout control in demanding milling.",
    ctaText: "Explore Hydraulic",
    ctaHref: "#tool-holder",
  },
];

const AUTO_PLAY_DURATION = 6000;

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (idx: number) => {
    setCurrentSlide(idx);
  };

  // Auto-scroll logic
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(nextSlide, AUTO_PLAY_DURATION);
    return () => clearInterval(interval);
  }, [nextSlide, isHovered]);

  return (
    <section 
      className="group relative w-full h-[360px] md:h-[420px] overflow-hidden bg-[#09111E] flex items-center justify-center font-sans border-b border-blue-900/30"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Self-contained keyframe animations */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes cinematicFadeUp {
          0% { opacity: 0; transform: translateY(30px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-hero-1 { animation: cinematicFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-hero-2 { animation: cinematicFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.12s forwards; opacity: 0; }
        .animate-hero-3 { animation: cinematicFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.24s forwards; opacity: 0; }
        .animate-hero-4 { animation: cinematicFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.36s forwards; opacity: 0; }
      `}} />

      {/* Subtle Knurled Background Lines */}
      <div 
        className="absolute inset-0 opacity-[0.05] pointer-events-none z-10" 
        style={{ backgroundImage: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 1px, transparent 8px)' }}
      />

      {/* Sapphire Studio Spotlight Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,101,198,0.45),transparent_65%)] z-10 pointer-events-none" />

      {/* Background Slides with Soft Ken Burns Motion */}
      {slides.map((slide, idx) => {
        const isActive = idx === currentSlide;
        return (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Dark Gradient Overlay for Maximum Legibility */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#09111E]/95 via-[#09111E]/70 to-[#09111E]/95 z-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#09111E] via-transparent to-[#09111E]/60 z-20" />
            
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              className={`object-cover object-center select-none transition-transform duration-[7000ms] ease-out ${
                isActive ? "scale-100" : "scale-108"
              }`}
              sizes="100vw"
            />
          </div>
        );
      })}

      {/* Main Content Stage */}
      <div className="relative z-30 max-w-5xl mx-auto px-6 text-center flex flex-col items-center justify-center h-full w-full">
        
        {/* Subtle Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none select-none">
          <span className="text-[110px] md:text-[180px] font-black text-white/[0.025] tracking-[0.05em] whitespace-nowrap">
            LEXUSTEC
          </span>
        </div>

        <div key={currentSlide} className="relative z-10 flex flex-col items-center max-w-4xl justify-center">
          
          {/* Slide Title */}
          <h1 className="animate-hero-1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-3 text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-zinc-300 drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)] [text-wrap:balance]">
            {slides[currentSlide].title}
          </h1>
          
          {/* Slide Subtitle */}
          <p className="animate-hero-2 text-xs sm:text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed font-medium drop-shadow-md mb-6">
            {slides[currentSlide].subtitle}
          </p>

          {/* Executive Action Buttons */}
          <div className="animate-hero-3 flex flex-wrap items-center justify-center gap-3">
            <a
              href={slides[currentSlide].ctaHref}
              className="bg-white text-[#0B65C6] hover:bg-slate-50 font-black text-xs px-6 py-2.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg border border-white/90 flex items-center gap-2"
            >
              <span>{slides[currentSlide].ctaText}</span>
              <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <Link
              href="/contact"
              className="bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs px-6 py-2.5 rounded-full border border-white/25 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              Request Quotation
            </Link>
          </div>

        </div>
      </div>

      {/* Premium LexusTec Royal Blue Side Arrow Controls */}
      <div className="absolute inset-y-0 left-0 z-40 flex items-center pl-4 md:pl-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={prevSlide}
          className="w-12 h-12 rounded-full flex items-center justify-center bg-white/10 hover:bg-[#0B65C6] backdrop-blur-md text-white border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none cursor-pointer shadow-lg group/btn"
          aria-label="Previous slide"
        >
          <svg className="w-5 h-5 transition-transform group-hover/btn:-translate-x-0.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      <div className="absolute inset-y-0 right-0 z-40 flex items-center pr-4 md:pr-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={nextSlide}
          className="w-12 h-12 rounded-full flex items-center justify-center bg-white/10 hover:bg-[#0B65C6] backdrop-blur-md text-white border border-white/20 hover:border-white/40 transition-all duration-300 hover:scale-110 active:scale-95 focus:outline-none cursor-pointer shadow-lg group/btn"
          aria-label="Next slide"
        >
          <svg className="w-5 h-5 transition-transform group-hover/btn:translate-x-0.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Slide Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => goToSlide(idx)}
            className={`transition-all duration-300 rounded-full cursor-pointer ${
              idx === currentSlide
                ? "bg-amber-400 w-7 h-2 shadow-[0_0_8px_#f59e0b]"
                : "bg-white/40 hover:bg-white/70 w-2 h-2"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </section>
  );
}
