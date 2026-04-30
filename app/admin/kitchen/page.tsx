"use client";

import React from "react";
import { useStore } from "@/lib/store";
import { OrderStatus } from "@/lib/mock-data";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ChefHat, Check, User, AlertCircle, Play } from "lucide-react";

export default function KitchenPage() {
  const { orders, updateOrderStatus } = useStore();

  const kitchenOrders = orders.filter(o => o.status !== "Delivered" && o.status !== "Ready");

  return (
    <div className=" min-h-screen p-8 lg:p-12 flex flex-col gap-10">
      <div className="flex flex-col gap-10">
        {/* Simple Professional Header */}
        <div className="flex justify-between items-end border-b border-white/10 pb-8">
           <div className="flex flex-col gap-2">
              <h1 className="text-dark-bg font-serif text-4xl italic font-bold">The Pass</h1>
              <p className="text-primary text-[10px] font-black uppercase tracking-[0.4em]">Active Culinary Tickets</p>
           </div>
           
           <div className="flex gap-8">
              <div className="flex flex-col items-end">
                 <span className="text-white/30 text-[9px] font-black uppercase tracking-widest">Active Tickets</span>
                 <span className="text-white text-2xl font-serif italic">{kitchenOrders.length}</span>
              </div>
           </div>
        </div>

        {/* Tickets — horizontal scroll */}
        <div className="pb-6 -mx-2 px-2">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
            {kitchenOrders.length > 0 ? (
              kitchenOrders.map((order, i) => (
                <motion.div
                  key={order.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, y: 50 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="shrink-0 flex flex-col bg-white shadow-2xl skew-x-[-0.5deg]"
                >
                  <div className="skew-x-[0.5deg]">
                    {/* Ticket Header */}
                    <div className={`p-6 flex justify-between items-start border-b-4 ${order.status === 'Received' ? 'border-primary' : 'border-orange-500'} bg-dark-bg text-white`}>
                       <div className="flex flex-col">
                          <span className="text-[10px] font-black uppercase tracking-widest text-primary mb-1">{order.id}</span>
                          <h3 className="font-serif text-lg font-bold italic translate-y-0.5">{order.customerName}</h3>
                       </div>
                       <div className="flex flex-col items-end">
                          <div className="flex items-center gap-2 text-white/50">
                             <Clock className="w-3 h-3" />
                             <span className="text-[9px] font-black uppercase tracking-widest">
                               {Math.floor((Date.now() - new Date(order.createdAt).getTime()) / 60000)}m ago
                             </span>
                          </div>
                       </div>
                    </div>

                    {/* Ticket Body */}
                    <div className="p-8 flex-1 flex flex-col gap-8 min-h-[300px]">
                       <div className="flex flex-col gap-4">
                          <span className="text-[9px] font-black uppercase tracking-widest text-secondary-text border-b border-border-gray pb-2">Course Selection</span>
                          <ul className="flex flex-col gap-5">
                             {order.items.map((item) => (
                               <li key={item.id} className="flex justify-between items-start">
                                  <div className="flex flex-col gap-0.5">
                                     <span className="text-sm font-bold text-dark-text">{item.name}</span>
                                     <span className="text-[9px] font-black uppercase tracking-[0.2em] text-secondary-text italic">Signature plating</span>
                                  </div>
                                  <span className="text-lg font-serif italic text-primary font-bold">x{item.quantity}</span>
                               </li>
                             ))}
                          </ul>
                       </div>

                       {/* Special Instructions (Mock) */}
                       <div className="mt-auto bg-warm-bg p-5 border-l-2 border-border-gray">
                          <div className="flex items-center gap-2 text-secondary-text mb-2">
                             <AlertCircle className="w-3 h-3" />
                             <span className="text-[9px] font-black uppercase tracking-widest">Server Note</span>
                          </div>
                          <p className="text-[11px] font-medium text-dark-text italic italic leading-relaxed">
                            Check vintage selection for paring. Guest prefers window seating view.
                          </p>
                       </div>
                    </div>

                    {/* Ticket Actions */}
                    <div className="p-6 border-t border-border-gray flex gap-4">
                       {order.status === 'Received' ? (
                         <button 
                          onClick={() => updateOrderStatus(order.id, 'Preparing')}
                          className="flex-1 bg-dark-bg text-white py-4 flex items-center justify-center gap-3 hover:bg-primary transition-all duration-500 group"
                         >
                            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Begin Prep</span>
                            <Play className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                         </button>
                       ) : (
                         <button 
                          onClick={() => updateOrderStatus(order.id, 'Ready')}
                          className="flex-1 bg-primary text-white py-4 flex items-center justify-center gap-3 hover:bg-dark-bg transition-all duration-500 group"
                         >
                            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Pass Ticket</span>
                            <Check className="w-4 h-4 group-hover:scale-125 transition-transform" />
                         </button>
                       )}
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="w-full py-48 flex flex-col items-center justify-center gap-6 opacity-20">
                 <ChefHat className="w-16 h-16 text-white" />
                 <p className="text-white text-[10px] font-black uppercase tracking-[0.5em]">The Pass is Clear</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer Instructions */}
      <div className="fixed bottom-12 right-12 flex gap-12 bg-white/5 backdrop-blur-md px-10 py-5 border border-white/10 shadow-2xl">
         <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-[9px] font-black uppercase tracking-widest text-white/50 font-sans">Incoming</span>
         </div>
         <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-orange-500" />
            <span className="text-[9px] font-black uppercase tracking-widest text-white/50 font-sans">Preparing</span>
         </div>
      </div>
    </div>
  );
}
