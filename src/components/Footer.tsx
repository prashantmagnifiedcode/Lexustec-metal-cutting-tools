import React from "react";
import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="w-full bg-[#09090b] text-zinc-400 font-sans relative overflow-hidden border-t border-white/5">
      {/* Premium Ambient Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Deep background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-zinc-950/95 to-black" />
        
        {/* Soft Ambient Radial Glow - Primary Color */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px] opacity-70" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-blue-600/5 rounded-full blur-[100px]" />

        {/* Industrial Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"
          style={{ maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)", WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)" }}
        />
        
        {/* Subtle Product Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-[0.05] mix-blend-luminosity filter blur-sm" 
          style={{ backgroundImage: `url('/reamer_card.jpeg')` }}
        />
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Brand & Identity Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="mb-2">
              <Logo size="lg" forceDarkAsset={true} />
            </div>
            <p className="text-[13px] leading-loose text-zinc-400 max-w-sm font-medium">
              Global leaders in high-precision industrial tooling. Engineered with German substrates and aerospace-grade calibrations for extreme manufacturing environments.
            </p>
            
            {/* Trust Badges - Glassmorphic */}
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <div className="group flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-primary/30 transition-all duration-300">
                <i className="ri-verified-badge-line text-primary text-sm group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">ISO 9001</span>
              </div>
              <div className="group flex items-center gap-2 px-3.5 py-2 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/10 hover:border-primary/30 transition-all duration-300">
                <i className="ri-global-line text-primary text-sm group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Global Ship</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 mt-4">
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300">
                <i className="ri-linkedin-fill text-sm"></i>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300">
                <i className="ri-twitter-x-line text-sm"></i>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300">
                <i className="ri-youtube-fill text-sm"></i>
              </a>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="lg:col-span-2 lg:col-start-6 flex flex-col gap-6">
            <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-white">Products</h4>
            <ul className="flex flex-col gap-3.5">
              {[
                { name: "Indexable Inserts", href: "/products/inserts" },
                { name: "Solid Carbide Milling", href: "/products/solid-carbide" },
                { name: "CNC Tool Holders", href: "/products/tool-holder" },
                { name: "Spindle Accessories", href: "#" },
                { name: "Custom Tooling", href: "#" }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="group flex items-center text-[13px] font-medium text-zinc-400 hover:text-white transition-colors">
                    <span className="w-0 overflow-hidden group-hover:w-3.5 transition-all duration-300 text-primary">›</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-white">Resources</h4>
            <ul className="flex flex-col gap-3.5">
              {[
                { name: "Technical Catalogues", href: "/catalogue" },
                { name: "Material Data Sheets", href: "#" },
                { name: "Cutting Speeds Guide", href: "#" },
                { name: "Case Studies", href: "#" },
                { name: "API Documentation", href: "#" }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="group flex items-center text-[13px] font-medium text-zinc-400 hover:text-white transition-colors">
                    <span className="w-0 overflow-hidden group-hover:w-3.5 transition-all duration-300 text-primary">›</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Column 3 */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h4 className="text-[11px] font-black uppercase tracking-[0.25em] text-white">Company</h4>
            <ul className="flex flex-col gap-3.5">
              {[
                { name: "About Us", href: "/about" },
                { name: "Global Network", href: "/dealership" },
                { name: "Quality Assurance", href: "#" },
                { name: "Careers", href: "#" },
                { name: "Contact Engineering", href: "/contact" }
              ].map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="group flex items-center text-[13px] font-medium text-zinc-400 hover:text-white transition-colors">
                    <span className="w-0 overflow-hidden group-hover:w-3.5 transition-all duration-300 text-primary">›</span>
                    <span className="group-hover:translate-x-1 transition-transform duration-300">{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar - Elegant and Understated */}
      <div className="relative z-10 border-t border-white/[0.06] bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-zinc-500 font-medium tracking-wide">
            &copy; {new Date().getFullYear()} <span className="text-zinc-300">LexusTec Industrial</span>. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <Link href="#" className="text-[12px] text-zinc-500 hover:text-white transition-colors font-medium tracking-wide">Privacy Policy</Link>
            <Link href="#" className="text-[12px] text-zinc-500 hover:text-white transition-colors font-medium tracking-wide">Terms of Service</Link>
            <Link href="#" className="text-[12px] text-zinc-500 hover:text-white transition-colors font-medium tracking-wide">Cookie Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
