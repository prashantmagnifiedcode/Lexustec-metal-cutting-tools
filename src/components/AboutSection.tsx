import React from "react";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-16 bg-white dark:bg-zinc-950 font-sans">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Landscape Image - Grayscale to Color Transition */}
        <div className="relative w-full aspect-[2.4/1] md:aspect-[3.2/1] rounded-2xl overflow-hidden mb-12 bg-zinc-100 dark:bg-zinc-900 group border border-zinc-200/20 dark:border-zinc-800/20">
          <Image
            src="/about_factory.png"
            alt="LexusTec Precision Manufacturing Center"
            fill
            className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
            sizes="(max-w-1024px) 100vw, 1024px"
            priority
          />
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Column 1: Identity */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
              Engineered for High-Feed Manufacturing.
            </h2>
            <p className="text-xs md:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
              We partner with precision machine shops and manufacturing enterprises to deliver indexable inserts, solid carbide milling cutters, and CNC tool holding equipment that maximize feed rates, minimize downtime, and reduce cost-per-part metrics.
            </p>
          </div>

          {/* Column 2: Specifications */}
          <div className="lg:col-span-4 space-y-4">
            <ul className="space-y-4 text-xs font-medium">
              <li className="flex items-baseline gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                <div>
                  <span className="font-bold text-zinc-800 dark:text-zinc-200">German Substrates:</span>
                  <span className="text-zinc-500 dark:text-zinc-400 ml-1">Ultra-micrograin tungsten carbide bases.</span>
                </div>
              </li>
              <li className="flex items-baseline gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                <div>
                  <span className="font-bold text-zinc-800 dark:text-zinc-200">PVD/CVD Coatings:</span>
                  <span className="text-zinc-500 dark:text-zinc-400 ml-1">Thermal shielding for high-speed milling.</span>
                </div>
              </li>
              <li className="flex items-baseline gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                <div>
                  <span className="font-bold text-zinc-800 dark:text-zinc-200">Micron Tolerances:</span>
                  <span className="text-zinc-500 dark:text-zinc-400 ml-1">Aerospace quality calibrations.</span>
                </div>
              </li>
              <li className="flex items-baseline gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 flex-shrink-0" />
                <div>
                  <span className="font-bold text-zinc-800 dark:text-zinc-200">Chipbreakers:</span>
                  <span className="text-zinc-500 dark:text-zinc-400 ml-1">Swarf swivel designs for custom alloys.</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 3: Capabilities */}
          <div className="lg:col-span-3 space-y-4">
            <div className="space-y-3.5">
              <div className="flex items-baseline justify-between border-b border-zinc-100 dark:border-zinc-900 pb-2">
                <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Delivered</span>
                <span className="text-xs font-extrabold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">15k+ Tools</span>
              </div>
              <div className="flex items-baseline justify-between border-b border-zinc-100 dark:border-zinc-900 pb-2">
                <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Precision</span>
                <span className="text-xs font-extrabold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">99.8% Rate</span>
              </div>
              <div className="flex items-baseline justify-between border-b border-zinc-100 dark:border-zinc-900 pb-2">
                <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">Dispatch SLA</span>
                <span className="text-xs font-extrabold text-zinc-900 dark:text-zinc-100 uppercase tracking-wider">24 Hours</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
