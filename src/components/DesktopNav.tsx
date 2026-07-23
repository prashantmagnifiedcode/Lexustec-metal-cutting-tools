import React from "react";
import Link from "next/link";
import { navLinks, insertsItems, solidCarbideItems, toolHolderItems, hssTapItems, DropdownItem } from "./navData";

interface DesktopNavProps {
  pathname: string;
  activeDropdown: string | null;
  setActiveDropdown: (id: string | null) => void;
}


/* ── Dropdown header labels ── */
const dropdownHeader: Record<string, string> = {
  inserts: "Indexable Inserts",
  solidCarbide: "Solid Carbide Tools",
  toolHolder: "Tool Holding Systems",
  hssTap: "HSS Taps",
};

export default function DesktopNav({
  pathname,
  activeDropdown,
  setActiveDropdown,
}: DesktopNavProps) {
  return (
    <nav className="hidden md:flex items-center gap-1">
      {navLinks.map((link, idx) => {
        let navElement;

        if (link.hasDropdown) {
          const isCurrentDropdownOpen = activeDropdown === link.dropdownId;

          let dropdownItems: DropdownItem[] = [];
          if (link.dropdownId === "inserts") dropdownItems = insertsItems;
          else if (link.dropdownId === "solidCarbide") dropdownItems = solidCarbideItems;
          else if (link.dropdownId === "toolHolder") dropdownItems = toolHolderItems;
          else if (link.dropdownId === "hssTap") dropdownItems = hssTapItems;

          const isWide = dropdownItems.length > 3;
          const headerLabel = dropdownHeader[link.dropdownId || ""] || link.name;

          const isCurrentPageInDropdown = dropdownItems.some(item => {
            const itemPath = item.href.split('?')[0];
            return pathname === itemPath || (itemPath !== '#' && itemPath !== '/' && pathname.startsWith(itemPath));
          }) || (link.href !== '#' && link.href !== '/' && pathname.startsWith(link.href));

          const isActiveStyling = isCurrentDropdownOpen || isCurrentPageInDropdown;

          navElement = (
            <div className="relative group">
              <button
                suppressHydrationWarning
                className={`flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wider px-3 py-2 rounded-xl transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  isActiveStyling
                    ? "bg-white/20 text-white font-black"
                    : "text-white/90 hover:bg-white/12 hover:text-white"
                }`}
                onClick={() => setActiveDropdown(isCurrentDropdownOpen ? null : (link.dropdownId || null))}
              >
                {link.name}
                <svg
                  className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* ── Premium Dropdown Panel ── */}
              <div
                className="absolute left-1/2 -translate-x-1/2 top-full pt-4 z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] origin-top opacity-0 invisible -translate-y-2 scale-95 pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:scale-100 group-hover:pointer-events-auto"
              >
                {/* Invisible hover bridge */}
                <div className="absolute top-0 left-0 w-full h-6" />

                <div
                  className={`bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-[0_20px_50px_rgba(11,101,198,0.15)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden ${
                    isWide ? "w-[520px]" : "w-[300px]"
                  }`}
                >
                  {/* Header */}
                  <div className="relative z-10 px-5 pt-4 pb-2 border-b border-zinc-100 dark:border-zinc-800/60 mb-1">
                    <h3 className="text-[14px] font-extrabold text-zinc-900 dark:text-white tracking-tight flex items-center gap-1.5">
                      <span className="w-1 h-3.5 bg-primary rounded-full"></span>
                      {headerLabel}
                    </h3>
                  </div>

                  {/* Items Grid */}
                  <div className={`relative z-10 p-2 pt-0.5 ${isWide ? "grid grid-cols-2 gap-0.5" : "flex flex-col gap-0.5"}`}>
                    {dropdownItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="group/item relative flex items-center gap-3.5 px-3 py-2.5 rounded-xl hover:bg-blue-50/80 dark:hover:bg-zinc-800/80 transition-colors duration-200 overflow-hidden"
                      >
                        {/* Letter avatar */}
                        <div className="w-9 h-9 rounded-lg bg-primary/10 dark:bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover/item:bg-primary transition-colors duration-200">
                          <span className="text-primary group-hover/item:text-white text-[14px] font-bold leading-none transition-colors duration-200">{item.name.charAt(0)}</span>
                        </div>

                        <div className="flex flex-col min-w-0 pr-1">
                          <span className="text-[13px] font-bold text-zinc-800 dark:text-zinc-200 group-hover/item:text-primary transition-colors duration-200">
                            {item.name}
                          </span>
                          <span className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 leading-snug mt-0.5">
                            {item.description}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        } else {
          const isActive = pathname === link.href;
          navElement = (
            <Link
              href={link.href}
              className={`text-[13px] font-bold uppercase tracking-wider px-3 py-2 rounded-xl transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap ${
                isActive
                  ? "bg-white/20 text-white font-black"
                  : "text-white/90 hover:bg-white/12 hover:text-white"
              }`}
              title={link.name === "Home" ? "Home" : undefined}
            >
              {link.name === "Home" ? (
                <i className={`${isActive ? "ri-home-5-fill text-white" : "ri-home-5-line"} text-[17px] leading-none`} />
              ) : (
                link.name
              )}
              {/* Small titanium gold dot for active link */}
              {isActive && <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_#f59e0b]" />}
            </Link>
          );
        }

        return (
          <React.Fragment key={link.name}>
            {navElement}
            {idx < navLinks.length - 1 && (
              <div className="w-[1px] h-3.5 bg-white/20 shrink-0 self-center mx-1" />
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
