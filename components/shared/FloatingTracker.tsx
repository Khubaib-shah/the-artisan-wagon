"use client";

import React, { useState } from "react";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, CheckCircle2, Circle } from "lucide-react";

export const FloatingTracker = () => {
  const { activeOrder, setActiveOrder } = useStore();
  const [isOpen, setIsOpen] = useState(false);

  if (!activeOrder) return null;

  const productImage = activeOrder.items?.[0]?.image;

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">
      {/* ── Tracking Popover ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            style={{ transformOrigin: "bottom right" }}
            className="w-[360px] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.15)] overflow-hidden border border-border-gray"
          >
            {/* Header — product image */}
            <div className="relative h-44 bg-dark-bg overflow-hidden">
              {productImage ? (
                <Image
                  src={productImage}
                  alt={activeOrder.items[0].name}
                  fill
                  className="object-cover opacity-80"
                />
              ) : (
                <div className="absolute inset-0 bg-dark-bg" />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 to-transparent" />
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-6 right-12">
                <span className="text-[9px] font-black uppercase tracking-[0.4em] text-primary block mb-1">Live Status</span>
                <h3 className="text-white font-serif text-lg italic font-bold truncate">
                  {activeOrder.items[0].name}
                </h3>
              </div>
            </div>

            {/* Order Content */}
            <div className="p-7 flex flex-col gap-6">
              <div className="flex justify-between items-center border-b border-border-gray pb-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                  Order #{activeOrder.id}
                </span>
                <span className="text-[10px] font-serif italic text-secondary-text capitalize">
                  {activeOrder.status}
                </span>
              </div>

              <div className="flex flex-col gap-5">
                {activeOrder.milestones.map((milestone, idx) => {
                  const isCompleted = milestone.completed;
                  const isActive = activeOrder.status === milestone.status;

                  return (
                    <div key={idx} className="flex gap-5 items-start relative">
                      {idx < activeOrder.milestones.length - 1 && (
                        <div className={`absolute left-[9px] top-5 w-[1px] h-6 ${isCompleted ? "bg-primary" : "bg-border-gray"}`} />
                      )}
                      <div className="relative z-10 mt-0.5">
                        {isCompleted ? (
                          <CheckCircle2 className="w-5 h-5 text-primary" />
                        ) : isActive ? (
                          <div className="w-5 h-5 rounded-full bg-primary border-4 border-white shadow-[0_0_10px_rgba(194,65,12,0.4)] animate-pulse" />
                        ) : (
                          <Circle className="w-5 h-5 text-border-gray" />
                        )}
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className={`text-[10px] font-black uppercase tracking-widest ${isCompleted || isActive ? "text-dark-text" : "text-secondary-text/50"}`}>
                          {milestone.status}
                        </span>
                        {isActive && (
                          <span className="text-[9px] text-primary font-serif italic">In progress…</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => { setActiveOrder(null); setIsOpen(false); }}
                className="w-full py-3.5 border border-dark-bg text-[9px] font-black uppercase tracking-[0.4em] hover:bg-dark-bg hover:text-white transition-all duration-500"
              >
                Dismiss
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Floating Button ── */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-16 h-16 rounded-full bg-dark-bg shadow-2xl flex items-center justify-center overflow-hidden border-2 border-primary/50 hover:border-primary transition-colors"
      >
        {productImage ? (
          <Image
            src={productImage}
            alt="Track"
            fill
            className="object-cover opacity-70"
          />
        ) : (
          <div className="w-full h-full bg-dark-bg" />
        )}
        <div className="absolute inset-0 bg-dark-bg/40" />
        <span className="relative z-10 text-[7px] font-black uppercase tracking-wider text-white text-center leading-tight px-1">
          Track<br />Order
        </span>

        {/* Notification Dot */}
        {!isOpen && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-0.5 right-0.5 w-4 h-4 bg-primary rounded-full border-2 border-white shadow"
          >
            <span className="absolute inset-0 flex items-center justify-center text-[7px] font-black text-white">1</span>
          </motion.div>
        )}
      </motion.button>
    </div>
  );
};
