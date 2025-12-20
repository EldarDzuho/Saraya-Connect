import { supabase } from '../../supabase';

// Get all collections
export async function getAllCollections(filters: { is_active?: boolean } = {}) {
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
export async function getCollectionById(id: number) {
  const { data, error } = await supabase
    .from('pametno_collections')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

// Get collection by slug
export async function getCollectionBySlug(slug: string) {
  const { data, error } = await supabase
    .from('pametno_collections')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data;
}

// Create collection
export async function createCollection(collectionData: {
  name?: string;
  slug?: string;
  title: string;
  subtitle?: string;
  description?: string;
  intro?: string;
  image_url?: string;
  background_image?: string;
  type?: string;
  is_active?: boolean;
  display_order?: number;
}) {
  // Generate slug if not provided
  if (!collectionData.slug && (collectionData.name || collectionData.title)) {
    collectionData.slug = (collectionData.name || collectionData.title)
      .toLowerCase()
      .replace(/[čć]/g, 'c')
      .replace(/[šđž]/g, (s: string) => ({ 'š': 's', 'đ': 'd', 'ž': 'z' }[s] || s))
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
export async function updateCollection(id: number, collectionData: Partial<{
  name: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  intro: string;
  image_url: string;
  background_image: string;
  type: string;
  is_active: boolean;
  display_order: number;
}>) {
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
export async function deleteCollection(id: number) {
  const { error } = await supabase
    .from('pametno_collections')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
}

// Get collection with products
export async function getCollectionWithProducts(slug: string) {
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
      .map((cp: { display_order: number; product: { id: number; brand?: { name?: string; slug?: string; logo_url?: string }; pametno_product_categories?: { category: { id: number; name: string; slug: string } }[] } }) => ({
        ...cp.product,
        collection_order: cp.display_order,
        brand_name: cp.product?.brand?.name || null,
        brand_slug: cp.product?.brand?.slug || null,
        brand_logo: cp.product?.brand?.logo_url || null,
        categories: cp.product?.pametno_product_categories?.map(pc => pc.category).filter(c => c?.id) || []
      }))
      .filter((p: { id?: number }) => p.id)
  };
}

// Update collection products (replace all)
export async function updateCollectionProducts(collectionId: number, productIds: number[]) {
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
