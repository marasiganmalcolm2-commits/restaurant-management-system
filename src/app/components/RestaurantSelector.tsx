import { useState } from 'react';
import { Store } from 'lucide-react';
import { restaurants } from '../data/mockData';
import type { RestaurantId } from '../types';

interface RestaurantSelectorProps {
  onSelect: (restaurantId: RestaurantId) => void;
}

export function RestaurantSelector({ onSelect }: RestaurantSelectorProps) {
  const [selectedRestaurant, setSelectedRestaurant] = useState<RestaurantId | ''>('');

  const handleSelect = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRestaurant) {
      onSelect(selectedRestaurant);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Store className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Select Restaurant</h1>
            <p className="text-gray-600 mt-2">Choose your assigned location</p>
          </div>

          <form onSubmit={handleSelect} className="space-y-6">
            <div>
              <label htmlFor="restaurant" className="block text-sm font-medium text-gray-700 mb-2">
                Restaurant
              </label>
              <select
                id="restaurant"
                value={selectedRestaurant}
                onChange={(e) => setSelectedRestaurant(e.target.value as RestaurantId)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                required
              >
                <option value="">Choose restaurant...</option>
                {restaurants.map((restaurant) => (
                  <option key={restaurant.id} value={restaurant.id}>
                    {restaurant.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={!selectedRestaurant}
              className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
            >
              Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
