// Mock data for both restaurants
import type { User, Restaurant, MenuItem, Order, InventoryItem, SalesData, ForecastData } from '../types';

// Users
export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Juan De Villa',
    email: 'juan@devilla.com',
    role: 'owner',
  },
  {
    id: '2',
    name: 'Maria Santos',
    email: 'maria@prime.com',
    role: 'manager',
    assignedRestaurant: 'prime-bacolod',
  },
  {
    id: '3',
    name: 'Kenji Tanaka',
    email: 'kenji@nobunaga.com',
    role: 'manager',
    assignedRestaurant: 'nobunaga',
  },
  {
    id: '4',
    name: 'Pedro Cruz',
    email: 'pedro@prime.com',
    role: 'staff',
    assignedRestaurant: 'prime-bacolod',
  },
  {
    id: '5',
    name: 'Yuki Sato',
    email: 'yuki@nobunaga.com',
    role: 'staff',
    assignedRestaurant: 'nobunaga',
  },
];

// Restaurants
export const restaurants: Restaurant[] = [
  {
    id: 'prime-bacolod',
    name: 'Prime Bacolod Inasal',
    theme: {
      primary: '#D4AF37', // Gold
      secondary: '#000000', // Black
      accent: '#228B22', // Green
      accent2: '#DC143C', // Red
      text: '#FFFFFF',
      background: '#1A1A1A',
    },
  },
  {
    id: 'nobunaga',
    name: 'Nobunaga Izakaya',
    theme: {
      primary: '#FFFFFF', // White
      secondary: '#000000', // Black
      accent: '#DC143C', // Red
      text: '#000000',
      background: '#F5F5F5',
    },
  },
];

// Menu Items - Prime Bacolod Inasal
export const primeMenuItems: MenuItem[] = [
  {
    id: 'pb1',
    name: 'Chicken Inasal',
    category: 'Grilled',
    price: 185,
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400',
    restaurantId: 'prime-bacolod',
  },
  {
    id: 'pb2',
    name: 'Pork BBQ',
    category: 'Grilled',
    price: 165,
    image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400',
    restaurantId: 'prime-bacolod',
  },
  {
    id: 'pb3',
    name: 'Grilled Liempo',
    category: 'Grilled',
    price: 225,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
    restaurantId: 'prime-bacolod',
  },
  {
    id: 'pb4',
    name: 'Sinigang na Baboy',
    category: 'Soup',
    price: 195,
    image: 'https://images.unsplash.com/photo-1604908815453-7462723c6f10?w=400',
    restaurantId: 'prime-bacolod',
  },
  {
    id: 'pb5',
    name: 'Kinilaw na Tanigue',
    category: 'Appetizer',
    price: 175,
    image: 'https://images.unsplash.com/photo-1580959595963-7b8c6e9e4d31?w=400',
    restaurantId: 'prime-bacolod',
  },
  {
    id: 'pb6',
    name: 'Garlic Rice',
    category: 'Sides',
    price: 45,
    image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400',
    restaurantId: 'prime-bacolod',
  },
  {
    id: 'pb7',
    name: 'Pinakbet',
    category: 'Vegetables',
    price: 135,
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400',
    restaurantId: 'prime-bacolod',
  },
  {
    id: 'pb8',
    name: 'Halo-Halo',
    category: 'Dessert',
    price: 95,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    restaurantId: 'prime-bacolod',
  },
];

