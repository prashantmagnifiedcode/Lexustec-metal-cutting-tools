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
    <div className="flex flex-col min-h-screen font-sans bg-zinc-50 dark:bg-[#0a0a0a] overflow-hidden selection:bg-primary/30">
      
      {/* ── 1. IMMERSIVE HERO SECTION ── */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center pt-32 pb-20 px-6">
        {/* Background Image & Overlays */}
        <div className="absolute inset-0 z-0">
          <Image
            src={`${IMAGE_BASE_URL}/lexustec_product_section.png`}
            alt="LexusTec Precision CNC Machining"
            fill
            className="object-cover object-center opacity-90 dark:opacity-60 mix-blend-luminosity"
            priority
          />
          {/* Heavy Gradient Overlays for Depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-50/80 via-transparent to-zinc-50 dark:from-[#0a0a0a]/90 dark:via-[#0a0a0a]/60 dark:to-[#0a0a0a]" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 dark:from-primary/20 dark:to-accent/20 mix-blend-overlay" />
        </div>

        {/* Ambient Blur Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-primary/20 dark:bg-primary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[50vw] h-[50vw] bg-accent/20 dark:bg-accent/10 rounded-full blur-[150px] pointer-events-none mix-blend-screen" />

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center text-center">

          <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-zinc-900 dark:text-white leading-[1.05] mb-8 drop-shadow-sm flex flex-col items-center">
            <Image 
              src="/lexustec_blue_text_transparent.png" 
              alt="LexusTec" 
              width={600} 
              height={200} 
              className="w-auto h-24 md:h-32 lg:h-40 mb-4 md:mb-6 object-contain" 
            />
            <span className="block">
              that <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">drives industry.</span>
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-700 dark:text-zinc-300 max-w-2xl leading-relaxed mb-12 font-medium">
            We provide elite machine shops with the highest grade indexable inserts, solid carbide cutters, and CNC tooling to maximize efficiency and reduce costs.
          </p>
          
          <Link 
            href="/catalogue"
            className="group relative px-10 py-5 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-black text-lg rounded-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden shadow-lg shadow-primary/10"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 group-hover:text-white transition-colors">Explore Catalogue</span>
            <i className="ri-arrow-right-line relative z-10 group-hover:text-white transition-transform group-hover:translate-x-1"></i>
          </Link>
        </div>
      </section>

      {/* ── 2. FLOATING STATS BAR ── */}
      <section className="relative z-20 -mt-20 px-6 max-w-7xl mx-auto w-full">
        <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-white/50 dark:border-zinc-700/50 rounded-[2.5rem] p-8 md:p-12 shadow-lg dark:shadow-md">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-zinc-200/50 dark:divide-zinc-800/50">
            {[
              { label: "Precision Tools", value: "15,000+" },
              { label: "Quality Standard", value: "ISO 9001" },
              { label: "Defect-Free Rate", value: "99.9%" },
              { label: "Global Partners", value: "250+" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center justify-center text-center pt-6 first:pt-0 md:pt-0 md:px-4 group">
                <span className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white mb-3 group-hover:scale-110 group-hover:text-primary transition-all duration-300 drop-shadow-sm">{stat.value}</span>
                <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. THE STORY (SMOOTH INTERACTIVE) ── */}
      <section className="py-32 px-6 relative">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          {/* Sticky Left Title */}
          <div className="w-full lg:w-1/3 self-start lg:sticky lg:top-32">
            <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white mb-6 leading-tight">
              A legacy of <br className="hidden lg:block"/>
              <span className="text-primary">uncompromising</span><br className="hidden lg:block"/> quality.
            </h2>
            <div className="w-20 h-2 bg-gradient-to-r from-primary to-accent rounded-full"></div>
          </div>
          
          {/* Scroll Content */}
          <div className="w-full lg:w-2/3 flex flex-col gap-12">
            <div className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/50 p-10 rounded-3xl hover:bg-white/90 dark:hover:bg-zinc-800/90 transition-colors duration-500 shadow-sm">
              <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                Founded with a relentless drive for perfection, LexusTec has evolved into an industry leader in cutting-edge manufacturing solutions. We understand that in modern manufacturing, the difference between success and failure is often measured in microns.
              </p>
            </div>
            
            <div className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-md border border-zinc-200/50 dark:border-zinc-800/50 p-10 rounded-3xl hover:bg-white/90 dark:hover:bg-zinc-800/90 transition-colors duration-500 shadow-sm">
              <p className="text-lg text-zinc-700 dark:text-zinc-300 leading-relaxed font-medium">
                Our mission is not merely to supply tools, but to provide the foundation for your most ambitious projects. By partnering with the world's most advanced metallurgical facilities, we ensure every insert and cutter bearing our name represents the pinnacle of material science and engineering.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. OUR STANDARDS (PREMIUM CARDS) ── */}
      <section className="py-32 px-6 bg-zinc-100/50 dark:bg-zinc-950/50 border-y border-zinc-200/50 dark:border-zinc-900/50 relative overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[600px] bg-primary/5 dark:bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mb-6">Our Standards</h2>
            <p className="text-lg text-zinc-500 dark:text-zinc-400 max-w-2xl mx-auto">Engineered without compromise.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Premium Materials", 
                desc: "Micro-grain carbide structures engineered for ultimate endurance and heat resistance during continuous machining.",
                icon: "ri-diamond-line"
              },
              { 
                title: "Advanced Coatings", 
                desc: "Proprietary PVD and CVD layering techniques designed to drastically extend tool life and improve surface finishes.",
                icon: "ri-layers-3-line"
              },
              { 
                title: "Rigorous Testing", 
                desc: "Every batch undergoes strict micron-level tolerance verification to ensure absolute consistency across all your production runs.",
                icon: "ri-microscope-line"
              }
            ].map((feature, i) => (
              <div 
                key={i} 
                className="group relative flex flex-col p-10 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200/60 dark:border-zinc-800/60 rounded-[2.5rem] hover:-translate-y-2 transition-all duration-500 shadow-md hover:shadow-lg overflow-hidden"
              >
                {/* Hover Gradient Border Effect via pseudo-element background */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div className="w-16 h-16 rounded-2xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-100 dark:border-zinc-800 flex items-center justify-center mb-8 text-3xl text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm relative z-10">
                  <i className={feature.icon}></i>
                </div>
                <h3 className="text-xl font-black text-zinc-900 dark:text-white mb-4 relative z-10 group-hover:text-primary transition-colors">{feature.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium relative z-10 group-hover:text-zinc-700 dark:group-hover:text-zinc-300 transition-colors">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. DYNAMIC FLOATING CTA ── */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-[3rem] blur-2xl opacity-30 dark:opacity-20 pointer-events-none" />
          
          <div className="relative bg-white dark:bg-charcoal border border-zinc-200 dark:border-zinc-800 rounded-[3rem] p-12 md:p-24 flex flex-col items-center text-center shadow-lg overflow-hidden">
            {/* Inner glowing orb */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            
            <h2 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white mb-8 tracking-tighter">
              Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">upgrade?</span>
            </h2>
            <p className="text-lg text-zinc-500 dark:text-zinc-400 mb-12 max-w-3xl font-medium leading-relaxed">
              Contact our engineering team to discuss how LexusTec can improve your cycle times and reduce cost-per-part.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <Link 
                href="/contact"
                className="px-10 py-5 bg-gradient-to-r from-primary to-accent text-white font-black text-lg rounded-2xl hover:scale-105 hover:shadow-[0_0_40px_rgba(0,112,243,0.4)] transition-all duration-300 flex items-center justify-center"
              >
                Contact Sales
              </Link>
              <Link 
                href="/catalogue"
                className="px-10 py-5 bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white font-black text-lg rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:scale-105 transition-all duration-300 flex items-center justify-center"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
