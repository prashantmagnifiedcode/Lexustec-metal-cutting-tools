import React from "react";
import Link from "next/link";
import { navLinks, insertsItems, solidCarbideItems, toolHolderItems, hssTapItems, DropdownItem } from "./navData";

interface DesktopNavProps {
  pathname: string;
  activeDropdown: string | null;
  setActiveDropdown: (id: string | null) => void;
}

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

          navElement = (
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown(link.dropdownId || null)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`flex items-center gap-1.5 text-sm font-bold px-4 py-2.5 rounded-xl transition-all duration-200 cursor-pointer ${
                  isCurrentDropdownOpen
                    ? "bg-zinc-100 dark:bg-white/10 text-zinc-900 dark:text-white"
                    : "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-white/5 hover:text-zinc-900 dark:hover:text-white"
                }`}
                onClick={() => setActiveDropdown(isCurrentDropdownOpen ? null : (link.dropdownId || null))}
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
                className={`absolute left-1/2 -translate-x-1/2 top-[calc(100%+0.5rem)] before:content-[''] before:absolute before:-top-4 before:left-0 before:w-full before:h-4 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-2xl rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_60px_rgba(0,0,0,0.4)] border border-zinc-200/60 dark:border-zinc-800/80 p-3 grid gap-1.5 transition-all duration-250 z-50 ${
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
                    className="flex flex-col p-2.5 rounded-xl hover:bg-zinc-50 dark:hover:bg-white/5 transition-colors group/item"
                  >
                    <span className="text-xs font-extrabold text-zinc-800 dark:text-zinc-200 group-hover/item:text-primary transition-colors">
                      {item.name}
                    </span>
                    <span className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400 mt-0.5 leading-normal">
                      {item.description}
                    </span>
                  </Link>
                ))}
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