// Menu Items - Nobunaga Izakaya
export const nobunagaMenuItems: MenuItem[] = [
  {
    id: 'nb1',
    name: 'Salmon Sashimi',
    category: 'Sashimi',
    price: 385,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400',
    restaurantId: 'nobunaga',
  },
  {
    id: 'nb2',
    name: 'Chicken Karaage',
    category: 'Fried',
    price: 285,
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400',
    restaurantId: 'nobunaga',
  },
  {
    id: 'nb3',
    name: 'Wagyu Beef Tataki',
    category: 'Grilled',
    price: 485,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
    restaurantId: 'nobunaga',
  },
  {
    id: 'nb4',
    name: 'Miso Ramen',
    category: 'Ramen',
    price: 325,
    image: 'https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=400',
    restaurantId: 'nobunaga',
  },
  {
    id: 'nb5',
    name: 'Gyoza (6pcs)',
    category: 'Appetizer',
    price: 185,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54be9929?w=400',
    restaurantId: 'nobunaga',
  },
  {
    id: 'nb6',
    name: 'Edamame',
    category: 'Appetizer',
    price: 125,
    image: 'https://images.unsplash.com/photo-1583798752820-60a4a4b0f2e5?w=400',
    restaurantId: 'nobunaga',
  },
  {
    id: 'nb7',
    name: 'Takoyaki (8pcs)',
    category: 'Fried',
    price: 215,
    image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=400',
    restaurantId: 'nobunaga',
  },
  {
    id: 'nb8',
    name: 'Matcha Ice Cream',
    category: 'Dessert',
    price: 145,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400',
    restaurantId: 'nobunaga',
  },
];

// Inventory - Prime Bacolod
export const primeInventory: InventoryItem[] = [
  { id: 'pi1', name: 'Chicken (kg)', quantity: 45, unit: 'kg', minStock: 30, suggestedRestock: 50, restaurantId: 'prime-bacolod' },
  { id: 'pi2', name: 'Pork (kg)', quantity: 28, unit: 'kg', minStock: 25, suggestedRestock: 40, restaurantId: 'prime-bacolod' },
  { id: 'pi3', name: 'Rice (kg)', quantity: 120, unit: 'kg', minStock: 80, suggestedRestock: 100, restaurantId: 'prime-bacolod' },
  { id: 'pi4', name: 'Garlic (kg)', quantity: 12, unit: 'kg', minStock: 10, suggestedRestock: 15, restaurantId: 'prime-bacolod' },
  { id: 'pi5', name: 'Tomatoes (kg)', quantity: 8, unit: 'kg', minStock: 15, suggestedRestock: 20, restaurantId: 'prime-bacolod' },
  { id: 'pi6', name: 'Fish (kg)', quantity: 15, unit: 'kg', minStock: 12, suggestedRestock: 18, restaurantId: 'prime-bacolod' },
  { id: 'pi7', name: 'Cooking Oil (L)', quantity: 22, unit: 'L', minStock: 20, suggestedRestock: 30, restaurantId: 'prime-bacolod' },
  { id: 'pi8', name: 'Soy Sauce (L)', quantity: 18, unit: 'L', minStock: 15, suggestedRestock: 20, restaurantId: 'prime-bacolod' },
];

// Inventory - Nobunaga
export const nobunagaInventory: InventoryItem[] = [
  { id: 'ni1', name: 'Salmon (kg)', quantity: 18, unit: 'kg', minStock: 15, suggestedRestock: 25, restaurantId: 'nobunaga' },
  { id: 'ni2', name: 'Wagyu Beef (kg)', quantity: 8, unit: 'kg', minStock: 10, suggestedRestock: 15, restaurantId: 'nobunaga' },
  { id: 'ni3', name: 'Ramen Noodles (kg)', quantity: 35, unit: 'kg', minStock: 30, suggestedRestock: 40, restaurantId: 'nobunaga' },
  { id: 'ni4', name: 'Miso Paste (kg)', quantity: 12, unit: 'kg', minStock: 10, suggestedRestock: 15, restaurantId: 'nobunaga' },
  { id: 'ni5', name: 'Soy Sauce (L)', quantity: 8, unit: 'L', minStock: 12, suggestedRestock: 18, restaurantId: 'nobunaga' },
  { id: 'ni6', name: 'Rice (kg)', quantity: 42, unit: 'kg', minStock: 35, suggestedRestock: 50, restaurantId: 'nobunaga' },
  { id: 'ni7', name: 'Seaweed (kg)', quantity: 6, unit: 'kg', minStock: 8, suggestedRestock: 12, restaurantId: 'nobunaga' },
  { id: 'ni8', name: 'Sake (L)', quantity: 25, unit: 'L', minStock: 20, suggestedRestock: 30, restaurantId: 'nobunaga' },
];

