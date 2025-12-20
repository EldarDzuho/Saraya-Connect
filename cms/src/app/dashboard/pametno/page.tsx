'use client';

import * as React from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout';
import { Card, CardHeader } from '@/components/ui';
import { Package, Tags, Bookmark, FolderOpen, Layers } from 'lucide-react';

interface StatCard {
  title: string;
  value: number;
  icon: React.ReactNode;
  href: string;
  color: string;
}

function PametnoContent() {
  const [stats, setStats] = React.useState({
    products: 0,
    categories: 0,
    brands: 0,
    tags: 0,
    collections: 0
  });
  const [isLoading, setIsLoading] = React.useState(true);
  
  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const [products, categories, brands, tags, collections] = await Promise.all([
          fetch('/api/pametno/products').then(r => r.json()),
          fetch('/api/pametno/categories').then(r => r.json()),
          fetch('/api/pametno/brands').then(r => r.json()),
          fetch('/api/pametno/tags').then(r => r.json()),
          fetch('/api/pametno/collections').then(r => r.json())
        ]);
        
        setStats({
          products: Array.isArray(products) ? products.length : 0,
          categories: Array.isArray(categories) ? categories.length : 0,
          brands: Array.isArray(brands) ? brands.length : 0,
          tags: Array.isArray(tags) ? tags.length : 0,
          collections: Array.isArray(collections) ? collections.length : 0
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchStats();
  }, []);
  
  const statCards: StatCard[] = [
    {
      title: 'Proizvodi',
      value: stats.products,
      icon: <Package className="w-8 h-8" />,
      href: '/dashboard/pametno/products',
      color: 'bg-blue-500'
    },
    {
      title: 'Kategorije',
      value: stats.categories,
      icon: <FolderOpen className="w-8 h-8" />,
      href: '/dashboard/pametno/categories',
      color: 'bg-green-500'
    },
    {
      title: 'Brendovi',
      value: stats.brands,
      icon: <Bookmark className="w-8 h-8" />,
      href: '/dashboard/pametno/brands',
      color: 'bg-purple-500'
    },
    {
      title: 'Tagovi',
      value: stats.tags,
      icon: <Tags className="w-8 h-8" />,
      href: '/dashboard/pametno/tags',
      color: 'bg-yellow-500'
    },
    {
      title: 'Kolekcije',
      value: stats.collections,
      icon: <Layers className="w-8 h-8" />,
      href: '/dashboard/pametno/collections',
      color: 'bg-pink-500'
    }
  ];
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Pametno Odabrano</h1>
        <p className="text-gray-500 mt-1">Upravljanje proizvodima i sadržajem</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {statCards.map((card) => (
          <Link key={card.title} href={card.href}>
            <Card className="hover:shadow-lg transition-shadow cursor-pointer">
              <div className="p-6">
                <div className={`${card.color} text-white rounded-lg p-3 w-fit mb-4`}>
                  {card.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{card.title}</h3>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {isLoading ? '-' : card.value}
                </p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Brze akcije" />
          <div className="p-6">
            <div className="space-y-3">
              <Link 
                href="/dashboard/pametno/products/new"
                className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Package className="w-5 h-5 text-blue-500" />
                  <span className="font-medium">Dodaj novi proizvod</span>
                </div>
              </Link>
              <Link 
                href="/dashboard/pametno/categories"
                className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FolderOpen className="w-5 h-5 text-green-500" />
                  <span className="font-medium">Upravljaj kategorijama</span>
                </div>
              </Link>
              <Link 
                href="/dashboard/pametno/brands"
                className="block p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Bookmark className="w-5 h-5 text-purple-500" />
                  <span className="font-medium">Upravljaj brendovima</span>
                </div>
              </Link>
            </div>
          </div>
        </Card>
        
        <Card>
          <CardHeader title="O Pametno Odabrano" />
          <div className="p-6">
            <p className="text-gray-600 mb-4">
              Pametno Odabrano je platforma za pametne kupce koja pomaže korisnicima 
              da pronađu najbolje proizvode po najboljim cijenama.
            </p>
            <p className="text-gray-600">
              Koristite ovaj panel za upravljanje proizvodima, kategorijama, brendovima,
              tagovima i kolekcijama.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function PametnoPage() {
  return (
    <DashboardLayout>
      <PametnoContent />
    </DashboardLayout>
  );
}
