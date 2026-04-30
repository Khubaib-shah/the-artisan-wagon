"use client";

import  { useState, useEffect } from "react";
import Link from "next/link";
import {
  User,
  Menu,
  X,
  ChevronRight,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { usePathname } from "next/navigation";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const {
    setIsCartOpen,
    cartCount,
  } = useStore();

  const pathname = usePathname();
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-xl h-16 shadow-[0_2px_20px_-10px_rgba(0,0,0,0.1)]"
          : "bg-transparent h-24"
      }`}
    >
      <div className="max-w-7xl !mx-auto px-6 lg:px-12 flex items-center justify-between h-full">
        {/* Logo - Premium Serif Treatment */}
        <Link
          href="/"
          className="group flex items-center gap-3 active:scale-95 transition-transform"
        >
          <div className={`p-2 rounded-sm group-hover:bg-primary transition-colors ${isScrolled ? "bg-dark-bg" : "bg-primary"}`}>
            <ShoppingBag className={`w-5 h-5 ${isScrolled ? "text-warm-bg" : "text-white"}`} />
          </div>
          <div className="flex flex-col -gap-1">
            <span className={`${isScrolled ? "text-dark-text" : "text-primary"} font-serif text-xl tracking-wider leading-none font-bold uppercase transition-colors group-hover:text-primary`}>
              The Artisan
            </span>
            <span className={`${isScrolled ? "text-dark-text" : "text-primary"} font-sans text-[10px] font-black uppercase tracking-[0.4em]`}>
              Wagon
            </span>
          </div>
        </Link>

        {/* Navigation Links - Compact & Refined */}
        <div className="hidden lg:flex items-center gap-10">
          {[
            { name: "The Menu", href: "/menu" },
            { name: "Reservations", href: "#reservations" },
            { name: "Our Story", href: "#story" },
            { name: "Galleria", href: "#gallery" },
          ].map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`text-[11px] font-black uppercase tracking-[0.2em] ${isScrolled ? "text-dark-text" : "text-white"} hover:text-primary transition-colors`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Actions - Minimal Luxury */}
        <div className="hidden sm:flex items-center gap-8">
          {/* Cart Trigger */}
          <button
            onClick={() => setIsCartOpen(true)}
            className={`group relative flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] ${isScrolled ? "text-dark-text" : "text-white"} hover:text-primary transition-all`}
          >
            <motion.div
              id="cart-trigger"
              key={cartCount}
              animate={cartCount > 0 ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-white text-[8px] flex items-center justify-center rounded-full border border-white">
                  {cartCount}
                </span>
              )}
            </motion.div>
            <div className="flex flex-col items-end gap-1 hover:text-primary transition-colors duration-300">
              Cart
              <div className={`h-[1px]  w-6 ${isScrolled ? "bg-border-gray" : "bg-white"} group-hover:w-9 group-hover:bg-primary transition-all duration-500`} />
            </div>
          </button>

          <Link
            href="/auth/login"
            className={`group flex flex-row hover:text-primary justify-end items-center gap-2 text-xs font-bold transition-all ${isScrolled ? "text-dark-text" : "text-white"}`}
          >
            <User className="w-4 h-4" />
            <div className="flex flex-col items-end gap-1 hover:text-primary transition-colors duration-300">
              <span>Sign In</span>
              <div className={`h-[1px]  w-6 ${isScrolled ? "bg-border-gray" : "bg-white"} group-hover:w-10 group-hover:bg-primary transition-all duration-500`} />
            </div>
          </Link>

          <Link
            href="#reservations"
            className="group relative px-5 py-2.5 overflow-hidden bg-primary transition-all hover:bg-primary-dark"
          >
            <span className="relative  z-10 text-[11px] font-black text-white uppercase tracking-[0.2em]">
              Book A Table
            </span>
            <div className="absolute top-0 right-0 h-full w-0 bg-white/10 group-hover:w-full transition-all duration-500" />
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          className="lg:hidden p-2 text-dark-text"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Luxury Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="fixed inset-0 top-0 left-0 w-full h-screen bg-warm-bg z-[90] flex flex-col justify-center px-12 gap-8"
          >
            {[
              { name: "The Menu", href: "#menu" },
              { name: "Reservations", href: "#reservations" },
              { name: "Our Story", href: "#story" },
              { name: "Contact", href: "#contact" },
            ].map((link, i) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-between text-4xl font-serif font-bold text-dark-text"
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-8 h-8 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all text-primary" />
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-12"
            >
              <Link
                href="#reservations"
                onClick={() => setMenuOpen(false)}
                className="inline-block text-sm font-black text-white bg-dark-bg px-10 py-5 rounded-sm uppercase tracking-widest hover:bg-primary transition-colors"
              >
                Reserve Your Experience
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
