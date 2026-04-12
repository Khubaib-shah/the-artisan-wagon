"use client";

import React, { useState } from "react";
import { MessageSquare, X, ChevronRight, Phone, Mail, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const SupportButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="fixed bottom-8 left-8 z-[150] flex flex-col items-start gap-4">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: -20, y: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, x: -20, y: 20 }}
            className="w-72 bg-white shadow-2xl border border-border-gray overflow-hidden"
          >
            <div className="p-5 border-b border-border-gray flex items-center justify-between bg-neutral-bg/30">
                <div className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-primary" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-dark-text">Artisan Support</span>
                </div>
                <button onClick={() => setIsOpen(false)}>
                    <X className="w-4 h-4 text-secondary-text hover:text-dark-text" />
                </button>
            </div>
            
            <div className="p-6 flex flex-col gap-4">
                <p className="text-xs text-secondary-text leading-relaxed font-medium italic">
                    "Our concierge is dedicated to ensuring your culinary journey is flawless."
                </p>
                
                <div className="flex flex-col gap-2 pt-2">
                    <a href="tel:+1234567890" className="flex items-center justify-between group p-3 border border-border-gray hover:border-primary transition-colors">
                        <div className="flex items-center gap-3">
                            <Phone className="w-4 h-4 text-primary" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Call Concierge</span>
                        </div>
                        <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a href="mailto:support@artisanwagon.com" className="flex items-center justify-between group p-3 border border-border-gray hover:border-primary transition-colors">
                        <div className="flex items-center gap-3">
                            <Mail className="w-4 h-4 text-primary" />
                            <span className="text-[10px] font-black uppercase tracking-widest">Email Sommelier</span>
                        </div>
                        <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>
            </div>

            <button 
                onClick={() => setIsDismissed(true)}
                className="w-full py-3 bg-neutral-bg text-[9px] font-black uppercase tracking-widest text-secondary-text hover:text-dark-text transition-colors border-t border-border-gray"
            >
                Dismiss Support
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 ${
            isOpen ? "bg-dark-bg text-white rotate-90" : "bg-white text-dark-text hover:bg-primary hover:text-white"
        }`}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>
    </div>
  );
};
