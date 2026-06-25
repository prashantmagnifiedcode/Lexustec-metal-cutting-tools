import React from "react";
import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="w-full bg-zinc-950 text-zinc-400 font-sans relative overflow-hidden">
      {/* Top Gradient Divider */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50" />

      {/* Premium Tech Grid & Product Image Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Premium dark gradient overlay to ensure content readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/75 via-zinc-950/90 to-zinc-950" />
        {/* Industrial grid overlay using logo primary color */}
        <div className="absolute inset-0 bg-[radial-gradient(var(--color-primary)_1.5px,transparent_1.5px)] opacity-[0.04] [background-size:24px_24px]" />
        {/* Product Image background - styled to be lightly visible */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-[0.12] mix-blend-luminosity scale-[1.02] filter blur-[0.5px]" 
          style={{ backgroundImage: `url('/reamer_card.jpeg')` }}
        />
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-6">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="mb-2">
              <Logo size="lg" forceDarkAsset={true} />
            </div>
            <p className="text-[13px] leading-relaxed text-zinc-500 max-w-sm">
              Global leaders in high-precision industrial tooling. Engineered with German substrates and aerospace-grade calibrations for extreme manufacturing environments.
            </p>
            
            {/* Trust Badges */}
            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 backdrop-blur-md">
                <i className="ri-verified-badge-line text-blue-400 text-sm" />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">ISO 9001</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 backdrop-blur-md">
                <i className="ri-global-line text-blue-400 text-sm" />
                <span className="text-[10px] font-bold text-white uppercase tracking-widest">Global Ship</span>
              </div>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="lg:col-span-2 lg:col-start-6 flex flex-col gap-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Products</h4>
            <ul className="flex flex-col gap-2">
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">Indexable Inserts</Link></li>
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">Solid Carbide Milling</Link></li>
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">CNC Tool Holders</Link></li>
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">Spindle Accessories</Link></li>
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">Custom Tooling</Link></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Resources</h4>
            <ul className="flex flex-col gap-2">
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">Technical Catalogues</Link></li>
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">Material Data Sheets</Link></li>
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">Cutting Speeds Guide</Link></li>
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">Case Studies</Link></li>
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">API Documentation</Link></li>
            </ul>
          </div>

          {/* Links Column 3 */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Company</h4>
            <ul className="flex flex-col gap-2">
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">About Us</Link></li>
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">Global Network</Link></li>
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">Quality Assurance</Link></li>
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">Careers</Link></li>
              <li><Link href="#" className="text-[12px] text-zinc-500 hover:text-white hover:translate-x-1 transition-all inline-block">Contact Engineering</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar - Styled with primary brand color */}
      <div className="bg-primary relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-white/85 font-semibold tracking-wider">
            &copy; {new Date().getFullYear()} LexusTec Industrial. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <Link href="#" className="text-[11px] text-white/85 hover:text-white transition-colors font-semibold tracking-wider">Privacy Policy</Link>
            <Link href="#" className="text-[11px] text-white/85 hover:text-white transition-colors font-semibold tracking-wider">Terms of Service</Link>
            <Link href="#" className="text-[11px] text-white/85 hover:text-white transition-colors font-semibold tracking-wider">Cookie Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
