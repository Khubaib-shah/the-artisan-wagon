"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CreditCard, Home, Utensils, ShoppingBag, CheckCircle2, ChevronRight, AlertCircle, MapPin } from "lucide-react";
import { useStore } from "@/lib/store";
import { OrderStatus } from "@/lib/mock-data";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CheckoutStep = "details" | "payment" | "success";
type OrderType = "dine-in" | "takeaway" | "delivery";

export const CheckoutModal = ({ isOpen, onClose }: CheckoutModalProps) => {
  const { cartItems, cartTotal, addOrder, isOnline, checkoutMode } = useStore();
  const [step, setStep] = useState<CheckoutStep>("details");
  const [orderType, setOrderType] = useState<OrderType>(
    checkoutMode === "quick" ? "takeaway" : "dine-in"
  );

  // Prevent scrolling when modal is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      if (checkoutMode === "quick" && orderType === "dine-in") {
        setOrderType("takeaway");
      }
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    tableNumber: "",
    address: "",
    zipCode: "",
    cardNumber: "",
    expiry: "",
    cvv: ""
  });

  if (!isOpen) return null;

  const handleNext = () => {
    if (step === "details") setStep("payment");
    else if (step === "payment") handlePlaceOrder();
  };

  const handlePlaceOrder = () => {
    if (isOnline) return;
    const orderId = `AW-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      customerName: formData.name,
      total: cartTotal,
      status: "Received" as const,
      createdAt: new Date(),
      items: cartItems.map(item => ({ ...item })),
      milestones: [
        { status: "Received" as OrderStatus, timestamp: new Date(), completed: true },
        { status: "Preparing" as OrderStatus, timestamp: new Date(), completed: false },
        { status: "Chef Table" as OrderStatus, timestamp: new Date(), completed: false },
        { status: "Ready" as OrderStatus, timestamp: new Date(), completed: false },
        { status: "Delivered" as OrderStatus, timestamp: new Date(), completed: false },
      ]
    };
    addOrder(newOrder);
    setStep("success");
  };

  const updateForm = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-8"
      >
        <div className="absolute inset-0 bg-dark-bg/80 backdrop-blur-md" onClick={onClose} />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-white shadow-2xl overflow-hidden flex flex-col"
          style={{ maxHeight: "90vh" }}
        >
          {/* Header */}
          <div className="p-6 border-b border-border-gray flex items-center justify-between bg-neutral-bg/30">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">Secure Checkout</span>
              <div className="h-4 w-px bg-border-gray" />
              <span className="text-[10px] font-bold text-secondary-text uppercase tracking-widest">Step {step === "details" ? "1" : step === "payment" ? "2" : "3"} of 3</span>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-neutral-bg transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 md:p-10">
            {step === "details" && (
              <div className="flex flex-col gap-8">
                <div>
                  <h2 className="font-serif text-3xl text-dark-text italic font-bold mb-2">Order Details</h2>
                  <p className="text-sm text-secondary-text">Select your dining preference and provide contact info.</p>
                </div>

                {/* Order Type Selection */}
                <div className={`grid ${checkoutMode === 'quick' ? 'grid-cols-2' : 'grid-cols-3'} gap-4`}>
                  {[
                    { id: "dine-in", icon: Utensils, label: "Dine-in" },
                    { id: "takeaway", icon: ShoppingBag, label: "Takeaway" },
                    { id: "delivery", icon: Home, label: "Delivery" }
                  ].filter(t => checkoutMode === 'standard' || t.id !== 'dine-in').map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setOrderType(type.id as OrderType)}
                      className={`flex flex-col items-center gap-3 p-6 border-2 transition-all ${orderType === type.id
                        ? "border-primary bg-primary/5"
                        : "border-border-gray hover:border-dark-bg/20"
                        }`}
                    >
                      <type.icon className={`w-6 h-6 ${orderType === type.id ? "text-primary" : "text-secondary-text"}`} />
                      <span className="text-[10px] font-black uppercase tracking-widest">{type.label}</span>
                    </button>
                  ))}
                </div>

                {/* Main Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Full Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Julian Casablancas"
                      value={formData.name}
                      onChange={(e) => updateForm("name", e.target.value)}
                      className="w-full p-4 border border-border-gray focus:border-primary outline-none transition-colors font-medium"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => updateForm("phone", e.target.value)}
                      className="w-full p-4 border border-border-gray focus:border-primary outline-none transition-colors font-medium"
                    />
                  </div>

                  {orderType === "dine-in" && (
                    <div className="flex flex-col gap-2 md:col-span-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Table Number</label>
                      <input
                        type="text"
                        placeholder="e.g. Table 12"
                        value={formData.tableNumber}
                        onChange={(e) => updateForm("tableNumber", e.target.value)}
                        className="w-full p-4 border border-border-gray focus:border-primary outline-none transition-colors font-medium"
                      />
                    </div>
                  )}

                  {orderType === "delivery" && (
                    <>
                      <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Delivery Address</label>
                        <textarea
                          placeholder="Street address, Apartment, Suite, etc."
                          value={formData.address}
                          onChange={(e) => updateForm("address", e.target.value)}
                          className="w-full p-4 border border-border-gray focus:border-primary outline-none transition-colors font-medium h-24 resize-none"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Zip Code</label>
                        <input
                          type="text"
                          placeholder="10001"
                          value={formData.zipCode}
                          onChange={(e) => updateForm("zipCode", e.target.value)}
                          className="w-full p-4 border border-border-gray focus:border-primary outline-none transition-colors font-medium"
                        />
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {step === "payment" && (
              <div className="flex flex-col gap-8">
                <div>
                  <h2 className="font-serif text-3xl text-dark-text italic font-bold mb-2">Secure Payment</h2>
                  <p className="text-sm text-secondary-text">Enter your payment information to finalize your order.</p>
                </div>

                <div className="bg-neutral-bg/50 border border-border-gray p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white flex items-center justify-center border border-border-gray">
                      <CreditCard className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Amount due</p>
                      <p className="font-serif text-2xl font-bold italic">${cartTotal.toFixed(2)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-bold text-green-600 uppercase tracking-widest flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Secure Transaction
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2 md:col-span-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="xxxx xxxx xxxx xxxx"
                        value={formData.cardNumber}
                        onChange={(e) => updateForm("cardNumber", e.target.value)}
                        className="w-full p-4 border border-border-gray focus:border-primary outline-none transition-colors font-medium bg-white"
                      />
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                        <div className="w-8 h-5 bg-blue-700 rounded-sm" />
                        <div className="w-8 h-5 bg-red-600 rounded-sm" />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Expiry Date</label>
                    <input
                      type="text"
                      placeholder="MM / YY"
                      value={formData.expiry}
                      onChange={(e) => updateForm("expiry", e.target.value)}
                      className="w-full p-4 border border-border-gray focus:border-primary outline-none transition-colors font-medium"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-secondary-text">CVV</label>
                    <input
                      type="password"
                      placeholder="***"
                      value={formData.cvv}
                      onChange={(e) => updateForm("cvv", e.target.value)}
                      className="w-full p-4 border border-border-gray focus:border-primary outline-none transition-colors font-medium"
                    />
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-100">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                  <p className="text-[11px] text-amber-800 font-medium leading-relaxed">
                    This is a demonstration payment flow. No real charges will be made. Data is only stored locally during this session.
                  </p>
                </div>
              </div>
            )}

            {step === "success" && (
              <div className="flex flex-col items-center justify-center py-12 text-center gap-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white"
                >
                  <CheckCircle2 className="w-12 h-12" />
                </motion.div>

                <div className="flex flex-col gap-2">
                  <h2 className="font-serif text-4xl text-dark-text italic font-bold">Chef is notified!</h2>
                  <p className="text-secondary-text font-medium">Your artistic journey has begun. Order # {Math.floor(Math.random() * 10000)}</p>
                </div>

                <div className="h-px w-24 bg-border-gray my-4" />

                <button
                  onClick={onClose}
                  className="bg-dark-bg text-white px-12 py-5 text-[10px] font-black uppercase tracking-[0.3em] hover:bg-primary transition-all"
                >
                  Track Order
                </button>
              </div>
            )}
          </div>

          {/* Footer Actions */}
          {step !== "success" && (
            <div className="p-8 border-t border-border-gray flex items-center justify-between bg-neutral-bg/30">
              <button
                onClick={step === "details" ? onClose : () => setStep("details")}
                className="text-[10px] font-black uppercase tracking-widest text-secondary-text hover:text-dark-text transition-colors"
              >
                {step === "details" ? "Cancel Order" : "Back to Details"}
              </button>

              <button
                onClick={handleNext}
                disabled={step === "details" && (!formData.name || !formData.phone)}
                className="bg-dark-bg text-white px-12 py-6 text-[10px] font-black uppercase tracking-[0.3em] flex items-center gap-3 hover:bg-primary transition-all disabled:opacity-30 disabled:cursor-not-allowed group"
              >
                {step === "details" ? "Continue to Payment" : "Finalize Order"}
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
