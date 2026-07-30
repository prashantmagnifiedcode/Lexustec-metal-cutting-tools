import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

const IMAGE_BASE_URL = "https://res.cloudinary.com/dqsfpok4o/image/upload/v1783328950/Lexustec_Metal_Cutting_Tools/Product%20Image";

export const metadata: Metadata = {
  title: "About Us | LexusTec",
  description: "Learn about LexusTec, our mission, and our commitment to engineering absolute precision in CNC tooling.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-zinc-50 dark:bg-[#0a111d] overflow-hidden selection:bg-primary/30">
      
      {/* ── 1. MINIMAL VISUAL HERO SECTION ── */}
      <section className="relative w-full min-h-screen flex items-center px-6 md:px-12 lg:px-24">
        <div className="absolute inset-0 z-0 bg-[#070b14]">
          <Image
            src={`${IMAGE_BASE_URL}/Lexustec_insert.png`}
            alt="LexusTec Precision CNC Machining"
            fill
            className="object-cover object-center"
            priority
          />
          {/* Very subtle dark gradient on the far left just to ensure text crispness, no spreading colors */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-zinc-50 to-transparent dark:from-[#0a111d]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col items-start text-left pt-12 md:pt-20">
          <div className="w-full md:w-3/4 lg:w-[55%] flex flex-col items-start">
            <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-black tracking-tighter text-white leading-[1.05] mb-6 animate-fade-in drop-shadow-2xl" style={{ animationDelay: '100ms' }}>
              The force <br /> behind <br />
              <span className="text-primary drop-shadow-xl block mt-2">
                modern industry.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-300 max-w-md font-light tracking-wide mb-12 animate-fade-in drop-shadow-lg" style={{ animationDelay: '200ms' }}>
              Elite CNC tooling. Engineered for zero compromises.
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-6 md:left-12 lg:left-24 flex flex-col items-start gap-2 animate-fade-in opacity-60 text-white" style={{ animationDelay: '500ms' }}>
          <div className="w-px h-12 bg-gradient-to-b from-white to-transparent ml-2" />
          <span className="text-xs uppercase tracking-widest font-semibold drop-shadow-md">Scroll to explore</span>
        </div>
      </section>

      {/* ── 2. MINIMAL STATS ── */}
      <section className="relative z-20 px-6 max-w-5xl mx-auto w-full -mt-24">
        <div className="bg-white/70 dark:bg-[#0F172A]/70 backdrop-blur-2xl border border-white/50 dark:border-primary/20 rounded-3xl p-10 shadow-2xl shadow-primary/5">
          <div className="flex flex-col md:flex-row justify-around items-center gap-12 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-zinc-200/50 dark:divide-primary/20">
            {[
              { label: "Precision Tools", value: "15,000+" },
              { label: "Defect-Free", value: "99.9%" },
              { label: "Global Partners", value: "250+" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center text-center w-full group pt-8 first:pt-0 md:pt-0">
                <span className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mb-2 group-hover:scale-105 group-hover:text-primary transition-all duration-300">{stat.value}</span>
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-primary dark:text-primary-light/80">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. IMPACTFUL QUOTE / STORY ── */}
      <section className="py-40 px-6 relative flex items-center justify-center min-h-[60vh]">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <i className="ri-double-quotes-l text-6xl text-primary/20 absolute -top-12 -left-8 md:-left-16" />
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-800 dark:text-zinc-200 leading-tight mb-8">
            "In modern manufacturing, the difference between <span className="text-primary">success and failure</span> is measured in microns. We provide the foundation for your most ambitious projects."
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>
      </section>

      {/* ── 4. SLEEK STANDARDS GRID ── */}
      <section className="py-32 px-6 bg-white dark:bg-[#0B1120] relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/3">
              <h2 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mb-6 leading-tight">
                Engineered <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">without</span><br />
                compromise.
              </h2>
            </div>
            
            <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { title: "Premium Materials", icon: "ri-diamond-line" },
                { title: "Advanced Coatings", icon: "ri-layers-3-line" },
                { title: "Micron Precision", icon: "ri-focus-3-line" },
                { title: "Rigorous Testing", icon: "ri-microscope-line" }
              ].map((feature, i) => (
                <div key={i} className="group flex items-center gap-6 p-8 bg-zinc-50 dark:bg-[#0F172A] rounded-3xl border border-zinc-100 dark:border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5">
                  <div className="w-14 h-14 rounded-full bg-white dark:bg-[#131C2D] shadow-sm flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <i className={`${feature.icon} text-2xl`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white">{feature.title}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. ULTRA-MINIMAL CTA ── */}
      <section className="py-40 px-6 relative overflow-hidden flex justify-center">
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 rounded-t-[4rem] md:rounded-t-[8rem]" />
        
        <div className="absolute bottom-0 w-full h-[50vh] bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-3xl relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-black text-zinc-900 dark:text-white tracking-tighter mb-12">
            Ready to <br />
            <span className="text-primary">upgrade?</span>
          </h2>
          
          <Link 
            href="/contact"
            className="inline-flex px-12 py-5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-black text-lg tracking-wide rounded-full hover:scale-105 hover:shadow-[0_0_40px_rgba(11,101,198,0.4)] transition-all duration-300 items-center justify-center group"
          >
            <span>Contact Engineering</span>
            <i className="ri-arrow-right-line ml-3 group-hover:translate-x-2 transition-transform"></i>
          </Link>
        </div>
      </section>

    </div>
  );
}
