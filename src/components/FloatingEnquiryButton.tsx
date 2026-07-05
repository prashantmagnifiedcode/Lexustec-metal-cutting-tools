"use client";
import React from 'react';
import Link from 'next/link';

export default function FloatingEnquiryButton() {
  return (
    <Link
      id="floating-enquiry-button"
      href="/contact"
      className="fixed left-0 top-1/2 -translate-y-1/2 z-50 bg-primary text-white py-6 px-2.5 rounded-r-xl shadow-[4px_0_15px_rgba(0,0,0,0.2)] border-y border-r border-blue-400/40 flex flex-col items-center gap-4 transition-all duration-300 hover:pl-4 group hover:bg-blue-600"
    >
      <span 
        className="tracking-widest uppercase text-xs md:text-sm font-black whitespace-nowrap drop-shadow-sm"
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        Enquiry Now
      </span>
      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
        <i className="ri-mail-send-fill text-white text-base"></i>
      </div>
    </Link>
  );
}
