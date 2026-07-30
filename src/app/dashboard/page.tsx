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

    </div>
  );
}
