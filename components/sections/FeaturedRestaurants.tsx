"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import Link from "next/link";

interface Experience {
  name: string;
  tag: string;
  image: string;
  desc: string;
}

const EXPERIENCES: Experience[] = [
  {
    name: "Wood-Fired Hearth",
    tag: "Heritage",
    image: "/assets/images/menu/Image-4.png",
    desc: "Ancient fire meets modern precision. Every dish carries the deep, smoky character of slow-burning oak — a flavour technique perfected over three generations.",
  },
  {
    name: "The Cellar",
    tag: "Exquisite",
    image: "/assets/images/deals/right-1.png",
    desc: "Our hand-picked wine cellar holds over 200 curated labels from small, independent vineyards. Let our sommelier guide you through a pairing journey unlike any other.",
  },
  {
    name: "Farm-To-Table",
    tag: "Peak Season",
    image: "/assets/images/menu/Image.png",
    desc: "Every ingredient arrives within 24 hours of harvest from our partner farms. Freshness isn't a promise — it's our foundation.",
  },
  {
    name: "Artisan Bakery",
    tag: "Crafted",
    image: "/assets/images/deals/left.png",
    desc: "Our bakers begin at 3am. 36-hour fermented sourdough, delicate morning pastries, and handcrafted bread that defines every table setting.",
  },
  {
    name: "Chef's Table",
    tag: "Intimate",
    image: "/assets/images/menu/Image-1.png",
    desc: "Seats just 8 guests nightly. Watch the kitchen come alive as our head chef narrates each course of a custom tasting menu, crafted around you.",
  },
  {
    name: "Botanical Garden",
    tag: "Surround",
    image: "/assets/images/deals/Right.png",
    desc: "Dine amidst living vertical gardens of 50+ herbs and edible flowers. The aromas become part of your meal before your food even arrives.",
  },
  {
    name: "Pastry Studio",
    tag: "Delicate",
    image: "/assets/images/menu/Image-3.png",
    desc: "Where dessert becomes fine art. Seasonal fruit, hand-spun sugar, and single-origin chocolate come together in compositions that are almost too beautiful to eat.",
  },
  {
    name: "Private Lounge",
    tag: "Refined",
    image: "/assets/images/menu/Image-2.png",
    desc: "Our three private alcoves seat 4–12 guests. Perfect for celebrations, confidential dinners, and events that demand absolute discretion and elegance.",
  },
];

const ExperienceDetailPanel = ({
  exp,
  onClose,
}: {
  exp: Experience;
  onClose: () => void;
}) => (
  <AnimatePresence>
    {exp && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-dark-bg/70 backdrop-blur-sm" />

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 40 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-5xl bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row"
          style={{ maxHeight: "90vh" }}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 z-10 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-dark-text hover:text-primary transition-all shadow-md"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left — Full Height Image */}
          <div className="relative w-full md:w-1/2 aspect-square md:aspect-auto md:min-h-[520px] bg-neutral-bg shrink-0">
            <Image
              src={exp.image}
              alt={exp.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/50 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="bg-white/20 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-[0.3em] px-3 py-1.5 border border-white/30">
                {exp.tag}
              </span>
            </div>
          </div>

          {/* Right — Content */}
          <div className="flex-1 p-8 md:p-12 flex flex-col gap-6 overflow-y-auto">
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-primary" />
              <span className="text-[9px] font-black uppercase tracking-[0.4em] text-primary">
                The Gallery
              </span>
            </div>

            <h2 className="font-serif text-3xl md:text-4xl text-dark-text tracking-tight leading-tight">
              {exp.name}
            </h2>

            <p className="text-base text-secondary-text leading-relaxed font-medium">
              {exp.desc}
            </p>

            {/* Mock details */}
            <div className="grid grid-cols-2 gap-6 py-6 border-y border-border-gray">
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-secondary-text mb-1">
                  Seats
                </p>
                <p className="font-bold text-dark-text">Up to 20 guests</p>
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-secondary-text mb-1">
                  Availability
                </p>
                <p className="font-bold text-dark-text">Nightly</p>
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-secondary-text mb-1">
                  Dress Code
                </p>
                <p className="font-bold text-dark-text">Smart Casual</p>
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-secondary-text mb-1">
                  Reservations
                </p>
                <p className="font-bold text-dark-text">48 hrs in advance</p>
              </div>
            </div>

            <div className="mt-auto pt-4 flex flex-col sm:flex-row gap-4 relative">
              <Link
                href="#reservations"
                onClick={onClose}
                className="flex-1 flex items-center justify-center gap-3 bg-dark-bg text-white px-4 py-5 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-primary transition-all duration-500 group whitespace-nowrap"
              >
                Book This Experience
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <div className="absolute top-0 right-0 h-full w-0 bg-white/10 group-hover:w-full transition-all duration-500" />
              </Link>
              <button
                onClick={onClose}
                className="flex-1 py-5 px-4 border border-border-gray text-[10px] font-black uppercase tracking-[0.3em] text-secondary-text hover:border-dark-bg hover:text-dark-bg transition-all whitespace-nowrap"
              >
                Back to Gallery
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export const FeaturedRestaurants = () => {
  const [selected, setSelected] = useState<Experience | null>(null);

  return (
    <section className="py-24 bg-warm-bg overflow-hidden" id="gallery">
      <div className="max-w-7xl !mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-4"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">
              Atmosphere
            </span>
            <h2 className="font-serif text-5xl lg:text-7xl text-dark-text tracking-tight mb-6">
              Our Culinary <span className="italic">Gallery</span>.
            </h2>
            <div className="h-12 w-[1px] bg-border-gray" />
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: i * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              viewport={{ once: true }}
              onClick={() => setSelected(exp)}
              className="group cursor-pointer flex flex-col gap-4"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-neutral-bg grayscale group-hover:grayscale-0 transition-all duration-700">
                <Image
                  src={exp.image}
                  alt={exp.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-[2s]"
                  sizes="(max-width:640px) 100vw, 22vw"
                />
                <div className="absolute inset-0 bg-dark-bg/0 group-hover:bg-dark-bg/50 transition-all duration-500 flex flex-col justify-end p-6">
                  <div className="opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100 flex flex-col gap-2">
                    <p className="text-white text-xs font-medium leading-relaxed line-clamp-2">
                      {exp.desc}
                    </p>
                    <span className="text-primary text-[9px] font-black uppercase tracking-widest">
                      View Details →
                    </span>
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="text-[9px] font-black text-white uppercase tracking-[0.3em] drop-shadow-md">
                    {exp.tag}
                  </span>
                </div>
              </div>
              <h3 className="font-serif text-xl text-dark-text tracking-tight group-hover:text-primary transition-colors">
                {exp.name}
              </h3>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-24">
          <Link
            href="#reservations"
            className="group relative px-12 py-6 overflow-hidden bg-dark-bg transition-all hover:bg-primary"
          >
            <span className="relative z-10 text-[11px] font-black text-white uppercase tracking-[0.2em]">
              Book an Experience
            </span>
            <div className="absolute top-0 right-0 h-full w-0 bg-white/10 group-hover:w-full transition-all duration-500" />
          </Link>
        </div>
      </div>

      {selected && (
        <ExperienceDetailPanel
          exp={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
};
