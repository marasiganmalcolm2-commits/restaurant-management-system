import { FileText, Download, TrendingUp, Calendar, DollarSign, Package } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import type { RestaurantId } from '../types';
import {
  primeSalesData,
  nobunagaSalesData,
  primeBestSelling,
  nobunagaBestSelling,
  primeInventory,
  nobunagaInventory,
  restaurants,
} from '../data/mockData';

interface ReportsModuleProps {
  restaurantId: RestaurantId;
}

export function ReportsModule({ restaurantId }: ReportsModuleProps) {
  const restaurant = restaurants.find((r) => r.id === restaurantId);
  const theme = restaurant?.theme;

  const salesData = restaurantId === 'prime-bacolod' ? primeSalesData : nobunagaSalesData;
  const bestSelling = restaurantId === 'prime-bacolod' ? primeBestSelling : nobunagaBestSelling;
  const inventory = restaurantId === 'prime-bacolod' ? primeInventory : nobunagaInventory;

  const totalSales = salesData.reduce((sum, day) => sum + day.sales, 0);
  const totalOrders = salesData.reduce((sum, day) => sum + day.orders, 0);
  const avgOrderValue = totalSales / totalOrders;
  const estimatedProfit = totalSales * 0.35;
  const estimatedCost = totalSales * 0.65;

  const categoryData = [
    { name: 'Food Sales', value: totalSales * 0.75, color: '#3B82F6' },
    { name: 'Beverage Sales', value: totalSales * 0.20, color: '#10B981' },
    { name: 'Other', value: totalSales * 0.05, color: '#F59E0B' },
  ];

  const handleExportPDF = () => {
    alert('Report exported to PDF!\n\nThis would generate a comprehensive PDF report with all sales, inventory, and analytics data.');
  };

  const primaryColor = theme?.primary || '#3B82F6';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports Module</h1>
          <p className="text-gray-600 mt-1">Comprehensive business analytics and reporting</p>
        </div>
        <button
          onClick={handleExportPDF}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          <Download className="w-5 h-5" />
          Export to PDF
        </button>
      </div>

      {/* Report Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Sales (7 Days)</p>
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">₱{totalSales.toLocaleString()}</p>
          <p className="text-sm text-gray-600 mt-2">
            Avg: ₱{(totalSales / 7).toLocaleString(undefined, { maximumFractionDigits: 0 })}/day
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Total Orders</p>
            <Package className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{totalOrders}</p>
          <p className="text-sm text-gray-600 mt-2">
            Avg: ₱{avgOrderValue.toLocaleString(undefined, { maximumFractionDigits: 0 })} per order
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Est. Profit</p>
            <TrendingUp className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">
            ₱{estimatedProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
          <p className="text-sm text-green-600 mt-2">35% margin</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Est. Cost</p>
            <Calendar className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">
            ₱{estimatedCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
          <p className="text-sm text-gray-600 mt-2">65% of revenue</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales by Day */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Sales by Day</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tickFormatter={(date) =>
                  new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                }
              />
              <YAxis tickFormatter={(value) => `₱${(value / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(value: number) => [`₱${value.toLocaleString()}`, 'Sales']}
                labelFormatter={(date) =>
                  new Date(date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric',
                  })
                }
              />
              <Bar dataKey="sales" fill={primaryColor} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Breakdown */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `₱${value.toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Profit & Loss Statement */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileText className="w-6 h-6 text-gray-700" />
          <h3 className="text-lg font-semibold text-gray-900">Profit & Loss Statement (7 Days)</h3>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <span className="font-medium text-gray-700">Total Revenue</span>
            <span className="text-xl font-bold text-gray-900">₱{totalSales.toLocaleString()}</span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <span className="font-medium text-gray-700">Cost of Goods Sold (COGS)</span>
            <span className="text-xl font-bold text-red-600">
              -₱{(totalSales * 0.40).toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </div>
          <div className="flex items-center justify-between py-3 border-b border-gray-200">
            <span className="font-medium text-gray-700">Operating Expenses</span>
            <span className="text-xl font-bold text-red-600">
              -₱{(totalSales * 0.25).toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </div>
          <div className="flex items-center justify-between py-3 pt-4 bg-green-50 -mx-6 px-6 rounded-lg">
            <span className="text-lg font-bold text-gray-900">Net Profit</span>
            <span className="text-2xl font-bold text-green-600">
              ₱{estimatedProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}
            </span>
          </div>
        </div>
      </div>

      {/* Best Selling Items Report */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Best Selling Items Report</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Rank
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Item Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Units Sold
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  Revenue
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                  % of Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {bestSelling.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                      style={{ backgroundColor: primaryColor }}
                    >
                      {index + 1}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900">{item.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-900">{item.sold}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-semibold text-gray-900">₱{item.revenue.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-900">
                      {((item.revenue / totalSales) * 100).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Inventory Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Inventory Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-gray-600 mb-2">Total Items</p>
            <p className="text-3xl font-bold text-gray-900">{inventory.length}</p>
          </div>
          <div className="text-center">
            <p className="text-gray-600 mb-2">Low Stock Items</p>
            <p className="text-3xl font-bold text-orange-600">
              {inventory.filter((i) => i.quantity < i.minStock).length}
            </p>
          </div>
          <div className="text-center">
            <p className="text-gray-600 mb-2">Healthy Stock</p>
            <p className="text-3xl font-bold text-green-600">
              {inventory.filter((i) => i.quantity >= i.minStock).length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