// Sales Data - Prime Bacolod (Last 7 days)
export const primeSalesData: SalesData[] = [
  { date: '2026-02-27', sales: 28500, orders: 67 },
  { date: '2026-02-28', sales: 32100, orders: 78 },
  { date: '2026-03-01', sales: 35600, orders: 85 },
  { date: '2026-03-02', sales: 41200, orders: 92 },
  { date: '2026-03-03', sales: 38900, orders: 88 },
  { date: '2026-03-04', sales: 44300, orders: 98 },
  { date: '2026-03-05', sales: 39800, orders: 89 },
];

// Sales Data - Nobunaga (Last 7 days)
export const nobunagaSalesData: SalesData[] = [
  { date: '2026-02-27', sales: 42300, orders: 58 },
  { date: '2026-02-28', sales: 38900, orders: 52 },
  { date: '2026-03-01', sales: 45600, orders: 63 },
  { date: '2026-03-02', sales: 51200, orders: 71 },
  { date: '2026-03-03', sales: 48700, orders: 66 },
  { date: '2026-03-04', sales: 53800, orders: 74 },
  { date: '2026-03-05', sales: 49500, orders: 68 },
];

// Forecast Data - Prime Bacolod (Next 7 days)
export const primeForecastData: ForecastData[] = [
  { date: '2026-03-06', predicted: 41500, confidence: 92 },
  { date: '2026-03-07', predicted: 43200, confidence: 90 },
  { date: '2026-03-08', predicted: 46800, confidence: 88 },
  { date: '2026-03-09', predicted: 39600, confidence: 91 },
  { date: '2026-03-10', predicted: 42100, confidence: 89 },
  { date: '2026-03-11', predicted: 44700, confidence: 87 },
  { date: '2026-03-12', predicted: 48300, confidence: 86 },
];

// Forecast Data - Nobunaga (Next 7 days)
export const nobunagaForecastData: ForecastData[] = [
  { date: '2026-03-06', predicted: 50800, confidence: 93 },
  { date: '2026-03-07', predicted: 52300, confidence: 91 },
  { date: '2026-03-08', predicted: 55100, confidence: 89 },
  { date: '2026-03-09', predicted: 48900, confidence: 92 },
  { date: '2026-03-10', predicted: 51400, confidence: 90 },
  { date: '2026-03-11', predicted: 53900, confidence: 88 },
  { date: '2026-03-12', predicted: 56700, confidence: 87 },
];

// Peak Hours Data
export const primePeakHours = [
  { hour: '11:00', orders: 12 },
  { hour: '12:00', orders: 28 },
  { hour: '13:00', orders: 22 },
  { hour: '14:00', orders: 8 },
  { hour: '17:00', orders: 15 },
  { hour: '18:00', orders: 32 },
  { hour: '19:00', orders: 38 },
  { hour: '20:00', orders: 24 },
  { hour: '21:00', orders: 12 },
];

export const nobunagaPeakHours = [
  { hour: '17:00', orders: 18 },
  { hour: '18:00', orders: 24 },
  { hour: '19:00', orders: 35 },
  { hour: '20:00', orders: 42 },
  { hour: '21:00', orders: 38 },
  { hour: '22:00', orders: 28 },
  { hour: '23:00', orders: 16 },
];

// Best Selling Items
export const primeBestSelling = [
  { name: 'Chicken Inasal', sold: 245, revenue: 45325 },
  { name: 'Grilled Liempo', sold: 189, revenue: 42525 },
  { name: 'Pork BBQ', sold: 167, revenue: 27555 },
  { name: 'Sinigang na Baboy', sold: 134, revenue: 26130 },
  { name: 'Garlic Rice', sold: 412, revenue: 18540 },
];

export const nobunagaBestSelling = [
  { name: 'Miso Ramen', sold: 198, revenue: 64350 },
  { name: 'Wagyu Beef Tataki', sold: 145, revenue: 70325 },
  { name: 'Salmon Sashimi', sold: 167, revenue: 64295 },
  { name: 'Chicken Karaage', sold: 212, revenue: 60420 },
  { name: 'Gyoza', sold: 189, revenue: 34965 },
];
