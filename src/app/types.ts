// Type definitions for the application

export type UserRole = 'owner' | 'manager' | 'staff';

export type RestaurantId = 'prime-bacolod' | 'nobunaga';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  assignedRestaurant?: RestaurantId; // For manager and staff
}

export interface Restaurant {
  id: RestaurantId;
  name: string;
  theme: RestaurantTheme;
}

export interface RestaurantTheme {
  primary: string;
  secondary: string;
  accent: string;
  accent2?: string;
  text: string;
  background: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  restaurantId: RestaurantId;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  timestamp: Date;
  status: 'pending' | 'preparing' | 'ready' | 'completed';
  restaurantId: RestaurantId;
}

export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  minStock: number;
  suggestedRestock: number;
  restaurantId: RestaurantId;
}

export interface SalesData {
  date: string;
  sales: number;
  orders: number;
}

export interface ForecastData {
  date: string;
  predicted: number;
  confidence: number;
}
