import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, MapPin, Image as ImageIcon, GripVertical } from 'lucide-react';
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
import { Modal } from '@/components/ui/Modal';
import { attractionsApi } from '@/api/attractionsApi';
import { categoriesApi } from '@/api/categoriesApi';
import { typesApi } from '@/api/typesApi';
import { sectionsApi, Section } from '@/api/sectionsApi';
import type { Attraction, Category, Type } from '@/types/content';

// Sortable row component
function SortableRow({
  attraction,
  onEdit,
  onDelete,
  onView,
}: {
  attraction: Attraction;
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
  } = useSortable({ id: attraction.id });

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
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{attraction.name}</td>
      <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{attraction.address || '-'}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{attraction.location || '-'}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
        {attraction.featured_location ? (
          <span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">Featured</span>
        ) : (
          '-'
        )}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{attraction.media ? (<ImageIcon className="h-5 w-5 text-green-500" />) : ('-')}</td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <button onClick={(e) => { e.stopPropagation(); onEdit(); }} className="text-blue-600 hover:text-blue-900 mr-4"><Pencil className="h-4 w-4 inline" /></button>
        <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="text-red-600 hover:text-red-900"><Trash2 className="h-4 w-4 inline" /></button>
      </td>
    </tr>
  );
}

// Plain non-draggable row used on mobile
function PlainRow({ attraction, onEdit, onDelete, onView }: { attraction: Attraction; onEdit: () => void; onDelete: () => void; onView: () => void }) {
  return (
    <tr className="hover:bg-gray-50 cursor-pointer" onClick={() => onView()}>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
        <div className="text-gray-300"><GripVertical className="h-5 w-5" /></div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{attraction.name}</td>
      <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{attraction.address || '-'}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{attraction.location || '-'}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{attraction.featured_location ? (<span className="px-2 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">Featured</span>) : ('-')}</td>
      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{attraction.media ? (<ImageIcon className="h-5 w-5 text-green-500" />) : ('-')}</td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <button onClick={(e) => { e.stopPropagation(); onEdit(); }} className="text-blue-600 hover:text-blue-900 mr-4"><Pencil className="h-4 w-4 inline" /></button>
        <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="text-red-600 hover:text-red-900"><Trash2 className="h-4 w-4 inline" /></button>
      </td>
    </tr>
  );
}

