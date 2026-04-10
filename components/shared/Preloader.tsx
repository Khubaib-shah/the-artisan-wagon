"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ShoppingBag } from "lucide-react";

export const Preloader = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(false), 2400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-dark-bg"
        >
          <div className="flex flex-col items-center gap-10">
            {/* Architectural Brand Reveal */}
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center"
              >
                  <div className="bg-primary p-4 mb-6 shadow-[0_0_40px_rgba(194,65,12,0.3)]">
                    <ShoppingBag className="w-10 h-10 text-white" />
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <span className="font-serif text-4xl lg:text-5xl tracking-[0.2em] text-white leading-none font-bold uppercase">
                      The Artisan
                    </span>
                    <span className="font-sans text-[12px] font-black uppercase tracking-[0.6em] text-primary mt-3">
                      Wagon
                    </span>
                  </div>
              </motion.div>
            </div>

            {/* Minimal High-End Loader */}
            <div className="relative w-48 h-px bg-white/5 overflow-hidden">
               <motion.div 
                 initial={{ left: "-100%" }}
                 animate={{ left: "100%" }}
                 transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute top-0 h-full w-1/2 bg-primary/40 blur-[1px]"
               />
            </div>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 0.5, duration: 2 }}
              className="text-[10px] font-black tracking-[0.8em] text-white uppercase"
            >
              Preparing the Experience
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
