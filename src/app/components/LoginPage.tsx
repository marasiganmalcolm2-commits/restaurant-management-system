import { useState } from 'react';
import { LogIn } from 'lucide-react';
import { mockUsers } from '../data/mockData';
import type { User } from '../types';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [selectedUser, setSelectedUser] = useState<string>('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = mockUsers.find((u) => u.id === selectedUser);
    if (user) {
      onLogin(user);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-2xl p-8">
          <div className="text-center mb-8">
            <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <LogIn className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">De Villa's Restaurant Group</h1>
            <p className="text-gray-600 mt-2">Management & Analytics System</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="user" className="block text-sm font-medium text-gray-700 mb-2">
                Select User
              </label>
              <select
                id="user"
                value={selectedUser}
                onChange={(e) => setSelectedUser(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Choose a user...</option>
                {mockUsers.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name} - {user.role.toUpperCase()}
                    {user.assignedRestaurant && ` (${user.assignedRestaurant === 'prime-bacolod' ? 'Prime Bacolod' : 'Nobunaga'})`}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={!selectedUser}
              className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 rounded-md">
            <p className="text-xs text-blue-800 font-medium mb-2">Role Access Guide:</p>
            <ul className="text-xs text-blue-700 space-y-1">
              <li><strong>Owner:</strong> Dashboard, Reports, Inventory, Forecast (Can switch restaurants)</li>
              <li><strong>Manager:</strong> POS, Inventory, Kitchen Display (Select restaurant at login)</li>
              <li><strong>Staff:</strong> POS, Kitchen Display (Select restaurant at login)</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
