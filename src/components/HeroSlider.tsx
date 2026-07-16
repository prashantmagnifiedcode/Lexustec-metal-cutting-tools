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
    subtitle: "Precision-engineered cutting inserts for turning, milling, and threading applications. Advanced geometries and PVD coatings for superior tool life and machining performance.",
    ctaText: "View Inserts",
    ctaHref: "#inserts",
  },
  {
    image: IMAGE_BASE_URL + "/hero_image2.png",
    title: "Indexable Drill Inserts",
    subtitle: "Premium drill inserts engineered for high-feed metal machining.",
    ctaText: "View Inserts",
    ctaHref: "#inserts",
  },
  {
    image: IMAGE_BASE_URL + "/threading_22er.webp",
    title: "Premium Threading Inserts",
    subtitle: "Precision threading inserts engineered for high-feed metal machining.",
    ctaText: "View Inserts",
    ctaHref: "#inserts",
  },
  {
    image: IMAGE_BASE_URL + "/lexustec_insert.png",
    title: "Advanced Indexable Inserts",
    subtitle: "Premium turning, milling, and threading inserts engineered for high-feed metal machining.",
    ctaText: "View Inserts",
    ctaHref: "#inserts",
  },
  {
    image: IMAGE_BASE_URL + "/lexustec_solid_carbide.png",
    title: "Advanced Solid Carbide Tooling",
    subtitle: "Premium solid carbide tooling engineered for high-feed metal machining.",
    ctaText: "View Solid Carbide Tooling",
    ctaHref: "#solid-carbide",
  },
  {
    image: IMAGE_BASE_URL + "/lexustec_pcd_pcbn_inserts.png",
    title: "Advanced PCD Tooling",
    subtitle: "Premium PCD tooling engineered for high-feed metal machining.",
    ctaText: "View PCD Tooling",
    ctaHref: "#pcd",
  },
  {
    image: IMAGE_BASE_URL + "/ball_nose_card.png",
    title: "Solid Carbide Tooling",
    subtitle: "High-performance solid carbide endmills, ballnose profiling cutters, and tools.",
    ctaText: "Explore Carbide",
    ctaHref: "#solid-carbide",
  },
  {
    image: IMAGE_BASE_URL + "/lexustec_Adaptor.png",
    title: "Collet Chuck Adapters",
    subtitle: "High-performance solid carbide endmills, ballnose profiling cutters, and tools.",
    ctaText: "Explore Collet Chuck Adapters",
    ctaHref: "#solid-carbide",
  },  
  {
    image: IMAGE_BASE_URL + "/lexustec_hydro_grip.png",
    title: "Hydraulic",
    subtitle: "High-performance collet chuck adapters designed for secure clamping and minimal runout in demanding milling operations.",
    ctaText: "Explore Hydraulic",
    ctaHref: "#hydraulic",
  },
  {
    image: IMAGE_BASE_URL + "/lexustec_milling_cutters.png",
    title: "Milling Cutters",
    subtitle: "High-performance milling cutters designed for secure clamping and minimal runout in demanding milling operations.",
    ctaText: "Explore Milling Cutters",
    ctaHref: "#milling-cutters",
  },
  {
    image: IMAGE_BASE_URL + "/lexustec_baby_collect_chuck.png",
    title: "Baby Collet Chucks",
    subtitle: "High-performance Baby Collet Chucks designed for secure clamping and minimal runout in demanding milling operations.",
    ctaText: "Explore Baby Collet Chucks",
    ctaHref: "#baby-collet-chucks",
  },
];

