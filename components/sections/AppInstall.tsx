"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

export const AppInstall = () => (
  <section className="py-24 bg-warm-bg relative overflow-hidden last:border-b-0 border-b border-border-gray">
      <div className="max-w-7xl !mx-auto px-6 lg:px-12">
      {/* Architectural Benefit Block */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="px-8 py-16 lg:px-20 lg:py-24 flex flex-col md:flex-row bg-white items-center justify-between gap-16 border border-border-gray shadow-sm"
      >
        {[
          { title: "Priority Booking", sub: "Preferred table access", icon: "/assets/images/download/discountIcon.png" },
          { title: "Exclusive Events", sub: "Seasonal menu launches", icon: "/assets/images/download/locationIcon.png" },
          { title: "Private Concierge", sub: "Personalized service", icon: "/assets/images/download/clockIcon.png" },
        ].map((f, i) => (
          <React.Fragment key={i}>
            <div className="flex flex-col items-center md:items-start gap-6 group flex-1">
              <div className="w-16 h-16 flex items-center justify-center shrink-0 border border-border-gray group-hover:border-primary transition-all rotate-45 group-hover:rotate-[225deg] duration-[1.5s]">
                 <div className="relative w-8 h-8 -rotate-45 group-hover:-rotate-[225deg] transition-all duration-[1.5s] grayscale opacity-40 group-hover:opacity-100 group-hover:grayscale-0">
                   <Image src={f.icon} alt={f.title} fill className="object-contain" />
                 </div>
              </div>
              <div className="flex flex-col items-center md:items-start gap-1">
                <p className="font-serif text-2xl text-dark-text tracking-tight group-hover:text-primary transition-colors">
                  {f.title}
                </p>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-secondary-text mt-1 italic">
                  {f.sub}
                </p>
              </div>
            </div>
            {i < 2 && (
              <div className="hidden md:block w-px h-24 bg-border-gray/50" />
            )}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
    
    {/* Membership Showcase Content */}
    <div className="max-w-7xl !mx-auto px-6 lg:px-12 relative z-10 mt-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:items-center gap-24">
        
        {/* Mockup Showcase */}
        <motion.div
           initial={{ opacity: 0, scale: 0.98 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
           className="relative aspect-square lg:aspect-[4/5] overflow-hidden bg-neutral-bg group"
        >
           <Image
             src="/assets/images/download/mockup.png"
             alt="The Artisan Wagon Digital Membership"
             fill
             className="object-contain group-hover:scale-110 transition-transform duration-[3s]"
             priority
             sizes="(max-width:1024px) 100vw, 45vw"
           />
           {/* Framing Overlay */}
           <div className="absolute inset-x-0 bottom-0 p-12 translate-y-full group-hover:translate-y-0 transition-transform duration-700 bg-white/10 backdrop-blur-md border-t border-white/20">
              <p className="text-white text-[11px] font-black uppercase tracking-[0.4em] text-center">Digital Membership Interface</p>
           </div>
        </motion.div>

        {/* Text Content + Store Buttons */}
        <div className="flex flex-col gap-12">
           <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col gap-8"
           >
              <div className="flex items-center gap-4">
                 <div className="h-px w-8 bg-primary"></div>
                 <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Membership</span>
              </div>
              <h2 className="font-serif text-5xl lg:text-7xl text-dark-text tracking-tight leading-none italic">
                Join The <span className="not-italic">Artisan</span> Circle.
              </h2>
              <p className="text-body text-secondary-text max-w-lg leading-relaxed font-medium">
                 Experience the pinnacle of fine dining with our digital membership. Unlock a world of exclusive benefits, private table access, and curated culinary adventures.
              </p>
           </motion.div>

           <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row gap-6"
           >
              <button className="flex items-center gap-6 bg-dark-bg transition-colors hover:bg-primary px-10 py-6 group">
                 <div className="relative w-6 h-6 shrink-0 opacity-40 group-hover:opacity-100 transition-opacity">
                    <Image src="/assets/images/icons/Icon.png" alt="App Store" fill className="object-contain invert" />
                 </div>
                 <div className="flex flex-col text-left leading-none">
                    <span className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-1 group-hover:text-white/60">Download on the</span>
                    <span className="text-sm font-black text-white uppercase tracking-widest">App Store</span>
                 </div>
              </button>

              <Link href="#" className="flex items-center gap-6 border border-border-gray hover:border-primary transition-colors px-10 py-6 group">
                 <div className="relative w-6 h-6 shrink-0 opacity-40 group-hover:opacity-100 transition-opacity">
                    <Image src="/assets/images/icons/Icon (1).png" alt="Google Play" fill className="object-contain" />
                 </div>
                 <div className="flex flex-col text-left leading-none">
                    <span className="text-[9px] font-black uppercase tracking-widest text-secondary-text mb-1">Get it on</span>
                    <span className="text-sm font-black text-dark-text uppercase tracking-widest">Google Play</span>
                 </div>
              </Link>
           </motion.div>
        </div>
      </div>
    </div>

    {/* Subtle Decorative Elements */}
    <div className="absolute bottom-0 right-0 w-[50%] h-[50%] bg-primary/5 blur-[12rem] pointer-events-none" />
  </section>
);
