"use client";

import 'remixicon/fonts/remixicon.css';
import Link from 'next/link';

import { useSession } from "next-auth/react";

export default function DashboardOverview() {
  const { data: session } = useSession();
  const user = session?.user;
  const userName = user?.name || (user?.email ? user.email.split('@')[0].replace(/[^a-zA-Z0-9]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : "User");
  const firstName = userName.split(" ")[0];

  const recentOrders = [
    { id: "ORD-2024-8931", product: "Carbide Turning Inserts (CNMG)", quantity: 500, total: "$2,450.00", status: "Delivered", date: "Oct 24, 2024" },
    { id: "ORD-2024-8902", product: "Solid Carbide End Mills 4 Flute", quantity: 50, total: "$1,200.00", status: "In Transit", date: "Oct 21, 2024" },
    { id: "ORD-2024-8875", product: "HSS Machine Taps M8", quantity: 200, total: "$850.00", status: "Processing", date: "Oct 18, 2024" },
    { id: "ORD-2024-8850", product: "Milling Tool Holder BT40", quantity: 15, total: "$1,650.00", status: "Delivered", date: "Oct 12, 2024" },
  ];

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-zinc-900 border border-zinc-800 shadow-xl">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl translate-y-1/3"></div>
        
        <div className="relative p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              Premium Account
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Welcome back, {firstName}.</h2>
            <p className="text-zinc-400 max-w-xl text-lg">
              Here is what's happening with your LexusTec tooling supply chain today.
            </p>
          </div>
          
          <div className="flex shrink-0 gap-3">
            <button className="px-6 py-3 rounded-xl bg-white text-zinc-900 font-bold hover:bg-zinc-100 transition-colors shadow-lg">
              New Order
            </button>
            <button className="px-6 py-3 rounded-xl bg-zinc-800 text-white font-bold hover:bg-zinc-700 border border-zinc-700 transition-colors">
              Contact Support
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: "Active Orders", value: "3", icon: "ri-truck-line", trend: "+1 this week", color: "text-blue-500", bg: "bg-blue-500/10" },
          { label: "Total Spent (YTD)", value: "$24,590", icon: "ri-wallet-3-line", trend: "+12% vs last year", color: "text-emerald-500", bg: "bg-emerald-500/10" },
          { label: "Pending Invoices", value: "$3,650", icon: "ri-file-list-3-line", trend: "2 due within 7 days", color: "text-amber-500", bg: "bg-amber-500/10" },
          { label: "Support Tickets", value: "0", icon: "ri-customer-service-2-line", trend: "All issues resolved", color: "text-zinc-400", bg: "bg-zinc-800" },
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-zinc-900 rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <i className={`${stat.icon} text-2xl`}></i>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-1">{stat.label}</p>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">{stat.value}</h3>
              <p className="text-xs font-medium text-zinc-500 dark:text-zinc-500">{stat.trend}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <h3 className="text-lg font-bold text-zinc-900 dark:text-white">Recent Orders</h3>
            <Link href="/dashboard/orders" className="text-primary text-sm font-semibold hover:text-primary-dark flex items-center gap-1">
              View All <i className="ri-arrow-right-line"></i>
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-950/50">
                  <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Order ID & Date</th>
                  <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider">Product Highlights</th>
                  <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-right">Amount</th>
                  <th className="px-6 py-4 text-xs font-semibold text-zinc-500 uppercase tracking-wider text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {recentOrders.map((order, i) => (
                  <tr key={i} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">{order.id}</p>
                      <p className="text-xs text-zinc-500">{order.date}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-zinc-900 dark:text-zinc-200">{order.product}</p>
                      <p className="text-xs text-zinc-500">Qty: {order.quantity}</p>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-sm font-bold text-zinc-900 dark:text-white">{order.total}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center justify-center px-2.5 py-1 text-xs font-bold rounded-md ${
                        order.status === "Delivered" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" :
                        order.status === "In Transit" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" :
                        "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Account Details Quick View */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm p-6 flex flex-col">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6">Account Manager</h3>
          
          <div className="flex flex-col items-center text-center pb-6 border-b border-zinc-200 dark:border-zinc-800 mb-6">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80" 
              alt="Account Manager" 
              className="w-20 h-20 rounded-full mb-4 shadow-md border-2 border-zinc-100 dark:border-zinc-800"
            />
            <h4 className="text-base font-bold text-zinc-900 dark:text-white">Sarah Jenkins</h4>
            <p className="text-sm text-primary font-medium mb-3">Senior Technical Specialist</p>
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 flex items-center justify-center hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                <i className="ri-mail-line"></i>
              </button>
              <button className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 flex items-center justify-center hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors">
                <i className="ri-phone-line"></i>
              </button>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <h4 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider">Your Details</h4>
            
            <div className="flex justify-between items-center text-sm">
              <span className="text-zinc-500">Company</span>
              <span className="font-semibold text-zinc-900 dark:text-white">TechMachining LLC</span>
            </div>
            
            <div className="flex justify-between items-center text-sm">
              <span className="text-zinc-500">Tier</span>
              <span className="font-semibold text-zinc-900 dark:text-white">Premium Partner</span>
            </div>
            
            <div className="flex justify-between items-center text-sm">
              <span className="text-zinc-500">Location</span>
              <span className="font-semibold text-zinc-900 dark:text-white">California, USA</span>
            </div>
          </div>
          
          <Link href="/dashboard/profile" className="mt-6 w-full py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 font-bold hover:bg-zinc-50 dark:hover:bg-zinc-800 text-center transition-colors">
            Manage Account
          </Link>
        </div>
      </div>
    </div>
  );
}
