"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { useSession } from "next-auth/react";
import 'remixicon/fonts/remixicon.css';
import Logo from "@/components/Logo";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session } = useSession();
  const user = session?.user;
  const userName = user?.name || (user?.email ? user.email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : "User");
  const userEmail = user?.email || "user@example.com";
  const userInitials = userName.substring(0, 2).toUpperCase();

  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems = [
    { name: "Overview", href: "/dashboard", icon: "ri-dashboard-line" },
    { name: "My Orders", href: "/dashboard/orders", icon: "ri-shopping-bag-3-line" },
    { name: "Invoices", href: "/dashboard/invoices", icon: "ri-file-list-3-line" },
    { name: "Support Tickets", href: "/dashboard/support", icon: "ri-customer-service-2-line" },
  ];

  const settingsItems = [
    { name: "Company Profile", href: "/dashboard/profile", icon: "ri-building-line" },
    { name: "Security", href: "/dashboard/security", icon: "ri-lock-password-line" },
  ];

  return (
    <div className="flex h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans selection:bg-primary/30">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-zinc-950/60 backdrop-blur-sm lg:hidden animate-fade-in"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - Premium Dark Theme */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-zinc-950 border-r border-zinc-800 shadow-2xl transform transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] lg:translate-x-0 lg:static lg:block flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between h-20 px-6 border-b border-zinc-800/50">
          <Link href="/" className="flex items-center gap-3">
            <Logo size="lg" forceDarkAsset={true} />
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 -mr-2 rounded-lg text-zinc-400 hover:bg-zinc-800 lg:hidden transition-colors"
          >
            <i className="ri-close-line text-2xl"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 space-y-8 scrollbar-hide">
          {/* Main Navigation */}
          <div>
            <p className="px-3 text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">
              Dashboard
            </p>
            <nav className="space-y-1.5">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                      isActive
                        ? "bg-primary text-white font-bold"
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200 font-medium"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-full bg-white/20" />
                    )}
                    <i
                      className={`${item.icon} text-lg ${
                        isActive ? "text-white drop-shadow-md" : "text-zinc-500 group-hover:text-zinc-400"
                      } transition-colors`}
                    ></i>
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Settings Navigation */}
          <div>
            <p className="px-3 text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">
              Settings
            </p>
            <nav className="space-y-1.5">
              {settingsItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative overflow-hidden ${
                      isActive
                        ? "bg-primary text-white font-bold"
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200 font-medium"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-full bg-white/20" />
                    )}
                    <i
                      className={`${item.icon} text-lg ${
                        isActive ? "text-white drop-shadow-md" : "text-zinc-500 group-hover:text-zinc-400"
                      } transition-colors`}
                    ></i>
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Quick Actions */}
          <div className="pt-4 mt-2 border-t border-zinc-800/50">
            <Link
              href="/"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group text-zinc-400 hover:bg-zinc-900 hover:text-white font-medium"
            >
              <i className="ri-arrow-go-back-line text-lg text-zinc-500 group-hover:text-zinc-400 transition-colors"></i>
              Back to Website
            </Link>
          </div>

        </div>

        {/* User Footer in Sidebar */}
        <div className="p-4 border-t border-zinc-800/50 bg-zinc-950/50">
          <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-900 border border-zinc-800">
            <div className="flex items-center gap-3 truncate">
              <div className="w-9 h-9 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center border border-primary/30 shrink-0">
                {userInitials}
              </div>
              <div className="truncate">
                <p className="text-sm font-bold text-white truncate">{userName}</p>
                <p className="text-xs text-zinc-400 truncate">Premium Partner</p>
              </div>
            </div>
            <Link
              href="/api/auth/signout"
              className="text-zinc-400 hover:text-red-400 transition-colors p-1"
              title="Sign Out"
            >
              <i className="ri-logout-box-r-line text-lg"></i>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-zinc-50 dark:bg-zinc-950">
        {/* Top Header */}
        <header className="h-20 flex items-center justify-between px-6 lg:px-10 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800/80 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 -ml-2 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 lg:hidden transition-colors"
            >
              <i className="ri-menu-2-line text-2xl"></i>
            </button>
            <h1 className="text-xl font-bold hidden sm:block text-zinc-900 dark:text-white">
              {navItems.find((item) => item.href === pathname)?.name || 
               settingsItems.find((item) => item.href === pathname)?.name || "Dashboard"}
            </h1>
          </div>

          <div className="flex items-center gap-4 lg:gap-6">
            <div className="relative group hidden md:block">
              <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"></i>
              <input 
                type="text" 
                placeholder="Search orders, invoices..." 
                className="pl-10 pr-4 py-2 w-64 bg-zinc-100 dark:bg-zinc-900 border-none rounded-full text-sm focus:ring-2 focus:ring-primary/50 text-zinc-900 dark:text-white outline-none transition-all placeholder:text-zinc-500"
              />
            </div>
            
            <button className="relative p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-900">
              <i className="ri-notification-3-line text-xl"></i>
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white dark:border-zinc-950"></span>
            </button>
            
            <div className="w-px h-6 bg-zinc-200 dark:bg-zinc-800"></div>
            
            <div 
              className="relative" 
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-3 focus:outline-none group"
              >
                <div className="w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 border-2 border-white dark:border-zinc-900 shadow-sm flex items-center justify-center overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="hidden md:flex items-center gap-1.5">
                  <span className="text-sm font-bold text-zinc-700 dark:text-zinc-200 group-hover:text-primary transition-colors">
                    {userName.split(' ')[0]}
                  </span>
                  <i className="ri-arrow-down-s-line text-zinc-400 group-hover:text-primary transition-colors"></i>
                </div>
              </button>
              
              {dropdownOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-800 py-2 animate-fade-in z-50">
                  <div className="px-4 py-3 border-b border-zinc-100 dark:border-zinc-800/50 mb-1">
                    <p className="text-xs text-zinc-500 font-semibold mb-0.5">Signed in as</p>
                    <p className="text-sm font-bold text-zinc-900 dark:text-white truncate">{userEmail}</p>
                  </div>
                  <Link href="/dashboard" className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <i className="ri-dashboard-line text-lg"></i> Dashboard
                  </Link>
                  <Link href="/dashboard/profile" className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <i className="ri-building-line text-lg"></i> Company Profile
                  </Link>
                  <div className="h-px bg-zinc-100 dark:bg-zinc-800/50 my-1"></div>
                  <Link href="/api/auth/signout" className="flex items-center gap-3 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                    <i className="ri-logout-box-r-line text-lg"></i> Sign Out
                  </Link>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          <div className="animate-fade-in">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
