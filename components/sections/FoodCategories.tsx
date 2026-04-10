"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

const CATS = [
  { name: "Starters",      slug: "starters",   image: "/assets/images/menu/Image.png"    },
  { name: "The Entrées",   slug: "entrees",    image: "/assets/images/menu/Image-1.png"  },
  { name: "Hearth",        slug: "hearth",     image: "/assets/images/deals/right-1.png" },
  { name: "Coastal",       slug: "coastal",    image: "/assets/images/deals/left.png"    },
  { name: "The Garden",    slug: "garden",     image: "/assets/images/menu/Image-3.png"  },
  { name: "Pâtisserie",    slug: "patisserie", image: "/assets/images/menu/Image-2.png"  },
];

export const FoodCategories = () => (
  <section className="py-24 bg-warm-bg">
    <div className="max-w-7xl !mx-auto px-6 lg:px-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-end justify-between mb-24 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-primary" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Discover</span>
          </div>
          <h2 className="font-serif text-5xl lg:text-7xl text-dark-text tracking-tight italic">
            The <span className="not-italic">Menu</span>.
          </h2>
        </motion.div>

        <Link
          href="/menu"
          className="group flex flex-col items-end gap-2 text-[10px] font-black uppercase tracking-[0.4em] text-secondary-text hover:text-primary transition-all"
        >
          Browse All
          <div className="h-[1px] w-20 bg-border-gray group-hover:w-32 group-hover:bg-primary transition-all duration-500" />
        </Link>
      </div>

      {/* Category circles — each links to /menu with the category active */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12 lg:gap-16">
        {CATS.map((cat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            <Link
              href={`/menu?cat=${cat.slug}`}
              className="flex flex-col items-center gap-8 cursor-pointer group"
            >
              <div className="relative w-32 h-32 lg:w-44 lg:h-44 rounded-full border border-border-gray p-2 group-hover:border-primary transition-all duration-[1s] ease-out">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-neutral-bg">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2s]"
                    sizes="176px"
                  />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white shadow-sm border border-border-gray flex items-center justify-center translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-[9px] font-black text-dark-text">0{i+1}</span>
                </div>
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="font-serif text-2xl text-dark-text tracking-tight italic group-hover:text-primary transition-colors">
                  {cat.name}
                </span>
                <div className="h-px w-0 bg-primary group-hover:w-full transition-all duration-700" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
