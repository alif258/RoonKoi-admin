"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Users,
  ShieldCheck,
  FileText,
  CreditCard,
  Utensils,
  AlertCircle,
  Menu,
  LogOut,
  LifeBuoy,
  Headset,
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();

  const menuItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
    { icon: Building2, label: "Properties", href: "/properties" },
    { icon: Users, label: "Tenants", href: "/tenants" },
    { icon: ShieldCheck, label: "Verifications", href: "/verifications" },
    { icon: FileText, label: "Bookings", href: "/bookings" },
    { icon: CreditCard, label: "Billing", href: "/billing" },
    { icon: Utensils, label: "Meals", href: "/meals" },
    { icon: AlertCircle, label: "Complaints", href: "/complaints" },
    { icon: Headset, label: "Support Desk", href: "/supportdesk" },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className={`${isSidebarOpen ? "w-64" : "w-20"} bg-white border-r border-slate-200 transition-all duration-300 flex flex-col shadow-sm`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shrink-0">
            <Building2 className="text-white" size={20} />
          </div>
          {isSidebarOpen && (
            <div className="flex flex-col">
              <span className="font-black text-xl text-slate-900">RoomKoi</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Alif Hossain</span>
            </div>
          )}
        </div>

        <nav className="flex-1 px-3 mt-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                pathname === item.href
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-100"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              <item.icon size={20} />
              {isSidebarOpen && <span className="font-semibold text-sm">{item.label}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-rose-500 hover:bg-rose-50 rounded-xl font-bold text-sm">
            <LogOut size={20} />
            {isSidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-xl text-slate-500 transition-all">
            <Menu size={20} />
          </button>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-black text-slate-900">Super Admin</p>
              <span className="text-[9px] text-emerald-600 font-bold uppercase underline">System Online</span>
            </div>
            <div className="w-10 h-10 bg-indigo-700 rounded-2xl border-2 border-white shadow-md flex items-center justify-center text-white">AD</div>
          </div>
        </header>

        {/* Dynamic Page Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10">
          <div className="max-w-7xl mx-auto">
            {children} {/* Ekhane page.tsx er content show hobe */}
          </div>
        </div>
      </main>
    </div>
  );
}