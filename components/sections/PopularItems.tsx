"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ShoppingBag, AlertCircle } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { useStore } from "@/lib/store";
import { OrderStatus } from "@/lib/mock-data";
import { DishModal, DishItem } from "@/components/shared/DishModal";

const MENU_ITEMS: DishItem[] = [
  { name: "Summer Vegetable Salad",  tag: "Signature",   price: "18.00", image: "/assets/images/menu/Image.png",    desc: "A vibrant composition of peak-season vegetables, house-fermented vinegar, and edible flowers. Light, refreshing, deeply nourishing.", prepTime: "10 min", category: "Starters" },
  { name: "Neapolitan Hearth Pizza", tag: "Tradition",   price: "24.50", image: "/assets/images/deals/right-1.png", desc: "900°F stone-fired in our wood hearth. 48-hour fermented crust paired with San Marzano tomatoes and fresh buffalo burrata.", prepTime: "22 min", category: "Hearth Hearth" },
  { name: "Signature Pesto Linguine",tag: "Modern",      price: "22.00", image: "/assets/images/menu/Image-2.png",  desc: "Freshly extruded linguine tossed in our house-made Genovese pesto, roasted pine nuts, and aged Parmigiano.", prepTime: "16 min", category: "The Entrées" },
  { name: "The Wagyu Club",          tag: "Premium",     price: "32.00", image: "/assets/images/deals/Right.png",   desc: "A3 Wagyu beef, slow-cooked at 57°C for 3 hours, layered with aged cheddar and truffle aioli on brioche.", prepTime: "35 min", category: "The Entrées" },
  { name: "Hand-Pulled Silk Noodles",tag: "Craft",       price: "26.50", image: "/assets/images/deals/left.png",    desc: "Ancient technique, modern soul. Hand-stretched noodles in a 6-hour master broth with slow-braised short rib.", prepTime: "20 min", category: "Coastal" },
  { name: "Organic Garden Bowl",     tag: "Sustainable", price: "19.50", image: "/assets/images/menu/Image-3.png",  desc: "A circle of seasons in a bowl. Miso-glazed roots, pickled grains, and fresh greens sourced from our partner farm.", prepTime: "12 min", category: "The Garden" },
];

export const PopularItems = () => {
  const { addOrder, isOnline } = useStore();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true, dragFree: true });
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);

  const handleQuickOrder = (e: React.MouseEvent, item: DishItem) => {
    e.stopPropagation();
    if (!isOnline) return;
    const newOrder = {
      id: `AW-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: "Guest " + Math.floor(Math.random() * 100),
      total: parseFloat(item.price || "0"),
      status: "Received" as const,
      createdAt: new Date(),
      items: [{ id: Math.random().toString(), name: item.name, price: parseFloat(item.price || "0"), quantity: 1, image: item.image }],
      milestones: [
        { status: "Received" as OrderStatus, timestamp: new Date(), completed: true },
        { status: "Preparing" as OrderStatus, timestamp: new Date(), completed: false },
        { status: "Chef Table" as OrderStatus, timestamp: new Date(), completed: false },
        { status: "Ready" as OrderStatus, timestamp: new Date(), completed: false },
        { status: "Delivered" as OrderStatus, timestamp: new Date(), completed: false },
      ]
    };
    addOrder(newOrder);
  };

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-24 bg-warm-bg overflow-hidden border-b border-border-gray" id="menu">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-end justify-between mb-16 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Selections</span>
            </div>
            <h2 className="font-serif text-5xl lg:text-6xl text-dark-text tracking-tight italic">
              House <span className="not-italic">Favorites</span>.
            </h2>
          </motion.div>

          <div className="flex items-center gap-4">
            {!isOnline && (
              <div className="flex items-center gap-2 text-secondary-text text-[10px] font-black uppercase tracking-widest">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <span>Currently Closed</span>
              </div>
            )}
            <div className="flex gap-3">
              <button
                onClick={prev}
                className="hidden md:flex w-12 h-12 items-center justify-center rounded-full bg-white border border-border-gray shadow-sm hover:bg-dark-bg hover:text-white transition-all active:scale-90"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                className="hidden md:flex w-12 h-12 items-center justify-center rounded-full bg-white border border-border-gray shadow-sm hover:bg-dark-bg hover:text-white transition-all active:scale-90"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-visible" ref={emblaRef}>
          <div className="flex gap-6 cursor-grab active:cursor-grabbing">
            {MENU_ITEMS.map((item, i) => (
              <div key={i} className="shrink-0 w-[280px] sm:w-[320px]">
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  viewport={{ once: true }}
                  onClick={() => setSelectedDish(item)}
                  className="group flex flex-col gap-6 cursor-pointer"
                >
                  <div className="relative h-80 w-full overflow-hidden bg-neutral-bg border border-transparent group-hover:border-border-gray transition-all">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-[2.5s]"
                      sizes="320px"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 border border-border-gray shadow-sm">
                      <span className="text-dark-text font-black text-[9px] uppercase tracking-widest">{item.tag}</span>
                    </div>

                    {/* Hover action */}
                    <div className="absolute inset-x-0 bottom-0 p-5 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <button
                        onClick={(e) => handleQuickOrder(e, item)}
                        disabled={!isOnline}
                        className="w-full bg-dark-bg/90 backdrop-blur-md text-white py-4 text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        {isOnline ? "Order Now" : "Closed"}
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-2xl text-dark-text tracking-tight leading-tight group-hover:text-primary transition-all">
                        {item.name}
                      </h3>
                    </div>
                    <div className="flex items-center justify-between border-t border-border-gray pt-4 mt-2">
                      <p className="text-dark-text font-bold font-serif italic text-xl">${item.price}</p>
                      <span className="text-[10px] font-black uppercase tracking-widest text-secondary-text group-hover:text-primary transition-colors">
                        View Details →
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>

        {/* Browse All CTA */}
        <div className="mt-16 flex justify-center">
          <a
            href="/menu"
            className="group flex items-center gap-4 text-[11px] font-black uppercase tracking-[0.3em] text-dark-text hover:text-primary transition-colors"
          >
            Browse All Dishes
            <div className="relative w-8 h-[1px] bg-border-gray group-hover:w-14 group-hover:bg-primary transition-all duration-500" />
          </a>
        </div>
      </div>

      <DishModal item={selectedDish} onClose={() => setSelectedDish(null)} />
    </section>
  );
};
