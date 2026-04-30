"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ShoppingBag, AlertCircle, CheckCircle2, Zap } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { useStore } from "@/lib/store";
import { DishModal, DishItem } from "@/components/shared/DishModal";

const MENU_ITEMS: DishItem[] = [
  { name: "Summer Vegetable Salad", tag: "Todays Special", price: "18.00", image: "/assets/images/menu/Image.png", desc: "A vibrant composition of peak-season vegetables, house-fermented vinegar, and edible flowers. Light, refreshing, deeply nourishing.", prepTime: "10 min", category: "Starters" },
  { name: "Neapolitan Hearth Pizza", tag: "Tradition", price: "24.50", image: "/assets/images/deals/right-1.png", desc: "900°F stone-fired in our wood hearth. 48-hour fermented crust paired with San Marzano tomatoes and fresh buffalo burrata.", prepTime: "22 min", category: "Hearth Hearth" },
  { name: "Signature Pesto Linguine", tag: "Modern", price: "22.00", image: "/assets/images/menu/Image-2.png", desc: "Freshly extruded linguine tossed in our house-made Genovese pesto, roasted pine nuts, and aged Parmigiano.", prepTime: "16 min", category: "The Entrées" },
  { name: "The Wagyu Club", tag: "Signature", price: "32.00", image: "/assets/images/deals/Right.png", desc: "A3 Wagyu beef, slow-cooked at 57°C for 3 hours, layered with aged cheddar and truffle aioli on brioche.", prepTime: "35 min", category: "The Entrées" },
  { name: "Hand-Pulled Silk Noodles", tag: "Craft", price: "26.50", image: "/assets/images/deals/left.png", desc: "Ancient technique, modern soul. Hand-stretched noodles in a 6-hour master broth with slow-braised short rib.", prepTime: "20 min", category: "Coastal" },
  { name: "Organic Garden Bowl", tag: "Sustainable", price: "19.50", image: "/assets/images/menu/Image-3.png", desc: "A circle of seasons in a bowl. Miso-glazed roots, pickled grains, and fresh greens sourced from our partner farm.", prepTime: "12 min", category: "The Garden" },
];

export const PopularItems = () => {
  const { addToCart, isOnline, triggerFlyToCart } = useStore();
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: true, dragFree: true });
  const [selectedDish, setSelectedDish] = useState<DishItem | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const handleSilentAddToCart = (e: React.MouseEvent, item: DishItem) => {
    e.stopPropagation();
    if (!isOnline) return;
    
    triggerFlyToCart(item.image, e.clientX, e.clientY);
    addToCart(item, 1);
    setAddedId(item.name);
    setTimeout(() => setAddedId(null), 2000);
  };

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-24 bg-white overflow-hidden" id="popular-items">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="flex flex-col gap-4">
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-primary">House Favorites</span>
            <h2 className="font-serif text-5xl md:text-7xl text-dark-text italic font-bold">
              Artisan <br /> Selections
            </h2>
          </div>

          <div className="flex gap-4">
            <button
              onClick={prev}
              className="w-16 h-16 border border-border-gray flex items-center justify-center hover:bg-dark-bg hover:text-white transition-all duration-500 rounded-full"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={next}
              className="w-16 h-16 border border-border-gray flex items-center justify-center hover:bg-dark-bg hover:text-white transition-all duration-500 rounded-full"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex -ml-6">
            {MENU_ITEMS.map((item, index) => (
              <div
                key={index}
                className="embla__slide pl-6 min-w-0"
                style={{ flex: '0 0 25%' }}
              >
                <div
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
                    <div className={`absolute top-4 left-4 ${item.tag === "Todays Special" ? "bg-primary" : "bg-white/90"} backdrop-blur-md px-3 py-1.5 border border-border-gray shadow-sm`}>
                      <span className={`${item.tag === "Todays Special" ? "text-white" : "text-dark-text"} font-black text-[9px] uppercase tracking-widest`}>{item.tag}</span>
                    </div>

                    {/* Hover action - Dual Button Layout */}
                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-dark-bg/80 to-transparent flex flex-col gap-2">
                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedDish(item);
                          }}
                          disabled={!isOnline}
                          className="flex-1 backdrop-blur-md text-white py-3.5 text-[9px] font-black uppercase tracking-widest transition-all duration-500 flex items-center justify-center gap-2 bg-dark-bg/90 hover:bg-neutral-800 whitespace-nowrap disabled:opacity-50"
                        >
                          {isOnline ? (
                            <>
                              <ShoppingBag className="w-3 h-3" />
                              Add to Cart
                            </>
                          ) : (
                            <>
                              <AlertCircle className="w-3 h-3" />
                              Closed
                            </>
                          )}
                        </button>

                        <button
                          onClick={(e) => handleSilentAddToCart(e, item)}
                          disabled={!isOnline || addedId === item.name}
                          className={`px-4 backdrop-blur-md text-white py-3.5 text-[9px] font-black uppercase tracking-widest transition-all duration-500 flex items-center justify-center gap-2 disabled:opacity-50 ${addedId === item.name ? "bg-green-600" : "bg-primary hover:bg-primary-hover"
                            }`}
                        >
                          {!isOnline ? (
                            <>
                              <AlertCircle className="w-3 h-3" />
                              Closed
                            </>
                          ) : addedId === item.name ? (
                            <>
                              <CheckCircle2 className="w-3 h-3 text-white" />
                              Saved
                            </>
                          ) : (
                            <>
                              <Zap className="w-3 h-3 fill-current" />
                              Quick
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary">{item.category}</span>
                      <span className="font-serif text-lg italic font-bold text-dark-text">${item.price}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-dark-text leading-tight group-hover:text-primary transition-colors italic font-bold">
                      {item.name}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Browse All CTA */}
        <div className="mt-16 flex flex-col items-center">
          <a
            href="/menu"
            className="flex flex-col items-center group transition-all"
          >
            <span className="text-[11px] font-black uppercase tracking-[0.4em] text-dark-text mb-6">Explore Full Menu</span>
            <div className="h-24 w-px bg-border-gray group-hover:h-32 group-hover:bg-primary transition-all duration-700" />
          </a>
        </div>
      </div>

      <DishModal
        item={selectedDish}
        onClose={() => setSelectedDish(null)}
      />
    </section>
  );
};