const AUTO_PLAY_DURATION = 6000;

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setProgress(0);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };

  const goToSlide = (idx: number) => {
    setCurrentSlide(idx);
    setProgress(0);
  };

  // Auto-scroll & Progress bar logic
  useEffect(() => {
    if (isHovered) return;
    
    const startTime = Date.now();
    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / AUTO_PLAY_DURATION) * 100, 100);
      setProgress(newProgress);
      
      if (newProgress < 100) {
        requestAnimationFrame(updateProgress);
      } else {
        nextSlide();
      }
    };
    
    const animationFrame = requestAnimationFrame(updateProgress);
    return () => cancelAnimationFrame(animationFrame);
  }, [nextSlide, isHovered, currentSlide]);

  return (
    <section 
      className="group relative w-full h-[360px] md:h-[420px] overflow-hidden bg-zinc-950 flex items-center justify-center font-sans"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Self-contained animations for reliability without global CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes cinematicFadeUp {
          0% { opacity: 0; transform: translateY(40px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes subtleSweep {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
        .animate-stagger-1 { animation: cinematicFadeUp 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-stagger-2 { animation: cinematicFadeUp 1s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards; opacity: 0; }
        .animate-stagger-3 { animation: cinematicFadeUp 1s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards; opacity: 0; }
        .animate-stagger-4 { animation: cinematicFadeUp 1s cubic-bezier(0.16, 1, 0.3, 1) 0.45s forwards; opacity: 0; }
        .animate-sweep { animation: subtleSweep 3s ease-in-out infinite; }
      `}} />

      {/* Background Slides with Ken Burns Effect */}
      {slides.map((slide, idx) => {
        const isActive = idx === currentSlide;
        return (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Dark Overlay masks for premium contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/30 to-zinc-950/90 z-20 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent z-20 opacity-90" />
            
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              className={`object-cover object-center select-none transition-transform duration-[8000ms] ease-out ${
                isActive ? "scale-100" : "scale-110"
              }`}
              sizes="100vw"
            />
          </div>
        );
      })}

      {/* Floating Content Box */}
      <div className="relative z-30 max-w-5xl mx-auto px-6 text-center flex flex-col items-center justify-center h-full w-full">
        
        {/* Giant Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none select-none">
          <span className="text-[100px] md:text-[180px] font-black text-white/[0.02] tracking-[0.05em] whitespace-nowrap drop-shadow-sm">
            LEXUSTEC
          </span>
        </div>

        <div key={currentSlide} className="relative z-10 flex flex-col items-center max-w-5xl justify-center min-h-[200px] md:min-h-[240px]">
          
          <h1 className="animate-stagger-1 text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-400 drop-shadow-xl [text-wrap:balance]">
            {slides[currentSlide].title}
          </h1>
          
          <p className="animate-stagger-2 text-sm md:text-lg text-zinc-300 max-w-2xl mb-8 leading-relaxed font-medium drop-shadow-lg">
            {slides[currentSlide].subtitle}
          </p>
{/*           
          <div className="animate-stagger-3 flex flex-col sm:flex-row items-center gap-4">
            <a
              href={slides[currentSlide].ctaHref}
              className="group relative overflow-hidden bg-primary text-white font-bold text-[13px] px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_30px_rgba(18,148,210,0.4)] active:scale-95 flex items-center gap-2.5 inline-flex"
            >
              <span className="relative z-10">{slides[currentSlide].ctaText}</span>
              <svg className="w-4 h-4 relative z-10 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out rounded-full" />
            </a>
            <Link
              href="/contact"
              className="group relative overflow-hidden bg-white/[0.03] backdrop-blur-md text-white border border-white/10 font-bold text-[13px] px-8 py-3 rounded-full transition-all duration-300 hover:bg-white/10 hover:scale-105 active:scale-95 flex items-center gap-2.5 inline-flex"
            >
              Request Quotation
            </Link>
          </div> */}
        </div>
      </div>

      {/* Premium Side Navigation Arrows */}
      <div className="absolute inset-y-0 left-0 z-40 flex items-center pl-4 md:pl-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <button
          suppressHydrationWarning
          onClick={prevSlide}
          className="w-12 h-12 rounded-full flex items-center justify-center bg-zinc-950/40 hover:bg-zinc-900/80 backdrop-blur-sm text-white border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none cursor-pointer group/btn"
          aria-label="Previous slide"
        >
          <svg className="w-5 h-5 transform -translate-x-0.5 text-zinc-300 group-hover/btn:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      </div>

      <div className="absolute inset-y-0 right-0 z-40 flex items-center pr-4 md:pr-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <button
          suppressHydrationWarning
          onClick={nextSlide}
          className="w-12 h-12 rounded-full flex items-center justify-center bg-zinc-950/40 hover:bg-zinc-900/80 backdrop-blur-sm text-white border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none cursor-pointer group/btn"
          aria-label="Next slide"
        >
          <svg className="w-5 h-5 transform translate-x-0.5 text-zinc-300 group-hover/btn:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

    </section>
  );
}
