import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | LexusTec",
  description: "Learn about LexusTec, our mission, and our commitment to engineering absolute precision in CNC tooling.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-white dark:bg-[#111111]">
      
      {/* 1. Modern Split Hero Section */}
      <section className="relative w-full pt-32 pb-20 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Text */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
              <span className="w-2 h-2 rounded-full bg-primary"></span>
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">About Our Company</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.1] mb-8">
              Precision that <br/>
              <span className="text-primary">drives industry.</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-500 dark:text-zinc-400 max-w-lg leading-relaxed mb-10 font-medium">
              We provide elite machine shops with the highest grade indexable inserts, solid carbide cutters, and CNC tooling to maximize efficiency and reduce costs.
            </p>
            <div className="flex items-center gap-6">
              <Link 
                href="/catalogue"
                className="px-8 py-4 bg-primary text-white font-bold rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
              >
                View Catalogue <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="w-full lg:w-1/2 relative h-[400px] md:h-[600px] hidden md:block">
            <div className="absolute top-0 right-0 w-[80%] h-[80%] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
               <Image
                  src="/hero_cnc.png"
                  alt="CNC Machining Process"
                  fill
                  className="object-cover"
                  priority
                />
            </div>
            <div className="absolute bottom-0 left-0 w-[55%] h-[60%] rounded-2xl overflow-hidden border-8 border-white dark:border-[#111111]">
               <Image
                  src="/lexustec_solid_carbide.png"
                  alt="Solid Carbide Cutters"
                  fill
                  className="object-cover"
                />
            </div>
          </div>

        </div>
      </section>

      {/* 2. Stats Bar */}
      <section className="border-y border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-zinc-200 dark:divide-zinc-800">
            {[
              { label: "Precision Tools", value: "15,000+" },
              { label: "Quality Standard", value: "ISO 9001" },
              { label: "Defect-Free Rate", value: "99.9%" },
              { label: "Global Partners", value: "250+" },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col pl-8 first:pl-0">
                <span className="text-4xl font-extrabold text-zinc-900 dark:text-white mb-2">{stat.value}</span>
                <span className="text-sm font-semibold uppercase tracking-wider text-zinc-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Story */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-24">
          <div className="w-full md:w-1/3">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-6">
              A legacy of uncompromising quality.
            </h2>
          </div>
          <div className="w-full md:w-2/3 flex flex-col gap-8 text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium">
            <p>
              Founded with a relentless drive for perfection, LexusTec has evolved into an industry leader in cutting-edge manufacturing solutions. We understand that in modern manufacturing, the difference between success and failure is often measured in microns.
            </p>
            <p>
              Our mission is not merely to supply tools, but to provide the foundation for your most ambitious projects. By partnering with the world's most advanced metallurgical facilities, we ensure every insert and cutter bearing our name represents the pinnacle of material science and engineering.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Core Capabilities */}
      <section className="py-24 md:py-32 px-6 bg-zinc-50 dark:bg-zinc-900/30 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white">Our Standards</h2>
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
              <div key={i} className="flex flex-col p-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl">
                <div className="w-12 h-12 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-8 text-2xl text-primary">
                  <i className={feature.icon}></i>
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">{feature.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Clean CTA */}
      <section className="py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <h2 className="text-4xl md:text-6xl font-extrabold text-zinc-900 dark:text-white mb-6 tracking-tight">
            Ready to upgrade?
          </h2>
          <p className="text-xl text-zinc-500 dark:text-zinc-400 mb-10 max-w-2xl font-medium">
            Contact our engineering team to discuss how LexusTec can improve your cycle times and reduce cost-per-part.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              href="/contact"
              className="px-8 py-4 bg-primary text-white font-bold rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center"
            >
              Contact Sales
            </Link>
            <Link 
              href="/catalogue"
              className="px-8 py-4 bg-white dark:bg-[#111111] text-zinc-900 dark:text-white font-bold rounded-lg border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors flex items-center justify-center"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