export default function AttractionsPage() {
  const [attractions, setAttractions] = useState<Attraction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [types, setTypes] = useState<Type[]>([]);
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAttraction, setEditingAttraction] = useState<Attraction | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    address: '',
    location: '',
    description: '',
    media: null as File | null,
    featured_location: false,
    category_relationships: [] as { id: number; is_highlight: boolean; is_premium: boolean }[],
    type_ids: [] as number[],
    section_relationships: [] as { id: number; is_highlight: boolean; is_premium: boolean }[],
  });
  const [saving, setSaving] = useState(false);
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

  const loadData = async () => {
    try {
      setLoading(true);
      const [attractionsData, categoriesData, typesData, sectionsData] = await Promise.all([
        attractionsApi.getAll(),
        categoriesApi.getAll(),
        typesApi.getAll(),
        sectionsApi.getAll(),
      ]);
      setAttractions(attractionsData);
      setCategories(categoriesData);
      setTypes(typesData);
      setSections(sectionsData || []);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const check = () => setIsMobile(typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = attractions.findIndex((b) => b.id === active.id);
    const newIndex = attractions.findIndex((b) => b.id === over.id);

    const newAttractions = arrayMove(attractions, oldIndex, newIndex);
    setAttractions(newAttractions);

    try {
      const orderedIds = newAttractions.map((b) => b.id);
      await fetch('/api/attractions/reorder', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ orderedIds }),
      });

      await loadData();
    } catch (error) {
      console.error('Failed to save order:', error);
      loadData();
    }
  };

  const handleOpenModal = (attraction?: Attraction) => {
    if (attraction) {
      setEditingAttraction(attraction);
      setFormData({
        name: attraction.name,
        slug: attraction.slug || '',
        address: attraction.address || '',
        location: attraction.location || '',
        description: attraction.description || '',
        media: null,
        featured_location: attraction.featured_location || false,
        category_relationships: (attraction.categories || []).map(c => ({ id: c.id, is_highlight: c.is_highlight || false, is_premium: c.is_premium || false })),
        type_ids: attraction.type_ids || [],
        section_relationships: (attraction.sections || []).map(s => ({ id: s.id, is_highlight: s.is_highlight || false, is_premium: s.is_premium || false })),
      });
    } else {
      setEditingAttraction(null);
      setFormData({
        name: '',
        slug: '',
        address: '',
        location: '',
        description: '',
        media: null,
        featured_location: false,
        category_relationships: [],
        type_ids: [],
        section_relationships: [],
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAttraction(null);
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
        mediaUrl = JSON.stringify([result.url]);
      }

      const submitData: any = {
        name: formData.name,
        slug: formData.slug,
        address: formData.address,
        location: formData.location,
        description: formData.description,
        featured_location: formData.featured_location,
        media: mediaUrl,
        category_relationships: formData.category_relationships,
        type_ids: formData.type_ids,
        section_relationships: formData.section_relationships,
      };

      if (editingAttraction) {
        await attractionsApi.update(editingAttraction.id, submitData);
      } else {
        await attractionsApi.create(submitData);
      }

      handleCloseModal();
      loadData();
    } catch (error) {
      console.error('Failed to save attraction:', error);
      alert('Failed to save attraction. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this attraction?')) return;

    try {
      await attractionsApi.delete(id);
      loadData();
    } catch (error) {
      console.error('Failed to delete attraction:', error);
      alert('Failed to delete attraction. Please try again.');
    }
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
    setFormData((prev) => ({
      ...prev,
      type_ids: prev.type_ids.includes(typeId)
        ? prev.type_ids.filter((id) => id !== typeId)
        : [...prev.type_ids, typeId],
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
        <h1 className="text-3xl font-bold text-gray-900">Attractions</h1>
        <Button variant="primary" onClick={() => handleOpenModal()}>
          + Add
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow">
        {loading ? (
          <div className="p-8 text-center text-gray-500">
            <p>Loading attractions...</p>
          </div>
        ) : attractions.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            <p>No attractions found. Click "Add Attraction" to create your first attraction.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Address
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Featured
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Media
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {isMobile ? (
                  attractions.map((attraction) => (
                    <PlainRow
                      key={attraction.id}
                      attraction={attraction}
                      onEdit={() => handleOpenModal(attraction)}
                      onDelete={() => handleDelete(attraction.id)}
                      onView={() => setEditingAttraction(attraction)}
                    />
                  ))
                ) : (
                  <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                    <SortableContext items={attractions.map((a) => a.id)} strategy={verticalListSortingStrategy}>
                      {attractions.map((attraction) => (
                        <SortableRow
                          key={attraction.id}
                          attraction={attraction}
                          onEdit={() => handleOpenModal(attraction)}
                          onDelete={() => handleDelete(attraction.id)}
                          onView={() => setEditingAttraction(attraction)}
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
        title={editingAttraction ? 'Edit Attraction' : 'Add Attraction'}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Name"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter attraction name"
            />

            <Input
              label="Slug"
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              placeholder="attraction-slug"
            />
          </div>

          <Input
            label="Address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="Enter attraction address"
          />

          <Input
            label="Location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            placeholder="Enter location coordinates"
            helperText="Format: latitude,longitude"
          />

          <Textarea
            label="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Enter attraction description"
            rows={4}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Media</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFormData({ ...formData, media: e.target.files?.[0] || null })}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
            />
          </div>

          <div>
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.featured_location}
                onChange={(e) =>
                  setFormData({ ...formData, featured_location: e.target.checked })
                }
                className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
              />
              <span className="text-sm font-medium text-gray-700">Featured Location</span>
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
                            relationship!.is_highlight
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
                            relationship!.is_premium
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
            <label className="block text-sm font-medium text-gray-700 mb-2">Types</label>
            <div className="grid grid-cols-3 gap-2 max-h-40 overflow-y-auto border border-gray-200 rounded-lg p-3">
              {types.map((type) => (
                <label key={type.id} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={formData.type_ids.includes(type.id)}
                    onChange={() => handleTypeToggle(type.id)}
                    className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                  />
                  <span className="text-sm text-gray-700">{type.name}</span>
                </label>
              ))}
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
              {editingAttraction ? 'Update' : 'Create'} Attraction
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
