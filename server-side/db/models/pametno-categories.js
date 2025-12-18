const { supabase } = require('../index');

// Get all categories
async function getAllCategories(filters = {}) {
  let query = supabase
    .from('pametno_categories')
    .select('*')
    .order('display_order', { ascending: true })
    .order('name', { ascending: true });

  if (filters.is_active !== undefined) {
    query = query.eq('is_active', filters.is_active);
  }

  if (filters.search) {
    query = query.ilike('name', `%${filters.search}%`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

// Get category by ID
async function getCategoryById(id) {
  const { data, error } = await supabase
    .from('pametno_categories')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

// Get category by slug
async function getCategoryBySlug(slug) {
  const { data, error } = await supabase
    .from('pametno_categories')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) throw error;
  return data;
}

// Create category
async function createCategory(categoryData) {
  // Generate slug if not provided
  if (!categoryData.slug && categoryData.name) {
    categoryData.slug = categoryData.name
      .toLowerCase()
      .replace(/[čć]/g, 'c')
      .replace(/[šđž]/g, s => ({ 'š': 's', 'đ': 'd', 'ž': 'z' }[s] || s))
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  const { data, error } = await supabase
    .from('pametno_categories')
    .insert(categoryData)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Update category
async function updateCategory(id, categoryData) {
  const { data, error } = await supabase
    .from('pametno_categories')
    .update(categoryData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Delete category
async function deleteCategory(id) {
  const { error } = await supabase
    .from('pametno_categories')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
}

// Get category with products
async function getCategoryWithProducts(slug) {
  const category = await getCategoryBySlug(slug);
  if (!category) return null;

  const { data: productCategories, error } = await supabase
    .from('pametno_product_categories')
    .select(`
      product:pametno_products(
        *,
        brand:pametno_brands(id, name, slug, logo_url)
      )
    `)
    .eq('category_id', category.id);

  if (error) throw error;

  return {
    ...category,
    products: (productCategories || [])
      .map(pc => ({
        ...pc.product,
        brand_name: pc.product?.brand?.name || null,
        brand_slug: pc.product?.brand?.slug || null,
        brand_logo: pc.product?.brand?.logo_url || null
      }))
      .filter(p => p.id && p.is_published)
  };
}

// Get categories with product counts
async function getCategoriesWithCounts() {
  const categories = await getAllCategories({ is_active: true });
  
  // Get counts for each category
  const categoriesWithCounts = await Promise.all(
    categories.map(async (cat) => {
      const { count, error } = await supabase
        .from('pametno_product_categories')
        .select('*', { count: 'exact', head: true })
        .eq('category_id', cat.id);
      
      return {
        ...cat,
        product_count: error ? 0 : count
      };
    })
  );

  return categoriesWithCounts;
}

module.exports = {
  getAllCategories,
  getCategoryById,
  getCategoryBySlug,
  createCategory,
  updateCategory,
  deleteCategory,
  getCategoryWithProducts,
  getCategoriesWithCounts
};
