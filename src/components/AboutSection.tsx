import React from "react";
import Image from "next/image";
import Link from "next/link";

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-6 md:py-8 bg-transparent font-sans">
      <div className="max-w-5xl mx-auto px-4 md:px-6">
        
        <div className="relative w-full rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none flex flex-col md:flex-row items-stretch">
          
          {/* Image Side (Slim wide aspect) */}
          <div className="relative w-full md:w-[45%] h-48 md:h-auto shrink-0 bg-zinc-100 dark:bg-zinc-800">
            <Image
              src={`${IMAGE_BASE_URL}/about_factory.png`}
              alt="LexusTec Precision Manufacturing Center"
              fill
              className="object-cover"
              sizes="(max-w-768px) 100vw, 45vw"
            />
            {/* Gradient fade to blend into text */}
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent via-transparent to-white dark:to-zinc-900 pointer-events-none" />
          </div>

          {/* Text Side */}
          <div className="w-full md:w-[55%] p-6 md:p-8 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="w-5 h-[2px] bg-primary rounded-full"></span>
              <span className="text-[10px] font-black uppercase tracking-[0.15em] text-primary">About LexusTec</span>
            </div>
            
            <h2 className="text-xl md:text-2xl font-black tracking-tight text-slate-900 dark:text-white leading-tight mb-3">
              Engineering Absolute Precision.
            </h2>
            
            <p className="text-[13px] text-slate-500 dark:text-zinc-400 leading-relaxed font-medium mb-6">
              We partner with elite machine shops to deliver indexable inserts, solid carbide cutters, and CNC tooling that maximize feed rates and drastically reduce cost-per-part metrics.
            </p>

            <div className="flex items-center gap-6 mt-auto">
              <div className="flex flex-col">
                <span className="text-xl font-black text-slate-900 dark:text-white leading-none">15k+</span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mt-1">Tools</span>
              </div>
              <div className="w-[1px] h-6 bg-slate-200 dark:bg-zinc-800" />
              <div className="flex flex-col">
                <span className="text-xl font-black text-slate-900 dark:text-white leading-none">ISO 9001</span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 mt-1">Certified</span>
              </div>
              <div className="w-[1px] h-6 bg-slate-200 dark:bg-zinc-800 hidden sm:block" />
              <Link href="/about" className="hidden sm:inline-flex text-[11px] font-black text-primary hover:text-blue-600 transition-colors uppercase tracking-wider items-center gap-1 ml-auto group">
                Discover More <i className="ri-arrow-right-line transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
