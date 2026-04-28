"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, Star, ShoppingBag, Leaf, AlertCircle } from "lucide-react";
import { useStore } from "@/lib/store";
import { OrderStatus } from "@/lib/mock-data";

export interface DishItem {
  name: string;
  tag: string;
  desc: string;
  image: string;
  price?: string;
  prepTime?: string;
  category?: string;
}

interface DishModalProps {
  item: DishItem | null;
  onClose: () => void;
}

export const DishModal = ({ item, onClose }: DishModalProps) => {
  const { addToCart, isOnline, setIsCartOpen, triggerFlyToCart } = useStore();
  const [quantity, setQuantity] = React.useState(1);

  // Prevent scrolling when modal is open
  React.useEffect(() => {
    if (item) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [item]);

  const handleAddToCartClick = (e: React.MouseEvent) => {
    if (!item || !isOnline) return;

    // Trigger animation
    triggerFlyToCart(item.image, e.clientX, e.clientY);

    addToCart(item, quantity);
    onClose();
    setQuantity(1);
  };

  const adjustQuantity = (delta: number) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-dark-bg/70 backdrop-blur-sm" />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl bg-white shadow-2xl overflow-hidden flex flex-col md:flex-row"
            style={{ maxHeight: "90vh" }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 z-10 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center text-dark-text hover:text-primary hover:bg-white transition-all shadow-md"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left — Image */}
            <div className="relative w-full md:w-1/2 aspect-square md:aspect-auto md:min-h-[500px] bg-neutral-bg shrink-0">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/30 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="bg-primary text-white text-[9px] font-black uppercase tracking-[0.3em] px-3 py-1.5">
                  {item.tag}
                </span>
              </div>
            </div>

            {/* Right — Details */}
            <div className="flex-1 p-8 md:p-12 flex flex-col gap-6 overflow-y-auto">
              {item.category && (
                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-primary">{item.category}</span>
              )}
              
              <div className="flex flex-col gap-3">
                <h2 className="font-serif text-3xl md:text-4xl text-dark-text tracking-tight leading-tight">
                  {item.name}
                </h2>
                <div className="flex items-center gap-2">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className="w-3 h-3 text-primary fill-primary" />
                  ))}
                  <span className="text-[10px] font-bold text-secondary-text ml-1">Michelin Approved</span>
                </div>
              </div>

              <p className="text-sm text-secondary-text leading-relaxed font-medium">
                {item.desc}
              </p>

              <div className="grid grid-cols-2 gap-4 py-4 border-y border-border-gray">
                {item.prepTime && (
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-primary" />
                    <div>
                      <p className="text-[9px] font-black uppercase tracking-widest text-secondary-text">Prep Time</p>
                      <p className="text-sm font-bold">{item.prepTime}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <Leaf className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-secondary-text">Sourcing</p>
                    <p className="text-sm font-bold">Local & Seasonal</p>
                  </div>
                </div>
              </div>

              {/* Mock allergen info */}
              <div className="flex flex-col gap-2">
                <p className="text-[9px] font-black uppercase tracking-widest text-secondary-text">Allergens</p>
                <div className="flex flex-wrap gap-2">
                  {["Gluten", "Dairy"].map(a => (
                    <span key={a} className="text-[9px] font-bold px-3 py-1 bg-amber-50 border border-amber-200 text-amber-700 uppercase tracking-wider">
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-6 border-t border-border-gray flex items-center justify-between gap-6">
                {item.price && (
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-secondary-text">Price</p>
                    <p className="font-serif text-3xl font-bold italic text-dark-text">${item.price}</p>
                  </div>
                )}

                {isOnline ? (
                  <div className="flex items-center gap-6">
                    <div className="flex items-center border border-border-gray p-1">
                      <button 
                        onClick={() => adjustQuantity(-1)}
                        className="w-10 h-10 flex items-center justify-center hover:bg-neutral-bg transition-colors text-dark-text font-bold"
                      >
                        -
                      </button>
                      <span className="w-12 text-center font-bold text-dark-text">{quantity}</span>
                      <button 
                        onClick={() => adjustQuantity(1)}
                        className="w-10 h-10 flex items-center justify-center hover:bg-neutral-bg transition-colors text-dark-text font-bold"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={handleAddToCartClick}
                      className="group flex items-center gap-3 bg-dark-bg text-white px-8 py-5 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-primary transition-all duration-500"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      Add
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-secondary-text">
                    <AlertCircle className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Restaurant Closed</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
