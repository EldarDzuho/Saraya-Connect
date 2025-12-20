'use client';

import * as React from 'react';
import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader } from '@/components/ui';
import { 
  Building2, 
  MapPin, 
  Calendar, 
  Package, 
  TrendingUp,
  Users,
  Eye,
  Activity
} from 'lucide-react';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: React.ElementType;
  trend?: string;
  color: string;
}

function StatCard({ title, value, icon: Icon, trend, color }: StatCardProps) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="mt-1 text-3xl font-bold text-gray-900">{value}</p>
          {trend && (
            <p className="mt-1 text-sm text-green-600 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              {trend}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </Card>
  );
}

function DashboardContent() {
  const [stats, setStats] = React.useState({
    businesses: 0,
    attractions: 0,
    events: 0,
    products: 0
  });
  const [isLoading, setIsLoading] = React.useState(true);
  
  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const [businessesRes, attractionsRes, eventsRes, productsRes] = await Promise.all([
          fetch('/api/businesses'),
          fetch('/api/attractions'),
          fetch('/api/events'),
          fetch('/api/pametno/products')
        ]);
        
        const [businesses, attractions, events, products] = await Promise.all([
          businessesRes.json(),
          attractionsRes.json(),
          eventsRes.json(),
          productsRes.json()
        ]);
        
        setStats({
          businesses: Array.isArray(businesses) ? businesses.length : 0,
          attractions: Array.isArray(attractions) ? attractions.length : 0,
          events: Array.isArray(events) ? events.length : 0,
          products: Array.isArray(products) ? products.length : 0
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchStats();
  }, []);
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 mt-1">Pregled svih podataka</p>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Biznisi"
          value={stats.businesses}
          icon={Building2}
          color="bg-blue-500"
        />
        <StatCard
          title="Lokacije"
          value={stats.attractions}
          icon={MapPin}
          color="bg-green-500"
        />
        <StatCard
          title="Događaji"
          value={stats.events}
          icon={Calendar}
          color="bg-purple-500"
        />
        <StatCard
          title="Proizvodi"
          value={stats.products}
          icon={Package}
          color="bg-orange-500"
        />
      </div>
      
      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader 
            title="Explore Sarajevo" 
            description="Upravljanje sadržajem za Explore Sarajevo"
          />
          <div className="grid grid-cols-2 gap-3">
            <a 
              href="/dashboard/businesses" 
              className="p-4 rounded-lg border hover:bg-gray-50 text-center transition-colors"
            >
              <Building2 className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <span className="text-sm font-medium">Biznisi</span>
            </a>
            <a 
              href="/dashboard/attractions" 
              className="p-4 rounded-lg border hover:bg-gray-50 text-center transition-colors"
            >
              <MapPin className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <span className="text-sm font-medium">Lokacije</span>
            </a>
            <a 
              href="/dashboard/events" 
              className="p-4 rounded-lg border hover:bg-gray-50 text-center transition-colors"
            >
              <Calendar className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <span className="text-sm font-medium">Događaji</span>
            </a>
            <a 
              href="/dashboard/categories" 
              className="p-4 rounded-lg border hover:bg-gray-50 text-center transition-colors"
            >
              <Activity className="w-8 h-8 mx-auto mb-2 text-orange-600" />
              <span className="text-sm font-medium">Kategorije</span>
            </a>
          </div>
        </Card>
        
        <Card>
          <CardHeader 
            title="Pametno Odabrano" 
            description="Upravljanje proizvodima za Pametno Odabrano"
          />
          <div className="grid grid-cols-2 gap-3">
            <a 
              href="/dashboard/pametno/products" 
              className="p-4 rounded-lg border hover:bg-gray-50 text-center transition-colors"
            >
              <Package className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <span className="text-sm font-medium">Proizvodi</span>
            </a>
            <a 
              href="/dashboard/pametno/categories" 
              className="p-4 rounded-lg border hover:bg-gray-50 text-center transition-colors"
            >
              <Activity className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <span className="text-sm font-medium">Kategorije</span>
            </a>
            <a 
              href="/dashboard/pametno/brands" 
              className="p-4 rounded-lg border hover:bg-gray-50 text-center transition-colors"
            >
              <Users className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <span className="text-sm font-medium">Brendovi</span>
            </a>
            <a 
              href="/dashboard/pametno/collections" 
              className="p-4 rounded-lg border hover:bg-gray-50 text-center transition-colors"
            >
              <Eye className="w-8 h-8 mx-auto mb-2 text-orange-600" />
              <span className="text-sm font-medium">Kolekcije</span>
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardContent />
    </DashboardLayout>
  );
}
