'use client';

import * as React from 'react';
import { useRouter, useParams } from 'next/navigation';
import { DashboardLayout } from '@/components/layout';
import { Button, Input, Textarea, Select, Checkbox, ImageUpload, Card, CardHeader, Alert } from '@/components/ui';
import { ArrowLeft, Save } from 'lucide-react';

interface Category {
  id: number;
  name: string;
}

interface Type {
  id: number;
  name: string;
  category_id?: number;
}

interface Section {
  id: number;
  name: string;
}

interface Brand {
  id: number;
  name: string;
}

function BusinessFormContent() {
  const router = useRouter();
  const params = useParams();
  const isEditing = params.id !== 'new';
  
  const [isLoading, setIsLoading] = React.useState(isEditing);
  const [isSaving, setIsSaving] = React.useState(false);
  const [error, setError] = React.useState('');
  
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [types, setTypes] = React.useState<Type[]>([]);
  const [sections, setSections] = React.useState<Section[]>([]);
  const [brands, setBrands] = React.useState<Brand[]>([]);
  
  const [formData, setFormData] = React.useState({
    name: '',
    slug: '',
    description: '',
    address: '',
    location: '',
    telephone: '',
    email: '',
    website: '',
    working_hours: '',
    price_range: '',
    media: [] as string[],
    rating: 0,
    featured_business: false,
    brand_id: '',
    category_ids: [] as number[],
    type_ids: [] as number[],
    section_ids: [] as number[],
    display_order: 0
  });
  
  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes, typesRes, sectionsRes, brandsRes] = await Promise.all([
          fetch('/api/categories'),
          fetch('/api/types'),
          fetch('/api/sections'),
          fetch('/api/brands')
        ]);
        
        const [categoriesData, typesData, sectionsData, brandsData] = await Promise.all([
          categoriesRes.json(),
          typesRes.json(),
          sectionsRes.json(),
          brandsRes.json()
        ]);
        
        setCategories(Array.isArray(categoriesData) ? categoriesData : []);
        setTypes(Array.isArray(typesData) ? typesData : []);
        setSections(Array.isArray(sectionsData) ? sectionsData : []);
        setBrands(Array.isArray(brandsData) ? brandsData : []);
        
        if (isEditing) {
          const businessRes = await fetch(`/api/businesses/${params.id}`);
          if (businessRes.ok) {
            const business = await businessRes.json();
            setFormData({
              name: business.name || '',
              slug: business.slug || '',
              description: business.description || '',
              address: business.address || '',
              location: business.location || '',
              telephone: business.telephone || '',
              email: business.email || '',
              website: business.website || '',
              working_hours: business.working_hours || '',
              price_range: business.price_range || '',
              media: business.media || [],
              rating: business.rating || 0,
              featured_business: business.featured_business || false,
              brand_id: business.brand_id?.toString() || '',
              category_ids: business.categories?.map((c: Category) => c.id) || [],
              type_ids: business.types?.map((t: Type) => t.id) || [],
              section_ids: business.sections?.map((s: Section) => s.id) || [],
              display_order: business.display_order || 0
            });
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchData();
  }, [isEditing, params.id]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSaving(true);
    
    const url = isEditing ? `/api/businesses/${params.id}` : '/api/businesses';
    const method = isEditing ? 'PUT' : 'POST';
    
    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          brand_id: formData.brand_id ? Number(formData.brand_id) : null
        }),
        credentials: 'include'
      });
      
      if (response.ok) {
        router.push('/dashboard/businesses');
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
  
  const toggleArrayItem = (arr: number[], item: number) => {
    return arr.includes(item) ? arr.filter(i => i !== item) : [...arr, item];
  };
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" />
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEditing ? 'Uredi biznis' : 'Novi biznis'}
          </h1>
        </div>
      </div>
      
      {error && <Alert type="error" onClose={() => setError('')}>{error}</Alert>}
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader title="Osnovne informacije" />
              
              <div className="space-y-4">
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
                  className="min-h-[150px]"
                />
              </div>
            </Card>
            
            <Card>
              <CardHeader title="Kontakt informacije" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="Adresa"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
                
                <Input
                  label="Lokacija (koordinate)"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="43.8563, 18.4131"
                />
                
                <Input
                  label="Telefon"
                  value={formData.telephone}
                  onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                />
                
                <Input
                  label="Email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                
                <Input
                  label="Web stranica"
                  type="url"
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                />
                
                <Input
                  label="Radno vrijeme"
                  value={formData.working_hours}
                  onChange={(e) => setFormData({ ...formData, working_hours: e.target.value })}
                  placeholder="Pon-Pet: 08-17h"
                />
              </div>
            </Card>
            
            <Card>
              <CardHeader title="Slike" />
              <ImageUpload
                value={formData.media}
                onChange={(value) => setFormData({ ...formData, media: value as string[] })}
                multiple
              />
            </Card>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader title="Status" />
              
              <div className="space-y-4">
                <Checkbox
                  label="Istaknuti biznis"
                  checked={formData.featured_business}
                  onChange={(e) => setFormData({ ...formData, featured_business: e.target.checked })}
                />
                
                <Select
                  label="Cjenovni rang"
                  value={formData.price_range}
                  onChange={(e) => setFormData({ ...formData, price_range: e.target.value })}
                  options={[
                    { value: '€', label: '€ - Jeftino' },
                    { value: '€€', label: '€€ - Srednje' },
                    { value: '€€€', label: '€€€ - Skupo' },
                    { value: '€€€€', label: '€€€€ - Luksuzno' }
                  ]}
                  placeholder="Odaberi"
                />
                
                <Input
                  label="Redoslijed prikaza"
                  type="number"
                  value={formData.display_order}
                  onChange={(e) => setFormData({ ...formData, display_order: Number(e.target.value) })}
                />
              </div>
            </Card>
            
            <Card>
              <CardHeader title="Brend" />
              <Select
                value={formData.brand_id}
                onChange={(e) => setFormData({ ...formData, brand_id: e.target.value })}
                options={brands.map(b => ({ value: b.id, label: b.name }))}
                placeholder="Odaberi brend"
              />
            </Card>
            
            <Card>
              <CardHeader title="Kategorije" />
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {categories.map(cat => (
                  <Checkbox
                    key={cat.id}
                    label={cat.name}
                    checked={formData.category_ids.includes(cat.id)}
                    onChange={() => setFormData({ 
                      ...formData, 
                      category_ids: toggleArrayItem(formData.category_ids, cat.id) 
                    })}
                  />
                ))}
              </div>
            </Card>
            
            <Card>
              <CardHeader title="Sekcije" />
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {sections.map(section => (
                  <Checkbox
                    key={section.id}
                    label={section.name}
                    checked={formData.section_ids.includes(section.id)}
                    onChange={() => setFormData({ 
                      ...formData, 
                      section_ids: toggleArrayItem(formData.section_ids, section.id) 
                    })}
                  />
                ))}
              </div>
            </Card>
            
            <Button type="submit" className="w-full" isLoading={isSaving}>
              <Save className="w-4 h-4 mr-2" />
              {isEditing ? 'Spremi promjene' : 'Kreiraj biznis'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function BusinessFormPage() {
  return (
    <DashboardLayout>
      <BusinessFormContent />
    </DashboardLayout>
  );
}
