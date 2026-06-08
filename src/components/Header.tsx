"use client";

import React, { useState, useEffect } from "react";
import Logo from "./Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import TopBar from "./TopBar";
import DesktopNav from "./DesktopNav";
import MobileDrawer from "./MobileDrawer";

export default function Header() {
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
      {/* Decoupled Full-Width Top Bar */}
      <TopBar isScrolled={isScrolled} />

      {/* Main Floating Capsule Navigation */}
      <div
        className={`fixed left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-6xl z-50 flex flex-col py-3 px-6 transition-all duration-300 ${
          isScrolled
            ? "top-4 bg-white/90 dark:bg-zinc-800/90 backdrop-blur-xl shadow-2xl dark:shadow-black/40 border border-zinc-200/80 dark:border-zinc-700/90 rounded-xl"
            : "top-14 bg-white/70 dark:bg-zinc-800/70 backdrop-blur-lg border border-zinc-200/30 dark:border-zinc-800/30 rounded-2xl shadow-lg"
        }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Logo size="md" />
          </div>

          {/* Central Navigation Links */}
          <DesktopNav
            pathname={pathname}
            activeDropdown={activeDropdown}
            setActiveDropdown={setActiveDropdown}
          />

          {/* Right Action Button - Minimal size */}
          <div className="hidden md:flex items-center">
            <Link
              href="#contact"
              className="bg-primary hover:bg-primary/90 text-white font-bold text-xs px-4 py-2.5 rounded-full transition-all duration-300 active:scale-95 flex items-center gap-1.5"
            >
              Contact us
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
          </div>

          {/* Mobile Hamburger toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-zinc-700 dark:text-zinc-300 p-2 focus:outline-none transition-transform active:scale-95"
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
      />
    </>
  );
}
