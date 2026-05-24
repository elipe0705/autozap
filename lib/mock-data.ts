// Mock data for the WhatsApp Restaurant Automation Platform

export interface Order {
  id: string;
  customerName: string;
  customerPhone: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'delivered' | 'cancelled';
  createdAt: string;
  deliveryAddress?: string;
  notes?: string;
}

export interface Conversation {
  id: string;
  customerName: string;
  customerPhone: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  status: 'active' | 'resolved' | 'pending';
  messages: { sender: 'customer' | 'bot' | 'agent'; message: string; time: string }[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  available: boolean;
  popular: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'staff';
  status: 'active' | 'inactive';
  lastActive: string;
  avatar?: string;
}

export interface Coupon {
  id: string;
  code: string;
  discount: number;
  discountType: 'percentage' | 'fixed';
  minOrder: number;
  maxUses: number;
  usedCount: number;
  expiresAt: string;
  status: 'active' | 'expired' | 'disabled';
}

export interface PainelMetric {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down';
}

// Pedidos mock data
export const Pedidos: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'John Smith',
    customerPhone: '+1 555-0101',
    items: [
      { name: 'Margherita Pizza', quantity: 1, price: 14.99 },
      { name: 'Caesar Salad', quantity: 2, price: 8.99 },
    ],
    total: 32.97,
    status: 'preparing',
    createdAt: '2026-05-23T10:30:00Z',
    deliveryAddress: '123 Main St, Apt 4B',
  },
  {
    id: 'ORD-002',
    customerName: 'Sarah Johnson',
    customerPhone: '+1 555-0102',
    items: [
      { name: 'Chicken Alfredo', quantity: 1, price: 16.99 },
      { name: 'Garlic Bread', quantity: 1, price: 4.99 },
    ],
    total: 21.98,
    status: 'pending',
    createdAt: '2026-05-23T10:45:00Z',
    deliveryAddress: '456 Oak Ave',
    notes: 'Extra cheese please',
  },
  {
    id: 'ORD-003',
    customerName: 'Mike Wilson',
    customerPhone: '+1 555-0103',
    items: [
      { name: 'BBQ Burger', quantity: 2, price: 12.99 },
      { name: 'Fries', quantity: 2, price: 3.99 },
      { name: 'Coca Cola', quantity: 2, price: 2.49 },
    ],
    total: 38.94,
    status: 'ready',
    createdAt: '2026-05-23T09:15:00Z',
    deliveryAddress: '789 Pine Rd',
  },
  {
    id: 'ORD-004',
    customerName: 'Emily Davis',
    customerPhone: '+1 555-0104',
    items: [
      { name: 'Sushi Platter', quantity: 1, price: 24.99 },
      { name: 'Miso Soup', quantity: 1, price: 3.99 },
    ],
    total: 28.98,
    status: 'delivered',
    createdAt: '2026-05-23T08:00:00Z',
    deliveryAddress: '321 Elm St',
  },
  {
    id: 'ORD-005',
    customerName: 'James Brown',
    customerPhone: '+1 555-0105',
    items: [
      { name: 'Tacos (3)', quantity: 2, price: 9.99 },
      { name: 'Nachos', quantity: 1, price: 7.99 },
    ],
    total: 27.97,
    status: 'cancelled',
    createdAt: '2026-05-22T18:30:00Z',
    notes: 'Customer cancelled',
  },
  {
    id: 'ORD-006',
    customerName: 'Lisa Anderson',
    customerPhone: '+1 555-0106',
    items: [
      { name: 'Pad Thai', quantity: 1, price: 13.99 },
      { name: 'Spring Rolls', quantity: 1, price: 5.99 },
    ],
    total: 19.98,
    status: 'preparing',
    createdAt: '2026-05-23T11:00:00Z',
    deliveryAddress: '555 Maple Dr',
  },
  {
    id: 'ORD-007',
    customerName: 'Robert Taylor',
    customerPhone: '+1 555-0107',
    items: [
      { name: 'Steak & Fries', quantity: 1, price: 22.99 },
      { name: 'Wine Glass', quantity: 1, price: 8.99 },
    ],
    total: 31.98,
    status: 'pending',
    createdAt: '2026-05-23T11:15:00Z',
  },
  {
    id: 'ORD-008',
    customerName: 'Jennifer White',
    customerPhone: '+1 555-0108',
    items: [
      { name: 'Garden Salad', quantity: 1, price: 7.99 },
      { name: 'Soup of Day', quantity: 1, price: 5.99 },
    ],
    total: 13.98,
    status: 'delivered',
    createdAt: '2026-05-23T07:30:00Z',
  },
];

