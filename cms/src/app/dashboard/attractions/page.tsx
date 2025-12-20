'use client';

import * as React from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout';
import { Button, Table, Card, Badge, Alert } from '@/components/ui';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import type { Column } from '@/components/ui/Table';

interface Attraction {
  id: number;
  name: string;
  slug: string;
  description?: string;
  address?: string;
  featured_location?: boolean;
  categories?: { id: number; name: string }[];
}

function AttractionsContent() {
  const [attractions, setAttractions] = React.useState<Attraction[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  
  const fetchAttractions = async () => {
    try {
      const response = await fetch('/api/attractions');
      const data = await response.json();
      setAttractions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching attractions:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  React.useEffect(() => {
    fetchAttractions();
  }, []);
  
  const handleDelete = async (attraction: Attraction) => {
    if (!confirm(`Jeste li sigurni da želite obrisati "${attraction.name}"?`)) return;
    
    try {
      const response = await fetch(`/api/attractions/${attraction.id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess('Lokacija obrisana');
        fetchAttractions();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch {
      setError('Greška pri brisanju');
    }
  };
  
  const columns: Column<Attraction>[] = [
    { key: 'name', header: 'Naziv' },
    { key: 'address', header: 'Adresa' },
    { 
      key: 'categories', 
      header: 'Kategorije',
      render: (a) => a.categories?.map(c => c.name).join(', ') || '-'
    },
    { 
      key: 'featured_location', 
      header: 'Istaknuto',
      render: (a) => a.featured_location ? (
        <Badge variant="success">Da</Badge>
      ) : (
        <Badge variant="default">Ne</Badge>
      )
    },
    {
      key: 'actions',
      header: 'Akcije',
      render: (attraction) => (
        <div className="flex gap-2">
          <Link href={`/dashboard/attractions/${attraction.id}`}>
            <Button variant="ghost" size="sm">
              <Pencil className="w-4 h-4" />
            </Button>
          </Link>
          <Button variant="ghost" size="sm" onClick={() => handleDelete(attraction)}>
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
          <h1 className="text-2xl font-bold text-gray-900">Lokacije</h1>
          <p className="text-gray-500 mt-1">Turističke atrakcije i lokacije</p>
        </div>
        <Link href="/dashboard/attractions/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Nova lokacija
          </Button>
        </Link>
      </div>
      
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}
      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      
      <Card padding="none">
        <Table
          columns={columns}
          data={attractions}
          keyExtractor={(a) => a.id}
          isLoading={isLoading}
          emptyMessage="Nema lokacija"
        />
      </Card>
    </div>
  );
}

export default function AttractionsPage() {
  return (
    <DashboardLayout>
      <AttractionsContent />
    </DashboardLayout>
  );
}
