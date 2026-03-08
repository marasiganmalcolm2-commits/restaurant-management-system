import { ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import type { User, RestaurantId } from '../types';

interface MainLayoutProps {
  user: User;
  currentRestaurant: RestaurantId;
  activeModule: string;
  onModuleChange: (module: string) => void;
  onRestaurantChange?: (restaurantId: RestaurantId) => void;
  onLogout: () => void;
  children: ReactNode;
}

export function MainLayout({
  user,
  currentRestaurant,
  activeModule,
  onModuleChange,
  onRestaurantChange,
  onLogout,
  children,
}: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar
        user={user}
        currentRestaurant={currentRestaurant}
        activeModule={activeModule}
        onModuleChange={onModuleChange}
      />
      <Header
        user={user}
        currentRestaurant={currentRestaurant}
        onRestaurantChange={onRestaurantChange}
        onLogout={onLogout}
      />
      <main className="ml-64 mt-16 p-6">
        <div className="max-w-[1440px] mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
