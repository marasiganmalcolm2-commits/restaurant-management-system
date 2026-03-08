import { useState } from 'react';
import { Plus, Minus, Trash2, Send } from 'lucide-react';
import type { RestaurantId, MenuItem, CartItem } from '../types';
import { primeMenuItems, nobunagaMenuItems, restaurants } from '../data/mockData';

interface POSSystemProps {
  restaurantId: RestaurantId;
  onOrderSent?: () => void;
}

export function POSSystem({ restaurantId, onOrderSent }: POSSystemProps) {
  const restaurant = restaurants.find((r) => r.id === restaurantId);
  const theme = restaurant?.theme;
  const menuItems = restaurantId === 'prime-bacolod' ? primeMenuItems : nobunagaMenuItems;

  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(menuItems.map((item) => item.category)))];

  const filteredItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter((item) => item.category === selectedCategory);

  const addToCart = (menuItem: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((item) =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { menuItem, quantity: 1 }];
    });
  };

  const updateQuantity = (menuItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.menuItem.id === menuItemId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (menuItemId: string) => {
    setCart((prev) => prev.filter((item) => item.menuItem.id !== menuItemId));
  };

  const total = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);

  const handleSendToKitchen = () => {
    if (cart.length > 0) {
      alert(`Order sent to kitchen!\nTotal: ₱${total.toLocaleString()}\nItems: ${cart.length}`);
      setCart([]);
      onOrderSent?.();
    }
  };

  const primaryColor = theme?.primary || '#3B82F6';
  const accentColor = theme?.accent || '#10B981';

  return (
    <div className="flex gap-6 h-[calc(100vh-120px)]">
      {/* Menu Items Section */}
      <div className="flex-1 flex flex-col">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900">POS System</h1>
          <p className="text-gray-600 mt-1">Select items and manage orders</p>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className="px-4 py-2 rounded-lg font-medium transition-all"
              style={{
                backgroundColor: selectedCategory === category ? primaryColor : '#F3F4F6',
                color: selectedCategory === category ? '#FFFFFF' : '#4B5563',
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pb-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                onClick={() => addToCart(item)}
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
              >
                <div className="aspect-video bg-gray-200 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900">{item.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{item.category}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xl font-bold" style={{ color: primaryColor }}>
                      ₱{item.price}
                    </span>
                    <button
                      className="p-2 rounded-full text-white transition-colors"
                      style={{ backgroundColor: accentColor }}
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Section */}
      <div className="w-96 bg-white rounded-lg shadow-lg border border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Current Order</h2>
          <p className="text-sm text-gray-600 mt-1">{cart.length} items</p>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center text-gray-500 mt-12">
              <p>No items in cart</p>
              <p className="text-sm mt-2">Select items from menu</p>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.menuItem.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{item.menuItem.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        ₱{item.menuItem.price} × {item.quantity}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.menuItem.id)}
                      className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.menuItem.id, -1)}
                        className="p-1 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.menuItem.id, 1)}
                        className="p-1 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="font-bold text-gray-900">
                      ₱{(item.menuItem.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-200 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">₱{total.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">VAT (12%)</span>
              <span className="font-medium">₱{(total * 0.12).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
            </div>
            <div className="flex items-center justify-between text-lg pt-2 border-t border-gray-200">
              <span className="font-bold text-gray-900">Total</span>
              <span className="font-bold text-gray-900">₱{(total * 1.12).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
            </div>
          </div>

          <button
            onClick={handleSendToKitchen}
            disabled={cart.length === 0}
            className="w-full py-4 rounded-lg text-white font-semibold flex items-center justify-center gap-2 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
            style={{
              backgroundColor: cart.length > 0 ? accentColor : undefined,
            }}
          >
            <Send className="w-5 h-5" />
            Send to Kitchen
          </button>
        </div>
      </div>
    </div>
  );
}
