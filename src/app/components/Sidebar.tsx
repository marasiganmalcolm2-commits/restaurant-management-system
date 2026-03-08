import { LayoutDashboard, ShoppingCart, Monitor, Package, FileText, TrendingUp } from 'lucide-react';
import type { User, RestaurantId } from '../types';
import { restaurants } from '../data/mockData';

interface SidebarProps {
  user: User;
  currentRestaurant: RestaurantId;
  activeModule: string;
  onModuleChange: (module: string) => void;
}

export function Sidebar({ user, currentRestaurant, activeModule, onModuleChange }: SidebarProps) {
  const restaurant = restaurants.find((r) => r.id === currentRestaurant);
  const theme = restaurant?.theme;

  // Define modules based on role
  const getModules = () => {
    if (user.role === 'owner') {
      return [
        { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
        { id: 'inventory', name: 'Inventory', icon: Package },
        { id: 'reports', name: 'Reports', icon: FileText },
        { id: 'forecast', name: 'Forecast Analytics', icon: TrendingUp },
      ];
    } else if (user.role === 'manager') {
      return [
        { id: 'pos', name: 'POS System', icon: ShoppingCart },
        { id: 'kitchen', name: 'Kitchen Display', icon: Monitor },
        { id: 'inventory', name: 'Inventory', icon: Package },
      ];
    } else {
      // staff
      return [
        { id: 'pos', name: 'POS System', icon: ShoppingCart },
        { id: 'kitchen', name: 'Kitchen Display', icon: Monitor },
      ];
    }
  };

  const modules = getModules();

  return (
    <aside
      className="fixed top-0 left-0 bottom-0 w-64 border-r border-gray-200 z-50"
      style={{
        background: currentRestaurant === 'prime-bacolod'
          ? 'linear-gradient(180deg, #1A1A1A 0%, #2D2D2D 100%)'
          : 'linear-gradient(180deg, #FFFFFF 0%, #F5F5F5 100%)',
      }}
    >
      <div className="h-full flex flex-col">
        {/* Logo Area */}
        <div
          className="h-16 flex items-center px-6 border-b"
          style={{
            borderColor: currentRestaurant === 'prime-bacolod' ? '#D4AF37' : '#DC143C',
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center font-bold"
              style={{
                backgroundColor: theme?.primary,
                color: currentRestaurant === 'prime-bacolod' ? '#000' : '#FFF',
              }}
            >
              DV
            </div>
            <div>
              <p
                className="font-bold text-sm leading-tight"
                style={{ color: currentRestaurant === 'prime-bacolod' ? '#D4AF37' : '#DC143C' }}
              >
                De Villa's
              </p>
              <p
                className="text-xs"
                style={{ color: currentRestaurant === 'prime-bacolod' ? '#FFFFFF' : '#666666' }}
              >
                Management
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {modules.map((module) => {
            const Icon = module.icon;
            const isActive = activeModule === module.id;
            return (
              <button
                key={module.id}
                onClick={() => onModuleChange(module.id)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all"
                style={{
                  backgroundColor: isActive
                    ? currentRestaurant === 'prime-bacolod'
                      ? '#D4AF37'
                      : '#DC143C'
                    : 'transparent',
                  color: isActive
                    ? '#FFFFFF'
                    : currentRestaurant === 'prime-bacolod'
                    ? '#CCCCCC'
                    : '#666666',
                }}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{module.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer Info */}
        <div
          className="px-6 py-4 border-t text-xs"
          style={{
            borderColor: currentRestaurant === 'prime-bacolod' ? '#D4AF37' : '#DC143C',
            color: currentRestaurant === 'prime-bacolod' ? '#888888' : '#999999',
          }}
        >
          <p>Version 1.0.0</p>
          <p className="mt-1">© 2026 De Villa's Group</p>
        </div>
      </div>
    </aside>
  );
}
