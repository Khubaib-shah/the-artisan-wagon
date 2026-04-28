"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useStore } from "@/lib/store";

export const FlyingImage = () => {
  const { flyingItem } = useStore();
  const [targetPos, setTargetPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (flyingItem) {
      const cartTrigger = document.getElementById("cart-trigger");
      if (cartTrigger) {
        const rect = cartTrigger.getBoundingClientRect();
        setTargetPos({
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
        });
      }
    }
  }, [flyingItem]);

  return (
    <AnimatePresence>
      {flyingItem && (
        <motion.div
          initial={{ 
            opacity: 1, 
            scale: 0.5, 
            x: flyingItem.x - 80, 
            y: flyingItem.y - 80,
            position: "fixed",
            top: 0,
            left: 0,
            zIndex: 1000,
            pointerEvents: "none"
          }}
          animate={{ 
            x: targetPos.x - 80, 
            y: targetPos.y - 80,
            scale: 0.1,
            opacity: [1, 0.8, 0],
          }}
          transition={{ 
            duration: 0.8, 
            ease: [0.16, 1, 0.3, 1],
            opacity: { times: [0, 0.8, 1] }
          }}
          className="w-40 h-40 rounded-full overflow-hidden border-4 border-primary shadow-2xl"
        >
          <Image
            src={flyingItem.image}
            alt="Flying Item"
            fill
            className="object-cover"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
