"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { DishModal, DishItem } from "@/components/shared/DishModal";
import { useStore } from "@/lib/store";
import { OrderStatus } from "@/lib/mock-data";

const OFFERS: DishItem[] = [
  {
    tag: "Signature",
    name: "The Artisan Club",
    desc: "Triple-layered perfection with premium smoked meats and heirloom greens. Served with house-made aioli and seasonal pickles on 48-hour fermented brioche.",
    image: "/assets/images/deals/Right.png",
    price: "28.00",
    prepTime: "18 min",
    category: "Chef's Recommendation",
  },
  {
    tag: "Seasonal",
    name: "Harvest Bowl",
    desc: "A celebration of hyper-local greens and house-crafted nutritional emulsions. Topped with roasted seeds, miso-glazed root vegetables, and a lemon tahini dressing.",
    image: "/assets/images/menu/Image.png",
    price: "22.00",
    prepTime: "12 min",
    category: "Chef's Recommendation",
  },
  {
    tag: "Hearth",
    name: "Stone Pizza",
    desc: "48-hour fermented dough paired with hand-picked San Marzano tomatoes, fresh burrata, and wild basil from our rooftop garden. Finished in a 900°F stone oven.",
    image: "/assets/images/deals/right-1.png",
    price: "26.00",
    prepTime: "22 min",
    category: "Chef's Recommendation",
  },
  {
    tag: "Tradition",
    name: "Silk Noodles",
    desc: "Hand-pulled using ancient techniques, finished with house-aged balsamic and topped with slow-braised short rib and garden micro-herbs.",
    image: "/assets/images/deals/left.png",
    price: "24.00",
    prepTime: "20 min",
    category: "Chef's Recommendation",
  },
];

export const CategoryOffers = () => {
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);
  const { addOrder, isOnline } = useStore();

  const handleQuickOrder = (e: React.MouseEvent, offer: DishItem) => {
    e.stopPropagation();
    if (!isOnline) return;
    const newOrder = {
      id: `AW-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: "Guest",
      total: parseFloat(offer.price || "0"),
      status: "Received" as const,
      createdAt: new Date(),
      items: [{ id: Math.random().toString(), name: offer.name, price: parseFloat(offer.price || "0"), quantity: 1, image: offer.image }],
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

  return (
    <section className="py-24 bg-warm-bg border-y border-border-gray">
      <div className="max-w-7xl !mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-primary" />
              <span className="text-[10px] font-black tracking-[0.4em] text-primary uppercase">Curation</span>
            </div>
            <h2 className="font-serif text-5xl lg:text-6xl text-dark-text tracking-tight">
              The Chef&apos;s <span className="italic">Recommendations</span>.
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-medium text-secondary-text max-w-xs leading-relaxed"
          >
            Hand-picked seasonal highlights exploring the intersection of traditional heritage and modern technique.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {OFFERS.map((offer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true }}
              onClick={() => setSelectedDish(offer)}
              className="group cursor-pointer flex flex-col gap-6 bg-white p-4 border border-transparent hover:border-border-gray transition-all shadow-sm hover:shadow-xl"
            >
              <div className="relative aspect-[1/1] overflow-hidden bg-neutral-bg">
                <Image
                  src={offer.image}
                  alt={offer.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-[2s]"
                  sizes="(max-width:640px) 100vw, 22vw"
                />
                <div className="absolute top-4 right-4 h-8 w-8 bg-white/90 backdrop-blur-md flex items-center justify-center border border-border-gray">
                  <span className="text-[9px] font-black text-dark-text">CH-0{i + 1}</span>
                </div>

                {/* Quick order on hover */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <button
                    onClick={(e) => handleQuickOrder(e, offer)}
                    disabled={!isOnline}
                    className="w-full bg-dark-bg/90 backdrop-blur-md text-white py-3 text-[9px] font-black uppercase tracking-widest hover:bg-primary transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-3 h-3" />
                    {isOnline ? "Quick Order" : "Closed"}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[9px] font-black text-primary uppercase tracking-[0.3em]">{offer.tag}</span>
                <h3 className="font-serif text-2xl text-dark-text tracking-tight group-hover:text-primary transition-colors">
                  {offer.name}
                </h3>
                <p className="text-xs font-medium text-secondary-text leading-relaxed line-clamp-2">{offer.desc}</p>
                <div className="flex items-center justify-between border-t border-border-gray pt-3 mt-1">
                  <span className="font-serif text-lg font-bold italic text-dark-text">${offer.price}</span>
                  <span className="text-[9px] font-black uppercase tracking-widest text-primary">View Details →</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center border-t border-border-gray pt-12">
          <a href="/menu" className="flex flex-col items-center gap-4 group">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-secondary-text group-hover:text-primary transition-colors">
              Explore Full Menu
            </span>
            <div className="h-12 w-[1px] bg-border-gray group-hover:h-16 group-hover:bg-primary transition-all duration-500" />
          </a>
        </div>
      </div>

      <DishModal item={selectedDish} onClose={() => setSelectedDish(null)} />
    </section>
  );
};
