'use client';

import * as React from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout';
import { Button, Table, Card, Badge, Alert } from '@/components/ui';
import { Plus, Pencil, Trash2, Eye } from 'lucide-react';
import type { Column } from '@/components/ui/Table';

interface Business {
  id: number;
  name: string;
  slug: string;
  description?: string;
  address?: string;
  featured_business?: boolean;
  brand_name?: string;
  categories?: { id: number; name: string }[];
}

function BusinessesContent() {
  const [businesses, setBusinesses] = React.useState<Business[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  
  const fetchBusinesses = async () => {
    try {
      const response = await fetch('/api/businesses');
      const data = await response.json();
      setBusinesses(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching businesses:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  React.useEffect(() => {
    fetchBusinesses();
  }, []);
  
  const handleDelete = async (business: Business) => {
    if (!confirm(`Jeste li sigurni da želite obrisati "${business.name}"?`)) return;
    
    try {
      const response = await fetch(`/api/businesses/${business.id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess('Biznis obrisan');
        fetchBusinesses();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch {
      setError('Greška pri brisanju');
    }
  };
  
  const columns: Column<Business>[] = [
    { key: 'name', header: 'Naziv' },
    { key: 'address', header: 'Adresa' },
    { 
      key: 'categories', 
      header: 'Kategorije',
      render: (b) => b.categories?.map(c => c.name).join(', ') || '-'
    },
    { 
      key: 'brand_name', 
      header: 'Brend',
      render: (b) => b.brand_name || '-'
    },
    { 
      key: 'featured_business', 
      header: 'Istaknuto',
      render: (b) => b.featured_business ? (
        <Badge variant="success">Da</Badge>
      ) : (
        <Badge variant="default">Ne</Badge>
      )
    },
    {
      key: 'actions',
      header: 'Akcije',
      render: (business) => (
        <div className="flex gap-2">
          <Link href={`/dashboard/businesses/${business.id}`}>
            <Button variant="ghost" size="sm">
              <Pencil className="w-4 h-4" />
            </Button>
          </Link>
          <Button variant="ghost" size="sm" onClick={() => handleDelete(business)}>
            <Trash2 className="w-4 h-4 text-red-500" />
          </Button>
        </div>
      )
    }
  ];
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Biznisi</h1>
          <p className="text-gray-500 mt-1">Upravljanje biznisima za Explore Sarajevo</p>
        </div>
        <Link href="/dashboard/businesses/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Novi biznis
          </Button>
        </Link>
      </div>
      
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}
      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      
      <Card padding="none">
        <Table
          columns={columns}
          data={businesses}
          keyExtractor={(b) => b.id}
          isLoading={isLoading}
          emptyMessage="Nema biznisa"
        />
      </Card>
    </div>
  );
}

export default function BusinessesPage() {
  return (
    <DashboardLayout>
      <BusinessesContent />
    </DashboardLayout>
  );
}
