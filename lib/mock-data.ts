export type OrderStatus = 'Received' | 'Preparing' | 'Chef Table' | 'Ready' | 'Delivered';

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail?: string;
  customerPhone?: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  orderType?: 'order' | 'reservation';
  createdAt: Date;
  // Reservation specific fields
  reservationDate?: string;
  reservationTime?: string;
  guests?: number;
  tableId?: string;
  tableNumber?: string;
  occasion?: string;
  specialInstructions?: string;
  milestones: {
    status: OrderStatus;
    timestamp: Date;
    completed: boolean;
  }[];
}

export interface Table {
  id: string;
  number: string;
  capacity: number;
  isAvailable: boolean;
  status: 'available' | 'occupied' | 'reserved';
}

export const CATEGORIES = [
  'Starters', 'Entrées', 'Hearth', 'Coastal', 'Garden', 'Pâtisserie'
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'AW-8821',
    customerName: 'Julian Casablancas',
    total: 124.50,
    status: 'Preparing',
    orderType: 'order',
    createdAt: new Date(Date.now() - 3600000),
    items: [
      { id: '1', name: 'Wagyu Forest', price: 68, quantity: 1, image: '/assets/images/menu/Image.png' },
      { id: '2', name: 'Truffle Consommé', price: 56.50, quantity: 1, image: '/assets/images/menu/Image-1.png' }
    ],
    milestones: [
      { status: 'Received', timestamp: new Date(Date.now() - 3600000), completed: true },
      { status: 'Preparing', timestamp: new Date(Date.now() - 1800000), completed: true },
      { status: 'Chef Table', timestamp: new Date(), completed: false },
      { status: 'Ready', timestamp: new Date(), completed: false },
      { status: 'Delivered', timestamp: new Date(), completed: false },
    ]
  },
  {
    id: 'AW-8822',
    customerName: 'Fiona Apple',
    total: 89.00,
    status: 'Received',
    orderType: 'order',
    createdAt: new Date(Date.now() - 600000),
    items: [
      { id: '3', name: 'Coastal Scallops', price: 89, quantity: 1, image: '/assets/images/deals/left.png' }
    ],
    milestones: [
      { status: 'Received', timestamp: new Date(Date.now() - 600000), completed: true },
      { status: 'Preparing', timestamp: new Date(), completed: false },
      { status: 'Chef Table', timestamp: new Date(), completed: false },
      { status: 'Ready', timestamp: new Date(), completed: false },
      { status: 'Delivered', timestamp: new Date(), completed: false },
    ]
  }
];

export const INITIAL_TABLES: Table[] = [
  { id: 'T1', number: '01', capacity: 2, isAvailable: true, status: 'available' },
  { id: 'T2', number: '02', capacity: 2, isAvailable: true, status: 'available' },
  { id: 'T3', number: '03', capacity: 4, isAvailable: true, status: 'available' },
  { id: 'T4', number: '04', capacity: 4, isAvailable: true, status: 'available' },
  { id: 'T5', number: '05', capacity: 6, isAvailable: true, status: 'available' },
  { id: 'T6', number: '06', capacity: 8, isAvailable: true, status: 'available' },
  { id: 'T7', number: '07', capacity: 2, isAvailable: false, status: 'occupied' },
  { id: 'T8', number: '08', capacity: 4, isAvailable: true, status: 'available' },
];

export const ANALYTICS_DATA = [
  { day: 'Mon', revenue: 2400, orders: 45, satisfaction: 4.8 },
  { day: 'Tue', revenue: 3200, orders: 52, satisfaction: 4.9 },
  { day: 'Wed', revenue: 2800, orders: 48, satisfaction: 4.7 },
  { day: 'Thu', revenue: 4500, orders: 68, satisfaction: 4.9 },
  { day: 'Fri', revenue: 5800, orders: 84, satisfaction: 5.0 },
  { day: 'Sat', revenue: 7200, orders: 110, satisfaction: 4.9 },
  { day: 'Sun', revenue: 6400, orders: 95, satisfaction: 4.8 },
];
