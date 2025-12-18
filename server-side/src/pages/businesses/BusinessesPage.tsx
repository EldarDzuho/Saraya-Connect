import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Star, Image as ImageIcon, GripVertical } from 'lucide-react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Modal } from '@/components/ui/Modal';
import { businessesApi } from '@/api/businessesApi';
import { brandsApi } from '@/api/brandsApi';
import { categoriesApi } from '@/api/categoriesApi';
import { typesApi } from '@/api/typesApi';
import { sectionsApi, Section } from '@/api/sectionsApi';
import type { Business, Brand, Category, Type } from '@/types/content';

// Sortable row component
function SortableRow({ 
  business, 
  getBrandName,
  onEdit, 
  onDelete,
  onView,
}: { 
  business: Business; 
  getBrandName: (id: any) => string;
  onEdit: () => void; 
  onDelete: () => void;
  onView: () => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: business.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <tr ref={setNodeRef} style={style} className="hover:bg-gray-50 cursor-pointer" onClick={() => onView()}>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
        <div {...attributes} {...listeners} className="cursor-move">
          <GripVertical className="h-5 w-5" />
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        {business.name}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {getBrandName(business.brand_id)}
      </td>
      <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
        {business.address || '-'}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {business.rating ? (
          <span className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 mr-1 fill-current" />
            {business.rating}
          </span>
        ) : (
          '-'
        )}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {business.featured_business ? (
          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">
            Featured
          </span>
        ) : (
          '-'
        )}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {business.media ? (
          <ImageIcon className="h-5 w-5 text-green-500" />
        ) : (
          '-'
        )}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <button
          onClick={(e) => { e.stopPropagation(); onEdit(); }}
          className="text-blue-600 hover:text-blue-900 mr-4"
        >
          <Pencil className="h-4 w-4 inline" />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="text-red-600 hover:text-red-900"
        >
          <Trash2 className="h-4 w-4 inline" />
        </button>
      </td>
    </tr>
  );
}

