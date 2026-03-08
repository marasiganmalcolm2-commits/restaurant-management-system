import { TrendingUp, Brain, AlertCircle, Target, Lightbulb } from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from 'recharts';
import type { RestaurantId } from '../types';
import {
  primeForecastData,
  nobunagaForecastData,
  primePeakHours,
  nobunagaPeakHours,
  primeSalesData,
  nobunagaSalesData,
  primeBestSelling,
  nobunagaBestSelling,
  restaurants,
} from '../data/mockData';

interface ForecastAnalyticsProps {
  restaurantId: RestaurantId;
}

export function ForecastAnalytics({ restaurantId }: ForecastAnalyticsProps) {
  const restaurant = restaurants.find((r) => r.id === restaurantId);
  const theme = restaurant?.theme;

  const forecastData = restaurantId === 'prime-bacolod' ? primeForecastData : nobunagaForecastData;
  const peakHours = restaurantId === 'prime-bacolod' ? primePeakHours : nobunagaPeakHours;
  const salesData = restaurantId === 'prime-bacolod' ? primeSalesData : nobunagaSalesData;
  const bestSelling = restaurantId === 'prime-bacolod' ? primeBestSelling : nobunagaBestSelling;

  const avgForecast = forecastData.reduce((sum, day) => sum + day.predicted, 0) / forecastData.length;
  const avgConfidence = forecastData.reduce((sum, day) => sum + day.confidence, 0) / forecastData.length;
  const peakHour = peakHours.reduce((max, hour) => (hour.orders > max.orders ? hour : max));

  // Combined historical + forecast data
  const combinedData = [
    ...salesData.map((d) => ({ date: d.date, actual: d.sales, predicted: null })),
    ...forecastData.map((d) => ({ date: d.date, actual: null, predicted: d.predicted })),
  ];

  // Demand trend data (mock)
  const demandTrendData = bestSelling.slice(0, 3).map((item, idx) => ({
    name: item.name,
    currentDemand: item.sold,
    projectedDemand: item.sold * 1.15,
  }));

  // Slow-moving items
  const slowMoving = bestSelling.slice(-2).reverse();

  const primaryColor = theme?.primary || '#3B82F6';
  const accentColor = theme?.accent || '#10B981';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3">
          <Brain className="w-8 h-8 text-purple-600" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Forecast Analytics</h1>
            <p className="text-gray-600 mt-1">AI-powered predictive insights and trend analysis</p>
          </div>
        </div>
      </div>

      {/* AI Insights Banner */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-500 p-6 rounded-lg">
        <div className="flex items-start gap-3">
          <Brain className="w-6 h-6 text-purple-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-purple-900">AI-Powered Analytics</h3>
            <p className="text-sm text-purple-800 mt-1">
              Our machine learning models analyze historical sales patterns, seasonality, and external factors to
              provide accurate predictions with {avgConfidence.toFixed(0)}% confidence.
            </p>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Avg Forecast (7 Days)</p>
            <TrendingUp className="w-5 h-5 text-purple-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">
            ₱{avgForecast.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </p>
          <p className="text-sm text-gray-600 mt-2">Daily predicted revenue</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Prediction Confidence</p>
            <Target className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{avgConfidence.toFixed(0)}%</p>
          <p className="text-sm text-green-600 mt-2">High accuracy</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-gray-600">Peak Hour</p>
            <AlertCircle className="w-5 h-5 text-orange-600" />
          </div>
          <p className="text-3xl font-bold text-gray-900">{peakHour.hour}</p>
          <p className="text-sm text-gray-600 mt-2">{peakHour.orders} orders typically</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 gap-6">
        {/* 7-Day Sales Forecast with Historical */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">7-Day AI Sales Forecast</h3>
            <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full">
              Machine Learning
            </span>
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={combinedData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tickFormatter={(date) =>
                  new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                }
              />
              <YAxis tickFormatter={(value) => `₱${(value / 1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(value: number, name: string) => [
                  `₱${value?.toLocaleString() || 'N/A'}`,
                  name === 'actual' ? 'Historical Sales' : 'Predicted Sales',
                ]}
                labelFormatter={(date) =>
                  new Date(date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric',
                  })
                }
              />
              <Legend />
              <Line type="monotone" dataKey="actual" stroke="#3B82F6" strokeWidth={2} name="Historical Sales" />
              <Line
                type="monotone"
                dataKey="predicted"
                stroke="#8B5CF6"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Predicted Sales"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Peak Hour Prediction */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Peak Hour Prediction</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={peakHours}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip formatter={(value: number) => [value, 'Expected Orders']} />
              <Area type="monotone" dataKey="orders" stroke={accentColor} fill={accentColor} fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Best-Selling vs Slow-Moving Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Demand Trend Analysis</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={demandTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="currentDemand" fill="#3B82F6" name="Current Demand" />
                <Bar dataKey="projectedDemand" fill="#8B5CF6" name="Projected Demand" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Slow-Moving Items Alert</h3>
            <div className="space-y-4">
              {slowMoving.map((item, index) => (
                <div key={index} className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-900">{item.name}</p>
                      <p className="text-sm text-gray-600 mt-1">Units sold: {item.sold}</p>
                      <p className="text-sm text-gray-600">Revenue: ₱{item.revenue.toLocaleString()}</p>
                    </div>
                    <AlertCircle className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="mt-3 pt-3 border-t border-orange-200">
                    <p className="text-xs text-orange-700 font-medium">
                      Recommendation: Consider promotional pricing or menu rotation
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="w-6 h-6 text-yellow-600" />
            <h3 className="text-lg font-semibold text-gray-900">AI Recommendations</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
              <h4 className="font-semibold text-blue-900">Optimize Staffing</h4>
              <p className="text-sm text-blue-800 mt-2">
                Based on peak hour analysis, consider adding 2 more staff members during {peakHour.hour} to handle
                the expected {peakHour.orders} orders.
              </p>
            </div>

            <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
              <h4 className="font-semibold text-green-900">Increase Best Seller Stock</h4>
              <p className="text-sm text-green-800 mt-2">
                {bestSelling[0].name} shows strong demand. Increase inventory by 20% to prevent stockouts.
              </p>
            </div>

            <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
              <h4 className="font-semibold text-purple-900">Weekend Preparation</h4>
              <p className="text-sm text-purple-800 mt-2">
                Sales forecast predicts 15% increase this weekend. Prepare additional inventory for high-demand items.
              </p>
            </div>

            <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
              <h4 className="font-semibold text-orange-900">Waste Reduction</h4>
              <p className="text-sm text-orange-800 mt-2">
                Slow-moving items detected. Consider daily specials or bundle deals to reduce potential waste.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
