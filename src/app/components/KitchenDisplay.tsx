import { useState, useEffect } from 'react';
import { Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import type { RestaurantId, Order } from '../types';
import { restaurants } from '../data/mockData';

interface KitchenDisplayProps {
  restaurantId: RestaurantId;
}

export function KitchenDisplay({ restaurantId }: KitchenDisplayProps) {
  const restaurant = restaurants.find((r) => r.id === restaurantId);
  const theme = restaurant?.theme;

  // Mock orders
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-001',
      items: [
        {
          menuItem: {
            id: '1',
            name: restaurantId === 'prime-bacolod' ? 'Chicken Inasal' : 'Salmon Sashimi',
            category: 'Main',
            price: 185,
            image: '',
            restaurantId,
          },
          quantity: 2,
        },
        {
          menuItem: {
            id: '2',
            name: restaurantId === 'prime-bacolod' ? 'Garlic Rice' : 'Miso Ramen',
            category: 'Sides',
            price: 45,
            image: '',
            restaurantId,
          },
          quantity: 2,
        },
      ],
      total: 460,
      timestamp: new Date(Date.now() - 5 * 60000),
      status: 'pending',
      restaurantId,
    },
    {
      id: 'ORD-002',
      items: [
        {
          menuItem: {
            id: '3',
            name: restaurantId === 'prime-bacolod' ? 'Pork BBQ' : 'Chicken Karaage',
            category: 'Main',
            price: 165,
            image: '',
            restaurantId,
          },
          quantity: 3,
        },
      ],
      total: 495,
      timestamp: new Date(Date.now() - 8 * 60000),
      status: 'preparing',
      restaurantId,
    },
    {
      id: 'ORD-003',
      items: [
        {
          menuItem: {
            id: '4',
            name: restaurantId === 'prime-bacolod' ? 'Sinigang na Baboy' : 'Wagyu Beef Tataki',
            category: 'Main',
            price: 195,
            image: '',
            restaurantId,
          },
          quantity: 1,
        },
        {
          menuItem: {
            id: '5',
            name: restaurantId === 'prime-bacolod' ? 'Halo-Halo' : 'Gyoza',
            category: 'Dessert',
            price: 95,
            image: '',
            restaurantId,
          },
          quantity: 2,
        },
      ],
      total: 385,
      timestamp: new Date(Date.now() - 12 * 60000),
      status: 'ready',
      restaurantId,
    },
  ]);

  const updateOrderStatus = (orderId: string, newStatus: Order['status']) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const getTimeSince = (timestamp: Date) => {
    const minutes = Math.floor((Date.now() - timestamp.getTime()) / 60000);
    return `${minutes} min ago`;
  };

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return { bg: '#FEF3C7', border: '#F59E0B', text: '#92400E' };
      case 'preparing':
        return { bg: '#DBEAFE', border: '#3B82F6', text: '#1E40AF' };
      case 'ready':
        return { bg: '#D1FAE5', border: '#10B981', text: '#065F46' };
      case 'completed':
        return { bg: '#F3F4F6', border: '#9CA3AF', text: '#4B5563' };
      default:
        return { bg: '#F3F4F6', border: '#9CA3AF', text: '#4B5563' };
    }
  };

  const pendingOrders = orders.filter((o) => o.status === 'pending');
  const preparingOrders = orders.filter((o) => o.status === 'preparing');
  const readyOrders = orders.filter((o) => o.status === 'ready');

  const primaryColor = theme?.primary || '#3B82F6';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Kitchen Display System</h1>
        <p className="text-gray-600 mt-1">Real-time order queue management</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-yellow-800">Pending</p>
              <p className="text-3xl font-bold text-yellow-900">{pendingOrders.length}</p>
            </div>
            <AlertCircle className="w-8 h-8 text-yellow-600" />
          </div>
        </div>

        <div className="bg-blue-50 border-2 border-blue-400 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-blue-800">Preparing</p>
              <p className="text-3xl font-bold text-blue-900">{preparingOrders.length}</p>
            </div>
            <Clock className="w-8 h-8 text-blue-600" />
          </div>
        </div>

        <div className="bg-green-50 border-2 border-green-400 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-green-800">Ready</p>
              <p className="text-3xl font-bold text-green-900">{readyOrders.length}</p>
            </div>
            <CheckCircle2 className="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>

      {/* Orders Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {orders
          .filter((o) => o.status !== 'completed')
          .map((order) => {
            const statusColor = getStatusColor(order.status);
            return (
              <div
                key={order.id}
                className="bg-white rounded-lg shadow-lg border-2 overflow-hidden"
                style={{ borderColor: statusColor.border }}
              >
                {/* Header */}
                <div
                  className="p-4 flex items-center justify-between"
                  style={{ backgroundColor: statusColor.bg }}
                >
                  <div>
                    <h3 className="text-xl font-bold" style={{ color: statusColor.text }}>
                      {order.id}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="w-4 h-4" style={{ color: statusColor.text }} />
                      <span className="text-sm" style={{ color: statusColor.text }}>
                        {getTimeSince(order.timestamp)}
                      </span>
                    </div>
                  </div>
                  <div
                    className="px-3 py-1 rounded-full font-semibold text-sm uppercase"
                    style={{
                      backgroundColor: statusColor.border,
                      color: '#FFFFFF',
                    }}
                  >
                    {order.status}
                  </div>
                </div>

                {/* Items */}
                <div className="p-4 space-y-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                          style={{ backgroundColor: primaryColor }}
                        >
                          {item.quantity}
                        </div>
                        <span className="font-medium text-gray-900">{item.menuItem.name}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="p-4 bg-gray-50 border-t border-gray-200">
                  {order.status === 'pending' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'preparing')}
                      className="w-full py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Start Preparing
                    </button>
                  )}
                  {order.status === 'preparing' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'ready')}
                      className="w-full py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
                    >
                      Mark as Ready
                    </button>
                  )}
                  {order.status === 'ready' && (
                    <button
                      onClick={() => updateOrderStatus(order.id, 'completed')}
                      className="w-full py-2 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                    >
                      Complete Order
                    </button>
                  )}
                </div>
              </div>
            );
          })}
      </div>

      {orders.filter((o) => o.status !== 'completed').length === 0 && (
        <div className="text-center py-16">
          <CheckCircle2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <p className="text-xl text-gray-600">No active orders</p>
          <p className="text-sm text-gray-500 mt-2">All orders have been completed</p>
        </div>
      )}
    </div>
  );
}
