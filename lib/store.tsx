"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, OrderStatus, INITIAL_ORDERS, OrderItem, Table, INITIAL_TABLES } from './mock-data';

interface StoreContextType {
  orders: Order[];
  isAuthenticated: boolean;
  isOnline: boolean;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  toggleOnline: () => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  addOrder: (order: Order) => void;
  activeOrder: Order | null;
  setActiveOrder: (order: Order | null) => void;
  cartItems: OrderItem[];
  addToCart: (item: any, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  checkoutMode: 'standard' | 'quick';
  setCheckoutMode: (mode: 'standard' | 'quick') => void;
  flyingItem: { image: string, x: number, y: number } | null;
  triggerFlyToCart: (image: string, x: number, y: number) => void;
  // Tables
  tables: Table[];
  updateTableStatus: (tableId: string, status: Table['status']) => void;
  addTable: (table: Table) => void;
  removeTable: (tableId: string) => void;
  updateTable: (table: Table) => void;
}

const ArtisanStoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [cartItems, setCartItems] = useState<OrderItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutMode, setCheckoutMode] = useState<'standard' | 'quick'>('standard');
  const [flyingItem, setFlyingItem] = useState<{ image: string, x: number, y: number } | null>(null);
  const [tables, setTables] = useState<Table[]>([]);

  useEffect(() => {
    const savedOrders = localStorage.getItem('aw_orders');
    const savedAuth = localStorage.getItem('aw_auth');
    const savedOnline = localStorage.getItem('aw_online');
    const savedCart = localStorage.getItem('aw_cart');
    const savedTables = localStorage.getItem('aw_tables');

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

    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch {
        setCartItems([]);
      }
    }

    if (savedTables) {
      try {
        setTables(JSON.parse(savedTables));
      } catch {
        setTables(INITIAL_TABLES);
      }
    } else {
      setTables(INITIAL_TABLES);
    }

    if (savedAuth === 'true') setIsAuthenticated(true);
    if (savedOnline === 'false') setIsOnline(false);
  }, []);

  useEffect(() => {
    localStorage.setItem('aw_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('aw_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('aw_tables', JSON.stringify(tables));
  }, [tables]);

  const login = (email: string, pass: string) => {

    if ((email == "admin@artisan.com" || email == "admin") && pass === 'admin123') {
      setIsAuthenticated(true);
      localStorage.setItem('aw_auth', 'true');
      return true;
    }
    else {
      return false;
    }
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
    setCartItems([]);
  };

  const addToCart = (item: any, quantity: number) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.name === item.name);
      if (existing) {
        return prev.map(i => i.name === item.name ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, {
        id: Math.random().toString(36).substr(2, 9),
        name: item.name,
        price: parseFloat(item.price),
        quantity,
        image: item.image,
        category: item.category || 'Entrées'
      } as any];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prev => prev.filter(i => i.id !== itemId));
  };

  const updateCartQuantity = (itemId: string, delta: number) => {
    setCartItems(prev => prev.map(i => {
      if (i.id === itemId) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const clearCart = () => setCartItems([]);

  const triggerFlyToCart = (image: string | undefined, x: number, y: number) => {
    if (!image) return;
    setFlyingItem({ image, x, y });
    setTimeout(() => setFlyingItem(null), 1500);
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Table Management
  const updateTableStatus = (tableId: string, status: Table['status']) => {
    setTables(prev => prev.map(t => t.id === tableId ? { ...t, status, isAvailable: status === 'available' } : t));
  };

  const addTable = (table: Table) => {
    setTables(prev => [...prev, table]);
  };

  const removeTable = (tableId: string) => {
    setTables(prev => prev.filter(t => t.id !== tableId));
  };

  const updateTable = (table: Table) => {
    setTables(prev => prev.map(t => t.id === table.id ? table : t));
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
    cartItems,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartTotal,
    cartCount,
    isCartOpen,
    setIsCartOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    checkoutMode,
    setCheckoutMode,
    flyingItem,
    triggerFlyToCart,
    tables,
    updateTableStatus,
    addTable,
    removeTable,
    updateTable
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
