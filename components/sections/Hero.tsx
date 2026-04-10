"use client";

import React from "react";
import Image from "next/image";
import { Star, ArrowRight, Award, MousePointer2 } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-warm-bg overflow-hidden pt-20">
      {/* ── Background Elements ── */}
      {/* Subtle Grain Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {/* Large Decorative Text - Vertical */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 vertical-text hidden xl:block select-none pointer-events-none">
        <span className="text-[10rem] font-serif font-black text-dark-text/[0.02] tracking-tighter">EST. 1982</span>
      </div>

      <div className="max-w-7xl !mx-auto px-6 lg:px-12 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-0">
          
          {/* ── Left Content: Editorial Typography ── */}
          <div className="w-full lg:w-[45%] relative z-20 flex flex-col gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-6"
            >
              <div className="flex items-center gap-4">
                <div className="h-px w-10 bg-primary" />
                <span className="text-[10px] font-black tracking-[0.6em] text-primary uppercase">
                  Michelin Standard Excellence
                </span>
              </div>

              <h1 className="font-serif text-6xl md:text-7xl lg:text-[6.5rem] text-dark-text leading-[0.85] tracking-tight">
                Crafting <br />
                Artistic <br />
                <span className="italic text-primary font-medium serif-play">Narratives.</span>
              </h1>

              <p className="text-base text-secondary-text font-medium leading-relaxed max-w-sm mt-4">
                Experience the intersection of heritage techniques and contemporary innovation. 
                <span className="text-dark-text font-bold"> The Artisan Wagon</span> — where every plate is a curated story of provenance.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-6 mt-4">
                <Link
                  href="#reservations"
                  className="group relative bg-dark-bg text-white px-12 py-6 text-[10px] font-black uppercase tracking-[0.3em] overflow-hidden"
                >
                  <span className="relative z-10">Reserve a Table</span>
                  <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.16,1,0.3,1]" />
                </Link>

                <Link
                  href="/menu"
                  className="group flex items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-dark-text hover:text-primary transition-all"
                >
                  <span className="border-b border-border-gray group-hover:border-primary transition-colors pb-1">The Menu</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />
                </Link>
              </div>
            </motion.div>

            {/* Michelin Certificate Block */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-start gap-8 pt-10 mt-10 border-t border-border-gray/50 relative"
            >
               {/* Decorative Quote Mark */}
               <span className="absolute -top-6 -left-4 text-primary opacity-10 text-9xl font-serif select-none">“</span>
               
               <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="w-3 h-3 text-primary fill-primary" />)}
                    </div>
                    <span className="text-[11px] font-black text-dark-text tracking-widest">4.9 RATING</span>
                  </div>
                  <p className="text-xs text-secondary-text font-medium italic leading-relaxed max-w-[200px]">
                    "An unparalleled sensory journey that redefines modern fine dining."
                  </p>
                  <div className="flex items-center gap-2 pt-2">
                    <Award className="w-4 h-4 text-primary" />
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-dark-text">Michelin Guide 2024</span>
                  </div>
               </div>

               <div className="flex -space-x-3 mt-1">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-warm-bg bg-neutral-bg overflow-hidden shadow-xl hover:translate-y-1 transition-transform cursor-pointer">
                    <img src={`https://i.pravatar.cc/100?u=critic${i}`} alt="critic" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Right Content: Moody Focal Visual ── */}
          <div className="w-full lg:w-[55%] relative h-[600px] lg:h-[800px]">
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full lg:translate-x-12"
            >
              {/* Image Container with Custom Frame */}
              <div className="relative w-full h-full overflow-hidden bg-dark-bg group shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)]">
                <Image
                  src="/assets/images/hero/signature_dish.png"
                  alt="Signature Artisan Dish"
                  fill
                  className="object-cover scale-110 group-hover:scale-100 transition-transform duration-[6s] ease-out will-change-transform"
                  priority
                />
                
                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/60 via-transparent to-dark-bg/20" />
                
                {/* Decorative Borders */}
                <div className="absolute inset-6 border border-white/10 pointer-events-none group-hover:inset-10 transition-all duration-1000" />
                
                {/* Daily Harvest Circular Badge - Animated */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute top-12 right-12 w-32 h-32 hidden md:flex items-center justify-center opacity-80"
                >
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <path
                      id="circlePath"
                      fill="none"
                      d="M 10, 50 a 40,40 0 1,1 80,0 40,40 0 1,1 -80,0"
                    />
                    <text className="text-[7.5px] font-black uppercase tracking-[0.55em] fill-white">
                      <textPath xlinkHref="#circlePath">
                        Daily Harvest • Signature Plating • Artisan Crafted •
                      </textPath>
                    </text>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-serif italic text-2xl font-bold">18</span>
                  </div>
                </motion.div>

                {/* Floating "Chef's Table" Plate Label */}
                <div className="absolute bottom-12 right-12 text-right">
                   <div className="flex flex-col gap-1 items-end">
                      <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Plated by Chef</span>
                      <h3 className="text-3xl font-serif text-white italic font-bold tracking-tight">Forest Essence</h3>
                      <div className="h-px w-24 bg-white/20 mt-2 self-end" />
                   </div>
                </div>
              </div>

              {/* Back offset frame */}
              <div className="absolute -top-8 -left-8 w-24 h-24 border-l border-t border-primary/30 pointer-events-none" />
              <div className="absolute -bottom-8 -right-8 w-24 h-24 border-r border-b border-primary/30 pointer-events-none" />
            </motion.div>
          </div>
        </div>

        {/* ── Heritage Scroll Indicator ── */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-[8px] font-black text-secondary-text uppercase tracking-[0.6em] rotate-180 [writing-mode:vertical-lr]">Scroll</span>
          <div className="h-20 w-px bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </div>

      <style jsx>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
        .serif-play {
          font-feature-settings: "swsh" 1;
        }
      `}</style>
    </section>
  );
};
