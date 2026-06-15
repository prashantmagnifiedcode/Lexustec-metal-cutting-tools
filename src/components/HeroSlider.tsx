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

const slides: Slide[] = [
  {
    image: "/lexustec_insert.png",
    title: "Advanced Indexable Inserts",
    subtitle: "Premium turning, milling, and threading inserts engineered for high-feed metal machining.",
    ctaText: "View Inserts",
    ctaHref: "#inserts",
  },
  {
    image: "/lexustec_solid_carbide.png",
    title: "Advanced Solid Carbide Tooling",
    subtitle: "Premium solid carbide tooling engineered for high-feed metal machining.",
    ctaText: "View Solid Carbide Tooling",
    ctaHref: "#solid-carbide",
  },
  {
    image: "/lexustec_pcd_pcbn_inserts.png",
    title: "Advanced PCD Tooling",
    subtitle: "Premium PCD tooling engineered for high-feed metal machining.",
    ctaText: "View PCD Tooling",
    ctaHref: "#pcd",
  },
  {
    image: "/hero_carbide.png",
    title: "Solid Carbide Tooling",
    subtitle: "High-performance solid carbide endmills, ballnose profiling cutters, and tools.",
    ctaText: "Explore Carbide",
    ctaHref: "#solid-carbide",
  },
  {
    image: "/hero_cnc.png",
    title: "CNC Tool Holder Systems",
    subtitle: "Industrial tool holder adaptors, collets, and clamping solutions for modern CNC centers.",
    ctaText: "Browse Holders",
    ctaHref: "#tool-holders",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  // Auto-scroll logic
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide, isHovered]);

  return (
    <section 
      className="group relative w-full h-[360px] md:h-[450px] overflow-hidden bg-slate-900 flex items-center justify-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Slides */}
      {slides.map((slide, idx) => {
        const isActive = idx === currentSlide;
        return (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Dark Overlay mask */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/30 to-slate-950/90 z-20" />
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              className="object-cover object-center select-none"
              sizes="100vw"
            />
          </div>
        );
      })}

      {/* Floating Content Card (Centered) */}
      <div className="relative z-30 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center h-full text-white">
        <span className="text-[10px] md:text-xs font-extrabold uppercase tracking-[0.2em] text-primary bg-primary/10 border border-primary/20 rounded-full px-3 py-1 mb-4 animate-pulse">
          LexusTec Industrial Quality
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 text-zinc-50 dark:text-white drop-shadow-md">
          {slides[currentSlide].title}
        </h1>
        <p className="text-sm md:text-lg text-zinc-300 max-w-2xl mb-8 leading-relaxed font-medium drop-shadow">
          {slides[currentSlide].subtitle}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={slides[currentSlide].ctaHref}
            className="bg-primary hover:bg-primary/90 text-white font-bold text-xs md:text-sm px-6 py-3 rounded-full transition-all duration-300 active:scale-95 flex items-center gap-2"
          >
            {slides[currentSlide].ctaText}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <Link
            href="/contact"
            className="bg-primary/15 hover:bg-primary/25 backdrop-blur text-white border border-primary/30 font-bold text-xs md:text-sm px-6 py-3 rounded-full transition-all duration-300 active:scale-95 text-center"
          >
            Get a Quote
          </Link>
        </div>
      </div>
      {/* Slide Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-6 z-30 w-12 h-12 rounded-full flex items-center justify-center bg-zinc-950/40 backdrop-blur-xs text-white border border-white/10 hover:bg-primary hover:border-primary hover:scale-105 transition-all duration-300 active:scale-95 md:opacity-0 md:group-hover:opacity-100 focus:outline-none cursor-pointer group/btn"
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5 transition-transform duration-300 group-hover/btn:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 z-30 w-12 h-12 rounded-full flex items-center justify-center bg-zinc-950/40 backdrop-blur-xs text-white border border-white/10 hover:bg-primary hover:border-primary hover:scale-105 transition-all duration-300 active:scale-95 md:opacity-0 md:group-hover:opacity-100 focus:outline-none cursor-pointer group/btn"
        aria-label="Next slide"
      >
        <svg className="w-5 h-5 transition-transform duration-300 group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </button>
      {/* Slide Indicators Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {slides.map((_, idx) => {
          const isActive = idx === currentSlide;
          return (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                isActive ? "w-6 bg-primary" : "w-2 bg-zinc-600 hover:bg-zinc-400"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          );
        })}
      </div>
    </section>
  );
}
