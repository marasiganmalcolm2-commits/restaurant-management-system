import { AlertTriangle, Package, TrendingDown, TrendingUp } from 'lucide-react';
import type { RestaurantId } from '../types';
import { primeInventory, nobunagaInventory, restaurants } from '../data/mockData';

interface InventoryManagementProps {
  restaurantId: RestaurantId;
}

export function InventoryManagement({ restaurantId }: InventoryManagementProps) {
  const restaurant = restaurants.find((r) => r.id === restaurantId);
  const theme = restaurant?.theme;
  const inventory = restaurantId === 'prime-bacolod' ? primeInventory : nobunagaInventory;

  const lowStockItems = inventory.filter((item) => item.quantity < item.minStock);
  const healthyStock = inventory.filter((item) => item.quantity >= item.minStock);
  const totalValue = inventory.reduce((sum, item) => sum + item.quantity * 50, 0); // Assuming avg cost

  const getStockStatus = (item: typeof inventory[0]) => {
    const percentage = (item.quantity / item.minStock) * 100;
    if (percentage < 50) return { color: 'red', label: 'Critical' };
    if (percentage < 100) return { color: 'orange', label: 'Low' };
    return { color: 'green', label: 'Healthy' };
  };

  const primaryColor = theme?.primary || '#3B82F6';
  const accentColor = theme?.accent || '#10B981';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Inventory Management</h1>
        <p className="text-gray-600 mt-1">Track stock levels and manage supplies</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Items</p>
            <Package className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{inventory.length}</p>
          <p className="text-sm text-gray-600 mt-2">{healthyStock.length} items in healthy stock</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Low Stock Alerts</p>
            <AlertTriangle className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{lowStockItems.length}</p>
          <p className="text-sm text-orange-600 mt-2">Requires immediate attention</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Est. Inventory Value</p>
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">₱{totalValue.toLocaleString()}</p>
          <p className="text-sm text-gray-600 mt-2">Based on current stock</p>
        </div>
      </div>

      {/* Low Stock Alert Banner */}
      {lowStockItems.length > 0 && (
        <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-orange-900">Low Stock Alert</h3>
              <p className="text-sm text-orange-800 mt-1">
                {lowStockItems.length} items are below minimum stock levels and require immediate restocking.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Inventory Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Item Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Current Stock
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Min Stock
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Suggested Restock
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {inventory.map((item) => {
                const status = getStockStatus(item);
                const percentage = (item.quantity / item.minStock) * 100;

                return (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{item.name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900">
                          {item.quantity} {item.unit}
                        </span>
                        <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full transition-all"
                            style={{
                              width: `${Math.min(percentage, 100)}%`,
                              backgroundColor:
                                status.color === 'red'
                                  ? '#EF4444'
                                  : status.color === 'orange'
                                  ? '#F59E0B'
                                  : '#10B981',
                            }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-700">
                        {item.minStock} {item.unit}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor:
                            status.color === 'red'
                              ? '#FEE2E2'
                              : status.color === 'orange'
                              ? '#FED7AA'
                              : '#D1FAE5',
                          color:
                            status.color === 'red'
                              ? '#991B1B'
                              : status.color === 'orange'
                              ? '#9A3412'
                              : '#065F46',
                        }}
                      >
                        {status.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {item.quantity < item.minStock ? (
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-orange-600" />
                          <span className="font-semibold text-orange-600">
                            {item.suggestedRestock} {item.unit}
                          </span>
                        </div>
                      ) : (
                        <span className="text-gray-500">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {item.quantity < item.minStock ? (
                        <button
                          className="px-4 py-2 rounded-lg text-white font-medium transition-colors hover:opacity-90"
                          style={{ backgroundColor: accentColor }}
                        >
                          Restock
                        </button>
                      ) : (
                        <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                          View Details
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Restock Summary */}
      {lowStockItems.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Restock Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lowStockItems.map((item) => (
              <div key={item.id} className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                <p className="font-semibold text-gray-900">{item.name}</p>
                <div className="flex items-center justify-between mt-2">
                  <div>
                    <p className="text-xs text-gray-600">Current</p>
                    <p className="font-semibold text-orange-700">
                      {item.quantity} {item.unit}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">Needed</p>
                    <p className="font-semibold text-green-700">
                      +{item.suggestedRestock - item.quantity} {item.unit}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