// Conversas mock data
export const Conversas: Conversation[] = [
  {
    id: 'CONV-001',
    customerName: 'John Smith',
    customerPhone: '+1 555-0101',
    lastMessage: 'Thanks for the quick delivery!',
    lastMessageTime: '2026-05-23T10:30:00Z',
    unreadCount: 0,
    status: 'resolved',
    messages: [
      { sender: 'customer', message: 'Hi, I want to place an order', time: '2026-05-23T10:00:00Z' },
      { sender: 'bot', message: 'Hello! Welcome to our restaurant. What would you like to order today?', time: '2026-05-23T10:01:00Z' },
      { sender: 'customer', message: 'I want 2 Margherita pizzas', time: '2026-05-23T10:05:00Z' },
      { sender: 'bot', message: 'Great choice! 2 Margherita pizzas added to your cart. Anything else?', time: '2026-05-23T10:06:00Z' },
      { sender: 'customer', message: 'That\'s all, thanks', time: '2026-05-23T10:10:00Z' },
      { sender: 'bot', message: 'Perfect! Your order total is $29.98. Confirm order?', time: '2026-05-23T10:11:00Z' },
      { sender: 'customer', message: 'Yes, please', time: '2026-05-23T10:12:00Z' },
      { sender: 'bot', message: 'Order confirmed! Estimated delivery: 30-45 minutes', time: '2026-05-23T10:13:00Z' },
      { sender: 'customer', message: 'Thanks for the quick delivery!', time: '2026-05-23T10:30:00Z' },
    ],
  },
  {
    id: 'CONV-002',
    customerName: 'Sarah Johnson',
    customerPhone: '+1 555-0102',
    lastMessage: 'Is your restaurant open today?',
    lastMessageTime: '2026-05-23T11:00:00Z',
    unreadCount: 1,
    status: 'active',
    messages: [
      { sender: 'customer', message: 'Hi there!', time: '2026-05-23T10:55:00Z' },
      { sender: 'bot', message: 'Hello! How can I help you today?', time: '2026-05-23T10:56:00Z' },
      { sender: 'customer', message: 'Is your restaurant open today?', time: '2026-05-23T11:00:00Z' },
    ],
  },
  {
    id: 'CONV-003',
    customerName: 'Mike Wilson',
    customerPhone: '+1 555-0103',
    lastMessage: 'Can I modify my order?',
    lastMessageTime: '2026-05-23T09:45:00Z',
    unreadCount: 2,
    status: 'pending',
    messages: [
      { sender: 'customer', message: 'I placed an order 30 mins ago', time: '2026-05-23T09:40:00Z' },
      { sender: 'bot', message: 'Let me check. Order ORD-003 is currently being prepared.', time: '2026-05-23T09:42:00Z' },
      { sender: 'customer', message: 'Can I modify my order?', time: '2026-05-23T09:45:00Z' },
    ],
  },
  {
    id: 'CONV-004',
    customerName: 'Emily Davis',
    customerPhone: '+1 555-0104',
    lastMessage: 'The food was amazing!',
    lastMessageTime: '2026-05-23T08:30:00Z',
    unreadCount: 0,
    status: 'resolved',
    messages: [
      { sender: 'customer', message: 'Just received my order', time: '2026-05-23T08:25:00Z' },
      { sender: 'bot', message: 'We hope you enjoy your meal! Let us know if you need anything.', time: '2026-05-23T08:26:00Z' },
      { sender: 'customer', message: 'The food was amazing!', time: '2026-05-23T08:30:00Z' },
    ],
  },
  {
    id: 'CONV-005',
    customerName: 'James Brown',
    customerPhone: '+1 555-0105',
    lastMessage: 'What are your hours?',
    lastMessageTime: '2026-05-22T19:00:00Z',
    unreadCount: 0,
    status: 'resolved',
    messages: [
      { sender: 'customer', message: 'Hello', time: '2026-05-22T18:55:00Z' },
      { sender: 'bot', message: 'Welcome! How can I assist you?', time: '2026-05-22T18:56:00Z' },
      { sender: 'customer', message: 'What are your hours?', time: '2026-05-22T19:00:00Z' },
      { sender: 'bot', message: 'We\'re open Mon-Sat 11AM-10PM, Sun 12PM-9PM', time: '2026-05-22T19:01:00Z' },
    ],
  },
];

