import React from "react";
import Image from "next/image";
import Link from "next/link";

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-6 md:py-10 bg-transparent font-sans z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Compact Premium Card */}
        <div className="relative w-full rounded-2xl sm:rounded-[32px] overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800/80 shadow-xl flex flex-col md:flex-row items-stretch group">
          
          {/* Subtle Glow Background within Card */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[80px] pointer-events-none" />

          {/* Left Side: Image (Slim & Compact) */}
          <div className="relative w-full md:w-[42%] h-52 md:h-auto shrink-0 overflow-hidden">
            <Image
              src={`${IMAGE_BASE_URL}/about_factory.png`}
              alt="LexusTec Precision Manufacturing Center"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-w-768px) 100vw, 40vw"
            />
            {/* Gradient blending */}
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-black/60 md:from-transparent via-transparent to-white dark:to-zinc-900 pointer-events-none" />
            
            {/* Floating ISO Badge (Compact) */}
            <div className="absolute bottom-4 left-4 bg-white/20 dark:bg-zinc-950/60 backdrop-blur-md border border-white/30 rounded-lg p-2.5 flex items-center gap-2.5 text-white">
              <i className="ri-medal-fill text-[#0B65C6] dark:text-blue-400 text-lg bg-white dark:bg-zinc-900 rounded-full w-6 h-6 flex items-center justify-center"></i>
              <div className="flex flex-col">
                <span className="text-xs font-black leading-none">ISO 9001</span>
                <span className="text-[8px] font-bold uppercase tracking-widest text-zinc-200">Certified</span>
              </div>
            </div>
          </div>

          {/* Right Side: Text & Content (Compact) */}
          <div className="w-full md:w-[58%] p-6 md:p-8 lg:p-10 flex flex-col justify-center relative z-10">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-4 h-4 rounded-full bg-blue-50 dark:bg-blue-900/30 text-[#0B65C6] dark:text-blue-400 flex items-center justify-center"><i className="ri-information-fill text-[10px]"></i></span>
              <span className="text-[10px] font-black uppercase tracking-[0.15em] text-[#0B65C6] dark:text-blue-400">About LexusTec</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-3">
              Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0B65C6] to-cyan-500">Absolute Precision.</span>
            </h2>
            
            <p className="text-xs md:text-[13px] text-slate-600 dark:text-zinc-400 leading-relaxed font-medium mb-6 max-w-lg">
              We partner with elite machine shops to deliver indexable inserts, solid carbide cutters, and CNC tooling that maximize feed rates and drastically reduce cost-per-part metrics.
            </p>

            <div className="flex flex-wrap items-center gap-5 sm:gap-8 mt-auto">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white leading-none">15k+</span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 leading-tight">Tools<br/>In Stock</span>
              </div>
              <div className="w-[1px] h-8 bg-slate-200 dark:bg-zinc-800 hidden sm:block" />
              <Link href="/about" className="inline-flex items-center justify-center px-5 py-2.5 font-bold text-white text-[11px] uppercase tracking-wider bg-[#0B65C6] rounded-lg hover:bg-[#0052A3] transition-colors group/btn">
                Discover More <i className="ri-arrow-right-line ml-1.5 transform group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
