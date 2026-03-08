import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { RestaurantSelector } from './components/RestaurantSelector';
import { MainLayout } from './components/MainLayout';
import { OwnerDashboard } from './components/OwnerDashboard';
import { POSSystem } from './components/POSSystem';
import { KitchenDisplay } from './components/KitchenDisplay';
import { InventoryManagement } from './components/InventoryManagement';
import { ReportsModule } from './components/ReportsModule';
import { ForecastAnalytics } from './components/ForecastAnalytics';
import type { User, RestaurantId } from './types';

type AppState = 'login' | 'restaurant-selection' | 'dashboard';

export default function App() {
  const [appState, setAppState] = useState<AppState>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentRestaurant, setCurrentRestaurant] = useState<RestaurantId>('prime-bacolod');
  const [activeModule, setActiveModule] = useState<string>('');

  const handleLogin = (user: User) => {
    setCurrentUser(user);

    // Owner goes directly to dashboard
    if (user.role === 'owner') {
      setActiveModule('dashboard');
      setAppState('dashboard');
    } else {
      // Manager and Staff must select restaurant
      if (user.assignedRestaurant) {
        setCurrentRestaurant(user.assignedRestaurant);
      }
      setAppState('restaurant-selection');
    }
  };

  const handleRestaurantSelect = (restaurantId: RestaurantId) => {
    setCurrentRestaurant(restaurantId);
    // Set default module based on role
    if (currentUser?.role === 'manager') {
      setActiveModule('pos');
    } else if (currentUser?.role === 'staff') {
      setActiveModule('pos');
    }
    setAppState('dashboard');
  };

  const handleRestaurantChange = (restaurantId: RestaurantId) => {
    setCurrentRestaurant(restaurantId);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentRestaurant('prime-bacolod');
    setActiveModule('');
    setAppState('login');
  };

  const renderModule = () => {
    if (!currentUser) return null;

    switch (activeModule) {
      case 'dashboard':
        return <OwnerDashboard restaurantId={currentRestaurant} />;
      case 'pos':
        return <POSSystem restaurantId={currentRestaurant} />;
      case 'kitchen':
        return <KitchenDisplay restaurantId={currentRestaurant} />;
      case 'inventory':
        return <InventoryManagement restaurantId={currentRestaurant} />;
      case 'reports':
        return <ReportsModule restaurantId={currentRestaurant} />;
      case 'forecast':
        return <ForecastAnalytics restaurantId={currentRestaurant} />;
      default:
        return (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">Select a module from the sidebar</p>
          </div>
        );
    }
  };

  if (appState === 'login') {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (appState === 'restaurant-selection') {
    return <RestaurantSelector onSelect={handleRestaurantSelect} />;
  }

  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <MainLayout
      user={currentUser}
      currentRestaurant={currentRestaurant}
      activeModule={activeModule}
      onModuleChange={setActiveModule}
      onRestaurantChange={currentUser.role === 'owner' ? handleRestaurantChange : undefined}
      onLogout={handleLogout}
    >
      {renderModule()}
    </MainLayout>
  );
}
