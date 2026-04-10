"use client";

import React from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export const PromotionalBanners = () => (
  <section className="py-24 bg-warm-bg overflow-hidden last:border-b-0 border-b border-border-gray">
    <div className="max-w-7xl !mx-auto px-6 lg:px-12 flex flex-col gap-24 lg:gap-40">
      {[
        {
          tagline: "Morning Rituals",
          heading: "Weekend Brunch",
          body: "Indulge in a curated selection of brioche, organic local eggs, and house-pressed botanical juices.",
          image: "/assets/images/deals/Right.png",
          flip: false,
        },
        {
          tagline: "Exclusive Events",
          heading: "Private Gatherings",
          body: "From intimate celebrations to corporate galas, we craft bespoke culinary journeys tailored to your unique vision.",
          image: "/assets/images/deals/left.png",
          flip: true,
        },
        {
          tagline: "Intimate Discovery",
          heading: "The Chef's Table",
          body: "A backstage pass to the kitchen. Experience a surprise 10-course menu with perfect sommelier pairings.",
          image: "/assets/images/deals/right-1.png",
          flip: false,
        },
      ].map((b, i) => (
        <motion.div
           key={i}
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
           className={`flex flex-col ${b.flip ? "lg:flex-row-reverse" : "lg:flex-row"} items-stretch gap-12 lg:gap-24`}
        >
           {/* Text Side - Professional & Compact */}
           <div className="w-full lg:w-1/2 flex flex-col justify-center gap-10">
              <div className="flex flex-col gap-6">
                 <div className="flex items-center gap-4">
                    <div className="h-px w-8 bg-primary"></div>
                    <p className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">{b.tagline}</p>
                 </div>
                 <h2 className="font-serif text-5xl lg:text-7xl text-dark-text leading-none tracking-tight">
                    {b.heading.split(' ').map((word, idx) => (
                      <span key={idx} className={idx % 2 !== 0 ? "italic text-secondary-text" : ""}>{word} </span>
                    ))}
                 </h2>
              </div>
              <p className="text-body text-secondary-text max-w-sm leading-relaxed font-medium">
                 {b.body}
              </p>
              
              <Link
                href="#reservations"
                className="group self-start inline-flex items-center gap-6 text-[11px] font-black uppercase tracking-[0.4em] text-dark-text hover:text-primary transition-colors"
              >
                Inquire & Book
                <div className="h-px w-12 bg-border-gray group-hover:w-20 group-hover:bg-primary transition-all duration-500" />
              </Link>
           </div>

           {/* Image Side - High Contrast & Framed */}
           <div className="relative w-full lg:w-1/2 aspect-[4/3] lg:aspect-square overflow-hidden bg-neutral-bg">
              <div className="absolute inset-0 z-10 border-[1.5rem] border-white/20 pointer-events-none" />
              <Image
                src={b.image}
                alt={b.heading}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-[3s]"
                sizes="(max-width:1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-dark-bg/0 group-hover:bg-dark-bg/10 transition-colors duration-700" />
              
              {/* Subtle Decorative Element */}
              <div className={`absolute ${b.flip ? "bottom-0 right-0" : "top-0 left-0"} w-24 h-24 bg-white/10 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
           </div>
        </motion.div>
      ))}
    </div>
  </section>
);
