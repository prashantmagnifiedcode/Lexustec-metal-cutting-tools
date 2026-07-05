import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-white flex flex-col items-center justify-center p-6 text-center selection:bg-zinc-200">
      <div className="max-w-md w-full">
        
        {/* Subtle, Minimalist 404 Watermark */}
        <h1 className="text-8xl md:text-9xl font-black text-zinc-100 mb-6 tracking-tighter select-none pointer-events-none">
          404
        </h1>
        
        {/* Clean, Simple Typography */}
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-900 mb-3 tracking-tight">
          Page not found
        </h2>
        
        <p className="text-zinc-500 mb-10 text-base">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>
        
        {/* Minimal Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link 
            href="/"
            className="w-full sm:w-auto px-6 py-2.5 bg-zinc-900 text-white text-sm font-semibold rounded-lg hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
          >
            <i className="ri-arrow-left-line"></i>
            Go back home
          </Link>
          <Link 
            href="/catalogue"
            className="w-full sm:w-auto px-6 py-2.5 bg-white text-zinc-700 text-sm font-semibold rounded-lg border border-zinc-200 hover:bg-zinc-50 hover:border-zinc-300 hover:text-zinc-900 transition-all flex items-center justify-center gap-2"
          >
            Browse Catalogue
          </Link>
        </div>
        
      </div>
    </div>
  );
}
