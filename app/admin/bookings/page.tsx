"use client";

import React, { useState, useMemo } from "react";
import { useStore } from "@/lib/store";
import { OrderStatus, Order } from "@/lib/mock-data";
import { 
  Search, 
  Calendar, 
  Users, 
  Clock, 
  CheckCircle2, 
  MoreHorizontal,
  ChevronRight,
  Inbox,
  ChefHat,
  Truck
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const STATUS_ICONS: Record<OrderStatus, any> = {
  'Received': Inbox,
  'Preparing': ChefHat,
  'Chef Table': ChefHat,
  'Ready': Truck,
  'Delivered': CheckCircle2
};

const STATUS_COLORS: Record<OrderStatus, string> = {
  'Received': 'text-blue-500 bg-blue-50',
  'Preparing': 'text-orange-500 bg-orange-50',
  'Chef Table': 'text-primary bg-primary/5',
  'Ready': 'text-yellow-600 bg-yellow-50',
  'Delivered': 'text-green-500 bg-green-50'
};

export default function BookingsPage() {
  const { orders, updateOrderStatus } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<OrderStatus | 'All'>('All');

  // Filter only reservations
  const reservations = useMemo(() => {
    return orders.filter(o => o.orderType === 'reservation');
  }, [orders]);

  const filteredReservations = useMemo(() => {
    return reservations.filter(order => {
      const matchesSearch = 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = activeFilter === 'All' || order.status === activeFilter;
      
      return matchesSearch && matchesFilter;
    });
  }, [reservations, searchQuery, activeFilter]);

  const stats = [
    { label: "All Bookings", count: reservations.length, key: 'All' },
    { label: "Pending", count: reservations.filter(o => o.status === 'Received').length, key: 'Received' },
    { label: "Seated", count: reservations.filter(o => o.status === 'Preparing' || o.status === 'Chef Table').length, key: 'Preparing' },
    { label: "Completed", count: reservations.filter(o => o.status === 'Delivered').length, key: 'Delivered' },
  ];

  return (
    <div className="p-12 flex flex-col gap-10 max-w-7xl mx-auto">
      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex flex-col gap-2">
           <h1 className="font-serif text-4xl font-bold tracking-tight text-dark-text italic">The Guestbook</h1>
           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary-text">Table Reservations & Private Dining Management</p>
        </div>

        {/* Smart Search */}
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary-text group-focus-within:text-primary transition-colors" />
          <input 
            type="text"
            placeholder="Search by ID or Guest Name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-border-gray py-5 pl-14 pr-6 text-[11px] font-black uppercase tracking-widest outline-none focus:border-primary transition-all shadow-sm"
          />
        </div>
      </div>

      {/* ── Filter Tabs ── */}
      <div className="flex items-center gap-8 border-b border-border-gray">
        {stats.map((stat) => (
          <button
            key={stat.key}
            onClick={() => setActiveFilter(stat.key as any)}
            className={`pb-6 text-[10px] font-black uppercase tracking-[0.3em] relative transition-all duration-500 ${
              activeFilter === stat.key ? "text-primary" : "text-secondary-text hover:text-dark-text"
            }`}
          >
            {stat.label}
            <span className="ml-3 px-2 py-0.5 bg-warm-bg rounded-sm text-[8px] italic">{stat.count}</span>
            {activeFilter === stat.key && (
              <motion.div layoutId="booking-tab" className="absolute bottom-0 inset-x-0 h-0.5 bg-primary" />
            )}
          </button>
        ))}
      </div>

      {/* ── Bookings Grid ── */}
      <div className="flex flex-col gap-6">
        <AnimatePresence mode="popLayout">
          {filteredReservations.length > 0 ? (
            filteredReservations.map((booking, i) => (
              <motion.div
                key={booking.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="bg-white border border-border-gray hover:border-primary/30 transition-all duration-500 shadow-sm overflow-hidden"
              >
                <div className="flex flex-col lg:flex-row lg:items-center">
                   {/* ID & Status */}
                   <div className="p-8 lg:w-48 border-b lg:border-b-0 lg:border-r border-border-gray flex flex-col gap-3 shrink-0">
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary">{booking.id}</span>
                      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${STATUS_COLORS[booking.status]}`}>
                         {React.createElement(STATUS_ICONS[booking.status], { className: "w-3 h-3" })}
                         <span className="text-[9px] font-black uppercase tracking-widest">
                           {booking.status === 'Delivered' ? 'Completed' : booking.status === 'Received' ? 'Pending' : 'Seated'}
                         </span>
                      </div>
                   </div>

                   {/* Guest Details */}
                   <div className="p-8 flex-1 flex flex-col gap-4">
                      <div className="flex flex-col gap-1">
                         <div className="flex items-center gap-3 mb-1">
                           <h3 className="font-serif text-xl font-bold italic text-dark-text tracking-tight">{booking.customerName}</h3>
                           {booking.occasion && (
                             <span className="px-2 py-0.5 bg-primary/10 text-primary text-[8px] font-black uppercase tracking-widest rounded-sm border border-primary/20">
                               {booking.occasion}
                             </span>
                           )}
                         </div>
                         <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                               <Calendar className="w-3 h-3 text-primary" />
                               <span className="text-[9px] font-black text-secondary-text uppercase tracking-widest">
                                 {booking.reservationDate ? new Date(booking.reservationDate).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                               </span>
                            </div>
                            <div className="flex items-center gap-2 border-l border-border-gray pl-4">
                               <Clock className="w-3 h-3 text-primary" />
                               <span className="text-[9px] font-black text-secondary-text uppercase tracking-widest">
                                 {booking.reservationTime || 'N/A'}
                               </span>
                            </div>
                            {booking.customerEmail && (
                              <div className="flex items-center gap-2 border-l border-border-gray pl-4">
                                <span className="text-[9px] font-medium text-secondary-text lowercase">
                                  {booking.customerEmail}
                                </span>
                              </div>
                            )}
                         </div>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-3">
                         <div className="flex items-center gap-2 bg-warm-bg px-3 py-1.5 border border-border-gray">
                            <Users className="w-3.5 h-3.5 text-dark-text" />
                            <span className="text-[10px] font-black text-dark-text uppercase tracking-widest">
                               {booking.guests || 0} Guests
                            </span>
                         </div>
                         <div className="flex items-center gap-2 bg-dark-bg px-3 py-1.5">
                            <span className="text-[8px] font-black text-white/40 uppercase tracking-widest">Table</span>
                            <span className="text-[10px] font-black text-primary uppercase tracking-widest">
                               {booking.tableNumber || "TBD"}
                            </span>
                         </div>
                         {booking.specialInstructions && (
                           <div className="flex-1 min-w-[200px] bg-neutral-bg/50 p-3 border border-dashed border-border-gray">
                              <p className="text-[9px] text-secondary-text leading-relaxed">
                                <span className="font-black uppercase tracking-widest mr-2 text-dark-text">Notes:</span>
                                {booking.specialInstructions}
                              </p>
                           </div>
                         )}
                      </div>
                   </div>

                   {/* Actions */}
                   <div className="p-8 lg:min-w-64 bg-warm-bg/30 flex items-center justify-between lg:block lg:text-right border-t lg:border-t-0 border-border-gray shrink-0">
                      <div className="flex flex-col lg:items-end mb-4">
                         <span className="text-[9px] font-black uppercase tracking-[0.2em] text-secondary-text">Verification</span>
                         <span className="text-[10px] font-black text-dark-text uppercase tracking-widest">Confirmed Presence</span>
                      </div>
                      
                      <div className="flex gap-2 justify-end">
                         <select 
                          onChange={(e) => updateOrderStatus(booking.id, e.target.value as OrderStatus)}
                          className="bg-white border border-border-gray px-4 py-2 text-[9px] font-black uppercase tracking-widest outline-none focus:border-primary transition-all cursor-pointer"
                          value={booking.status}
                         >
                           <option value="Received">Pending</option>
                           <option value="Preparing">Seated</option>
                           <option value="Delivered">Completed</option>
                         </select>
                         <button className="p-2 border border-border-gray hover:bg-white transition-colors">
                            <MoreHorizontal className="w-4 h-4 text-secondary-text" />
                         </button>
                      </div>
                   </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="py-32 flex flex-col items-center justify-center gap-6 opacity-40">
               <Calendar className="w-12 h-12 text-primary" />
               <p className="text-[10px] font-black uppercase tracking-[0.4em]">No bookings recorded in the ledger</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
