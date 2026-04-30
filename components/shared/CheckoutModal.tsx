"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  CreditCard,
  Home,
  Utensils,
  ShoppingBag,
  CheckCircle2,
  ChevronRight,
  AlertCircle,
  MapPin,
  Users,
  Calendar,
  Clock,
  Gift,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { OrderStatus } from "@/lib/mock-data";
import { FormInput } from "../ui/FormInput";
import { FormSelect } from "../ui/FormSelect";
import { PremiumButton } from "../ui/PremiumButton";
import { TablePicker } from "../ui/TablePicker";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type CheckoutStep = "details" | "payment" | "success";
type OrderType = "dine-in" | "takeaway" | "delivery";

export const CheckoutModal = ({ isOpen, onClose }: CheckoutModalProps) => {
  const { cartItems, cartTotal, addOrder, isOnline, checkoutMode, tables } =
    useStore();
  const [step, setStep] = useState<CheckoutStep>("details");
  const [orderType, setOrderType] = useState<OrderType>(
    checkoutMode === "quick" ? "takeaway" : "dine-in",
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
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 0,
    tableId: "",
    occasion: "",
    specialInstructions: "",
    address: "",
    zipCode: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handlePlaceOrder = () => {
    if (!isOnline) return;
    const orderId = `AW-${Math.floor(1000 + Math.random() * 9000)}`;
    const selectedTable = tables.find((t) => t.id === formData.tableId);

    const newOrder = {
      id: orderId,
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      total: orderType === "dine-in" ? 0 : cartTotal,
      status: "Received" as const,
      orderType:
        orderType === "dine-in" ? ("reservation" as const) : ("order" as const),
      createdAt: new Date(),
      reservationDate: formData.date,
      reservationTime: formData.time,
      guests: formData.guests,
      tableId: formData.tableId,
      tableNumber: selectedTable?.number,
      occasion: formData.occasion,
      specialInstructions: formData.specialInstructions,
      items:
        orderType === "dine-in" ? [] : cartItems.map((item) => ({ ...item })),
      milestones: [
        {
          status: "Received" as OrderStatus,
          timestamp: new Date(),
          completed: true,
        },
        {
          status: "Preparing" as OrderStatus,
          timestamp: new Date(),
          completed: false,
        },
        {
          status: "Chef Table" as OrderStatus,
          timestamp: new Date(),
          completed: false,
        },
        {
          status: "Ready" as OrderStatus,
          timestamp: new Date(),
          completed: false,
        },
        {
          status: "Delivered" as OrderStatus,
          timestamp: new Date(),
          completed: false,
        },
      ],
    };
    addOrder(newOrder);
    setStep("success");
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (/[^a-zA-Z\s]/.test(formData.name)) {
      newErrors.name = "Name can only contain letters";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.replace("+", "").length < 10) {
      newErrors.phone = "Phone number must be at least 10 digits";
    }

    if (orderType === "dine-in") {
      if (!formData.email.trim()) {
        newErrors.email = "Email address is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Please enter a valid email address";
      }

      if (!formData.date) newErrors.date = "Reservation date is required";
      if (!formData.time) newErrors.time = "Arrival time is required";
      if (!formData.tableId) newErrors.tableId = "Please select a table";

      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (formData.date && selectedDate < today) {
        newErrors.date = "Cannot select past date";
      }
    }

    if (orderType === "delivery") {
      if (!formData.address.trim()) newErrors.address = "Delivery address is required";
      if (!formData.zipCode.trim()) newErrors.zipCode = "Zip code is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === "details") {
      if (validateForm()) {
        if (orderType === "dine-in") {
          handlePlaceOrder();
        } else {
          setStep("payment");
        }
      }
    } else if (step === "payment") handlePlaceOrder();
  };

  const updateForm = (field: string, value: string | number) => {
    let filteredValue = value;
    
    if (field === "name" && typeof value === "string") {
      filteredValue = value.replace(/[^a-zA-Z\s]/g, "");
    }
    if (field === "phone" && typeof value === "string") {
      filteredValue = value.replace(/[^0-9+]/g, "").slice(0, 13);
    }

    setFormData((prev) => ({ ...prev, [field]: filteredValue }));
    if (errors[field]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-8"
      >
        <div
          className="absolute inset-0 bg-dark-bg/80 backdrop-blur-md"
          onClick={onClose}
        />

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
              <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                Secure Checkout
              </span>
              <div className="h-4 w-px bg-border-gray" />
              <span className="text-[10px] font-bold text-secondary-text uppercase tracking-widest">
                Step {step === "details" ? "1" : step === "payment" ? "2" : "3"}{" "}
                of 3
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-neutral-bg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-8 md:p-10">
            {step === "details" && (
              <div className="flex flex-col gap-8">
                <div>
                  <h2 className="font-serif text-3xl text-dark-text italic font-bold mb-2">
                    Order Details
                  </h2>
                  <p className="text-sm text-secondary-text">
                    Select your dining preference and provide contact info.
                  </p>
                </div>

                {/* Order Type Selection */}
                <div
                  className={`grid ${checkoutMode === "quick" ? "grid-cols-2" : "grid-cols-3"} gap-4`}
                >
                  {[
                    { id: "dine-in", icon: Utensils, label: "Dine-in" },
                    { id: "takeaway", icon: ShoppingBag, label: "Takeaway" },
                    { id: "delivery", icon: Home, label: "Delivery" },
                  ]
                    .filter(
                      (t) => checkoutMode === "standard" || t.id !== "dine-in",
                    )
                    .map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setOrderType(type.id as OrderType)}
                        className={`flex flex-col items-center gap-3 p-6 border-2 transition-all ${
                          orderType === type.id
                            ? "border-primary bg-primary/5"
                            : "border-border-gray hover:border-dark-bg/20"
                        }`}
                      >
                        <type.icon
                          className={`w-6 h-6 ${orderType === type.id ? "text-primary" : "text-secondary-text"}`}
                        />
                        <span className="text-[10px] font-black uppercase tracking-widest">
                          {type.label}
                        </span>
                      </button>
                    ))}
                </div>

                {/* Main Form */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">
                      <FormInput
                        label="Full Name"
                        variant="boxed"
                        placeholder="e.g. Julian Casablancas"
                        value={formData.name}
                        onChange={(e) => updateForm("name", e.target.value)}
                        error={errors.name}
                      />
                      <FormInput
                        label="Phone Number"
                        variant="boxed"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => updateForm("phone", e.target.value)}
                        error={errors.phone}
                      />

                      {orderType === "dine-in" && (
                        <>
                          <FormInput
                            label="Email Address"
                            variant="boxed"
                            type="email"
                            placeholder="julian@artisan.com"
                            value={formData.email}
                            onChange={(e) => updateForm("email", e.target.value)}
                            error={errors.email}
                          />

                          <FormSelect
                            label="Guests"
                            variant="boxed"
                            icon={Users}
                            value={formData.guests}
                            onChange={(e) => updateForm("guests", parseInt(e.target.value))}
                            options={[
                              { value: 0, label: "Select Guests" },
                              ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
                                value: n,
                                label: `${n} ${n === 1 ? "Guest" : "Guests"}`,
                              })),
                            ]}
                          />

                          <FormInput
                            label="Reservation Date"
                            variant="boxed"
                            type="date"
                            icon={Calendar}
                            min={new Date().toISOString().split("T")[0]}
                            value={formData.date}
                            onChange={(e) => updateForm("date", e.target.value)}
                            error={errors.date}
                          />

                          <FormInput
                            label="Reservation Time"
                            variant="boxed"
                            type="time"
                            icon={Clock}
                            value={formData.time}
                            onChange={(e) => updateForm("time", e.target.value)}
                            error={errors.time}
                          />

                          <div className="md:col-span-2">
                            <TablePicker
                              tables={tables}
                              selectedTableId={formData.tableId}
                              guestCount={formData.guests}
                              onSelect={(id) => updateForm("tableId", id)}
                              error={errors.tableId ? "Please select a table" : undefined}
                            />
                          </div>

                          <div className="col-span-2">
                            <FormInput
                              label="Occasion (Optional)"
                              variant="boxed"
                              icon={Gift}
                              placeholder="e.g. Birthday, Anniversary"
                              value={formData.occasion}
                              onChange={(e) => updateForm("occasion", e.target.value)}
                            />
                          </div>

                          <div className="md:col-span-2">
                            <FormInput
                              label="Special Instructions"
                              variant="boxed"
                              isTextArea
                              rows={4}
                              placeholder="Let us know about allergies, seating preferences, or special requests..."
                              value={formData.specialInstructions}
                              onChange={(e) => updateForm("specialInstructions", e.target.value)}
                            />
                          </div>
                        </>
                      )}

                      {orderType === "delivery" && (
                        <>
                          <div className="md:col-span-2">
                            <FormInput
                              label="Delivery Address"
                              variant="boxed"
                              isTextArea
                              placeholder="Street address, Apartment, Suite, etc."
                              value={formData.address}
                              onChange={(e) => updateForm("address", e.target.value)}
                              error={errors.address}
                            />
                          </div>
                          <FormInput
                            label="Zip Code"
                            variant="boxed"
                            placeholder="10001"
                            value={formData.zipCode}
                            onChange={(e) => updateForm("zipCode", e.target.value)}
                            error={errors.zipCode}
                          />
                        </>
                      )}
                    </div>
                  </div>
                )}

                {step === "payment" && (
                  <div className="flex flex-col gap-8">
                    <div>
                      <h2 className="font-serif text-3xl text-dark-text italic font-bold mb-2">
                        Secure Payment
                      </h2>
                      <p className="text-sm text-secondary-text">
                        Enter your payment information to finalize your order.
                      </p>
                    </div>

                    <div className="bg-neutral-bg/50 border border-border-gray p-6 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white flex items-center justify-center border border-border-gray">
                          <CreditCard className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-secondary-text">
                            Amount due
                          </p>
                          <p className="font-serif text-2xl font-bold italic">
                            ${cartTotal.toFixed(2)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[9px] font-bold text-green-600 uppercase tracking-widest flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Secure
                          Transaction
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <FormInput
                          label="Card Number"
                          variant="boxed"
                          placeholder="xxxx xxxx xxxx xxxx"
                          value={formData.cardNumber}
                          onChange={(e) => updateForm("cardNumber", e.target.value)}
                        />
                      </div>
                      <FormInput
                        label="Expiry Date"
                        variant="boxed"
                        placeholder="MM / YY"
                        value={formData.expiry}
                        onChange={(e) => updateForm("expiry", e.target.value)}
                      />
                      <FormInput
                        label="CVV"
                        variant="boxed"
                        type="password"
                        placeholder="***"
                        value={formData.cvv}
                        onChange={(e) => updateForm("cvv", e.target.value)}
                      />
                    </div>

                    <div className="flex items-start gap-3 p-4 bg-amber-50 border border-amber-100">
                      <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                      <p className="text-[11px] text-amber-800 font-medium leading-relaxed">
                        This is a demonstration payment flow. No real charges
                        will be made. Data is only stored locally during this
                        session.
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
                      <h2 className="font-serif text-4xl text-dark-text italic font-bold">
                        Chef is notified!
                      </h2>
                      <p className="text-secondary-text font-medium">
                        Your artistic journey has begun. Order #{" "}
                        {Math.floor(Math.random() * 10000)}
                      </p>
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
                    onClick={
                      step === "details" ? onClose : () => setStep("details")
                    }
                    className="text-[10px] font-black uppercase tracking-widest text-secondary-text hover:text-dark-text transition-colors"
                  >
                    {step === "details" ? "Cancel Order" : "Back to Details"}
                  </button>

                  <PremiumButton
                    label={
                      step === "details"
                        ? orderType === "dine-in"
                          ? "Confirm Reservation"
                          : "Continue to Payment"
                        : "Finalize Order"
                    }
                    fullWidth={false}
                    onClick={handleNext}
                  />
                </div>
              )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
