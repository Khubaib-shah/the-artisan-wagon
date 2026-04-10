"use client";

import React, { useState, useMemo } from "react";
import { useStore } from "@/lib/store";
import { OrderStatus, Order } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/metrics";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  ChevronRight, 
  Clock, 
  CheckCircle2, 
  ChefHat, 
  Truck,
  Inbox,
  ArrowUpDown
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

export default function OrdersPage() {
  const { orders, updateOrderStatus } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<OrderStatus | 'All'>('All');

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesSearch = 
        order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customerName.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = activeFilter === 'All' || order.status === activeFilter;
      
      return matchesSearch && matchesFilter;
    });
  }, [orders, searchQuery, activeFilter]);

  const stats = [
    { label: "All Selections", count: orders.length, key: 'All' },
    { label: "Incoming", count: orders.filter(o => o.status === 'Received').length, key: 'Received' },
    { label: "In Kitchen", count: orders.filter(o => o.status === 'Preparing' || o.status === 'Chef Table').length, key: 'Preparing' },
    { label: "Completed", count: orders.filter(o => o.status === 'Delivered').length, key: 'Delivered' },
  ];

  return (
    <div className="p-12 flex flex-col gap-10 max-w-7xl mx-auto">
      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex flex-col gap-2">
           <h1 className="font-serif text-4xl font-bold tracking-tight text-dark-text italic">The Cabinet</h1>
           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary-text">Advanced Order Repository & Management</p>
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
              <motion.div layoutId="order-tab" className="absolute bottom-0 inset-x-0 h-0.5 bg-primary" />
            )}
          </button>
        ))}
      </div>

      {/* ── Orders Grid/Table ── */}
      <div className="flex flex-col gap-6">
        <AnimatePresence mode="popLayout">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order, i) => (
              <motion.div
                key={order.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="bg-white border border-border-gray hover:border-primary/30 transition-all duration-500 shadow-sm overflow-hidden"
              >
                <div className="flex flex-col lg:flex-row lg:items-center">
                   {/* ID & Status */}
                   <div className="p-8 lg:w-48 border-b lg:border-b-0 lg:border-r border-border-gray flex flex-col gap-3">
                      <span className="text-[10px] font-black uppercase tracking-widest text-primary">{order.id}</span>
                      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${STATUS_COLORS[order.status]}`}>
                         {React.createElement(STATUS_ICONS[order.status], { className: "w-3 h-3" })}
                         <span className="text-[9px] font-black uppercase tracking-widest">{order.status}</span>
                      </div>
                   </div>

                   {/* Customer & Items */}
                   <div className="p-8 flex-1 flex flex-col gap-4">
                      <div className="flex flex-col gap-1">
                         <h3 className="font-serif text-xl font-bold italic text-dark-text tracking-tight">{order.customerName}</h3>
                         <div className="flex gap-2">
                           <span className="text-[9px] font-black text-secondary-text uppercase tracking-widest">
                             {order.items.length} {order.items.length === 1 ? 'Ingredient' : 'Ingredients'} Selected
                           </span>
                           <span className="text-[9px] font-black text-secondary-text uppercase tracking-widest border-l border-border-gray pl-2">
                             {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                           </span>
                         </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                         {order.items.map(item => (
                           <span key={item.id} className="text-[9px] font-medium bg-warm-bg px-2 py-1 italic text-secondary-text">
                              {item.name} <span className="text-dark-text font-bold">x{item.quantity}</span>
                           </span>
                         ))}
                      </div>
                   </div>

                   {/* Total & Action */}
                   <div className="p-8 lg:min-w-64 bg-warm-bg/30 flex items-center justify-between lg:block lg:text-right border-t lg:border-t-0 border-border-gray">
                      <div className="flex flex-col lg:items-end mb-4">
                         <span className="text-[9px] font-black uppercase tracking-[0.2em] text-secondary-text">Total Exposure</span>
                         <span className="font-serif text-2xl font-bold italic text-dark-text">{formatCurrency(order.total)}</span>
                      </div>
                      
                      <div className="flex gap-2 justify-end">
                         {order.status !== 'Delivered' && (
                           <select 
                            onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                            className="bg-white border border-border-gray px-4 py-2 text-[9px] font-black uppercase tracking-widest outline-none focus:border-primary transition-all cursor-pointer"
                            value={order.status}
                           >
                             <option value="Received">Pending</option>
                             <option value="Preparing">Preparing</option>
                             <option value="Chef Table">Chef Table</option>
                             <option value="Ready">Ready</option>
                             <option value="Delivered">Delivered</option>
                           </select>
                         )}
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
               <Search className="w-12 h-12" />
               <p className="text-[10px] font-black uppercase tracking-[0.4em]">No matching records found in files</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
