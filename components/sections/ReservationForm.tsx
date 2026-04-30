"use client";

import React, { useState } from "react";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Users,
  Clock,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Gift,
} from "lucide-react";
import { OrderStatus } from "@/lib/mock-data";
import { FormInput } from "../ui/FormInput";
import { FormSelect } from "../ui/FormSelect";
import { PremiumButton } from "../ui/PremiumButton";
import { TablePicker } from "../ui/TablePicker";

export const ReservationForm = () => {
  const { addOrder, isOnline, tables } = useStore();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "19:00",
    guests: 0,
    phone: "",
    tableId: "",
    occasion: "",
    specialInstructions: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) newErrors.name = "Full name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (formData.phone.replace("+", "").length < 10) {
      newErrors.phone = "Phone number must be at least 10 digits";
    }

    if (!formData.date) newErrors.date = "Reservation date is required";
    if (!formData.time) newErrors.time = "Arrival time is required";
    if (formData.guests === 0) newErrors.guests = "Please select number of guests";
    if (formData.guests > 0 && !formData.tableId) newErrors.tableId = "Please select a table";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsLoading(true);

    // Luxury delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const selectedTable = tables.find((t) => t.id === formData.tableId);

    const newOrder = {
      id: `RS-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: formData.name,
      customerEmail: formData.email,
      customerPhone: formData.phone,
      total: 0,
      status: "Received" as const,
      orderType: "reservation" as const,
      createdAt: new Date(),
      reservationDate: formData.date,
      reservationTime: formData.time,
      guests: formData.guests,
      tableId: formData.tableId,
      tableNumber: selectedTable?.number,
      occasion: formData.occasion,
      specialInstructions: formData.specialInstructions,
      items: [
        {
          id: "res-1",
          name: `Table for ${formData.guests}`,
          price: 0,
          quantity: 1,
          image: "/assets/images/banner/banner.png",
        },
      ],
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
                <span className="text-[10px] font-black uppercase tracking-[0.5em] text-primary">
                  Reservations
                </span>
              </div>

              <h2 className="font-serif text-6xl lg:text-8xl text-dark-text leading-[0.95] tracking-tight">
                Secure your <br />
                <span className="italic text-primary">Sanctuary</span>.
              </h2>

              <p className="text-body text-secondary-text max-w-sm leading-relaxed font-medium mt-4">
                Availability is curated and limited. We recommend securing your
                table at least forty-eight hours in advance for the full
                epicurean experience.
              </p>
            </div>

            <div className="hidden lg:flex flex-col gap-6 pt-12 border-t border-border-gray mt-12">
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-black uppercase tracking-widest text-secondary-text">
                  Private Dining
                </span>
                <span className="font-serif text-xl italic font-bold">
                  Inquire via Portal
                </span>
              </div>
              <div className="flex justify-between items-end">
                <span className="text-[10px] font-black uppercase tracking-widest text-secondary-text">
                  Cellar Selection
                </span>
                <span className="font-serif text-xl italic font-bold">
                  Sommelier Guided
                </span>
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
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-10 skew-x-[1deg]"
                  >
                    <div className="flex flex-col gap-8">
                      {/* Personal Info */}
                      <FormInput
                        label="Your Name"
                        placeholder="EX: JULIAN CASABLANCAS"
                        value={formData.name}
                        onChange={(e) => {
                          const val = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                          setFormData({ ...formData, name: val });
                          if (errors.name) setErrors({ ...errors, name: "" });
                        }}
                        error={errors.name}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <FormInput
                          label="Email Address"
                          type="text"
                          placeholder="JULIAN@ARTISAN.COM"
                          value={formData.email}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: "" });
                          }}
                          error={errors.email}
                        />
                        <FormInput
                          label="Phone Number"
                          type="text"
                          placeholder="+92 313 1234567"
                          value={formData.phone}
                          onChange={(e) => {
                            const val = e.target.value.replace(/[^0-9+]/g, "").slice(0, 13);
                            setFormData({ ...formData, phone: val });
                            if (errors.phone) setErrors({ ...errors, phone: "" });
                          }}
                          error={errors.phone}
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FormInput
                          label="The Date"
                          type="date"
                          icon={Calendar}
                          min={new Date().toISOString().split("T")[0]}
                          value={formData.date}
                          onChange={(e) => {
                            setFormData({ ...formData, date: e.target.value });
                            if (errors.date) setErrors({ ...errors, date: "" });
                          }}
                          error={errors.date}
                        />
                        <FormInput
                          label="Arrival Time"
                          type="time"
                          icon={Clock}
                          value={formData.time}
                          onChange={(e) => {
                            setFormData({ ...formData, time: e.target.value });
                            if (errors.time) setErrors({ ...errors, time: "" });
                          }}
                          error={errors.time}
                        />
                        <FormSelect
                          label="The Party"
                          icon={Users}
                          value={formData.guests}
                          onChange={(e) => {
                            setFormData({
                              ...formData,
                              guests: parseInt(e.target.value),
                              tableId: "",
                            });
                            if (errors.guests) setErrors({ ...errors, guests: "" });
                          }}
                          error={errors.guests}
                          options={[
                            { value: 0, label: "Select Guests" },
                            ...[1, 2, 3, 4, 5, 6, 8, 10].map((n) => ({
                              value: n,
                              label: `${n} Guests`,
                            })),
                          ]}
                        />
                      </div>

                      {/* Table Selection Grid */}
                      <TablePicker
                        tables={tables}
                        selectedTableId={formData.tableId}
                        guestCount={formData.guests}
                        onSelect={(id) => {
                          setFormData({ ...formData, tableId: id });
                          if (errors.tableId) setErrors({ ...errors, tableId: "" });
                        }}
                        error={errors.tableId}
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <FormInput
                          label="Special Occasion"
                          icon={Gift}
                          placeholder="E.G. ANNIVERSARY"
                          value={formData.occasion}
                          onChange={(e) =>
                            setFormData({ ...formData, occasion: e.target.value })
                          }
                        />
                        <FormInput
                          label="Special Instructions"
                          placeholder="ALLERGIES, SEATING PREF..."
                          value={formData.specialInstructions}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              specialInstructions: e.target.value,
                            })
                          }
                        />
                      </div>
                    </div>

                    {isOnline ? (
                      <PremiumButton
                        label="Book My Table"
                        isLoading={isLoading}
                        type="submit"
                        disabled={formData.guests === 0 || !formData.tableId}
                      />
                    ) : (
                      <div className="w-full py-5 bg-red-50 border border-red-200 flex items-center justify-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-600">
                          Restaurant Currently Closed
                        </span>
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
                      <h3 className="font-serif text-4xl font-bold italic text-dark-text tracking-tight uppercase">
                        Confirmed.
                      </h3>
                      <p className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary-text">
                        Your selection has been received
                      </p>
                    </div>
                    <p className="text-body text-secondary-text font-medium leading-relaxed max-w-xs">
                      An invitation has been dispatched to your global tracker.
                      We look forward to your presence.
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
              <span className="font-serif text-[18rem] italic font-bold leading-none tracking-tighter">
                Reserve
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
