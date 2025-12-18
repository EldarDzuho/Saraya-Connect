const { supabase } = require('../index');

// Get all collections
async function getAllCollections(filters = {}) {
  let query = supabase
    .from('pametno_collections')
    .select('*')
    .order('display_order', { ascending: true });

  if (filters.is_active !== undefined) {
    query = query.eq('is_active', filters.is_active);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

// Get collection by ID
async function getCollectionById(id) {
  const { data, error } = await supabase
    .from('pametno_collections')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

// Get collection by slug
async function getCollectionBySlug(slug) {
  const { data, error } = await supabase
    .from('pametno_collections')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data;
}

// Create collection
async function createCollection(collectionData) {
  // Generate slug if not provided
  if (!collectionData.slug && collectionData.name) {
    collectionData.slug = collectionData.name
      .toLowerCase()
      .replace(/[čć]/g, 'c')
      .replace(/[šđž]/g, s => ({ 'š': 's', 'đ': 'd', 'ž': 'z' }[s] || s))
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  const { data, error } = await supabase
    .from('pametno_collections')
    .insert(collectionData)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Update collection
async function updateCollection(id, collectionData) {
  const { data, error } = await supabase
    .from('pametno_collections')
    .update(collectionData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Delete collection
async function deleteCollection(id) {
  const { error } = await supabase
    .from('pametno_collections')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
}

// Get collection with products
async function getCollectionWithProducts(slug) {
  const collection = await getCollectionBySlug(slug);
  if (!collection) return null;

  const { data: collectionProducts, error } = await supabase
    .from('pametno_collection_products')
    .select(`
      display_order,
      product:pametno_products(
        *,
        brand:pametno_brands(id, name, slug, logo_url),
        pametno_product_categories(category:pametno_categories(id, name, slug))
      )
    `)
    .eq('collection_id', collection.id)
    .order('display_order', { ascending: true });

  if (error) throw error;

  return {
    ...collection,
    products: (collectionProducts || [])
      .map(cp => ({
        ...cp.product,
        collection_order: cp.display_order,
        brand_name: cp.product?.brand?.name || null,
        brand_slug: cp.product?.brand?.slug || null,
        brand_logo: cp.product?.brand?.logo_url || null,
        categories: cp.product?.pametno_product_categories?.map(pc => pc.category).filter(c => c?.id) || []
      }))
      .filter(p => p.id)
  };
}

// Add product to collection
async function addProductToCollection(collectionId, productId, displayOrder = 0) {
  const { data, error } = await supabase
    .from('pametno_collection_products')
    .insert({
      collection_id: collectionId,
      product_id: productId,
      display_order: displayOrder
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Remove product from collection
async function removeProductFromCollection(collectionId, productId) {
  const { error } = await supabase
    .from('pametno_collection_products')
    .delete()
    .eq('collection_id', collectionId)
    .eq('product_id', productId);

  if (error) throw error;
  return true;
}

// Update collection products (replace all)
async function updateCollectionProducts(collectionId, productIds) {
  // Delete existing
  await supabase
    .from('pametno_collection_products')
    .delete()
    .eq('collection_id', collectionId);

  // Insert new
  if (productIds && productIds.length > 0) {
    const links = productIds.map((productId, idx) => ({
      collection_id: collectionId,
      product_id: productId,
      display_order: idx
    }));

    const { error } = await supabase
      .from('pametno_collection_products')
      .insert(links);

    if (error) throw error;
  }

  return true;
}

module.exports = {
  getAllCollections,
  getCollectionById,
  getCollectionBySlug,
  createCollection,
  updateCollection,
  deleteCollection,
  getCollectionWithProducts,
  addProductToCollection,
  removeProductFromCollection,
  updateCollectionProducts
};
