"use client";

import React from "react";
import { useStore } from "@/lib/store";
import { ANALYTICS_DATA } from "@/lib/mock-data";
import { calculateOverviewMetrics, formatCurrency } from "@/lib/metrics";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";
import { motion } from "framer-motion";
import { TrendingUp, Users, ShoppingBag, Star, Clock } from "lucide-react";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-dark-bg border border-white/10 p-4 shadow-2xl">
        <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">{label}</p>
        <p className="text-white text-lg font-serif italic">${payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function AdminDashboard() {
  const { orders } = useStore();
  const metrics = calculateOverviewMetrics(orders);

  const stats = [
    { name: "Total Revenue",  value: formatCurrency(metrics.totalRevenue), icon: TrendingUp, delta: "+12.5%",   color: "text-green-500" },
    { name: "Active Orders",  value: metrics.activeOrders,                 icon: ShoppingBag, delta: "Live now", color: "text-primary" },
    { name: "Guest Rating",   value: `${metrics.gsi}/5.0`,                 icon: Star,        delta: "Top 5%",  color: "text-yellow-500" },
    { name: "Top Dish",       value: metrics.velocity,                     icon: Clock,       delta: metrics.topDish, color: "text-blue-500" },
  ];

  return (
    <div className="p-12 flex flex-col gap-12 max-w-[1600px] mx-auto">
      {/* ── Stats Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
            className="bg-white border border-border-gray p-8 shadow-sm group hover:border-primary transition-all duration-500"
          >
            <div className="flex justify-between items-start mb-6">
               <div className="p-3 bg-warm-bg rounded-sm group-hover:bg-primary/5 transition-colors">
                  <stat.icon className="w-5 h-5 text-dark-text group-hover:text-primary transition-colors" />
               </div>
               <span className={`text-[10px] font-black uppercase tracking-widest ${stat.color}`}>{stat.delta}</span>
            </div>
            <div className="flex flex-col gap-1">
               <h3 className="text-secondary-text text-[10px] font-black uppercase tracking-[0.3em]">{stat.name}</h3>
               <p className="font-serif text-3xl text-dark-text font-bold tracking-tight">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* ── Revenue Area Chart ── */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="lg:col-span-2 bg-white border border-border-gray p-10 shadow-sm"
        >
          <div className="flex items-center justify-between mb-12">
             <div className="flex flex-col gap-1">
                <h3 className="text-dark-text font-serif text-2xl italic font-bold tracking-tight">Revenue Trends</h3>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary-text">Weekly Performance Analytics</p>
             </div>
             <div className="flex gap-4">
                <button className="text-[9px] font-black uppercase tracking-widest px-4 py-2 border border-border-gray hover:border-primary transition-colors">7 Days</button>
                <button className="text-[9px] font-black uppercase tracking-widest px-4 py-2 bg-dark-bg text-white">30 Days</button>
             </div>
          </div>

          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={ANALYTICS_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C2410C" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#C2410C" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fontWeight: 900, letterSpacing: '0.2em', textAnchor: 'middle' }}
                  dy={20}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 500, fontStyle: 'italic' }} 
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#C2410C" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRev)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* ── Best Sellers ── */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="bg-dark-bg p-10 text-white flex flex-col shadow-2xl skew-x-[-1deg]"
        >
          <div className="skew-x-[1deg] flex flex-col h-full">
            <h3 className="font-serif text-2xl italic font-bold tracking-tight mb-2">Top Sellers</h3>
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-12">Most Ordered This Week</p>
            
            <div className="flex-1 flex flex-col gap-8">
               {[
                 { name: "Wagyu Forest", count: 42, percent: 85 },
                 { name: "Coastal Scallops", count: 28, percent: 65 },
                 { name: "Garden Essence", count: 19, percent: 45 },
                 { name: "Pâtisserie", count: 12, percent: 25 },
               ].map((dish, i) => (
                 <div key={dish.name} className="flex flex-col gap-3">
                    <div className="flex justify-between items-end">
                       <span className="text-[11px] font-black uppercase tracking-widest text-white/80">{dish.name}</span>
                       <span className="text-[10px] font-serif italic text-primary">{dish.count} orders</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/5 overflow-hidden">
                       <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${dish.percent}%` }}
                        transition={{ duration: 1.5, delay: i * 0.1 }}
                        className="h-full bg-gradient-to-r from-primary to-orange-400" 
                       />
                    </div>
                 </div>
               ))}
            </div>

            <div className="mt-auto pt-10 border-t border-white/5">
                <button className="w-full py-4 border border-white/10 text-[9px] font-black uppercase tracking-[0.4em] hover:bg-white hover:text-dark-bg transition-all duration-500">
                   Generate Full Report
                </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
