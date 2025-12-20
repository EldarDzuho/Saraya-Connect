'use client';

import * as React from 'react';
import { DashboardLayout } from '@/components/layout';
import { Button, Table, Card, Modal, Input, Alert } from '@/components/ui';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import type { Column } from '@/components/ui/Table';

interface Tag {
  id: number;
  name: string;
  slug: string;
}

function TagsContent() {
  const [tags, setTags] = React.useState<Tag[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingTag, setEditingTag] = React.useState<Tag | null>(null);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  
  const [formData, setFormData] = React.useState({
    name: '',
    slug: ''
  });
  
  const fetchTags = async () => {
    try {
      const response = await fetch('/api/pametno/tags');
      const data = await response.json();
      setTags(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching tags:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  React.useEffect(() => {
    fetchTags();
  }, []);
  
  const openModal = (tag?: Tag) => {
    if (tag) {
      setEditingTag(tag);
      setFormData({
        name: tag.name || '',
        slug: tag.slug || ''
      });
    } else {
      setEditingTag(null);
      setFormData({
        name: '',
        slug: ''
      });
    }
    setIsModalOpen(true);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const url = editingTag 
      ? `/api/pametno/tags/${editingTag.id}` 
      : '/api/pametno/tags';
    const method = editingTag ? 'PUT' : 'POST';
    
    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess(editingTag ? 'Tag ažuriran' : 'Tag kreiran');
        setIsModalOpen(false);
        fetchTags();
        setTimeout(() => setSuccess(''), 3000);
      } else {
        const data = await response.json();
        setError(data.error || 'Greška pri spremanju');
      }
    } catch {
      setError('Greška pri spremanju');
    }
  };
  
  const handleDelete = async (tag: Tag) => {
    if (!confirm(`Jeste li sigurni da želite obrisati "${tag.name}"?`)) return;
    
    try {
      const response = await fetch(`/api/pametno/tags/${tag.id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess('Tag obrisan');
        fetchTags();
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch {
      setError('Greška pri brisanju');
    }
  };
  
  const columns: Column<Tag>[] = [
    { key: 'name', header: 'Naziv' },
    { key: 'slug', header: 'Slug' },
    {
      key: 'actions',
      header: 'Akcije',
      render: (tag) => (
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" onClick={() => openModal(tag)}>
            <Pencil className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => handleDelete(tag)}>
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
          <h1 className="text-2xl font-bold text-gray-900">Tagovi</h1>
          <p className="text-gray-500 mt-1">Pametno Odabrano tagovi za proizvode</p>
        </div>
        <Button onClick={() => openModal()}>
          <Plus className="w-4 h-4 mr-2" />
          Novi tag
        </Button>
      </div>
      
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}
      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      
      <Card padding="none">
        <Table
          columns={columns}
          data={tags}
          keyExtractor={(t) => t.id}
          isLoading={isLoading}
          emptyMessage="Nema tagova"
        />
      </Card>
      
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTag ? 'Uredi tag' : 'Novi tag'}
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
          
          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>
              Odustani
            </Button>
            <Button type="submit">
              {editingTag ? 'Spremi' : 'Kreiraj'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export default function TagsPage() {
  return (
    <DashboardLayout>
      <TagsContent />
    </DashboardLayout>
  );
}
