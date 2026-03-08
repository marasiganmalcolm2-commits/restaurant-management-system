import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, AlertTriangle, Star } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';
import type { RestaurantId } from '../types';
import {
  primeSalesData,
  nobunagaSalesData,
  primeForecastData,
  nobunagaForecastData,
  primePeakHours,
  nobunagaPeakHours,
  primeBestSelling,
  nobunagaBestSelling,
  primeInventory,
  nobunagaInventory,
} from '../data/mockData';
import { restaurants } from '../data/mockData';

interface OwnerDashboardProps {
  restaurantId: RestaurantId;
}

export function OwnerDashboard({ restaurantId }: OwnerDashboardProps) {
  const restaurant = restaurants.find((r) => r.id === restaurantId);
  const theme = restaurant?.theme;

  const salesData = restaurantId === 'prime-bacolod' ? primeSalesData : nobunagaSalesData;
  const forecastData = restaurantId === 'prime-bacolod' ? primeForecastData : nobunagaForecastData;
  const peakHours = restaurantId === 'prime-bacolod' ? primePeakHours : nobunagaPeakHours;
  const bestSelling = restaurantId === 'prime-bacolod' ? primeBestSelling : nobunagaBestSelling;
  const inventory = restaurantId === 'prime-bacolod' ? primeInventory : nobunagaInventory;

  const todaySales = salesData[salesData.length - 1];
  const yesterdaySales = salesData[salesData.length - 2];
  const totalWeeklySales = salesData.reduce((sum, day) => sum + day.sales, 0);
  const avgDailySales = totalWeeklySales / salesData.length;
  const salesGrowth = ((todaySales.sales - yesterdaySales.sales) / yesterdaySales.sales) * 100;

  const lowStockItems = inventory.filter((item) => item.quantity < item.minStock);
  const estimatedProfit = todaySales.sales * 0.35; // 35% profit margin

  const primaryColor = theme?.primary || '#3B82F6';
  const accentColor = theme?.accent || '#10B981';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Owner Dashboard</h1>
        <p className="text-gray-600 mt-1">Comprehensive overview and analytics</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Today's Sales</p>
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">₱{todaySales.sales.toLocaleString()}</p>
          <div className="flex items-center mt-2">
            {salesGrowth >= 0 ? (
              <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600 mr-1" />
            )}
            <span className={`text-sm ${salesGrowth >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {salesGrowth.toFixed(1)}% from yesterday
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Orders Today</p>
            <ShoppingBag className="w-5 h-5 text-blue-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{todaySales.orders}</p>
          <p className="text-sm text-gray-600 mt-2">
            Avg: ₱{(todaySales.sales / todaySales.orders).toFixed(0)} per order
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Estimated Profit</p>
            <TrendingUp className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">₱{estimatedProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
          <p className="text-sm text-gray-600 mt-2">~35% margin</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Low Stock Alerts</p>
            <AlertTriangle className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{lowStockItems.length}</p>
          <p className="text-sm text-orange-600 mt-2">Items need restocking</p>
        </div>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 7-Day Sales History */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">7-Day Sales Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
              <YAxis tickFormatter={(value) => `₱${(value / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(value: number) => [`₱${value.toLocaleString()}`, 'Sales']}
                labelFormatter={(date) => new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              />
              <Area type="monotone" dataKey="sales" stroke={primaryColor} fill={primaryColor} fillOpacity={0.3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* AI 7-Day Forecast */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">AI Sales Forecast (7 Days)</h3>
            <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
              AI-Powered
            </span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" tickFormatter={(date) => new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
              <YAxis tickFormatter={(value) => `₱${(value / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(value: number, name: string) =>
                  name === 'predicted' ? [`₱${value.toLocaleString()}`, 'Predicted Sales'] : [`${value}%`, 'Confidence']
                }
                labelFormatter={(date) => new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              />
              <Legend />
              <Line type="monotone" dataKey="predicted" stroke="#8B5CF6" strokeWidth={2} name="Predicted Sales" />
              <Line type="monotone" dataKey="confidence" stroke="#10B981" strokeWidth={2} strokeDasharray="5 5" name="Confidence %" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Peak Hours */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Peak Hours Analysis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={peakHours}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip formatter={(value: number) => [value, 'Orders']} />
              <Bar dataKey="orders" fill={accentColor} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Best Selling Items */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Top 5 Best Sellers</h3>
          <div className="space-y-4">
            {bestSelling.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: primaryColor }}
                  >
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-sm text-gray-600">{item.sold} sold</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">₱{item.revenue.toLocaleString()}</p>
                  <p className="text-xs text-gray-600">revenue</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Low Stock Alerts */}
      {lowStockItems.length > 0 && (
        <div className="bg-white rounded-lg shadow-sm border border-orange-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-6 h-6 text-orange-600" />
            <h3 className="text-lg font-semibold text-gray-900">Low Stock Alerts</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {lowStockItems.map((item) => (
              <div key={item.id} className="bg-orange-50 rounded-lg p-4 border border-orange-200">
                <p className="font-semibold text-gray-900">{item.name}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-orange-700">
                    Current: {item.quantity} {item.unit}
                  </span>
                  <span className="text-sm text-gray-600">
                    Min: {item.minStock} {item.unit}
                  </span>
                </div>
                <p className="text-xs text-orange-600 mt-2">
                  Restock: {item.suggestedRestock} {item.unit}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
