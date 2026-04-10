import { Order, ANALYTICS_DATA } from './mock-data';

export const calculateOverviewMetrics = (orders: Order[]) => {
  const totalRevenue = orders.reduce((acc, order) => acc + order.total, 0);
  const activeOrders = orders.filter(o => o.status !== 'Delivered').length;
  
  // Simulated Guest Satisfaction Index (GSI)
  const averageSatisfaction = ANALYTICS_DATA.reduce((acc, curr) => acc + curr.satisfaction, 0) / ANALYTICS_DATA.length;
  
  // Calculate Dish Velocity
  const dishCounts: Record<string, number> = {};
  orders.forEach(order => {
    order.items.forEach(item => {
      dishCounts[item.name] = (dishCounts[item.name] || 0) + item.quantity;
    });
  });

  const topDish = Object.entries(dishCounts).sort((a, b) => b[1] - a[1])[0] || ['N/A', 0];

  return {
    totalRevenue,
    activeOrders,
    gsi: averageSatisfaction.toFixed(1),
    topDish: topDish[0],
    velocity: topDish[1]
  };
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};
