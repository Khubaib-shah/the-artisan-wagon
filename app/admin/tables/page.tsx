"use client";

import React, { useState } from "react";
import { useStore } from "@/lib/store";
import { Table } from "@/lib/mock-data";
import { 
  Plus, 
  Trash2, 
  Edit2, 
  Users, 
  CheckCircle2, 
  XCircle, 
  Clock,
  Grid
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function TablesManagementPage() {
  const { tables, addTable, removeTable, updateTable, updateTableStatus } = useStore();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newTable, setNewTable] = useState<Partial<Table>>({
    number: "",
    capacity: 2,
    status: 'available',
    isAvailable: true
  });

  const handleAddTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTable.number) return;
    
    const table: Table = {
      id: `T${Date.now()}`,
      number: newTable.number!,
      capacity: newTable.capacity || 2,
      status: 'available',
      isAvailable: true
    };
    
    addTable(table);
    setIsAddModalOpen(false);
    setNewTable({ number: "", capacity: 2, status: 'available', isAvailable: true });
  };

  return (
    <div className="p-12 flex flex-col gap-10 max-w-7xl mx-auto">
      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex flex-col gap-2">
           <h1 className="font-serif text-4xl font-bold tracking-tight text-dark-text italic">Floor Plan</h1>
           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary-text">Configure Seating & Table Availability</p>
        </div>

        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-dark-bg text-white px-8 py-4 text-[10px] font-black uppercase tracking-widest flex items-center gap-3 hover:bg-primary transition-all"
        >
          <Plus className="w-4 h-4" /> Add New Table
        </button>
      </div>

      {/* ── Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence>
          {tables.map((table) => (
            <motion.div
              key={table.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white border border-border-gray p-6 flex flex-col gap-6 shadow-xs hover:shadow-xl transition-all relative group"
            >
              <div className="flex justify-between items-start">
                <div className="flex flex-col">
                  <span className="text-[8px] font-black uppercase tracking-widest text-secondary-text mb-1">Position</span>
                  <span className="font-serif text-3xl font-bold italic text-dark-text">#{table.number}</span>
                </div>
                <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest flex items-center gap-1.5 ${
                  table.status === 'available' ? 'bg-green-50 text-green-600 border border-green-100' :
                  table.status === 'occupied' ? 'bg-red-50 text-red-600 border border-red-100' :
                  'bg-orange-50 text-orange-600 border border-orange-100'
                }`}>
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    table.status === 'available' ? 'bg-green-500' :
                    table.status === 'occupied' ? 'bg-red-500' : 'bg-orange-500'
                  }`} />
                  {table.status}
                </div>
              </div>

              <div className="flex items-center gap-4 text-dark-text">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="text-xs font-bold uppercase tracking-widest">{table.capacity} Seater</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-auto">
                <select
                  value={table.status}
                  onChange={(e) => updateTableStatus(table.id, e.target.value as any)}
                  className="bg-neutral-bg border border-border-gray px-3 py-2 text-[8px] font-black uppercase tracking-widest outline-none focus:border-primary transition-all cursor-pointer"
                >
                  <option value="available">Set Available</option>
                  <option value="occupied">Set Occupied</option>
                  <option value="reserved">Set Reserved</option>
                </select>
                <button 
                  onClick={() => removeTable(table.id)}
                  className="flex items-center justify-center gap-2 border border-border-gray hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all text-[8px] font-black uppercase tracking-widest"
                >
                  <Trash2 className="w-3 h-3" /> Remove
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-dark-bg/80 backdrop-blur-sm"
              onClick={() => setIsAddModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="relative w-full max-w-md bg-white p-10 shadow-2xl overflow-hidden"
            >
              <h2 className="font-serif text-3xl font-bold italic text-dark-text mb-8">Add Seating</h2>
              <form onSubmit={handleAddTable} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Table Number / Label</label>
                  <input
                    autoFocus
                    type="text"
                    placeholder="e.g. 09, VIP-1"
                    value={newTable.number}
                    onChange={(e) => setNewTable({ ...newTable, number: e.target.value })}
                    className="w-full p-4 border border-border-gray focus:border-primary outline-none transition-colors font-medium"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Guest Capacity</label>
                  <select
                    value={newTable.capacity}
                    onChange={(e) => setNewTable({ ...newTable, capacity: parseInt(e.target.value) })}
                    className="w-full p-4 border border-border-gray focus:border-primary outline-none transition-colors font-medium appearance-none bg-white"
                  >
                    {[1, 2, 4, 6, 8, 10, 12].map(n => (
                      <option key={n} value={n}>{n} Guests</option>
                    ))}
                  </select>
                </div>
                <div className="flex gap-4 mt-4">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 px-8 py-5 text-[10px] font-black uppercase tracking-widest text-secondary-text hover:text-dark-text transition-colors border border-border-gray"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-dark-bg text-white px-8 py-5 text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-all shadow-lg"
                  >
                    Confirm Table
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
