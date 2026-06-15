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
      {navLinks.map((link) => {
        if (link.hasDropdown) {
          const isCurrentDropdownOpen = activeDropdown === link.dropdownId;

          let dropdownItems: DropdownItem[] = [];
          if (link.dropdownId === "inserts") dropdownItems = insertsItems;
          else if (link.dropdownId === "solidCarbide") dropdownItems = solidCarbideItems;
          else if (link.dropdownId === "toolHolder") dropdownItems = toolHolderItems;
          else if (link.dropdownId === "hssTap") dropdownItems = hssTapItems;

          return (
            <div
              key={link.name}
              className="relative"
              onMouseEnter={() => setActiveDropdown(link.dropdownId || null)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`flex items-center gap-1.5 text-sm font-bold px-4 py-2.5 rounded-xl transition-all duration-200 ${
                  isCurrentDropdownOpen
                    ? "bg-stone-200/60 text-primary dark:bg-zinc-800/80"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-stone-200/40 dark:hover:bg-zinc-800/60 hover:text-stone-950 dark:hover:text-white"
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
                className={`absolute left-1/2 -translate-x-1/2 top-[calc(100%+0.5rem)] bg-stone-100/95 dark:bg-zinc-900/95 backdrop-blur-xl rounded-xl shadow-2xl border border-stone-200/80 dark:border-zinc-800/50 p-3 grid gap-1.5 transition-all duration-250 ${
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
                    className="flex flex-col p-2 rounded-lg hover:bg-stone-200/40 dark:hover:bg-zinc-800/70 transition-colors group/item"
                  >
                    <span className="text-xs font-bold text-stone-900 dark:text-white group-hover/item:text-primary transition-colors">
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
                : "text-zinc-700 dark:text-zinc-300 hover:bg-stone-200/40 dark:hover:bg-zinc-800/60 hover:text-stone-950 dark:hover:text-white"
            }`}
          >
            {link.name}
            {/* Small gold highlight dot for active link */}
            {isActive && <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />}
          </Link>
        );
      })}
    </nav>
  );
}
