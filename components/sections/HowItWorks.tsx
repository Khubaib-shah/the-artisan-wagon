"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export const HowItWorks = () => (
  <section className="py-24 bg-warm-bg overflow-hidden border-b border-border-gray last:border-b-0">
    <div className="max-w-7xl !mx-auto px-6 lg:px-12">
      
      {/* Editorial Header */}
      <div className="flex flex-col items-center text-center mb-24">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-4"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Process</span>
          <h2 className="font-serif text-5xl lg:text-7xl text-dark-text tracking-tight mb-6">
            The Artisan <span className="italic">Standard</span>.
          </h2>
          <div className="h-12 w-[1px] bg-border-gray"></div>
        </motion.div>
      </div>

      {/* Grid of Refined Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
        {[
          {
            step: "01",
            title: "Curation",
            desc: "We source only the finest seasonal produce from peerless local artisan farmers.",
            image: "/assets/images/howdoeswork/howdoeswork.png",
          },
          {
            step: "02",
            title: "The Craft",
            desc: "Our chefs masterfully blend heritage techniques with modern culinary innovation.",
            image: "/assets/images/howdoeswork/menu 2.png",
          },
          {
            step: "03",
            title: "Atmosphere",
            desc: "Designed to provide a sanctuary for the senses and meaningful human connection.",
            image: "/assets/images/howdoeswork/Invoice.png",
          },
          {
            step: "04",
            title: "Excellence",
            desc: "A symphony of tastes meticulously plated to delight your sophisticated palate.",
            image: "/assets/images/howdoeswork/Icons.png",
          },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center group"
          >
            {/* Minimal Decorative Step */}
            <div className="relative mb-12 flex flex-col items-center">
               <span className="font-serif italic text-6xl text-border-gray/40 group-hover:text-primary/20 transition-colors duration-700 select-none">
                  {s.step}
               </span>
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white border border-border-gray group-hover:border-primary transition-all rotate-45 group-hover:rotate-[225deg] duration-1000 overflow-hidden">
                  <div className="absolute inset-0 -rotate-45 group-hover:-rotate-[225deg] transition-all duration-1000 flex items-center justify-center">
                    <div className="relative w-8 h-8 opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all">
                       <Image
                         src={s.image}
                         alt={s.title}
                         fill
                         className="object-contain"
                         sizes="32px"
                       />
                    </div>
                  </div>
               </div>
            </div>

            {/* Content with Serif Rhythm */}
            <div className="flex flex-col gap-4 max-w-[260px]">
              <h3 className="font-serif text-2xl text-dark-text tracking-tight group-hover:text-primary transition-colors">
                {s.title}
              </h3>
              <p className="text-secondary-text text-body max-w-xs font-medium leading-relaxed">
                {s.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