// Menu items mock data
export const menuItems: MenuItem[] = [
  {
    id: 'MENU-001',
    name: 'Margherita Pizza',
    description: 'Fresh tomatoes, mozzarella, basil, and olive oil',
    price: 14.99,
    category: 'Pizza',
    image: 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=300',
    available: true,
    popular: true,
  },
  {
    id: 'MENU-002',
    name: 'BBQ Burger',
    description: 'Angus beef patty with BBQ sauce, bacon, and crispy onions',
    price: 12.99,
    category: 'Burgers',
    image: 'https://images.pexels.com/photos/1639552/pexels-photo-1639552.jpeg?auto=compress&cs=tinysrgb&w=300',
    available: true,
    popular: true,
  },
  {
    id: 'MENU-003',
    name: 'Caesar Salad',
    description: 'Romaine lettuce, parmesan, croutons with Caesar dressing',
    price: 8.99,
    category: 'Salads',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=300',
    available: true,
    popular: false,
  },
  {
    id: 'MENU-004',
    name: 'Chicken Alfredo',
    description: 'Creamy Alfredo sauce with grilled chicken over fettuccine',
    price: 16.99,
    category: 'Pasta',
    image: 'https://images.pexels.com/photos/14737/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=300',
    available: true,
    popular: true,
  },
  {
    id: 'MENU-005',
    name: 'Sushi Platter',
    description: 'Assorted fresh nigiri and maki rolls (12 pieces)',
    price: 24.99,
    category: 'Japanese',
    image: 'https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=300',
    available: true,
    popular: true,
  },
  {
    id: 'MENU-006',
    name: 'Pad Thai',
    description: 'Stir-fried rice noodles with shrimp, peanuts, and lime',
    price: 13.99,
    category: 'Thai',
    image: 'https://images.pexels.com/photos/699953/pexels-photo-699953.jpeg?auto=compress&cs=tinysrgb&w=300',
    available: true,
    popular: false,
  },
  {
    id: 'MENU-007',
    name: 'Tacos (3)',
    description: 'Three authentic street tacos with cilantro and onion',
    price: 9.99,
    category: 'Mexican',
    image: 'https://images.pexels.com/photos/4923848/pexels-photo-4923848.jpeg?auto=compress&cs=tinysrgb&w=300',
    available: true,
    popular: true,
  },
  {
    id: 'MENU-008',
    name: 'Steak & Fries',
    description: 'Grilled ribeye steak with herb butter and crispy fries',
    price: 22.99,
    category: 'Main Course',
    image: 'https://images.pexels.com/photos/675951/pexels-photo-675951.jpeg?auto=compress&cs=tinysrgb&w=300',
    available: false,
    popular: false,
  },
];

