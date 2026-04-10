"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, OrderStatus, INITIAL_ORDERS } from './mock-data';

interface StoreContextType {
  orders: Order[];
  isAuthenticated: boolean;
  isOnline: boolean;
  login: (pass: string) => boolean;
  logout: () => void;
  toggleOnline: () => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addOrder: (order: Order) => void;
  activeOrder: Order | null;
  setActiveOrder: (order: Order | null) => void;
}

const ArtisanStoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  useEffect(() => {
    const savedOrders = localStorage.getItem('aw_orders');
    const savedAuth = localStorage.getItem('aw_auth');
    const savedOnline = localStorage.getItem('aw_online');

    if (savedOrders) {
      try {
        const parsed = JSON.parse(savedOrders).map((o: any) => ({
          ...o,
          createdAt: new Date(o.createdAt),
          milestones: o.milestones.map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }))
        }));
        setOrders(parsed);
      } catch {
        setOrders(INITIAL_ORDERS);
      }
    } else {
      setOrders(INITIAL_ORDERS);
    }

    if (savedAuth === 'true') setIsAuthenticated(true);
    if (savedOnline === 'false') setIsOnline(false);
  }, []);

  useEffect(() => {
    if (orders.length > 0) {
      localStorage.setItem('aw_orders', JSON.stringify(orders));
    }
  }, [orders]);

  const login = (pass: string) => {
    if (pass === 'admin123') {
      setIsAuthenticated(true);
      localStorage.setItem('aw_auth', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('aw_auth');
  };

  const toggleOnline = () => {
    setIsOnline(prev => {
      const next = !prev;
      localStorage.setItem('aw_online', String(next));
      return next;
    });
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const milestones = [...order.milestones];
        const statusIdx = milestones.findIndex(m => m.status === status);
        const updatedMilestones = milestones.map((m, i) => ({
          ...m,
          completed: i <= statusIdx,
          timestamp: i <= statusIdx ? (m.completed ? m.timestamp : new Date()) : m.timestamp
        }));
        return { ...order, status, milestones: updatedMilestones };
      }
      return order;
    }));
  };

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
    setActiveOrder(order);
  };

  const value = {
    orders,
    isAuthenticated,
    isOnline,
    login,
    logout,
    toggleOnline,
    updateOrderStatus,
    addOrder,
    activeOrder,
    setActiveOrder,
  };

  return (
    <ArtisanStoreContext.Provider value={value}>
      {children}
    </ArtisanStoreContext.Provider>
  );
}

export const useStore = () => {
  const context = useContext(ArtisanStoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
