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
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: Date;
  milestones: {
    status: OrderStatus;
    timestamp: Date;
    completed: boolean;
  }[];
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

export const ANALYTICS_DATA = [
  { day: 'Mon', revenue: 2400, orders: 45, satisfaction: 4.8 },
  { day: 'Tue', revenue: 3200, orders: 52, satisfaction: 4.9 },
  { day: 'Wed', revenue: 2800, orders: 48, satisfaction: 4.7 },
  { day: 'Thu', revenue: 4500, orders: 68, satisfaction: 4.9 },
  { day: 'Fri', revenue: 5800, orders: 84, satisfaction: 5.0 },
  { day: 'Sat', revenue: 7200, orders: 110, satisfaction: 4.9 },
  { day: 'Sun', revenue: 6400, orders: 95, satisfaction: 4.8 },
];
