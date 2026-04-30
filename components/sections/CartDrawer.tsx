"use client";

import React from "react";
import Image from "next/image";
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export const CartDrawer = ({ isOpen, onClose, onCheckout }: CartDrawerProps) => {
  const { cartItems, removeFromCart, updateCartQuantity, cartTotal, cartCount, isOnline } = useStore();

  // Prevent scrolling when drawer is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-dark-bg/40 backdrop-blur-sm z-[200]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[210] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-border-gray flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5 text-primary" />
                <h2 className="font-serif text-2xl text-dark-text italic font-bold">Your Cart</h2>
                <span className="bg-neutral-bg text-[10px] font-black px-2 py-0.5 border border-border-gray">
                  {cartCount} ITEMS
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center hover:bg-neutral-bg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center gap-4 text-center opacity-50">
                  <div className="w-16 h-16 rounded-full bg-neutral-bg flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <p className="font-serif text-lg italic">Your wagon is empty</p>
                  <button
                    onClick={onClose}
                    className="text-[10px] font-black uppercase tracking-widest text-primary hover:underline"
                  >
                    Start Adding Dishes
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="relative group flex items-center gap-4 bg-white border border-border-gray p-4 hover:shadow-lg transition-all duration-500">
                    {/* Left: Image */}
                    <div className="relative w-20 h-20 shrink-0 bg-neutral-bg overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    {/* Center: Details */}
                    <div className="flex-1 flex flex-col justify-center text-left">
                      <span className="text-[8px] font-black uppercase tracking-widest text-primary mb-1">
                        {(item as any).category}
                      </span>
                      <h3 className="font-serif text-lg text-dark-text leading-tight mb-1 group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-sm font-bold text-dark-text/60 italic">${item.price}</p>
                    </div>

                    {/* Right: Quantity Controls (Custom Design) */}
                    <div className="flex flex-col items-center justify-between h-20 bg-neutral-bg border border-border-gray">
                      <button
                        onClick={() => updateCartQuantity(item.id, -1)}
                        className="w-8 h-7 flex items-center justify-center hover:bg-white transition-colors border-b border-border-gray"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-black h-6 flex items-center justify-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.id, 1)}
                        className="w-8 h-7 flex items-center justify-center hover:bg-white transition-colors border-t border-border-gray"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Remove Action (Hidden by default, shows on hover or side) */}
                    <button 
                       onClick={() => removeFromCart(item.id)}
                       className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center shadow-lg transform hover:scale-110"
                    >
                        <X className="w-3 h-3" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-8 border-t border-border-gray bg-neutral-bg/30">
                <div className="flex flex-col gap-4 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary-text">Subtotal</span>
                    <span className="font-serif text-3xl font-bold italic text-dark-text">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="h-px w-full bg-border-gray/50" />
                  <p className="text-[10px] text-secondary-text italic leading-relaxed">
                    * Taxes and service fees calculated at checkout. Curated with artisanal excellence.
                  </p>
                </div>

                <button
                  onClick={onCheckout}
                  disabled={!isOnline}
                  className="w-full group bg-dark-bg text-white py-6 text-[10px] font-black uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-primary transition-all duration-700 overflow-hidden relative disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="relative z-10">
                    {isOnline ? "Proceed to Checkout" : "Restaurant Closed"}
                  </span>
                  {isOnline && <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-2 transition-transform h-4" />}
                  <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
