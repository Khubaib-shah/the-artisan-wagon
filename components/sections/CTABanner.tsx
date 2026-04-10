"use client";

import React from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export const CTABanner = () => (
  <section
    className="py-32 lg:py-56 relative overflow-hidden bg-dark-bg"
    id="reservations"
  >
    {/* Architectural background texture */}
    <div className="absolute inset-0 opacity-[0.03] mix-blend-screen pointer-events-none">
       <Image 
         src="/assets/images/processOrder.png" 
         alt="" 
         fill 
         className="object-cover" 
       />
    </div>

    {/* Content Container */}
    <div className="max-w-4xl mx-auto px-6 lg:px-12 relative z-10 flex flex-col items-center text-center">
      <motion.div
         initial={{ opacity: 0, y: 20 }}
         whileInView={{ opacity: 1, y: 0 }}
         viewport={{ once: true }}
         transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
         className="flex flex-col items-center gap-8"
      >
        <div className="flex items-center gap-4">
           <div className="h-px w-8 bg-primary"></div>
           <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Inquiries</span>
        </div>
        
        <h2 className="font-serif text-5xl lg:text-8xl text-warm-bg leading-[1.1] tracking-tight">
           Ready for an <br />
           <span className="italic text-primary">Unforgettable</span> <br />
           Experience?
        </h2>

        <p className="text-light-text text-body max-w-lg leading-relaxed mt-4">
           Join us at The Artisan Wagon for a curated journey of flavor and craft. Secure your table for an evening of culinary excellence.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="mt-16"
      >
        <Link
          href="#reservations"
          className="group relative px-16 py-7 overflow-hidden bg-primary transition-all duration-500 hover:shadow-[0_0_40px_rgba(194,65,12,0.3)]"
        >
          <span className="relative z-10 text-[11px] font-black text-white uppercase tracking-[0.5em]">
            Reserve Your Table
          </span>
          <div className="absolute top-0 left-0 h-full w-0 bg-dark-bg/20 group-hover:w-full transition-all duration-500" />
        </Link>
      </motion.div>
    </div>

    {/* Subtle Decorative Elements */}
    <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/5 blur-[8rem] pointer-events-none" />
    <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-white/5 blur-[8rem] pointer-events-none" />
  </section>
);
