"use client";

import React, { useState, useEffect } from "react";
import Logo from "./Logo";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  
  // Mobile accordion states
  const [isMobileInsertsOpen, setIsMobileInsertsOpen] = useState(false);
  const [isMobileSolidCarbideOpen, setIsMobileSolidCarbideOpen] = useState(false);
  const [isMobileToolHolderOpen, setIsMobileToolHolderOpen] = useState(false);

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
    setIsMobileInsertsOpen(false);
    setIsMobileSolidCarbideOpen(false);
    setIsMobileToolHolderOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Inserts", href: "#", hasDropdown: true, dropdownId: "inserts" },
    { name: "Solid Carbide", href: "#", hasDropdown: true, dropdownId: "solidCarbide" },
    { name: "Tool Holder", href: "#", hasDropdown: true, dropdownId: "toolHolder" },
    { name: "About", href: "#" },
    { name: "Contact", href: "#" },
  ];

  const insertsItems = [
    { name: "Turning", description: "Turning inserts for metal machining", href: "#" },
    { name: "Grooving", description: "Parting & grooving solutions", href: "#" },
    { name: "Threading", description: "Precision threading & profiles", href: "#" },
    { name: "Drilling", description: "Indexable insert drilling", href: "#" },
    { name: "PCD/PCBN", description: "Super-hard cutting solutions", href: "#" },
    { name: "Milling Inserts", description: "Indexable milling tool profiles", href: "#" },
  ];

  const solidCarbideItems = [
    { name: "Endmill", description: "Solid carbide endmills", href: "#" },
    { name: "Ballnose", description: "Ballnose profiling endmills", href: "#" },
    { name: "Cutter", description: "Indexable face & shoulder cutters", href: "#" },
  ];

  const toolHolderItems = [
    { name: "Adaptor", description: "Precision tool holder adaptors", href: "#" },
    { name: "Collets", description: "Premium collets & clamping systems", href: "#" },
  ];

  return (
    <>
      {/* Decoupled Full-Width Top Bar - Slides away on scroll */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 h-10 bg-charcoal text-zinc-300 dark:bg-zinc-950/90 dark:text-zinc-400 border-b border-zinc-200/10 dark:border-zinc-800/10 transition-transform duration-300 flex items-center ${
          isScrolled ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 flex items-center justify-between text-[11px] font-bold tracking-wide">
          {/* Contact info (phone, location) */}
          <div className="flex items-center gap-5">
            <a href="tel:+919217669145" className="flex items-center gap-1.5 hover:text-primary transition-colors">
              <svg className="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +91 92176 69145
            </a>
            <span className="hidden sm:flex items-center gap-1.5 cursor-default text-zinc-400">
              <svg className="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Gurugram
            </span>
          </div>

          {/* Social Media Links */}
          <div className="flex items-center gap-3.5">
            <a href="#" className="hover:text-primary transition-colors" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-primary transition-colors" aria-label="X / Twitter" target="_blank" rel="noopener noreferrer">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="#" className="hover:text-primary transition-colors" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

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
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                const isCurrentDropdownOpen = activeDropdown === link.dropdownId;
                
                let dropdownItems = [];
                if (link.dropdownId === "inserts") dropdownItems = insertsItems;
                else if (link.dropdownId === "solidCarbide") dropdownItems = solidCarbideItems;
                else if (link.dropdownId === "toolHolder") dropdownItems = toolHolderItems;
                
                return (
                  <div
                    key={link.name}
                    className="relative"
                    onMouseEnter={() => setActiveDropdown(link.dropdownId)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      className={`flex items-center gap-1.5 text-sm font-bold px-4 py-2.5 rounded-xl transition-all duration-200 ${
                        isCurrentDropdownOpen
                          ? "bg-zinc-100/80 text-primary dark:bg-zinc-800/80"
                          : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100/60 dark:hover:bg-zinc-800/60 hover:text-zinc-950 dark:hover:text-white"
                      }`}
                      onClick={() => setActiveDropdown(isCurrentDropdownOpen ? null : link.dropdownId)}
                    >
                      {link.name}
                      <svg
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isCurrentDropdownOpen ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {/* Glassmorphic Dropdown Panel */}
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 top-[calc(100%+0.5rem)] bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl rounded-xl shadow-2xl border border-zinc-200/50 dark:border-zinc-800/50 p-3 grid gap-1.5 transition-all duration-250 ${
                        link.dropdownId === "inserts" ? "w-80 grid-cols-2" : "w-72"
                      } ${
                        isCurrentDropdownOpen
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2 pointer-events-none"
                      }`}
                    >
                      {dropdownItems.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex flex-col p-2 rounded-lg hover:bg-zinc-100/70 dark:hover:bg-zinc-800/70 transition-colors group/item"
                        >
                          <span className="text-xs font-bold text-zinc-955 dark:text-white group-hover/item:text-primary transition-colors">
                            {item.name}
                          </span>
                          <span className="text-[10px] text-zinc-550 dark:text-zinc-400 mt-0.5 leading-normal">
                            {item.description}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                );
              }

              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-bold px-4 py-2.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? "bg-primary/10 text-primary dark:bg-primary/15"
                      : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100/60 dark:hover:bg-zinc-800/60 hover:text-zinc-950 dark:hover:text-white"
                  }`}
                >
                  {link.name}
                  {/* Small gold highlight dot for active link */}
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button - Minimal size */}
          <div className="hidden md:flex items-center">
            <Link
              href="#contact"
              className="bg-primary hover:bg-primary/90 text-white font-bold text-xs px-4 py-2 rounded-full transition-all duration-300 hover:shadow-md hover:shadow-primary/15 active:scale-95 flex items-center gap-1.5"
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
      <div
        className={`md:hidden absolute inset-x-4 top-full mt-2 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-2xl border border-zinc-200/50 dark:border-zinc-800/50 rounded-xl transition-all duration-300 z-40 overflow-hidden ${
          isMobileMenuOpen ? "max-h-[calc(100vh-6rem)] opacity-100 py-5 px-6" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col gap-4">
          {navLinks.map((link) => {
            if (link.hasDropdown) {
              const isAccordionOpen = 
                link.dropdownId === "inserts" ? isMobileInsertsOpen : 
                link.dropdownId === "solidCarbide" ? isMobileSolidCarbideOpen : 
                isMobileToolHolderOpen;
                
              const setAccordionOpen = 
                link.dropdownId === "inserts" ? setIsMobileInsertsOpen : 
                link.dropdownId === "solidCarbide" ? setIsMobileSolidCarbideOpen : 
                setIsMobileToolHolderOpen;

              const dropdownItems = 
                link.dropdownId === "inserts" ? insertsItems : 
                link.dropdownId === "solidCarbide" ? solidCarbideItems : 
                toolHolderItems;

              return (
                <div key={link.name} className="flex flex-col gap-1.5">
                  <button
                    onClick={() => setAccordionOpen(!isAccordionOpen)}
                    className="flex items-center justify-between text-sm font-bold text-zinc-955 dark:text-white py-1.5 w-full text-left"
                  >
                    <span>{link.name}</span>
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-200 text-zinc-500 ${
                        isAccordionOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div
                    className={`pl-4 border-l border-zinc-200 dark:border-zinc-800 flex flex-col gap-2.5 transition-all duration-300 overflow-hidden ${
                      isAccordionOpen ? "max-h-60 opacity-100 py-1" : "max-h-0 opacity-0 pointer-events-none"
                    }`}
                  >
                    {dropdownItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="text-xs font-semibold text-zinc-650 dark:text-zinc-400 hover:text-primary"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-bold text-zinc-950 dark:text-white py-1 hover:text-primary transition-colors flex items-center gap-1.5"
              >
                {link.name}
                {pathname === link.href && <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />}
              </Link>
            );
          })}
          <div className="mt-2 pt-4 border-t border-zinc-150 dark:border-zinc-800/50">
            <Link
              href="#contact"
              className="bg-primary hover:bg-primary/90 text-white font-bold text-center py-2.5 rounded-xl block text-xs transition-all hover:shadow-md hover:shadow-primary/15"
            >
              Contact us
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
}
