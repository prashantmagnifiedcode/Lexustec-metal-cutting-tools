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
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown(link.dropdownId || null)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`flex items-center gap-1.5 text-sm font-bold px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
                  isActiveStyling
                    ? "bg-zinc-100 dark:bg-white/10 text-primary"
                    : "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white"
                }`}
                onClick={() => setActiveDropdown(isCurrentDropdownOpen ? null : (link.dropdownId || null))}
              >
                {link.name}
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-300 ${
                    isCurrentDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* ── Premium Dropdown Panel ── */}
              <div
                className={`absolute left-1/2 -translate-x-1/2 top-[calc(100%+1rem)] z-50 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isCurrentDropdownOpen
                    ? "opacity-100 visible translate-y-0"
                    : "opacity-0 invisible -translate-y-2 pointer-events-none"
                }`}
              >
                {/* Invisible hover bridge */}
                <div className="absolute -top-6 left-0 w-full h-6" />

                <div
                  className={`bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.12),0_12px_25px_-8px_rgba(0,0,0,0.06)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden ${
                    isWide ? "w-[520px]" : "w-[300px]"
                  }`}
                >
                  {/* Header */}
                  <div className="px-6 pt-5 pb-3">
                    <h3 className="text-[15px] font-extrabold text-zinc-900 dark:text-white tracking-tight">
                      {headerLabel}
                    </h3>
                  </div>

                  {/* Divider */}
                  <div className="mx-5 h-px bg-zinc-100 dark:bg-zinc-800" />

                  {/* Items */}
                  <div className={`p-3 ${isWide ? "grid grid-cols-2 gap-0.5" : "flex flex-col gap-0.5"}`}>
                    {dropdownItems.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="group/item flex items-center gap-3.5 px-3 py-3 rounded-xl hover:bg-zinc-50 dark:hover:bg-white/[0.04] transition-colors duration-200"
                      >
                        {/* Letter avatar */}
                        <div className="w-9 h-9 rounded-lg bg-primary/8 dark:bg-primary/15 flex items-center justify-center flex-shrink-0 group-hover/item:bg-primary/14 dark:group-hover/item:bg-primary/25 transition-colors duration-200">
                          <span className="text-primary text-[14px] font-bold leading-none">{item.name.charAt(0)}</span>
                        </div>

                        <div className="flex flex-col min-w-0">
                          <span className="text-[13px] font-semibold text-zinc-800 dark:text-zinc-200 group-hover/item:text-primary transition-colors duration-200">
                            {item.name}
                          </span>
                          <span className="text-[11px] font-medium text-zinc-400 dark:text-zinc-500 leading-snug mt-0.5">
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
              className={`text-sm font-bold px-4 py-2.5 rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                isActive
                  ? "bg-zinc-100 dark:bg-white/10 text-zinc-900 dark:text-white"
                  : "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white"
              }`}
              title={link.name === "Home" ? "Home" : undefined}
            >
              {link.name === "Home" ? (
                <i className={`${isActive ? "ri-home-5-fill" : "ri-home-5-line"} text-[17px] leading-none`} />
              ) : (
                link.name
              )}
              {/* Small highlight dot for active link */}
              {isActive && <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />}
            </Link>
          );
        }

        return (
          <React.Fragment key={link.name}>
            {navElement}
            {idx < navLinks.length - 1 && (
              <div className="w-[1px] h-3.5 bg-zinc-200 dark:bg-zinc-700 shrink-0 self-center mx-1" />
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
