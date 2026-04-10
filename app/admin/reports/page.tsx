"use client";

import React from "react";
import { useStore } from "@/lib/store";
import { ANALYTICS_DATA, CATEGORIES } from "@/lib/mock-data";
import { calculateOverviewMetrics, formatCurrency } from "@/lib/metrics";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from "recharts";
import { motion } from "framer-motion";
import { FileText, Download, Filter, Calendar, Award, Target, TrendingUp } from "lucide-react";

export default function ReportsPage() {
  const { orders } = useStore();
  const metrics = calculateOverviewMetrics(orders);

  // Mock Category Data
  const categoryData = CATEGORIES.map((cat, i) => ({
    name: cat,
    value: 15 + Math.floor(Math.random() * 25),
    revenue: 1200 + Math.floor(Math.random() * 3000)
  }));

  const COLORS = ['#C2410C', '#121212', '#737373', '#A3A3A3', '#D4D4D4', '#E5E5E5'];

  return (
    <div className="p-12 flex flex-col gap-12 max-w-7xl mx-auto">
      {/* ── Editorial Header ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="flex flex-col gap-4">
           <div className="inline-flex items-center gap-3 px-4 py-2 bg-white border border-border-gray w-fit">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              <span className="text-[9px] font-black uppercase tracking-widest text-dark-text">FY2025 • Q2 PERFORMANCE</span>
           </div>
           <h1 className="font-serif text-5xl font-bold tracking-tight text-dark-text italic">Reports</h1>
           <p className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary-text">Sales &amp; Performance Summary</p>
        </div>

        <div className="flex gap-4">
           <button className="flex items-center gap-4 bg-dark-bg text-white px-8 py-4 text-[9px] font-black uppercase tracking-widest hover:bg-primary transition-all duration-500 shadow-xl shadow-dark-bg/10">
              <Download className="w-3.5 h-3.5" />
              Export Selection
           </button>
        </div>
      </div>

      {/* ── Key Performance Indicators ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white border-l-4 border-primary p-8 shadow-sm">
           <div className="flex items-center gap-3 mb-4 opacity-40">
              <Target className="w-4 h-4" />
              <span className="text-[9px] font-black uppercase tracking-widest">Satisfaction Index</span>
           </div>
           <p className="font-serif text-4xl font-bold italic text-dark-text">{metrics.gsi}<span className="text-secondary-text text-xl">/5.0</span></p>
           <p className="text-[9px] font-black uppercase tracking-[0.2em] text-primary mt-2">All-time High</p>
        </div>
        <div className="bg-white border-l-4 border-dark-bg p-8 shadow-sm">
           <div className="flex items-center gap-3 mb-4 opacity-40">
              <Award className="w-4 h-4" />
              <span className="text-[9px] font-black uppercase tracking-widest">Plating Velocity</span>
           </div>
           <p className="font-serif text-4xl font-bold italic text-dark-text">{metrics.velocity}<span className="text-secondary-text text-xl"> served</span></p>
           <p className="text-[9px] font-black uppercase tracking-[0.2em] text-secondary-text mt-2">Top: {metrics.topDish}</p>
        </div>
        <div className="bg-white border-l-4 border-border-gray p-8 shadow-sm">
           <div className="flex items-center gap-3 mb-4 opacity-40">
              <TrendingUp className="w-4 h-4" />
              <span className="text-[9px] font-black uppercase tracking-widest">Revenue Growth</span>
           </div>
           <p className="font-serif text-4xl font-bold italic text-dark-text">+14.2<span className="text-secondary-text text-xl">%</span></p>
           <p className="text-[9px] font-black uppercase tracking-[0.2em] text-green-600 mt-2">Sustainable Trajectory</p>
        </div>
      </div>

      {/* ── Large Visual Reports ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white border border-border-gray p-10 flex flex-col gap-10">
           <div className="flex justify-between items-start">
              <div className="flex flex-col gap-1">
                 <h3 className="font-serif text-2xl font-bold italic text-dark-text tracking-tight">Revenue by Category</h3>
                 <p className="text-[9px] font-black uppercase tracking-[0.3em] text-secondary-text">How much each section earns</p>
              </div>
           </div>
           
           <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={categoryData} margin={{ top: 20, right: 30, left: 10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 9, fontWeight: 900, letterSpacing: '0.1em' }}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontStyle: 'italic' }}
                  />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-dark-bg text-white p-4 border border-white/10 shadow-2xl">
                             <p className="text-[9px] font-black uppercase mb-1">{payload[0].payload.name}</p>
                             <p className="text-primary font-serif italic text-lg">{formatCurrency(payload[0].value as number)}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="revenue" radius={[2, 2, 0, 0]} barSize={40}>
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="bg-white border border-border-gray p-10 flex flex-col gap-10">
           <div className="flex flex-col gap-1">
              <h3 className="font-serif text-2xl font-bold italic text-dark-text tracking-tight">Orders by Category</h3>
              <p className="text-[9px] font-black uppercase tracking-[0.3em] text-secondary-text">How many orders per section</p>
           </div>
           
           <div className="h-[400px] flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                 <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={100}
                      outerRadius={140}
                      paddingAngle={5}
                      dataKey="value"
                      animationBegin={200}
                      animationDuration={2000}
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                 </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                 <span className="text-[10px] font-black uppercase tracking-widest text-secondary-text">Total Volume</span>
                 <span className="font-serif text-4xl font-bold italic text-dark-text">1,204</span>
              </div>
           </div>

           <div className="grid grid-cols-2 gap-4">
              {categoryData.map((cat, i) => (
                <div key={cat.name} className="flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                   <span className="text-[9px] font-black uppercase tracking-widest text-secondary-text">{cat.name}</span>
                </div>
              ))}
           </div>
        </div>
      </div>

      {/* ── Final Analysis ── */}
      <div className="bg-[#121212] p-12 text-white relative overflow-hidden flex flex-col gap-8">
         <div className="relative z-10 flex flex-col gap-2 max-w-2xl">
            <h3 className="font-serif text-3xl font-bold italic tracking-tight">This Week in Numbers</h3>
            <p className="text-light-text text-sm leading-relaxed font-medium italic">
              Garden dishes are selling well and helping our profit margins. Our overall customer rating is at a record high of 4.9. For next season, we recommend focusing more on our wood-fired hearth dishes — they're popular and cost-effective.
            </p>
         </div>
         <div className="absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-primary/10 to-transparent pointer-events-none" />
         <div className="absolute -bottom-10 -right-10 opacity-5 pointer-events-none">
            <FileText className="w-64 h-64" />
         </div>
      </div>
    </div>
  );
}
