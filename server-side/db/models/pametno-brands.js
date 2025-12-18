const { supabase } = require('../index');

// Get all brands
async function getAllBrands(filters = {}) {
  let query = supabase
    .from('pametno_brands')
    .select('*')
    .order('name', { ascending: true });

  if (filters.search) {
    query = query.ilike('name', `%${filters.search}%`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

// Get brand by ID
async function getBrandById(id) {
  const { data, error } = await supabase
    .from('pametno_brands')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

// Get brand by slug
async function getBrandBySlug(slug) {
  const { data, error } = await supabase
    .from('pametno_brands')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data;
}

// Create brand
async function createBrand(brandData) {
  // Generate slug if not provided
  if (!brandData.slug && brandData.name) {
    brandData.slug = brandData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  const { data, error } = await supabase
    .from('pametno_brands')
    .insert(brandData)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Update brand
async function updateBrand(id, brandData) {
  const { data, error } = await supabase
    .from('pametno_brands')
    .update(brandData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Delete brand
async function deleteBrand(id) {
  const { error } = await supabase
    .from('pametno_brands')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
}

// Get brand with products
async function getBrandWithProducts(slug) {
  const brand = await getBrandBySlug(slug);
  if (!brand) return null;

  const { data: products, error } = await supabase
    .from('pametno_products')
    .select(`
      *,
      pametno_product_categories(category:pametno_categories(id, name, slug))
    `)
    .eq('brand_id', brand.id)
    .eq('is_published', true)
    .order('display_order', { ascending: true });

  if (error) throw error;

  return {
    ...brand,
    products: (products || []).map(p => ({
      ...p,
      categories: p.pametno_product_categories?.map(pc => pc.category).filter(c => c?.id) || []
    }))
  };
}

module.exports = {
  getAllBrands,
  getBrandById,
  getBrandBySlug,
  createBrand,
  updateBrand,
  deleteBrand,
  getBrandWithProducts
};
