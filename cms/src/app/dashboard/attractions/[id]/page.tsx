'use client';

import * as React from 'react';
import { useRouter, useParams } from 'next/navigation';
import { DashboardLayout } from '@/components/layout';
import { Button, Card, CardHeader, Input, Textarea, Checkbox, ImageUpload, Alert } from '@/components/ui';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { slugify } from '@/lib/utils';
import Link from 'next/link';

interface Category {
  id: number;
  name: string;
}

function AttractionFormContent() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  
  const [isLoading, setIsLoading] = React.useState(!isNew);
  const [isSaving, setIsSaving] = React.useState(false);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [selectedCategories, setSelectedCategories] = React.useState<number[]>([]);
  
  const [formData, setFormData] = React.useState({
    name: '',
    slug: '',
    description: '',
    address: '',
    latitude: '',
    longitude: '',
    phone: '',
    email: '',
    website: '',
    working_hours: '',
    image: '',
    images: [] as string[],
    featured_location: false,
    display_order: 0
  });
  
  React.useEffect(() => {
    const fetchData = async () => {
      // Fetch categories
      try {
        const catResponse = await fetch('/api/categories');
        const catData = await catResponse.json();
        setCategories(Array.isArray(catData) ? catData : []);
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
      
      // Fetch attraction if editing
      if (!isNew) {
        try {
          const response = await fetch(`/api/attractions/${params.id}`);
          const data = await response.json();
          
          if (data) {
            setFormData({
              name: data.name || '',
              slug: data.slug || '',
              description: data.description || '',
              address: data.address || '',
              latitude: data.latitude?.toString() || '',
              longitude: data.longitude?.toString() || '',
              phone: data.phone || '',
              email: data.email || '',
              website: data.website || '',
              working_hours: data.working_hours || '',
              image: data.image || '',
              images: data.images || [],
              featured_location: data.featured_location || false,
              display_order: data.display_order || 0
            });
            
            if (data.categories) {
              setSelectedCategories(data.categories.map((c: Category) => c.id));
            }
          }
        } catch (error) {
          console.error('Error fetching attraction:', error);
          setError('Greška pri učitavanju lokacije');
        }
      }
      
      setIsLoading(false);
    };
    
    fetchData();
  }, [isNew, params.id]);
  
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    setFormData({
      ...formData,
      name,
      slug: isNew ? slugify(name) : formData.slug
    });
  };
  
  const handleCategoryToggle = (categoryId: number) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSaving(true);
    
    const url = isNew ? '/api/attractions' : `/api/attractions/${params.id}`;
    const method = isNew ? 'POST' : 'PUT';
    
    try {
      const payload = {
        ...formData,
        latitude: formData.latitude ? Number(formData.latitude) : null,
        longitude: formData.longitude ? Number(formData.longitude) : null,
        category_ids: selectedCategories
      };
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess('Lokacija sačuvana');
        setTimeout(() => router.push('/dashboard/attractions'), 1000);
      } else {
        const data = await response.json();
        setError(data.error || 'Greška pri spremanju');
      }
    } catch {
      setError('Greška pri spremanju');
    } finally {
      setIsSaving(false);
    }
  };
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/attractions">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Nazad
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isNew ? 'Nova lokacija' : 'Uredi lokaciju'}
          </h1>
          <p className="text-gray-500">
            {isNew ? 'Kreirajte novu turističku lokaciju' : formData.name}
          </p>
        </div>
      </div>
      
      {success && <Alert type="success" onClose={() => setSuccess('')}>{success}</Alert>}
      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader title="Osnovne informacije" />
              <div className="p-6 space-y-4">
                <Input
                  label="Naziv"
                  value={formData.name}
                  onChange={handleNameChange}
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
                  rows={5}
                />
              </div>
            </Card>
            
            <Card>
              <CardHeader title="Lokacija i kontakt" />
              <div className="p-6 space-y-4">
                <Input
                  label="Adresa"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Latitude"
                    type="number"
                    step="any"
                    value={formData.latitude}
                    onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                  />
                  <Input
                    label="Longitude"
                    type="number"
                    step="any"
                    value={formData.longitude}
                    onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Telefon"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                
                <Input
                  label="Web stranica"
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://"
                />
                
                <Input
                  label="Radno vrijeme"
                  value={formData.working_hours}
                  onChange={(e) => setFormData({ ...formData, working_hours: e.target.value })}
                  placeholder="npr. Pon-Pet 09:00-17:00"
                />
              </div>
            </Card>
            
            <Card>
              <CardHeader title="Slike" />
              <div className="p-6">
                <ImageUpload
                  label="Galerija slika"
                  value={formData.images}
                  onChange={(value) => setFormData({ ...formData, images: value as string[] })}
                  multiple
                />
              </div>
            </Card>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader title="Objavljivanje" />
              <div className="p-6 space-y-4">
                <Checkbox
                  label="Istaknuta lokacija"
                  checked={formData.featured_location}
                  onChange={(e) => setFormData({ ...formData, featured_location: e.target.checked })}
                  hint="Prikazuje se na početnoj stranici"
                />
                
                <Input
                  label="Redoslijed prikaza"
                  type="number"
                  value={formData.display_order}
                  onChange={(e) => setFormData({ ...formData, display_order: Number(e.target.value) })}
                />
                
                <Button type="submit" className="w-full" disabled={isSaving}>
                  {isSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  {isNew ? 'Kreiraj' : 'Spremi'}
                </Button>
              </div>
            </Card>
            
            <Card>
              <CardHeader title="Kategorije" />
              <div className="p-6">
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {categories.map((cat) => (
                    <Checkbox
                      key={cat.id}
                      label={cat.name}
                      checked={selectedCategories.includes(cat.id)}
                      onChange={() => handleCategoryToggle(cat.id)}
                    />
                  ))}
                  {categories.length === 0 && (
                    <p className="text-gray-500 text-sm">Nema kategorija</p>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function AttractionFormPage() {
  return (
    <DashboardLayout>
      <AttractionFormContent />
    </DashboardLayout>
  );
}
