import { Bell, ChevronDown, LogOut } from 'lucide-react';
import type { User, RestaurantId, Restaurant } from '../types';
import { restaurants } from '../data/mockData';

interface HeaderProps {
  user: User;
  currentRestaurant: RestaurantId;
  onRestaurantChange?: (restaurantId: RestaurantId) => void;
  onLogout: () => void;
}

export function Header({ user, currentRestaurant, onRestaurantChange, onLogout }: HeaderProps) {
  const restaurant = restaurants.find((r) => r.id === currentRestaurant);
  const canSwitchRestaurant = user.role === 'owner';

  return (
    <header className="fixed top-0 right-0 left-64 h-16 bg-white border-b border-gray-200 z-40 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-semibold text-gray-800">{restaurant?.name}</h2>
        {canSwitchRestaurant && onRestaurantChange && (
          <select
            value={currentRestaurant}
            onChange={(e) => onRestaurantChange(e.target.value as RestaurantId)}
            className="px-3 py-1.5 border border-gray-300 rounded-md text-sm bg-white hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {restaurants.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-900">{user.name}</p>
            <p className="text-xs text-gray-600 uppercase">{user.role}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
            {user.name.charAt(0)}
          </div>
          <button
            onClick={onLogout}
            className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
