"use client";

import React, { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  ChefHat, 
  BarChart3, 
  LogOut, 
  Menu, 
  X, 
  ChevronRight,
  User,
  ExternalLink,
  Power,
  Calendar,
  Grid,
} from "lucide-react";

const NAV_ITEMS = [
  { name: "Overview", icon: LayoutDashboard, href: "/admin" },
  { name: "Orders", icon: ShoppingBag, href: "/admin/orders" },
  { name: "Kitchen", icon: ChefHat, href: "/admin/kitchen" },
  { name: "Bookings", icon: Calendar, href: "/admin/bookings" },
  { name: "Tables", icon: Grid, href: "/admin/tables" },
  { name: "Reports", icon: BarChart3, href: "/admin/reports" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, logout, isOnline, toggleOnline } = useStore();
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      // Auto-close sidebar on mobile initially, or keep open on desktop
      if (mobile) setIsSidebarOpen(false);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    setHasMounted(true);
    const savedAuth = localStorage.getItem('aw_auth');
    if (savedAuth !== 'true') {
      router.push("/auth/login");
    }
  }, [router]);

  if (!hasMounted) return null;
  if (!isAuthenticated && typeof window !== 'undefined' && localStorage.getItem('aw_auth') !== 'true') return null;

  return (
    <div className="min-h-screen bg-warm-bg flex overflow-hidden">
      {/* ── Sidebar — always in DOM, slides in/out via transform ── */}
      <aside
        style={{
          width: isMobile ? (isSidebarOpen ? 288 : 0) : (isSidebarOpen ? 288 : 88),
          minWidth: isMobile ? (isSidebarOpen ? 288 : 0) : (isSidebarOpen ? 288 : 88),
          transition: 'width 0.5s cubic-bezier(0.16, 1, 0.3, 1), min-width 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative z-50 h-screen bg-dark-bg border-r border-white/5 flex flex-col shadow-2xl shrink-0 overflow-hidden"
      >
        {/* Inner wrapper keeps content from wrapping during animation */}
        <div className={`h-full flex flex-col transition-all duration-500 ${isSidebarOpen ? "w-72" : "w-[88px]"}`}>
          {/* Brand */}
          <div className={`border-b border-white/5 shrink-0 transition-all duration-500 ${isSidebarOpen ? "p-10" : "p-6 flex justify-center"}`}>
            <Link href="/admin" className="flex flex-col gap-1 items-start">
              <span className={`font-serif tracking-[0.3em] text-white font-bold uppercase transition-all duration-500 ${isSidebarOpen ? "text-xl" : "text-xs"}`}>
                {isSidebarOpen ? "The Artisan" : "A"}
              </span>
              {isSidebarOpen && (
                <span className="font-sans text-[9px] font-black uppercase tracking-[0.5em] text-primary">
                  Dashboard
                </span>
              )}
            </Link>
          </div>

          {/* Navigation */}
          <nav className={`flex-1 flex flex-col gap-2 transition-all duration-500 ${isSidebarOpen ? "px-6 py-12" : "px-3 py-12 items-center"}`}>
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={!isSidebarOpen ? item.name : ""}
                  className={`group flex items-center rounded-sm transition-all duration-500 overflow-hidden relative ${
                    isSidebarOpen ? "justify-between px-6 py-5" : "justify-center w-12 h-12"
                  } ${
                    isActive ? "text-white" : "text-white/40 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.div 
                      layoutId="nav-active" 
                      className="absolute inset-x-0 inset-y-0 bg-white/5 border-l-2 border-primary" 
                    />
                  )}
                  <div className="flex items-center gap-5 relative z-10">
                    <item.icon className={`w-4 h-4 transition-colors ${isActive ? "text-primary" : "group-hover:text-primary"}`} />
                    {isSidebarOpen && (
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] translate-y-0.5 whitespace-nowrap">
                        {item.name}
                      </span>
                    )}
                  </div>
                  {isActive && isSidebarOpen && <ChevronRight className="w-3 h-3 text-primary relative z-10" />}
                </Link>
              );
            })}
          </nav>

          {/* User Footer */}
          <div className={`border-t border-white/5 bg-white/[0.02] shrink-0 transition-all duration-500 ${isSidebarOpen ? "p-8" : "p-4 flex flex-col items-center gap-4"}`}>
            <div className={`flex items-center gap-4 ${isSidebarOpen ? "mb-8" : "mb-0"}`}>
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/30 shrink-0">
                <User className="w-5 h-5" />
              </div>
              {isSidebarOpen && (
                <div className="flex flex-col">
                  <span className="text-[10px] font-black uppercase tracking-widest text-white whitespace-nowrap">Admin</span>
                  <span className="text-[9px] font-serif italic text-white/40 whitespace-nowrap">Logged In</span>
                </div>
              )}
            </div>
            <button 
              onClick={() => { logout(); router.push("/auth/login"); }}
              title={!isSidebarOpen ? "Log Out" : ""}
              className={`group flex items-center gap-4 text-white/40 hover:text-primary transition-colors ${isSidebarOpen ? "w-full py-2" : "justify-center"}`}
            >
              <LogOut className="w-4 h-4" />
              {isSidebarOpen && (
                <span className="text-[9px] font-black uppercase tracking-[0.4em] whitespace-nowrap">Log Out</span>
              )}
            </button>
          </div>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden min-w-0">
        {/* Header */}
        <header className="h-24 bg-white border-b border-border-gray px-8 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-dark-text hover:text-primary transition-colors p-1 cursor-pointer"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest">
              <span className="text-secondary-text hidden sm:block">Dashboard</span>
              <ChevronRight className="w-3 h-3 text-border-gray hidden sm:block" />
              <span className="text-dark-text">{NAV_ITEMS.find(i => i.href === pathname)?.name || (pathname.startsWith('/admin/orders') ? 'Orders' : 'Management')}</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <Link 
              href="/" 
              className="group hidden sm:flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.3em] text-secondary-text hover:text-dark-text transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
              View Website
            </Link>
            
            <div className="h-6 w-px bg-border-gray hidden sm:block" />

            {/* Online/Offline Toggle */}
            <button
              onClick={toggleOnline}
              className={`flex items-center gap-2.5 px-4 py-2 rounded-full border transition-all duration-500 ${
                isOnline 
                  ? 'border-green-200 bg-green-50 hover:bg-green-100' 
                  : 'border-red-200 bg-red-50 hover:bg-red-100'
              }`}
              title={isOnline ? "Click to close restaurant" : "Click to open restaurant"}
            >
              <div className={`w-2 h-2 rounded-full transition-colors ${isOnline ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-red-500'}`} />
              <span className={`text-[9px] font-black uppercase tracking-widest ${isOnline ? 'text-green-700' : 'text-red-700'}`}>
                {isOnline ? 'Open' : 'Closed'}
              </span>
              <Power className={`w-3 h-3 ${isOnline ? 'text-green-600' : 'text-red-600'}`} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto bg-[#FDFCFB]">
          {children}
        </div>
      </main>
    </div>
  );
}
