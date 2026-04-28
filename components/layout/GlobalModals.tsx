"use client";

import React from "react";
import { useStore } from "@/lib/store";
import { CartDrawer } from "@/components/sections/CartDrawer";
import { CheckoutModal } from "@/components/shared/CheckoutModal";
import { OrderTracker } from "@/components/shared/OrderTracker";
import { FlyingImage } from "@/components/shared/FlyingImage";

export const GlobalModals = () => {
    const { 
        isCartOpen, 
        setIsCartOpen, 
        isCheckoutOpen, 
        setIsCheckoutOpen, 
        setCheckoutMode,
        activeOrder 
    } = useStore();

    return (
        <>
            <CartDrawer
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                onCheckout={() => {
                    setIsCartOpen(false);
                    setCheckoutMode('standard');
                    setIsCheckoutOpen(true);
                }}
            />
            <CheckoutModal
                isOpen={isCheckoutOpen}
                onClose={() => setIsCheckoutOpen(false)}
            />
            {activeOrder && <OrderTracker />}
            <FlyingImage />
        </>
    );
};
