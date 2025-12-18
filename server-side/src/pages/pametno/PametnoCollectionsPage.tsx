import { useState, useEffect, useRef } from 'react';
import { Plus, Pencil, Trash2, Image as ImageIcon, Search, Layout, Eye, EyeOff, GripVertical, Upload } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Modal } from '@/components/ui/Modal';
import { pametnoCollectionsApi, pametnoProductsApi } from '@/api/pametnoApi';
import type { PametnoCollection, PametnoProduct } from '@/api/pametnoApi';

export default function PametnoCollectionsPage() {
  const [collections, setCollections] = useState<PametnoCollection[]>([]);
  const [products, setProducts] = useState<PametnoProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProductsModalOpen, setIsProductsModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<PametnoCollection | null>(null);
  const [managingCollection, setManagingCollection] = useState<PametnoCollection | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    subtitle: '',
    description: '',
    image_url: '',
    type: 'editorial',
    display_order: '0',
    is_active: true,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [collectionsData, productsData] = await Promise.all([
        pametnoCollectionsApi.getAll(),
        pametnoProductsApi.getAll(),
      ]);
      setCollections(collectionsData);
      setProducts(productsData);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (collection?: PametnoCollection) => {
    if (collection) {
      setEditingCollection(collection);
      setFormData({
        title: collection.title || '',
        slug: collection.slug || '',
        subtitle: collection.subtitle || '',
        description: collection.description || '',
        image_url: collection.image_url || '',
        type: collection.type || 'editorial',
        display_order: collection.display_order?.toString() || '0',
        is_active: collection.is_active ?? true,
      });
    } else {
      setEditingCollection(null);
      setFormData({
        title: '',
        slug: '',
        subtitle: '',
        description: '',
        image_url: '',
        type: 'editorial',
        display_order: '0',
        is_active: true,
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCollection(null);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formDataUpload = new FormData();
      formDataUpload.append('file', file);

      const response = await fetch('/api/pametno/upload', {
        method: 'POST',
        body: formDataUpload,
      });

      if (!response.ok) {
        throw new Error('Failed to upload image');
      }

      const result = await response.json();
      setFormData(prev => ({ ...prev, image_url: result.url }));
    } catch (error) {
      console.error('Upload failed:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const submitData = {
        title: formData.title,
        slug: formData.slug || undefined,
        subtitle: formData.subtitle,
        description: formData.description,
        image_url: formData.image_url,
        type: formData.type,
        display_order: parseInt(formData.display_order) || 0,
        is_active: formData.is_active,
      };

      if (editingCollection) {
        await pametnoCollectionsApi.update(editingCollection.id, submitData);
      } else {
        await pametnoCollectionsApi.create(submitData);
      }

      handleCloseModal();
      loadData();
    } catch (error) {
      console.error('Failed to save collection:', error);
      alert('Failed to save collection. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this collection?')) return;

    try {
      await pametnoCollectionsApi.delete(id);
      loadData();
    } catch (error) {
      console.error('Failed to delete collection:', error);
      alert('Failed to delete collection. Please try again.');
    }
  };

  const toggleActive = async (collection: PametnoCollection) => {
    try {
      await pametnoCollectionsApi.update(collection.id, { is_active: !collection.is_active });
      loadData();
    } catch (error) {
      console.error('Failed to toggle active:', error);
    }
  };

  const openProductsManager = async (collection: PametnoCollection) => {
    try {
      const fullCollection = await pametnoCollectionsApi.getById(collection.id);
      setManagingCollection(fullCollection);
      setIsProductsModalOpen(true);
    } catch (error) {
      console.error('Failed to load collection products:', error);
    }
  };

  const closeProductsManager = () => {
    setIsProductsModalOpen(false);
    setManagingCollection(null);
  };

  const addProductToCollection = async (productId: number) => {
    if (!managingCollection) return;
    try {
      const currentProducts = managingCollection.products || [];
      await pametnoCollectionsApi.addProduct(managingCollection.id, productId, currentProducts.length);
      const updated = await pametnoCollectionsApi.getById(managingCollection.id);
      setManagingCollection(updated);
      loadData();
    } catch (error) {
      console.error('Failed to add product:', error);
    }
  };

  const removeProductFromCollection = async (productId: number) => {
    if (!managingCollection) return;
    try {
      await pametnoCollectionsApi.removeProduct(managingCollection.id, productId);
      const updated = await pametnoCollectionsApi.getById(managingCollection.id);
      setManagingCollection(updated);
      loadData();
    } catch (error) {
      console.error('Failed to remove product:', error);
    }
  };

  const filteredCollections = collections.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.slug?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const collectionProductIds = new Set(managingCollection?.products?.map(p => p.id) || []);
  const availableProducts = products.filter(p => !collectionProductIds.has(p.id));

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Collections</h1>
        <Button variant="primary" onClick={() => handleOpenModal()}>
          <Plus className="w-4 h-4 mr-2" />
          Add Collection
        </Button>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            type="text"
            placeholder="Search collections..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCollections.map((collection) => (
            <div key={collection.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-40 bg-gray-100 relative">
                {collection.image_url ? (
                  <img src={collection.image_url} alt={collection.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Layout className="w-12 h-12 text-gray-300" />
                  </div>
                )}
                <div className="absolute top-2 right-2 flex gap-2">
                  <span className={`px-2 py-1 text-xs rounded ${
                    collection.type === 'editorial' ? 'bg-purple-100 text-purple-700' :
                    collection.type === 'featured' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {collection.type}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{collection.title}</h3>
                    {collection.subtitle && (
                      <p className="text-sm text-gray-600">{collection.subtitle}</p>
                    )}
                  </div>
                  <button
                    onClick={() => toggleActive(collection)}
                    className={`p-1 rounded ${collection.is_active ? 'text-green-600' : 'text-gray-400'}`}
                    title={collection.is_active ? 'Active' : 'Inactive'}
                  >
                    {collection.is_active ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                  </button>
                </div>
                <p className="text-sm text-gray-500 mb-2">{collection.slug}</p>
                {collection.description && (
                  <p className="text-sm text-gray-600 line-clamp-2 mb-3">{collection.description}</p>
                )}
                <div className="flex items-center justify-between pt-3 border-t">
                  <span className="text-sm text-gray-500">
                    {collection.product_count || 0} products
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => openProductsManager(collection)}
                      className="px-3 py-1 text-sm text-purple-600 hover:bg-purple-50 rounded"
                    >
                      Manage Products
                    </button>
                    <button
                      onClick={() => handleOpenModal(collection)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(collection.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          {filteredCollections.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-12">
              No collections found. Click "Add Collection" to create one.
            </div>
          )}
        </div>
      )}

      {/* Collection Modal */}
      <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingCollection ? 'Edit Collection' : 'Add Collection'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
            <Input
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              placeholder="auto-generated if empty"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
            <Input
              value={formData.subtitle}
              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
            <div className="space-y-2">
              <div className="flex gap-2">
                <Input
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  placeholder="Image URL or upload below"
                  className="flex-1"
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploading}
                >
                  {uploading ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-purple-600" />
                  ) : (
                    <Upload className="w-4 h-4" />
                  )}
                </Button>
              </div>
              {formData.image_url && (
                <div className="p-2 bg-gray-100 rounded">
                  <img src={formData.image_url} alt="Preview" className="max-h-32 object-contain mx-auto" />
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="editorial">Editorial</option>
                <option value="featured">Featured</option>
                <option value="seasonal">Seasonal</option>
                <option value="brand">Brand</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
              <Input
                type="number"
                value={formData.display_order}
                onChange={(e) => setFormData({ ...formData, display_order: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.is_active}
                onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
              />
              <span className="text-sm font-medium text-gray-700">Active</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t">
            <Button type="button" variant="secondary" onClick={handleCloseModal}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? 'Saving...' : (editingCollection ? 'Update' : 'Create')}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Products Manager Modal */}
      <Modal 
        isOpen={isProductsModalOpen} 
        onClose={closeProductsManager} 
        title={`Manage Products - ${managingCollection?.title}`}
        size="xl"
      >
        <div className="grid grid-cols-2 gap-6 max-h-[60vh]">
          {/* Current products */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">Current Products ({managingCollection?.products?.length || 0})</h3>
            <div className="space-y-2 overflow-y-auto max-h-[50vh] pr-2">
              {managingCollection?.products?.map((product, index) => (
                <div 
                  key={product.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                >
                  <GripVertical className="w-4 h-4 text-gray-400 cursor-move" />
                  <span className="text-sm text-gray-500 w-6">{index + 1}</span>
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.title} className="w-10 h-10 object-cover rounded" />
                  ) : (
                    <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center">
                      <ImageIcon className="w-5 h-5 text-gray-400" />
                    </div>
                  )}
                  <span className="flex-1 text-sm font-medium truncate">{product.title}</span>
                  <button
                    onClick={() => removeProductFromCollection(product.id)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {(!managingCollection?.products || managingCollection.products.length === 0) && (
                <p className="text-center text-gray-500 py-8">No products in this collection</p>
              )}
            </div>
          </div>

          {/* Available products */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">Available Products ({availableProducts.length})</h3>
            <div className="space-y-2 overflow-y-auto max-h-[50vh] pr-2">
              {availableProducts.map((product) => (
                <div 
                  key={product.id}
                  className="flex items-center gap-3 p-3 bg-white border rounded-lg hover:bg-gray-50"
                >
                  {product.image_url ? (
                    <img src={product.image_url} alt={product.title} className="w-10 h-10 object-cover rounded" />
                  ) : (
                    <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center">
                      <ImageIcon className="w-5 h-5 text-gray-400" />
                    </div>
                  )}
                  <span className="flex-1 text-sm font-medium truncate">{product.title}</span>
                  <button
                    onClick={() => addProductToCollection(product.id)}
                    className="p-1 text-green-600 hover:bg-green-50 rounded"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {availableProducts.length === 0 && (
                <p className="text-center text-gray-500 py-8">All products are in this collection</p>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t mt-4">
          <Button variant="secondary" onClick={closeProductsManager}>
            Done
          </Button>
        </div>
      </Modal>
    </div>
  );
}
