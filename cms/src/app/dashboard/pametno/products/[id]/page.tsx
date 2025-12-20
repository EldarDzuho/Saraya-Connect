'use client';

import * as React from 'react';
import { useRouter, useParams } from 'next/navigation';
import { DashboardLayout } from '@/components/layout';
import { Button, Card, CardHeader, Input, Textarea, Checkbox, ImageUpload, Select, Alert } from '@/components/ui';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { slugify } from '@/lib/utils';
import Link from 'next/link';

interface Category {
  id: number;
  name: string;
}

interface Brand {
  id: number;
  name: string;
}

interface Tag {
  id: number;
  name: string;
}

interface Collection {
  id: number;
  name: string;
}

function ProductFormContent() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  
  const [isLoading, setIsLoading] = React.useState(!isNew);
  const [isSaving, setIsSaving] = React.useState(false);
  const [error, setError] = React.useState('');
  const [success, setSuccess] = React.useState('');
  
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [brands, setBrands] = React.useState<Brand[]>([]);
  const [tags, setTags] = React.useState<Tag[]>([]);
  const [collections, setCollections] = React.useState<Collection[]>([]);
  
  const [selectedTags, setSelectedTags] = React.useState<number[]>([]);
  const [selectedCollections, setSelectedCollections] = React.useState<number[]>([]);
  
  const [formData, setFormData] = React.useState({
    name: '',
    slug: '',
    description: '',
    short_description: '',
    price: '',
    sale_price: '',
    affiliate_url: '',
    sku: '',
    category_id: '',
    brand_id: '',
    images: [] as string[],
    featured: false,
    status: 'draft'
  });
  
  React.useEffect(() => {
    const fetchData = async () => {
      // Fetch all reference data in parallel
      const [catRes, brandRes, tagRes, collRes] = await Promise.all([
        fetch('/api/pametno/categories'),
        fetch('/api/pametno/brands'),
        fetch('/api/pametno/tags'),
        fetch('/api/pametno/collections')
      ]);
      
      const [catData, brandData, tagData, collData] = await Promise.all([
        catRes.json(),
        brandRes.json(),
        tagRes.json(),
        collRes.json()
      ]);
      
      setCategories(Array.isArray(catData) ? catData : []);
      setBrands(Array.isArray(brandData) ? brandData : []);
      setTags(Array.isArray(tagData) ? tagData : []);
      setCollections(Array.isArray(collData) ? collData : []);
      
      // Fetch product if editing
      if (!isNew) {
        try {
          const response = await fetch(`/api/pametno/products/${params.id}`);
          const data = await response.json();
          
          if (data) {
            setFormData({
              name: data.name || '',
              slug: data.slug || '',
              description: data.description || '',
              short_description: data.short_description || '',
              price: data.price?.toString() || '',
              sale_price: data.sale_price?.toString() || '',
              affiliate_url: data.affiliate_url || '',
              sku: data.sku || '',
              category_id: data.category_id?.toString() || '',
              brand_id: data.brand_id?.toString() || '',
              images: data.images || [],
              featured: data.featured || false,
              status: data.status || 'draft'
            });
            
            if (data.tags) {
              setSelectedTags(data.tags.map((t: Tag) => t.id));
            }
            if (data.collections) {
              setSelectedCollections(data.collections.map((c: Collection) => c.id));
            }
          }
        } catch (error) {
          console.error('Error fetching product:', error);
          setError('Greška pri učitavanju proizvoda');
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
  
  const handleTagToggle = (tagId: number) => {
    setSelectedTags(prev =>
      prev.includes(tagId)
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    );
  };
  
  const handleCollectionToggle = (collectionId: number) => {
    setSelectedCollections(prev =>
      prev.includes(collectionId)
        ? prev.filter(id => id !== collectionId)
        : [...prev, collectionId]
    );
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSaving(true);
    
    const url = isNew ? '/api/pametno/products' : `/api/pametno/products/${params.id}`;
    const method = isNew ? 'POST' : 'PUT';
    
    try {
      const payload = {
        ...formData,
        price: formData.price ? Number(formData.price) : null,
        sale_price: formData.sale_price ? Number(formData.sale_price) : null,
        category_id: formData.category_id ? Number(formData.category_id) : null,
        brand_id: formData.brand_id ? Number(formData.brand_id) : null,
        tag_ids: selectedTags,
        collection_ids: selectedCollections
      };
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        credentials: 'include'
      });
      
      if (response.ok) {
        setSuccess('Proizvod sačuvan');
        setTimeout(() => router.push('/dashboard/pametno/products'), 1000);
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
        <Link href="/dashboard/pametno/products">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Nazad
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isNew ? 'Novi proizvod' : 'Uredi proizvod'}
          </h1>
          <p className="text-gray-500">
            {isNew ? 'Kreirajte novi proizvod' : formData.name}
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
                  label="Kratki opis"
                  value={formData.short_description}
                  onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                  rows={2}
                />
                
                <Textarea
                  label="Puni opis"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={5}
                />
              </div>
            </Card>
            
            <Card>
              <CardHeader title="Cijena i link" />
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Cijena (KM)"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  />
                  <Input
                    label="Akcijska cijena (KM)"
                    type="number"
                    step="0.01"
                    value={formData.sale_price}
                    onChange={(e) => setFormData({ ...formData, sale_price: e.target.value })}
                  />
                </div>
                
                <Input
                  label="SKU"
                  value={formData.sku}
                  onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                />
                
                <Input
                  label="Affiliate URL"
                  type="url"
                  value={formData.affiliate_url}
                  onChange={(e) => setFormData({ ...formData, affiliate_url: e.target.value })}
                  placeholder="https://"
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
                <Select
                  label="Status"
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  options={[
                    { value: 'draft', label: 'Nacrt' },
                    { value: 'published', label: 'Objavljeno' }
                  ]}
                />
                
                <Checkbox
                  label="Istaknuti proizvod"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                />
                
                <Button type="submit" className="w-full" disabled={isSaving}>
                  {isSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  {isNew ? 'Kreiraj' : 'Spremi'}
                </Button>
              </div>
            </Card>
            
            <Card>
              <CardHeader title="Kategorija i brend" />
              <div className="p-6 space-y-4">
                <Select
                  label="Kategorija"
                  value={formData.category_id}
                  onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                  options={categories.map(c => ({ value: c.id, label: c.name }))}
                  placeholder="Odaberite kategoriju"
                />
                
                <Select
                  label="Brend"
                  value={formData.brand_id}
                  onChange={(e) => setFormData({ ...formData, brand_id: e.target.value })}
                  options={brands.map(b => ({ value: b.id, label: b.name }))}
                  placeholder="Odaberite brend"
                />
              </div>
            </Card>
            
            <Card>
              <CardHeader title="Tagovi" />
              <div className="p-6">
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {tags.map((tag) => (
                    <Checkbox
                      key={tag.id}
                      label={tag.name}
                      checked={selectedTags.includes(tag.id)}
                      onChange={() => handleTagToggle(tag.id)}
                    />
                  ))}
                  {tags.length === 0 && (
                    <p className="text-gray-500 text-sm">Nema tagova</p>
                  )}
                </div>
              </div>
            </Card>
            
            <Card>
              <CardHeader title="Kolekcije" />
              <div className="p-6">
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {collections.map((coll) => (
                    <Checkbox
                      key={coll.id}
                      label={coll.name}
                      checked={selectedCollections.includes(coll.id)}
                      onChange={() => handleCollectionToggle(coll.id)}
                    />
                  ))}
                  {collections.length === 0 && (
                    <p className="text-gray-500 text-sm">Nema kolekcija</p>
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

export default function ProductFormPage() {
  return (
    <DashboardLayout>
      <ProductFormContent />
    </DashboardLayout>
  );
}
