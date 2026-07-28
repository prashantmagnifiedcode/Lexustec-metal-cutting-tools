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

      {/* Main Full-Width Header Navigation */}
      <header
        className={`fixed left-0 right-0 z-50 w-full transition-all duration-300 border-b top-[39px] ${
          isScrolled
            ? "bg-[#0B65C6]/95 backdrop-blur-xl border-b border-blue-400/30 shadow-md"
            : "bg-[#0B65C6] border-b border-blue-400/20"
        }`}
      >
        <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
          <div className="flex h-[64px] items-center justify-between">
            {/* Brand Logo */}
            <div className="flex-shrink-0 flex items-center">
              <Logo size="sm" className="translate-y-[1px] md:translate-y-[2px]" forceDarkAsset={true} />
            </div>

            {/* Central Navigation Links */}
            <div className="hidden md:flex flex-1 justify-center">
              <DesktopNav
                pathname={pathname}
                activeDropdown={activeDropdown}
                setActiveDropdown={setActiveDropdown}
              />
            </div>

            {/* Right Action Buttons */}
            <div className="hidden md:flex items-center gap-4 shrink-0">
              {user ? (
                <div className="flex items-center justify-center w-[36px] h-[36px] rounded-full bg-white/20 text-white border border-white/30 font-black text-sm uppercase relative group cursor-pointer shadow-sm">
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
                  className="text-xs font-black uppercase tracking-wider text-white/90 hover:text-white transition-colors flex items-center gap-1.5 whitespace-nowrap px-3 py-2 rounded-full hover:bg-white/10"
                >
                  <i className="ri-user-3-line text-sm" />
                  Sign In
                </Link>
              )}
              <Link
                href="/contact"
                className="relative group bg-white text-[#0B65C6] hover:bg-slate-50 font-black text-xs px-6 py-2.5 rounded-full transition-all duration-300 active:scale-95 flex items-center gap-1.5 border border-white/90 shadow-md hover:scale-105 whitespace-nowrap"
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
      </header>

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
