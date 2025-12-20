'use client';

import * as React from 'react';
import { DashboardLayout } from '@/components/layout';
import { Button, Table, Card, Modal, Input, Textarea, ImageUpload, Checkbox, Alert } from '@/components/ui';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import type { Column } from '@/components/ui/Table';

interface Collection {
  id: number;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  is_active?: boolean;
}

function CollectionsContent() {
  const [collections, setCollections] = React.useState<Collection[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingCollection, setEditingCollection] = React.useState<Collection | null>(null);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  
  const [formData, setFormData] = React.useState({
    name: '',
    slug: '',
    description: '',
    image: '',
    is_active: true
  });
  
  const fetchCollections = async () => {
    try {
      const response = await fetch('/api/pametno/collections');
      const data = await response.json();
      setCollections(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching collections:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  React.useEffect(() => {
    fetchCollections();
  }, []);
  
  const openModal = (collection?: Collection) => {
    if (collection) {
      setEditingCollection(collection);
      setFormData({
        name: collection.name || '',
        slug: collection.slug || '',
        description: collection.description || '',
        image: collection.image || '',
        is_active: collection.is_active !== false
      });
    } else {
      setEditingCollection(null);
      setFormData({
        name: '',
        slug: '',
        description: '',
        image: '',
        is_active: true
      });
    }
    setIsModalOpen(true);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const url = editingCollection 
      ? `/api/pametno/collections/${editingCollection.id}` 
      : '/api/pametno/collections';
    const method = editingCollection ? 'PUT' : 'POST';
    
    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess(editingCollection ? 'Kolekcija ažurirana' : 'Kolekcija kreirana');
        setIsModalOpen(false);
        fetchCollections();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        const data = await response.json();
        setError(data.error || 'Greška pri spremanju');
      }
    } catch {
      setError('Greška pri spremanju');
    }
  };
  
  const handleDelete = async (collection: Collection) => {
    if (!confirm(`Jeste li sigurni da želite obrisati "${collection.name}"?`)) return;
    
    try {
      const response = await fetch(`/api/pametno/collections/${collection.id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess('Kolekcija obrisana');
        fetchCollections();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch {
      setError('Greška pri brisanju');
    }
  };
  
  const columns: Column<Collection>[] = [
    { key: 'name', header: 'Naziv' },
    { key: 'slug', header: 'Slug' },
    { 
      key: 'is_active', 
      header: 'Aktivna',
      render: (c) => c.is_active !== false ? '✓' : '-'
    },
    {
      key: 'actions',
      header: 'Akcije',
      render: (collection) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => openModal(collection)}>
            <Pencil className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleDelete(collection)}>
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
          <h1 className="text-2xl font-bold text-gray-900">Kolekcije</h1>
          <p className="text-gray-500 mt-1">Pametno Odabrano kolekcije proizvoda</p>
        </div>
        <Button onClick={() => openModal()}>
          <Plus className="w-4 h-4 mr-2" />
          Nova kolekcija
        </Button>
      </div>
      
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}
      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      
      <Card padding="none">
        <Table
          columns={columns}
          data={collections}
          keyExtractor={(c) => c.id}
          isLoading={isLoading}
          emptyMessage="Nema kolekcija"
        />
      </Card>
      
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCollection ? 'Uredi kolekciju' : 'Nova kolekcija'}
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
          />
          
          <Textarea
            label="Opis"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
          
          <ImageUpload
            label="Slika"
            value={formData.image}
            onChange={(value) => setFormData({ ...formData, image: value as string })}
          />
          
          <Checkbox
            label="Aktivna kolekcija"
            checked={formData.is_active}
            onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
          />
          
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>
              Odustani
            </Button>
            <Button type="submit">
              {editingCollection ? 'Spremi' : 'Kreiraj'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default function CollectionsPage() {
  return (
    <DashboardLayout>
      <CollectionsContent />
    </DashboardLayout>
  );
}
