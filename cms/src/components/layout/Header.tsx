'use client';

import * as React from 'react';
import { useAuth } from '@/lib/auth-context';
import { Bell, User } from 'lucide-react';

export function Header() {
  const { user } = useAuth();
  
  return (
    <header className="h-16 bg-white border-b px-6 flex items-center justify-between">
      <div>
        {/* Page title can be added here via context or props */}
      </div>
      
      <div className="flex items-center gap-4">
        <button className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100">
          <Bell className="w-5 h-5" />
        </button>
        
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-gray-700">
            {user?.email || 'Admin'}
          </span>
        </div>
      </div>
    </header>
  );
}
