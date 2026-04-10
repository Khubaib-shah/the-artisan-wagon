"use client";

import React, { useState } from "react";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Users, Clock, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { OrderStatus } from "@/lib/mock-data";

export const ReservationForm = () => {
  const { addOrder, isOnline } = useStore();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "19:00",
    guests: "2",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate luxury API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newOrder = {
      id: `RS-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: formData.name,
      total: 0, // Reservation deposit/placeholder
      status: "Received" as const,
      createdAt: new Date(),
      items: [
        { id: "res-1", name: `Table for ${formData.guests}`, price: 0, quantity: 1, image: "/assets/images/banner/banner.png" }
      ],
      milestones: [
        { status: "Received" as OrderStatus, timestamp: new Date(), completed: true },
        { status: "Preparing" as OrderStatus, timestamp: new Date(), completed: false },
        { status: "Chef Table" as OrderStatus, timestamp: new Date(), completed: false },
        { status: "Ready" as OrderStatus, timestamp: new Date(), completed: false },
        { status: "Delivered" as OrderStatus, timestamp: new Date(), completed: false },
      ]
    };

    addOrder(newOrder);
    setIsLoading(false);
    setIsSubmitted(true);
  };

  return (
    <section className="py-32 bg-warm-bg overflow-hidden" id="reservations">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row gap-20 items-stretch">
          
          {/* ── Editorial Content Column ── */}
          <div className="w-full lg:w-1/2 flex flex-col justify-between py-4">
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-4">
                 <div className="h-px w-12 bg-primary"></div>
                 <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">Reservations</span>
              </div>
              
              <h2 className="font-serif text-6xl lg:text-8xl text-dark-text leading-[0.95] tracking-tight">
                Secure your <br />
                <span className="italic text-primary">Sanctuary</span>.
              </h2>
              
              <p className="text-body text-secondary-text max-w-sm leading-relaxed font-medium mt-4">
                Availability is curated and limited. We recommend securing your table at least forty-eight hours in advance for the full epicurean experience.
              </p>
            </div>

            <div className="hidden lg:flex flex-col gap-6 pt-12 border-t border-border-gray mt-12">
               <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Private Dining</span>
                  <span className="font-serif text-xl italic font-bold">Inquire via Portal</span>
               </div>
               <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Cellar Selection</span>
                  <span className="font-serif text-xl italic font-bold">Sommelier Guided</span>
               </div>
            </div>
          </div>

          {/* ── Form Column ── */}
          <div className="w-full lg:w-1/2 relative">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white border border-border-gray p-10 lg:p-16 shadow-2xl relative z-10 skew-x-[-1deg]"
                >
                  <form onSubmit={handleSubmit} className="flex flex-col gap-10 skew-x-[1deg]">
                    <div className="flex flex-col gap-8">
                      {/* Name Input */}
                      <div className="flex flex-col gap-3 group">
                        <label className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary-text group-focus-within:text-primary transition-colors italic">Guest Name</label>
                        <input 
                          required
                          type="text"
                          placeholder="EX: JULIAN CASABLANCAS"
                          value={formData.name}
                          onChange={e => setFormData({...formData, name: e.target.value})}
                          className="w-full bg-transparent border-b border-border-gray py-4 text-sm font-black uppercase tracking-widest outline-none focus:border-primary transition-all placeholder:text-border-gray/50"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-10">
                        {/* Date Input */}
                        <div className="flex flex-col gap-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary-text italic">The Date</label>
                          <div className="relative">
                            <Calendar className="absolute left-0 top-4 w-4 h-4 text-primary" />
                            <input 
                              required
                              type="date"
                              value={formData.date}
                              onChange={e => setFormData({...formData, date: e.target.value})}
                              className="w-full bg-transparent border-b border-border-gray py-4 pl-8 text-sm font-bold outline-none focus:border-primary transition-all"
                            />
                          </div>
                        </div>

                        {/* Guest Count */}
                        <div className="flex flex-col gap-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.3em] text-secondary-text italic">The Party</label>
                          <div className="relative">
                            <Users className="absolute left-0 top-4 w-4 h-4 text-primary" />
                            <select 
                              value={formData.guests}
                              onChange={e => setFormData({...formData, guests: e.target.value})}
                              className="w-full bg-transparent border-b border-border-gray py-4 pl-8 text-sm font-bold outline-none focus:border-primary transition-all appearance-none cursor-pointer"
                            >
                               {[1, 2, 3, 4, 5, 6, 8, 10].map(n => (
                                 <option key={n} value={n}>{n} Guests</option>
                               ))}
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    {isOnline ? (
                      <button 
                        disabled={isLoading}
                        className="group relative w-full bg-dark-bg text-white py-6 flex items-center justify-center gap-4 hover:bg-primary transition-all duration-700 disabled:opacity-50 overflow-hidden"
                      >
                        <span className="relative z-10 text-[11px] font-black uppercase tracking-[0.4em] flex items-center gap-3">
                          {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Book My Table"}
                          {!isLoading && <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-500" />}
                        </span>
                        <div className="absolute inset-0 bg-primary -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out" />
                      </button>
                    ) : (
                      <div className="w-full py-5 bg-red-50 border border-red-200 flex items-center justify-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-600">Restaurant Currently Closed</span>
                      </div>
                    )}
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white border border-primary p-16 lg:p-24 shadow-2xl flex flex-col items-center text-center gap-8 skew-x-[-1deg]"
                >
                  <div className="skew-x-[1deg] flex flex-col items-center gap-8">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                       <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div className="flex flex-col gap-4">
                       <h3 className="font-serif text-4xl font-bold italic text-dark-text tracking-tight uppercase">Confirmed.</h3>
                       <p className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary-text">Your selection has been received</p>
                    </div>
                    <p className="text-body text-secondary-text font-medium leading-relaxed max-w-xs">
                      An invitation has been dispatched to your global tracker. We look forward to your presence.
                    </p>
                    <button 
                      onClick={() => setIsSubmitted(false)}
                      className="text-[10px] font-black uppercase tracking-widest text-primary border-b border-primary pb-1"
                    >
                      Book Another Table
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Decorative background typography */}
            <div className="absolute -bottom-20 -right-20 pointer-events-none opacity-[0.03] select-none hidden xl:block">
              <span className="font-serif text-[18rem] italic font-bold leading-none tracking-tighter">Reserve</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
