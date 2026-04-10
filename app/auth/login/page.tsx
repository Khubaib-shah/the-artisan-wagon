"use client";

import React, { useState } from "react";
import { useStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { Lock, User, ArrowRight, Loader2 } from "lucide-react";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    if (login(password)) {
      router.push("/admin");
    } else {
      setError("Invalid administrative credentials.");
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-dark-bg flex items-center justify-center p-6 relative overflow-hidden">
      {/* Architectural Background Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary via-transparent to-transparent blur-[120px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-white/[0.03] backdrop-blur-3xl border border-white/10 p-12 shadow-2xl skew-x-[-1deg]">
          <div className="skew-x-[1deg]">
            {/* Brand Header */}
            <div className="flex flex-col items-center gap-4 mb-12">
               <div className="flex flex-col items-center">
                 <span className="font-serif text-2xl tracking-[0.3em] text-white leading-none font-bold uppercase">
                   The Artisan
                 </span>
                 <span className="font-sans text-[10px] font-black uppercase tracking-[0.5em] text-primary mt-1">
                   Wagon
                 </span>
               </div>
               <div className="h-px w-12 bg-white/20 mt-4" />
               <h1 className="text-white/50 text-[10px] font-black uppercase tracking-[0.4em] mt-2">Staff Entrance</h1>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div className="flex flex-col gap-6">
                <div className="relative group">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-primary transition-colors">
                    <User className="w-4 h-4" />
                  </div>
                  <input 
                    type="text" 
                    placeholder="ADMINISTRATOR"
                    defaultValue="admin"
                    readOnly
                    style={{ WebkitBoxShadow: '0 0 0 1000px #121212 inset', WebkitTextFillColor: 'rgba(255,255,255,0.5)' }}
                    className="w-full bg-transparent border-b border-white/10 py-4 pl-10 text-white/50 text-xs font-black tracking-widest outline-none cursor-default"
                  />
                </div>

                <div className="relative group">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-primary transition-colors">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input 
                    type="password" 
                    placeholder="ENTER PASSWORD"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ WebkitBoxShadow: '0 0 0 1000px #121212 inset', WebkitTextFillColor: 'white' }}
                    className="w-full bg-transparent border-b border-white/10 py-4 pl-10 text-white text-sm font-medium tracking-widest outline-none focus:border-primary transition-all placeholder:text-white/20"
                    autoFocus
                  />
                </div>
              </div>

              {error && (
                <motion.p 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-primary text-[10px] font-black uppercase tracking-widest italic"
                >
                  {error}
                </motion.p>
              )}

              <button
                disabled={isLoading}
                className="group relative w-full bg-white text-dark-bg py-6 font-black text-[10px] uppercase tracking-[0.4em] hover:bg-primary hover:text-white transition-all duration-500 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      Verify Identity
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-2 transition-transform duration-500" />
                    </>
                  )}
                </span>
                <div className="absolute top-0 left-0 w-full h-full bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out" />
              </button>
            </form>

            <div className="mt-12 text-center pt-8 border-t border-white/5">
              <Link 
                href="/" 
                className="text-white/30 text-[9px] font-black uppercase tracking-[0.3em] hover:text-white transition-colors"
              >
                Back to Public Interface
              </Link>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Footer Decoration */}
      <div className="absolute bottom-12 left-12 flex flex-col gap-1 pointer-events-none opacity-20">
         <span className="text-[10px] font-black text-white uppercase tracking-[0.5em]">System status</span>
         <span className="text-primary text-[10px] font-serif italic">Online / Protected</span>
      </div>
    </main>
  );
}