// Team members mock data
export const teamMembers: TeamMember[] = [
  {
    id: 'TEAM-001',
    name: 'Alex Thompson',
    email: 'alex@restaurant.com',
    role: 'admin',
    status: 'active',
    lastActive: '2026-05-23T11:00:00Z',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    id: 'TEAM-002',
    name: 'Maria Garcia',
    email: 'maria@restaurant.com',
    role: 'manager',
    status: 'active',
    lastActive: '2026-05-23T10:45:00Z',
    avatar: 'https://images.pexels.com/photos/5288645/pexels-photo-5288645.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    id: 'TEAM-003',
    name: 'Chris Lee',
    email: 'chris@restaurant.com',
    role: 'staff',
    status: 'active',
    lastActive: '2026-05-23T09:30:00Z',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    id: 'TEAM-004',
    name: 'Emma Wilson',
    email: 'emma@restaurant.com',
    role: 'staff',
    status: 'inactive',
    lastActive: '2026-05-20T16:00:00Z',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
  {
    id: 'TEAM-005',
    name: 'David Kim',
    email: 'david@restaurant.com',
    role: 'manager',
    status: 'active',
    lastActive: '2026-05-23T10:00:00Z',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100',
  },
];

// Coupons mock data
export const coupons: Coupon[] = [
  {
    id: 'COP-001',
    code: 'WELCOME20',
    discount: 20,
    discountType: 'percentage',
    minOrder: 25,
    maxUses: 500,
    usedCount: 342,
    expiresAt: '2026-06-30T23:59:59Z',
    status: 'active',
  },
  {
    id: 'COP-002',
    code: 'SAVE10',
    discount: 10,
    discountType: 'fixed',
    minOrder: 30,
    maxUses: 200,
    usedCount: 156,
    expiresAt: '2026-05-31T23:59:59Z',
    status: 'active',
  },
  {
    id: 'COP-003',
    code: 'FREESHIP',
    discount: 5,
    discountType: 'fixed',
    minOrder: 20,
    maxUses: 1000,
    usedCount: 1000,
    expiresAt: '2026-05-15T23:59:59Z',
    status: 'expired',
  },
  {
    id: 'COP-004',
    code: 'WEEKEND15',
    discount: 15,
    discountType: 'percentage',
    minOrder: 40,
    maxUses: 300,
    usedCount: 89,
    expiresAt: '2026-07-31T23:59:59Z',
    status: 'active',
  },
  {
    id: 'COP-005',
    code: 'SUMMER25',
    discount: 25,
    discountType: 'percentage',
    minOrder: 50,
    maxUses: 150,
    usedCount: 0,
    expiresAt: '2026-08-31T23:59:59Z',
    status: 'disabled',
  },
];

// Painel metrics
export const PainelMetrics: PainelMetric[] = [
  { label: 'Total Pedidos Today', value: 47, change: 12, trend: 'up' },
  { label: 'Revenue Today', value: '$1,847', change: 8, trend: 'up' },
  { label: 'Active Conversas', value: 23, change: -3, trend: 'down' },
  { label: 'Avg. Response Time', value: '1.2m', change: 15, trend: 'up' },
];

// Daily revenue data for chart
export const dailyRevenueData = [
  { day: 'Mon', revenue: 1240, Pedidos: 32 },
  { day: 'Tue', revenue: 1580, Pedidos: 41 },
  { day: 'Wed', revenue: 1320, Pedidos: 35 },
  { day: 'Thu', revenue: 1890, Pedidos: 48 },
  { day: 'Fri', revenue: 2100, Pedidos: 54 },
  { day: 'Sat', revenue: 2450, Pedidos: 62 },
  { day: 'Sun', revenue: 1847, Pedidos: 47 },
];

// Pedidos status distribution
export const PedidosStatusData = [
  { status: 'Completed', count: 28, color: '#22c55e' },
  { status: 'In Progress', count: 12, color: '#3b82f6' },
  { status: 'Pending', count: 5, color: '#f59e0b' },
  { status: 'Cancelled', count: 2, color: '#ef4444' },
];

// Hourly Pedidos data
export const hourlyPedidosData = [
  { hour: '11:00', Pedidos: 5 },
  { hour: '12:00', Pedidos: 12 },
  { hour: '13:00', Pedidos: 18 },
  { hour: '14:00', Pedidos: 8 },
  { hour: '15:00', Pedidos: 4 },
  { hour: '16:00', Pedidos: 3 },
  { hour: '17:00', Pedidos: 7 },
  { hour: '18:00', Pedidos: 15 },
  { hour: '19:00', Pedidos: 22 },
  { hour: '20:00', Pedidos: 19 },
  { hour: '21:00', Pedidos: 10 },
];

// Top selling items
export const topSellingItems = [
  { name: 'Margherita Pizza', sales: 145, revenue: 2164 },
  { name: 'BBQ Burger', sales: 128, revenue: 1662 },
  { name: 'Sushi Platter', sales: 89, revenue: 2222 },
  { name: 'Chicken Alfredo', sales: 76, revenue: 1289 },
  { name: 'Caesar Salad', sales: 68, revenue: 611 },
];

// Subscription plans
export const subscriptionPlans = [
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    features: ['Up to 500 messages/month', 'Basic analytics', '1 team member', 'Email support'],
    current: false,
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 79,
    features: ['Unlimited messages', 'Advanced analytics', '5 team members', 'Priority support', 'Custom branding', 'API access'],
    current: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    features: ['Everything in Professional', 'Unlimited team members', 'Dedicated account manager', 'Custom integrations', 'SLA guarantee', 'On-premise deployment'],
    current: false,
  },
];
