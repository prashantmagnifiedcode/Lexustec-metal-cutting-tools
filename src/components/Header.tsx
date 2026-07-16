"use client";

import React, { useState, useEffect } from "react";
import Logo from "./Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import TopBar from "./TopBar";
import DesktopNav from "./DesktopNav";
import dynamic from "next/dynamic";
import { useSession } from "next-auth/react";

const MobileDrawer = dynamic(() => import("./MobileDrawer"), { ssr: false });

export default function Header() {
  const { data: session } = useSession();
  const user = session?.user;

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  
  const pathname = usePathname();

  // Handle scroll events to adjust header layout
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on path changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <>
      {/* Decoupled Full-Width Top Bar — always visible */}
      <TopBar isScrolled={isScrolled} />

      {/* Solid Backdrop behind header capsule — sticks on scroll */}
      <div
        className={`fixed left-0 right-0 z-40 pointer-events-none transition-all duration-500 border-b-[4px] border-primary ${
          isScrolled
            ? "top-10 h-[56px]  bg-white dark:bg-zinc-950/90 backdrop-blur-xl   shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
            : "top-10 h-[44px] bg-white dark:bg-zinc-950 opacity-0"
        }`}
      />

      {/* Decorative High-Tech Grid & Ambient Glow Backdrop (fills the padding space behind the header capsule) */}
      <div
        className={`absolute top-0 left-0 right-0 h-[136px] border-b-[4px] border-primary overflow-hidden pointer-events-none -z-10 transition-opacity duration-500 ${
          isScrolled ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Soft Ambient Radial Glows */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-50 via-zinc-50 to-transparent dark:from-zinc-950 dark:via-zinc-950 dark:to-transparent" />
        
        {/* Glow Blob 1 - Cyan/Blue */}
        <div className="absolute -top-20 left-1/4 w-[350px] h-[200px] bg-primary/15 dark:bg-primary/20 rounded-full blur-[80px]" />
        
        {/* Glow Blob 2 - Indigo/Purple */}
        <div className="absolute -top-20 right-1/4 w-[350px] h-[200px] bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-[80px]" />

        {/* Tech Grid Pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.06] dark:opacity-[0.12] bg-[radial-gradient(#1294D2_1px,transparent_1px)] [background-size:16px_16px]"
          style={{ maskImage: "linear-gradient(to bottom, black 50%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 50%, transparent 100%)" }}
        />
      </div>

      {/* Main Floating Capsule Navigation */}
      <div
        className={` fixed left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-7xl z-50 flex flex-col py-2.5 px-6 border transition-all duration-500 ${
          isScrolled
            ? "top-14 bg-primary text-white dark:bg-zinc-950/95 backdrop-blur-xl border-blue-400/30 dark:border-zinc-800/60 rounded-2xl"
            : "top-14 bg-primary text-white dark:bg-zinc-950 border-blue-400/20 dark:border-zinc-800 rounded-2xl"
        }`}
      >
        {/* Subtle gradient accent line at bottom of capsule */}
        <div
          className="absolute bottom-0 left-6 right-6 h-[1px] rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(18,148,210,0.15) 30%, rgba(18,148,210,0.25) 50%, rgba(18,148,210,0.15) 70%, transparent)",
          }}
        />

        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Logo size="sm" className="translate-y-[1px] md:translate-y-[2px]" forceDarkAsset={true} />
          </div>

          {/* Central Navigation Links */}
          <DesktopNav
            pathname={pathname}
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
          />

          {/* Right Action Buttons - Premium Adaptive Style */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            {user ? (
              <div className="flex items-center justify-center w-[34px] h-[34px] rounded-full bg-blue-500/20 text-blue-400 border border-blue-400/30 font-black text-sm uppercase shadow-inner relative group cursor-pointer">
                {user?.name?.[0] || user?.email?.[0] || "U"}
                <div className="absolute top-full mt-2 right-0 w-56 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 text-left">
                  <div className="px-4 py-2 border-b border-zinc-100 dark:border-zinc-800/50 mb-1">
                    <p className="text-xs text-zinc-500 font-semibold mb-0.5">Signed in as</p>
                    <p className="text-sm text-zinc-900 dark:text-white font-bold truncate">{user.email}</p>
                  </div>
                  <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <i className="ri-dashboard-line text-lg"></i> Dashboard
                  </Link>
                  <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <i className="ri-user-line text-lg"></i> Profile
                  </Link>
                  <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <i className="ri-settings-3-line text-lg"></i> Settings
                  </Link>
                  <div className="h-px bg-zinc-100 dark:bg-zinc-800/50 my-1"></div>
                  <Link href="/api/auth/signout" className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                    <i className="ri-logout-box-r-line text-lg"></i> Sign Out
                  </Link>
                </div>
              </div>
            ) : (
              <Link 
                href="/login" 
                className="text-[13px] font-bold text-white/90 hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap"
              >
                <i className="ri-user-3-line text-sm" />
                Sign In
              </Link>
            )}
            <Link
              href="/contact"
              className="relative group bg-white text-primary hover:bg-slate-50 font-extrabold text-xs px-5 py-2.5 rounded-full transition-all duration-300 active:scale-95 flex items-center gap-1.5 shadow-[0_4px_15px_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)] whitespace-nowrap"
            >
              Contact us
              <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

          {/* Mobile Hamburger toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white p-2 rounded-xl hover:bg-white/10 focus:outline-none transition-all duration-200 active:scale-95 cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Panel */}
      <MobileDrawer
        pathname={pathname}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        user={user}
      />
    </>
  );
}
