"use client";

import React from "react";
import Image from "next/image";
import { X, Check, Clock, UtensilsCrossed, Package, Bell, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { OrderStatus } from "@/lib/mock-data";

export const OrderTracker = () => {
  const { activeOrder, setActiveOrder } = useStore();

  // Prevent scrolling when tracker is open
  React.useEffect(() => {
    if (activeOrder) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [activeOrder]);

  if (!activeOrder) return null;

  const milestones = activeOrder.milestones;

  const getIcon = (status: OrderStatus) => {
    switch (status) {
      case "Received": return Bell;
      case "Preparing": return UtensilsCrossed;
      case "Chef Table": return Clock;
      case "Ready": return Package;
      case "Delivered": return CheckCircle2;
      default: return Bell;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[400] flex items-center justify-center p-4 md:p-8"
      >
        <div className="absolute inset-0 bg-dark-bg/90 backdrop-blur-md" onClick={() => setActiveOrder(null)} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          className="relative w-full max-w-lg bg-white overflow-hidden shadow-2xl flex flex-col"
        >
          {/* Hero Header with Live Status */}
          <div className="relative h-48 w-full group overflow-hidden">
            <Image 
                src={activeOrder.items[0]?.image || "/assets/images/menu/Image-2.png"}
                alt="Order Status"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-[4s]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-dark-bg/20 to-transparent" />
            <button 
                onClick={() => setActiveOrder(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/20 transition-all"
            >
                <X className="w-4 h-4" />
            </button>
            <div className="absolute bottom-6 left-6 flex flex-col gap-1">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Live Status</span>
                <h2 className="font-serif text-3xl text-white italic font-bold">
                    {activeOrder.items[0]?.name || "Your Artisan Selection"}
                </h2>
            </div>
          </div>

          {/* Order Info Bar */}
          <div className="p-6 border-b border-border-gray flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">Order #{activeOrder.id}</span>
            </div>
            <span className="font-serif text-sm italic text-secondary-text">{activeOrder.status}</span>
          </div>

          {/* Timeline */}
          <div className="flex-1 p-8 flex flex-col gap-0">
             {milestones.map((m, i) => {
               const Icon = getIcon(m.status);
               const isLast = i === milestones.length - 1;
               const isActive = m.completed || activeOrder.status === m.status;
               
               return (
                 <div key={m.status} className="flex gap-6 items-start group">
                    <div className="flex flex-col items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 scale-100 ${
                            m.completed 
                            ? "bg-primary border-primary text-white" 
                            : isActive 
                                ? "border-primary text-primary" 
                                : "border-border-gray text-secondary-text"
                        }`}>
                            {m.completed ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                        </div>
                        {!isLast && (
                            <div className={`w-0.5 h-12 transition-all duration-500 ${m.completed ? "bg-primary" : "bg-border-gray"}`} />
                        )}
                    </div>
                    <div className="flex flex-col gap-1 pt-1.5">
                        <h3 className={`text-[11px] font-black uppercase tracking-widest ${isActive ? "text-dark-text" : "text-secondary-text/50"}`}>
                            {m.status}
                        </h3>
                        {isActive && (
                            <p className="text-[10px] text-secondary-text italic font-medium">
                                {m.completed ? `Completed at ${m.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}` : "In progress..."}
                            </p>
                        )}
                    </div>
                 </div>
               );
             })}
          </div>

          {/* Footer */}
          <div className="p-8 border-t border-border-gray">
             <button 
                onClick={() => setActiveOrder(null)}
                className="w-full border border-dark-bg py-5 text-[10px] font-black uppercase tracking-[0.4em] text-dark-text hover:bg-dark-bg hover:text-white transition-all duration-500"
             >
                Dismiss
             </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