// Plain non-draggable row used on mobile
function PlainRow({ business, getBrandName, onEdit, onDelete, onView }: { business: Business; getBrandName: (id: any) => string; onEdit: () => void; onDelete: () => void; onView: () => void }) {
  return (
    <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => onView()}>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
        <div className="text-gray-300">
          <GripVertical className="h-5 w-5" />
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{business.name}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{getBrandName(business.brand_id)}</td>
      <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{business.address || '-'}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{business.rating ? (<span className="flex items-center"><Star className="h-4 w-4 text-yellow-400 mr-1 fill-current" />{business.rating}</span>) : ('-')}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{business.featured_business ? (<span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">Featured</span>) : ('-')}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{business.media ? (<ImageIcon className="h-5 w-5 text-green-500" />) : ('-')}</td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <button onClick={(e) => { e.stopPropagation(); onEdit(); }} className="text-blue-600 hover:text-blue-900 mr-4"><Pencil className="h-4 w-4 inline" /></button>
        <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="text-red-600 hover:text-red-900"><Trash2 className="h-4 w-4 inline" /></button>
      </td>
    </tr>
  );
}

export default function BusinessesPage() {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [types, setTypes] = useState<Type[]>([]);
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBusiness, setEditingBusiness] = useState<Business | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    brand_id: '',
    address: '',
    location: '',
    rating: '',
    working_hours: '',
    media: null as File | null,
    telephone: '',
    website: '',
    description: '',
    featured_business: false,
    category_relationships: [] as { id: number; is_highlight: boolean; is_premium: boolean }[],
    type_relationships: [] as { id: number; is_highlight: boolean; is_premium: boolean }[],
    section_relationships: [] as { id: number; is_highlight: boolean; is_premium: boolean }[],
    price_range: '',
    email: '',
  });
  const [saving, setSaving] = useState(false);
  
  const [viewBusiness, setViewBusiness] = useState<Business | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [businessesData, brandsData, categoriesData, typesData, sectionsData] = await Promise.all([
        businessesApi.getAll(),
        brandsApi.getAll(),
        categoriesApi.getAll(),
        typesApi.getAll(),
        sectionsApi.getAll(),
      ]);
      setBusinesses(businessesData);
      setBrands(brandsData);
      setCategories(categoriesData);
      setTypes(typesData);
      setSections(sectionsData);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (business?: Business) => {
    if (business) {
      console.log('Opening modal with business:', business);
      console.log('Category IDs:', business.category_ids);
      console.log('Type IDs:', business.type_ids);
      console.log('Media:', business.media);
      setEditingBusiness(business);
      setFormData({
        name: business.name,
        slug: business.slug || '',
        brand_id: business.brand_id?.toString() || '',
        address: business.address || '',
        location: business.location || '',
        rating: business.rating?.toString() || '',
        working_hours: business.working_hours || '',
        media: null,
        telephone: business.telephone || '',
        website: business.website || '',
        description: business.description || '',
        featured_business: business.featured_business || false,
        category_relationships: (business.categories || []).map(c => ({
          id: c.id,
          is_highlight: c.is_highlight || false,
          is_premium: c.is_premium || false
        })),
        type_relationships: (business.types || []).map(t => ({
          id: t.id,
          is_highlight: t.is_highlight || false,
          is_premium: t.is_premium || false
        })),
        section_relationships: (business.sections || []).map(s => ({
          id: s.id,
          is_highlight: s.is_highlight || false,
          is_premium: s.is_premium || false
        })),
        price_range: business.price_range || '',
        email: business.email || '',
      });
    } else {
      setEditingBusiness(null);
      setFormData({
        name: '',
        slug: '',
        brand_id: '',
        address: '',
        location: '',
        rating: '',
        working_hours: '',
        media: null,
        telephone: '',
        website: '',
        description: '',
        featured_business: false,
        category_relationships: [],
        type_relationships: [],
        section_relationships: [],
        price_range: '',
        email: '',
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBusiness(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      let mediaUrl = undefined;

      // Upload media if provided
      if (formData.media) {
        const mediaFormData = new FormData();
        mediaFormData.append('file', formData.media);

        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          body: mediaFormData,
        });

        if (!uploadResponse.ok) {
          throw new Error('Failed to upload media');
        }

        const result = await uploadResponse.json();
        // Store as JSON array of URLs for consistency with other sections
        mediaUrl = JSON.stringify([result.url]);
      }

      const submitData: any = {
        name: formData.name,
        slug: formData.slug,
        brand_id: formData.brand_id ? parseInt(formData.brand_id) : null,
        address: formData.address,
        location: formData.location,
        rating: formData.rating ? parseFloat(formData.rating) : undefined,
        working_hours: formData.working_hours,
        telephone: formData.telephone,
        website: formData.website,
        description: formData.description,
        featured_business: formData.featured_business,
        media: mediaUrl,
        category_relationships: formData.category_relationships,
        type_relationships: formData.type_relationships,
        section_relationships: formData.section_relationships,
        price_range: formData.price_range,
        email: formData.email,
      };

      if (editingBusiness) {
        await businessesApi.update(editingBusiness.id, submitData);
      } else {
        await businessesApi.create(submitData);
      }

      handleCloseModal();
      loadData();
    } catch (error) {
      console.error('Failed to save business:', error);
      alert('Failed to save business. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this business?')) return;

    try {
      await businessesApi.delete(id);
      loadData();
    } catch (error) {
      console.error('Failed to delete business:', error);
      alert('Failed to delete business. Please try again.');
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = businesses.findIndex((b) => b.id === active.id);
    const newIndex = businesses.findIndex((b) => b.id === over.id);

    const newBusinesses = arrayMove(businesses, oldIndex, newIndex);
    setBusinesses(newBusinesses);

    try {
      // Send the new order to the API
      const orderedIds = newBusinesses.map((b) => b.id);
      await fetch('/api/businesses/reorder', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ orderedIds }),
      });
      
      // Reload businesses to get the correct display_order from the server
      await loadData();
    } catch (error) {
      console.error('Failed to save order:', error);
      // Revert on error
      loadData();
    }
  };

  

  const getBrandName = (brandId?: number) => {
    const brand = brands.find((b) => b.id === brandId);
    return brand ? brand.name : '-';
  };

  const parseMedia = (media: any) => {
    if (!media) return [];
    try {
      if (typeof media === 'string') {
        const trimmed = media.trim();
        if ((trimmed.startsWith('[') && trimmed.endsWith(']')) || trimmed.startsWith('{')) {
          const parsed = JSON.parse(trimmed);
          if (Array.isArray(parsed)) return parsed;
          if (typeof parsed === 'string') return [parsed];
          return [];
        }
        return [media];
      }
      if (Array.isArray(media)) return media;
      return [];
    } catch (e) {
      return [];
    }
  };

  // Simple formatter for admin view: split on semicolons/newlines and normalize spacing
  const formatWorkingHoursDisplay = (wh?: string) => {
    if (!wh) return '-';
    const parts = wh.split(/[;\n]+/).map(p => p.trim()).filter(Boolean);
    const cleaned = parts.map(p => p.replace(/\s*:\s*/, ': '));
    return cleaned.join('\n');
  };

  const handleCategoryToggle = (categoryId: number) => {
    setFormData((prev) => {
      const exists = prev.category_relationships.find(r => r.id === categoryId);
      if (exists) {
        return {
          ...prev,
          category_relationships: prev.category_relationships.filter(r => r.id !== categoryId)
        };
      } else {
        return {
          ...prev,
          category_relationships: [...prev.category_relationships, { id: categoryId, is_highlight: false, is_premium: false }]
        };
      }
    });
  };

  const handleCategoryFlagToggle = (categoryId: number, flag: 'is_highlight' | 'is_premium') => {
    setFormData((prev) => ({
      ...prev,
      category_relationships: prev.category_relationships.map(r =>
        r.id === categoryId ? { ...r, [flag]: !r[flag] } : r
      )
    }));
  };

  const handleTypeToggle = (typeId: number) => {
    setFormData((prev) => {
      const exists = prev.type_relationships.find(r => r.id === typeId);
      if (exists) {
        return {
          ...prev,
          type_relationships: prev.type_relationships.filter(r => r.id !== typeId)
        };
      } else {
        return {
          ...prev,
          type_relationships: [...prev.type_relationships, { id: typeId, is_highlight: false, is_premium: false }]
        };
      }
    });
  };

  const handleTypeFlagToggle = (typeId: number, flag: 'is_highlight' | 'is_premium') => {
    setFormData((prev) => ({
      ...prev,
      type_relationships: prev.type_relationships.map(r =>
        r.id === typeId ? { ...r, [flag]: !r[flag] } : r
      )
    }));
  };

  const handleSectionToggle = (sectionId: number) => {
    setFormData((prev) => {
      const exists = prev.section_relationships.find(r => r.id === sectionId);
      if (exists) {
        return {
          ...prev,
          section_relationships: prev.section_relationships.filter(r => r.id !== sectionId)
        };
      } else {
        return {
          ...prev,
          section_relationships: [...prev.section_relationships, { id: sectionId, is_highlight: false, is_premium: false }]
        };
      }
    });
  };

  const handleSectionFlagToggle = (sectionId: number, flag: 'is_highlight' | 'is_premium') => {
    setFormData((prev) => ({
      ...prev,
      section_relationships: prev.section_relationships.map(r =>
        r.id === sectionId ? { ...r, [flag]: !r[flag] } : r
      )
    }));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Businesses</h1>
        <Button variant="primary" onClick={() => handleOpenModal()}>
          + Add
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow">
        {loading ? (
          <div className="p-8 text-center text-gray-500">
            <p>Loading businesses...</p>
          </div>
        ) : businesses.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p>No businesses found. Click "Add Business" to create your first business.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {/* Drag handle column */}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Brand</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Address</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Rating</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Featured</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Media</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {isMobile ? (
                  // Mobile: render plain non-draggable rows
                  businesses.map((business) => (
                    <PlainRow
                      key={business.id}
                      business={business}
                      getBrandName={getBrandName}
                      onEdit={() => handleOpenModal(business)}
                      onDelete={() => handleDelete(business.id)}
                      onView={() => setViewBusiness(business)}
                    />
                  ))
                ) : (
                  // Desktop: enable DnD
                  <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                    <SortableContext items={businesses.map((b) => b.id)} strategy={verticalListSortingStrategy}>
                      {businesses.map((business) => (
                        <SortableRow
                          key={business.id}
                          business={business}
                          getBrandName={getBrandName}
                          onEdit={() => handleOpenModal(business)}
                          onDelete={() => handleDelete(business.id)}
                          onView={() => setViewBusiness(business)}
                        />
                      ))}
                    </SortableContext>
                  </DndContext>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

        

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingBusiness ? 'Edit Business' : 'Add Business'}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter business name"
            />

            <Input
              label="Slug"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              placeholder="business-slug"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Brand"
              value={formData.brand_id}
              onChange={(e) => setFormData({ ...formData, brand_id: e.target.value })}
            >
              <option value="">None (No Brand)</option>
              {brands.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </Select>

            <Input
              label="Rating"
              type="number"
              step="0.1"
              min="0"
              max="5"
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
              placeholder="0.0 - 5.0"
            />
          </div>

          <Input
            label="Address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="Enter business address"
          />

          <Input
            label="Location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="Enter location coordinates"
            helperText="Format: latitude,longitude"
          />

          <Input
            label="Working Hours"
            value={formData.working_hours}
            onChange={(e) => setFormData({ ...formData, working_hours: e.target.value })}
            placeholder="e.g., Mon-Fri:08:00-17:00; Sat:10:00-16:00; Sun:closed"
            helperText={"Formats: 'Mon-Fri:08:00-17:00; Sat:10:00-16:00; Sun:closed', 'Mon:09:00-12:00,13:00-17:00', '24/7'. Use 24h HH:MM. Overnight ranges like 20:00-02:00 supported."}
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Telephone"
              type="tel"
              value={formData.telephone}
              onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
              placeholder="Enter phone number"
            />

            <Input
              label="Website"
              type="url"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              placeholder="https://example.com"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="contact@business.com"
            />

            <Input
              label="Price Range"
              value={formData.price_range}
              onChange={(e) => setFormData({ ...formData, price_range: e.target.value })}
              placeholder="e.g., $$, 20-50 KM"
            />
          </div>

          <Textarea
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Enter business description"
            rows={4}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Media</label>
            {editingBusiness?.media && (
              <div className="mb-2 text-sm text-gray-600">
                Current: <span className="text-green-600 font-medium">✓ Image uploaded</span>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFormData({ ...formData, media: e.target.files?.[0] || null })}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
            />
            <p className="mt-1 text-xs text-gray-500">Leave empty to keep existing image</p>
          </div>

          <div>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.featured_business}
                onChange={(e) =>
                  setFormData({ ...formData, featured_business: e.target.checked })
                }
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <span className="text-sm font-medium text-gray-700">Featured Business</span>
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Categories {formData.category_relationships.length > 0 && (
                <span className="text-purple-600 font-normal">({formData.category_relationships.length} selected)</span>
              )}
            </label>
            <div className="space-y-2 max-h-60 overflow-y-auto border border-gray-200 rounded-lg p-3">
              {categories.map((category) => {
                const relationship = formData.category_relationships.find(r => r.id === category.id);
                const isSelected = !!relationship;
                return (
                  <div key={category.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleCategoryToggle(category.id)}
                      className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 flex-shrink-0"
                    />
                    <span className="text-sm text-gray-700 flex-1 min-w-0">{category.name}</span>
                    {isSelected && (
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => handleCategoryFlagToggle(category.id, 'is_highlight')}
                          className={`px-2 py-1 text-xs rounded transition-colors ${
                            relationship.is_highlight
                              ? 'bg-yellow-100 text-yellow-700 border border-yellow-300'
                              : 'bg-gray-100 text-gray-500 border border-gray-300 hover:bg-gray-200'
                          }`}
                          title="Highlight in this category"
                        >
                          ⭐
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCategoryFlagToggle(category.id, 'is_premium')}
                          className={`px-2 py-1 text-xs rounded transition-colors ${
                            relationship.is_premium
                              ? 'bg-purple-100 text-purple-700 border border-purple-300'
                              : 'bg-gray-100 text-gray-500 border border-gray-300 hover:bg-gray-200'
                          }`}
                          title="Premium in this category"
                        >
                          💎
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Types {formData.type_relationships.length > 0 && (
                <span className="text-purple-600 font-normal">({formData.type_relationships.length} selected)</span>
              )}
            </label>
            <div className="space-y-2 max-h-60 overflow-y-auto border border-gray-200 rounded-lg p-3">
              {types.map((type) => {
                const relationship = formData.type_relationships.find(r => r.id === type.id);
                const isSelected = !!relationship;
                return (
                  <div key={type.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleTypeToggle(type.id)}
                      className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 flex-shrink-0"
                    />
                    <span className="text-sm text-gray-700 flex-1 min-w-0">{type.name}</span>
                    {isSelected && (
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => handleTypeFlagToggle(type.id, 'is_highlight')}
                          className={`px-2 py-1 text-xs rounded transition-colors ${
                            relationship.is_highlight
                              ? 'bg-yellow-100 text-yellow-700 border border-yellow-300'
                              : 'bg-gray-100 text-gray-500 border border-gray-300 hover:bg-gray-200'
                          }`}
                          title="Highlight in this type"
                        >
                          ⭐
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTypeFlagToggle(type.id, 'is_premium')}
                          className={`px-2 py-1 text-xs rounded transition-colors ${
                            relationship.is_premium
                              ? 'bg-purple-100 text-purple-700 border border-purple-300'
                              : 'bg-gray-100 text-gray-500 border border-gray-300 hover:bg-gray-200'
                          }`}
                          title="Premium in this type"
                        >
                          💎
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sections {formData.section_relationships.length > 0 && (
                <span className="text-purple-600 font-normal">({formData.section_relationships.length} selected)</span>
              )}
            </label>
            <div className="space-y-2 max-h-60 overflow-y-auto border border-gray-200 rounded-lg p-3">
              {sections.filter(s => s.is_active).map((section) => {
                const relationship = formData.section_relationships.find(r => r.id === section.id);
                const isSelected = !!relationship;
                return (
                  <div key={section.id} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => handleSectionToggle(section.id)}
                      className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 flex-shrink-0"
                    />
                    <span className="text-sm text-gray-700 flex-1 min-w-0">{section.name}</span>
                    {isSelected && (
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => handleSectionFlagToggle(section.id, 'is_highlight')}
                          className={`px-2 py-1 text-xs rounded transition-colors ${
                            relationship.is_highlight
                              ? 'bg-yellow-100 text-yellow-700 border border-yellow-300'
                              : 'bg-gray-100 text-gray-500 border border-gray-300 hover:bg-gray-200'
                          }`}
                          title="Highlight in this section"
                        >
                          ⭐
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSectionFlagToggle(section.id, 'is_premium')}
                          className={`px-2 py-1 text-xs rounded transition-colors ${
                            relationship.is_premium
                              ? 'bg-purple-100 text-purple-700 border border-purple-300'
                              : 'bg-gray-100 text-gray-500 border border-gray-300 hover:bg-gray-200'
                          }`}
                          title="Premium in this section"
                        >
                          💎
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" isLoading={saving}>
              {editingBusiness ? 'Update' : 'Create'} Business
            </Button>
          </div>
        </form>
      </Modal>

      {viewBusiness && (
        <Modal
          isOpen={!!viewBusiness}
          onClose={() => setViewBusiness(null)}
          title={viewBusiness.name}
          size="lg"
        >
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="flex-1">
                <p className="text-sm text-gray-600">Brand: <span className="font-medium text-gray-800">{getBrandName(viewBusiness.brand_id)}</span></p>
                <p className="text-sm text-gray-600">Address: <span className="font-medium text-gray-800">{viewBusiness.address || '-'}</span></p>
                <p className="text-sm text-gray-600">Location: <span className="font-medium text-gray-800">{viewBusiness.location || '-'}</span></p>
                <p className="text-sm text-gray-600">Rating: <span className="font-medium text-gray-800">{viewBusiness.rating ?? '-'}</span></p>
                <p className="text-sm text-gray-600">Telephone: {viewBusiness.telephone ? <a className="text-purple-600" href={`tel:${viewBusiness.telephone}`}>{viewBusiness.telephone}</a> : '-'}</p>
                <p className="text-sm text-gray-600">Email: {viewBusiness.email ? <a className="text-purple-600" href={`mailto:${viewBusiness.email}`}>{viewBusiness.email}</a> : '-'}</p>
                <p className="text-sm text-gray-600">Website: {viewBusiness.website ? <a className="text-purple-600" href={viewBusiness.website} target="_blank" rel="noreferrer">{viewBusiness.website}</a> : '-'}</p>
                <p className="text-sm text-gray-600">Price Range: <span className="font-medium text-gray-800">{viewBusiness.price_range || '-'}</span></p>
                <p className="text-sm text-gray-600">
                  Working Hours: 
                  <span className="font-medium text-gray-800 whitespace-pre-wrap">
                    {formatWorkingHoursDisplay(viewBusiness.working_hours)}
                  </span>
                </p>
                <div className="mt-3 text-sm text-gray-700">
                  <h4 className="font-semibold">Description</h4>
                  <p className="mt-1 whitespace-pre-wrap">{viewBusiness.description || '-'}</p>
                </div>
              </div>
              <div className="w-48">
                {parseMedia(viewBusiness.media).length > 0 ? (
                  <img src={parseMedia(viewBusiness.media)[0]} alt={viewBusiness.name} className="w-48 h-32 object-cover rounded" />
                ) : (
                  <div className="w-48 h-32 bg-gray-100 flex items-center justify-center rounded text-gray-400">No image</div>
                )}
              </div>
            </div>

            <div>
              <h4 className="font-semibold">Categories</h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {(viewBusiness.categories || []).length > 0 ? (viewBusiness.categories || []).map((c: any) => (
                  <span key={c.id} className="px-2 py-1 bg-gray-100 text-sm rounded text-gray-700">{c.name}</span>
                )) : <span className="text-sm text-gray-500">None</span>}
              </div>
            </div>

            <div>
              <h4 className="font-semibold">Types</h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {(viewBusiness.types || []).length > 0 ? (viewBusiness.types || []).map((t: any) => (
                  <span key={t.id} className="px-2 py-1 bg-gray-100 text-sm rounded text-gray-700">{t.name}</span>
                )) : <span className="text-sm text-gray-500">None</span>}
              </div>
            </div>

            <div className="text-right">
              <Button onClick={() => setViewBusiness(null)}>Close</Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
