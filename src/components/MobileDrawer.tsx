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
      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />

      {/* Mobile Menu Backdrop */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] transition-opacity duration-500 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Floating Side Drawer Container */}
      <div
        className={`lg:hidden fixed top-3 left-3 bottom-3 w-[280px] sm:w-[300px] z-[70] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-[120%]"
        }`}
      >
        {/* Drawer Inner Content */}
        <div className="absolute inset-0 bg-[#111111] border border-white/5 shadow-2xl rounded-[32px] flex flex-col overflow-hidden">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 pt-8 pb-4">
            <Logo size="md" forceDarkAsset={true} />
          </div>

          {/* Search Box */}
          <div className="px-5 mb-5 mt-1">
            <div className="flex items-center gap-3 px-4 py-2.5 bg-[#1A1A1A] border border-white/10 rounded-2xl transition-colors focus-within:border-white/30 focus-within:bg-[#222]">
              <i className="ri-search-line text-zinc-400 text-lg" />
              <input 
                type="text" 
                placeholder="Search" 
                className="bg-transparent border-none outline-none text-[13px] text-white placeholder:text-zinc-500 w-full"
              />
              <div className="flex items-center gap-1 opacity-50 shrink-0">
                <span className="w-5 h-5 rounded-[6px] flex items-center justify-center border border-white/20 text-[10px] font-medium text-zinc-400 bg-white/5">⌘</span>
                <span className="w-5 h-5 rounded-[6px] flex items-center justify-center border border-white/20 text-[10px] font-medium text-zinc-400 bg-white/5">S</span>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden px-5 pb-6 hide-scrollbar flex flex-col gap-8">
            
            {/* MAIN Section */}
            <div className="flex flex-col gap-2">
              <span className="px-3 text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Main</span>
              <nav className="flex flex-col gap-1.5">
                {navLinks.map((link) => {
                  let iconClass = "ri-grid-line";
                  if (link.name === "Inserts") iconClass = "ri-shape-2-line";
                  if (link.name === "Solid Carbide") iconClass = "ri-compass-drafting-line";
                  if (link.name === "Tool Holder") iconClass = "ri-instance-line";
                  if (link.name === "HSS Tap") iconClass = "ri-tools-line";
                  if (link.name === "Dealership") iconClass = "ri-file-list-3-line";
                  if (link.name === "About") iconClass = "ri-wallet-3-line";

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
                      <div key={link.name} className="flex flex-col">
                        <button
                          onClick={() => setAccordionOpen(!isAccordionOpen)}
                          className={`flex items-center gap-3 px-3 py-3 rounded-2xl transition-all ${
                            isAccordionOpen || isActiveStyling ? "bg-[#222222]" : "hover:bg-white/5"
                          }`}
                        >
                          <i className={`${iconClass} text-lg ${isActiveStyling ? "text-white" : "text-zinc-400"}`} />
                          <span className={`text-[13px] font-bold ${isActiveStyling ? "text-white" : "text-zinc-300"}`}>
                            {link.name}
                          </span>
                        </button>

                        <div
                          className={`overflow-hidden transition-all duration-300 ease-in-out ${
                            isAccordionOpen ? "max-h-[500px] opacity-100 mt-1" : "max-h-0 opacity-0"
                          }`}
                        >
                          <div className="relative ml-[21px] pl-[18px] flex flex-col gap-1 pb-1 pt-1">
                            {/* The vertical tree line that stops at the center of the last item */}
                            <div className="absolute left-0 top-0 w-px bg-zinc-800" style={{ height: 'calc(100% - 18px)' }}></div>
                            
                            {dropdownItems.map((item) => {
                              const isItemActive = pathname === item.href.split('?')[0];
                              return (
                                <div key={item.name} className="relative group">
                                  {/* Horizontal Connector Line */}
                                  <div className="absolute -left-[18px] top-1/2 w-[12px] h-px bg-zinc-800 group-hover:bg-zinc-600 transition-colors"></div>
                                  <Link
                                    href={item.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className={`block px-3 py-2 text-[13px] font-medium rounded-xl transition-all ${
                                      isItemActive ? "bg-[#222222] text-white" : "text-zinc-400 hover:text-zinc-200 hover:bg-white/5"
                                    }`}
                                  >
                                    {item.name}
                                  </Link>
                                </div>
                              );
                            })}
                          </div>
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
                      className={`flex items-center gap-3 px-3 py-3 rounded-2xl transition-all ${
                        isActive ? "bg-[#222222] text-white" : "hover:bg-white/5 text-zinc-300"
                      }`}
                    >
                      <i className={`${iconClass} text-lg ${isActive ? "text-white" : "text-zinc-400"}`} />
                      <span className={`text-[13px] font-bold ${isActive ? "text-white" : "text-zinc-300"}`}>{link.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>



          </div>

          {/* Footer Profile */}
          <div className="p-4 border-t border-white/5 bg-[#111111]">
            <Link
              href={user ? "/dashboard" : "/login"}
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
            >
              <div className="flex items-center gap-3">
                {user ? (
                  <div className="w-9 h-9 rounded-xl bg-primary/20 text-primary border border-primary/30 flex items-center justify-center font-bold text-sm uppercase">
                    {user.name?.[0] || user.email?.[0] || "U"}
                  </div>
                ) : (
                  <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400">
                    <i className="ri-user-shared-2-line text-base" />
                  </div>
                )}
                <div className="flex flex-col text-left">
                  <span className="text-[13px] font-bold text-white leading-tight">{user?.name || "Dealer Login"}</span>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-0.5">{user ? "ACCOUNT" : "PORTAL ACCESS"}</span>
                </div>
              </div>
              <i className="ri-arrow-down-s-line text-zinc-500" />
            </Link>
          </div>

        </div>

        {/* Floating Close Button */}
        <button
          onClick={() => setIsMobileMenuOpen(false)}
          className="absolute top-12 -right-[14px] w-7 h-7 bg-[#222] border border-white/10 rounded-full flex items-center justify-center text-zinc-400 hover:text-white transition-colors shadow-lg z-10"
          aria-label="Close menu"
        >
          <i className="ri-arrow-left-s-line text-base" />
        </button>
      </div>
    </>
  );
}

