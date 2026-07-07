import React, { useState, useEffect } from "react";
import Link from "next/link";
import Logo from "./Logo";
import { navLinks, insertsItems, solidCarbideItems, toolHolderItems, hssTapItems } from "./navData";

interface MobileDrawerProps {
  pathname: string;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  user?: any;
}

export default function MobileDrawer({
  pathname,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  user,
}: MobileDrawerProps) {
  const [isMobileInsertsOpen, setIsMobileInsertsOpen] = useState(false);
  const [isMobileSolidCarbideOpen, setIsMobileSolidCarbideOpen] = useState(false);
  const [isMobileToolHolderOpen, setIsMobileToolHolderOpen] = useState(false);
  const [isMobileHssTapOpen, setIsMobileHssTapOpen] = useState(false);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Reset accordions when closed
  useEffect(() => {
    if (!isMobileMenuOpen) {
      setIsMobileInsertsOpen(false);
      setIsMobileSolidCarbideOpen(false);
      setIsMobileToolHolderOpen(false);
      setIsMobileHssTapOpen(false);
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Mobile Menu Backdrop */}
      <div
        className={`md:hidden fixed inset-0 bg-black/60 backdrop-blur-xs z-[60] transition-opacity duration-300 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Sidebar Drawer */}
      <div
        className={`md:hidden fixed top-0 right-0 bottom-0 w-[300px] max-w-[85vw] bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white z-[70] shadow-2xl border-l border-zinc-200/50 dark:border-zinc-800/50 transition-transform duration-300 ease-out flex flex-col ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-5 border-b border-zinc-200/10 dark:border-zinc-800/10">
          <Logo size="md" />
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-white p-2 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800/50 transition-colors"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Links Content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 flex flex-col gap-6">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => {
              if (link.hasDropdown) {
                const isAccordionOpen = 
                  link.dropdownId === "inserts" ? isMobileInsertsOpen : 
                  link.dropdownId === "solidCarbide" ? isMobileSolidCarbideOpen : 
                  link.dropdownId === "toolHolder" ? isMobileToolHolderOpen :
                  isMobileHssTapOpen;
                  
                const setAccordionOpen = 
                  link.dropdownId === "inserts" ? setIsMobileInsertsOpen : 
                  link.dropdownId === "solidCarbide" ? setIsMobileSolidCarbideOpen : 
                  link.dropdownId === "toolHolder" ? setIsMobileToolHolderOpen :
                  setIsMobileHssTapOpen;

                const dropdownItems = 
                  link.dropdownId === "inserts" ? insertsItems : 
                  link.dropdownId === "solidCarbide" ? solidCarbideItems : 
                  link.dropdownId === "toolHolder" ? toolHolderItems :
                  hssTapItems;

                const isCurrentPageInDropdown = dropdownItems.some(item => {
                  const itemPath = item.href.split('?')[0];
                  return pathname === itemPath || (itemPath !== '#' && itemPath !== '/' && pathname.startsWith(itemPath));
                }) || (link.href !== '#' && link.href !== '/' && pathname.startsWith(link.href));

                const isActiveStyling = isCurrentPageInDropdown;

                return (
                  <div key={link.name} className="flex flex-col gap-1.5">
                    <button
                      onClick={() => setAccordionOpen(!isAccordionOpen)}
                      className={`flex items-center justify-between text-sm font-bold py-2 w-full text-left transition-colors ${
                        isActiveStyling ? "text-primary" : "text-zinc-800 dark:text-zinc-200"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{link.name}</span>
                        {isActiveStyling && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
                      </div>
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
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-primary transition-colors"
                        >
                          {item.name}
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
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-sm font-bold py-2 hover:text-primary transition-colors flex items-center justify-between ${
                    isActive ? "text-primary" : "text-zinc-800 dark:text-zinc-200"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Area */}
        <div className="p-5 border-t border-zinc-200/10 dark:border-zinc-800/10 bg-zinc-50 dark:bg-zinc-900/30">
          <div className="flex flex-col gap-3 mb-5 text-xs text-zinc-600 dark:text-zinc-400">
            <a href="tel:+919217669145" className="flex items-center gap-2 hover:text-primary transition-colors">
              <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              +91 92176 69145
            </a>
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Gurugram
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            {user ? (
              <div className="bg-zinc-200 dark:bg-zinc-800/80 border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white py-3 px-4 rounded-xl flex items-center gap-3 transition-all">
                <div className="flex items-center justify-center w-8 h-8 shrink-0 rounded-full bg-blue-500/20 text-blue-500 border border-blue-500/30 font-black text-sm uppercase">
                  {user?.name?.[0] || user?.email?.[0] || "U"}
                </div>
                <div className="flex flex-col overflow-hidden">
                  <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 dark:text-zinc-400">Account</span>
                  <span className="text-xs font-bold text-zinc-900 dark:text-white truncate">{user.name || user.email}</span>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                className="bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white font-bold text-center py-3 rounded-xl flex items-center justify-center gap-2 text-sm transition-all active:scale-95"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <i className="ri-user-3-line" />
                Sign In
              </Link>
            )}
            <Link
              href="/contact"
              className="bg-primary hover:bg-primary/90 text-white font-bold text-center py-3 rounded-xl block text-sm transition-all active:scale-95"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
