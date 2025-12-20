'use client';

import * as React from 'react';
import Link from 'next/link';
import { DashboardLayout } from '@/components/layout';
import { Button, Table, Card, Badge, Alert } from '@/components/ui';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import type { Column } from '@/components/ui/Table';

interface Product {
  id: number;
  name: string;
  slug: string;
  description?: string;
  price?: number;
  status?: string;
  featured?: boolean;
  brand_name?: string;
  category_name?: string;
}

function ProductsContent() {
  const [products, setProducts] = React.useState<Product[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  
  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/pametno/products');
      const data = await response.json();
      setProducts(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  React.useEffect(() => {
    fetchProducts();
  }, []);
  
  const handleDelete = async (product: Product) => {
    if (!confirm(`Jeste li sigurni da želite obrisati "${product.name}"?`)) return;
    
    try {
      const response = await fetch(`/api/pametno/products/${product.id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess('Proizvod obrisan');
        fetchProducts();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch {
      setError('Greška pri brisanju');
    }
  };
  
  const columns: Column<Product>[] = [
    { key: 'name', header: 'Naziv' },
    { 
      key: 'price', 
      header: 'Cijena',
      render: (p) => p.price ? `${p.price} KM` : '-'
    },
    { key: 'brand_name', header: 'Brend' },
    { key: 'category_name', header: 'Kategorija' },
    { 
      key: 'status', 
      header: 'Status',
      render: (p) => (
        <Badge variant={p.status === 'published' ? 'success' : 'warning'}>
          {p.status === 'published' ? 'Objavljeno' : 'Nacrt'}
        </Badge>
      )
    },
    { 
      key: 'featured', 
      header: 'Istaknuto',
      render: (p) => p.featured ? '✓' : '-'
    },
    {
      key: 'actions',
      header: 'Akcije',
      render: (product) => (
        <div className="flex gap-2">
          <Link href={`/dashboard/pametno/products/${product.id}`}>
            <Button variant="ghost" size="sm">
              <Pencil className="w-4 h-4" />
            </Button>
          </Link>
          <Button variant="ghost" size="sm" onClick={() => handleDelete(product)}>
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
          <h1 className="text-2xl font-bold text-gray-900">Proizvodi</h1>
          <p className="text-gray-500 mt-1">Pametno Odabrano proizvodi</p>
        </div>
        <Link href="/dashboard/pametno/products/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Novi proizvod
          </Button>
        </Link>
      </div>
      
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}
      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      
      <Card padding="none">
        <Table
          columns={columns}
          data={products}
          keyExtractor={(p) => p.id}
          isLoading={isLoading}
          emptyMessage="Nema proizvoda"
        />
      </Card>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <DashboardLayout>
      <ProductsContent />
    </DashboardLayout>
  );
}
