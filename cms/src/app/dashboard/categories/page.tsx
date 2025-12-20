'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/layout';
import { Button, Table, Card, CardHeader, Modal, Input, Textarea, ImageUpload, Checkbox, Alert } from '@/components/ui';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import type { Column } from '@/components/ui/Table';

interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  image?: string;
  featured_category?: boolean;
  display_order?: number;
}

function CategoriesContent() {
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingCategory, setEditingCategory] = React.useState<Category | null>(null);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  
  const [formData, setFormData] = React.useState({
    name: '',
    slug: '',
    description: '',
    icon: '',
    image: '',
    featured_category: false,
    display_order: 0
  });
  
  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      const data = await response.json();
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  React.useEffect(() => {
    fetchCategories();
  }, []);
  
  const openModal = (category?: Category) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name || '',
        slug: category.slug || '',
        description: category.description || '',
        icon: category.icon || '',
        image: category.image || '',
        featured_category: category.featured_category || false,
        display_order: category.display_order || 0
      });
    } else {
      setEditingCategory(null);
      setFormData({
        name: '',
        slug: '',
        description: '',
        icon: '',
        image: '',
        featured_category: false,
        display_order: 0
      });
    }
    setIsModalOpen(true);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const url = editingCategory 
      ? `/api/categories/${editingCategory.id}` 
      : '/api/categories';
    const method = editingCategory ? 'PUT' : 'POST';
    
    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess(editingCategory ? 'Kategorija ažurirana' : 'Kategorija kreirana');
        setIsModalOpen(false);
        fetchCategories();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        const data = await response.json();
        setError(data.error || 'Greška pri spremanju');
      }
    } catch {
      setError('Greška pri spremanju');
    }
  };
  
  const handleDelete = async (category: Category) => {
    if (!confirm(`Jeste li sigurni da želite obrisati "${category.name}"?`)) return;
    
    try {
      const response = await fetch(`/api/categories/${category.id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess('Kategorija obrisana');
        fetchCategories();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch {
      setError('Greška pri brisanju');
    }
  };
  
  const columns: Column<Category>[] = [
    { key: 'name', header: 'Naziv' },
    { key: 'slug', header: 'Slug' },
    { 
      key: 'featured_category', 
      header: 'Istaknuta',
      render: (cat) => cat.featured_category ? '✓' : '-'
    },
    { 
      key: 'display_order', 
      header: 'Redoslijed',
      render: (cat) => cat.display_order || 0
    },
    {
      key: 'actions',
      header: 'Akcije',
      render: (cat) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => openModal(cat)}>
            <Pencil className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleDelete(cat)}>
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
          <h1 className="text-2xl font-bold text-gray-900">Kategorije</h1>
          <p className="text-gray-500 mt-1">Upravljanje kategorijama za Explore Sarajevo</p>
        </div>
        <Button onClick={() => openModal()}>
          <Plus className="w-4 h-4 mr-2" />
          Nova kategorija
        </Button>
      </div>
      
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}
      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      
      <Card padding="none">
        <Table
          columns={columns}
          data={categories}
          keyExtractor={(cat) => cat.id}
          isLoading={isLoading}
          emptyMessage="Nema kategorija"
        />
      </Card>
      
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCategory ? 'Uredi kategoriju' : 'Nova kategorija'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Naziv"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
          
          <Input
            label="Slug"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            helperText="URL-friendly verzija naziva"
          />
          
          <Textarea
            label="Opis"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          
          <Input
            label="Ikona"
            value={formData.icon}
            onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
          />
          
          <ImageUpload
            label="Slika"
            value={formData.image}
            onChange={(value) => setFormData({ ...formData, image: value as string })}
          />
          
          <Input
            label="Redoslijed"
            type="number"
            value={formData.display_order}
            onChange={(e) => setFormData({ ...formData, display_order: Number(e.target.value) })}
          />
          
          <Checkbox
            label="Istaknuta kategorija"
            checked={formData.featured_category}
            onChange={(e) => setFormData({ ...formData, featured_category: e.target.checked })}
          />
          
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>
              Odustani
            </Button>
            <Button type="submit">
              {editingCategory ? 'Spremi' : 'Kreiraj'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default function CategoriesPage() {
  return (
    <DashboardLayout>
      <CategoriesContent />
    </DashboardLayout>
  );
}
