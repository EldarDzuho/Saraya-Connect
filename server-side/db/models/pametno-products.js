const { supabase } = require('../index');

// Get all products with related data
async function getAllProducts(filters = {}) {
  let query = supabase
    .from('pametno_products')
    .select(`
      *,
      brand:pametno_brands(id, name, slug, logo_url),
      pametno_product_categories(category:pametno_categories(id, name, slug)),
      pametno_product_tags(tag:pametno_tags(id, name, slug))
    `)
    .order('display_order', { ascending: true })
    .order('created_at', { descending: true });

  if (filters.brand_id) {
    query = query.eq('brand_id', filters.brand_id);
  }

  if (filters.featured !== undefined) {
    query = query.eq('featured', filters.featured);
  }

  if (filters.is_published !== undefined) {
    query = query.eq('is_published', filters.is_published);
  }

  if (filters.category_id) {
    query = query.eq('pametno_product_categories.category_id', filters.category_id);
  }

  if (filters.search) {
    query = query.or(`title.ilike.%${filters.search}%,slug.ilike.%${filters.search}%,short_description.ilike.%${filters.search}%`);
  }

  const { data, error } = await query;

  if (error) throw error;

  return (data || []).map(product => ({
    ...product,
    brand_name: product.brand?.name || null,
    brand_slug: product.brand?.slug || null,
    brand_logo: product.brand?.logo_url || null,
    categories: product.pametno_product_categories?.map(pc => pc.category).filter(c => c?.id) || [],
    tags: product.pametno_product_tags?.map(pt => pt.tag).filter(t => t?.id) || [],
    category_ids: product.pametno_product_categories?.map(pc => pc.category?.id).filter(Boolean) || [],
    tag_ids: product.pametno_product_tags?.map(pt => pt.tag?.id).filter(Boolean) || []
  }));
}

// Get single product by ID
async function getProductById(id) {
  const { data, error } = await supabase
    .from('pametno_products')
    .select(`
      *,
      brand:pametno_brands(id, name, slug, logo_url),
      pametno_product_categories(category:pametno_categories(id, name, slug)),
      pametno_product_tags(tag:pametno_tags(id, name, slug))
    `)
    .eq('id', id)
    .single();

  if (error) throw error;

  return {
    ...data,
    brand_name: data.brand?.name || null,
    brand_slug: data.brand?.slug || null,
    brand_logo: data.brand?.logo_url || null,
    categories: data.pametno_product_categories?.map(pc => pc.category).filter(c => c?.id) || [],
    tags: data.pametno_product_tags?.map(pt => pt.tag).filter(t => t?.id) || [],
    category_ids: data.pametno_product_categories?.map(pc => pc.category?.id).filter(Boolean) || [],
    tag_ids: data.pametno_product_tags?.map(pt => pt.tag?.id).filter(Boolean) || []
  };
}

// Get product by slug
async function getProductBySlug(slug) {
  const { data, error } = await supabase
    .from('pametno_products')
    .select(`
      *,
      brand:pametno_brands(id, name, slug, logo_url),
      pametno_product_categories(category:pametno_categories(id, name, slug)),
      pametno_product_tags(tag:pametno_tags(id, name, slug))
    `)
    .eq('slug', slug)
    .single();

  if (error) throw error;

  return {
    ...data,
    brand_name: data.brand?.name || null,
    brand_slug: data.brand?.slug || null,
    brand_logo: data.brand?.logo_url || null,
    categories: data.pametno_product_categories?.map(pc => pc.category).filter(c => c?.id) || [],
    tags: data.pametno_product_tags?.map(pt => pt.tag).filter(t => t?.id) || [],
    category_ids: data.pametno_product_categories?.map(pc => pc.category?.id).filter(Boolean) || [],
    tag_ids: data.pametno_product_tags?.map(pt => pt.tag?.id).filter(Boolean) || []
  };
}

// Create product
async function createProduct(productData) {
  const { category_ids, tag_ids, ...data } = productData;

  // Generate slug if not provided
  if (!data.slug && data.title) {
    data.slug = data.title
      .toLowerCase()
      .replace(/[čć]/g, 'c')
      .replace(/[šđž]/g, s => ({ 'š': 's', 'đ': 'd', 'ž': 'z' }[s] || s))
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  const { data: product, error } = await supabase
    .from('pametno_products')
    .insert(data)
    .select()
    .single();

  if (error) throw error;

  // Add categories
  if (category_ids && category_ids.length > 0) {
    const categoryLinks = category_ids.map((category_id, idx) => ({
      product_id: product.id,
      category_id,
      is_primary: idx === 0
    }));
    await supabase.from('pametno_product_categories').insert(categoryLinks);
  }

  // Add tags
  if (tag_ids && tag_ids.length > 0) {
    const tagLinks = tag_ids.map(tag_id => ({
      product_id: product.id,
      tag_id
    }));
    await supabase.from('pametno_product_tags').insert(tagLinks);
  }

  return getProductById(product.id);
}

// Update product
async function updateProduct(id, productData) {
  const { category_ids, tag_ids, ...data } = productData;

  const { error } = await supabase
    .from('pametno_products')
    .update(data)
    .eq('id', id);

  if (error) throw error;

  // Update categories if provided
  if (category_ids !== undefined) {
    await supabase.from('pametno_product_categories').delete().eq('product_id', id);
    if (category_ids.length > 0) {
      const categoryLinks = category_ids.map((category_id, idx) => ({
        product_id: id,
        category_id,
        is_primary: idx === 0
      }));
      await supabase.from('pametno_product_categories').insert(categoryLinks);
    }
  }

  // Update tags if provided
  if (tag_ids !== undefined) {
    await supabase.from('pametno_product_tags').delete().eq('product_id', id);
    if (tag_ids.length > 0) {
      const tagLinks = tag_ids.map(tag_id => ({
        product_id: id,
        tag_id
      }));
      await supabase.from('pametno_product_tags').insert(tagLinks);
    }
  }

  return getProductById(id);
}

// Delete product
async function deleteProduct(id) {
  // Junction tables will cascade delete
  const { error } = await supabase
    .from('pametno_products')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
}

// Get products by category
async function getProductsByCategory(categorySlug) {
  const { data: category } = await supabase
    .from('pametno_categories')
    .select('id')
    .eq('slug', categorySlug)
    .single();

  if (!category) return [];

  const { data, error } = await supabase
    .from('pametno_product_categories')
    .select(`
      product:pametno_products(
        *,
        brand:pametno_brands(id, name, slug, logo_url)
      )
    `)
    .eq('category_id', category.id);

  if (error) throw error;

  return (data || []).map(pc => ({
    ...pc.product,
    brand_name: pc.product?.brand?.name || null,
    brand_slug: pc.product?.brand?.slug || null,
    brand_logo: pc.product?.brand?.logo_url || null
  })).filter(p => p.id);
}

// Get featured products
async function getFeaturedProducts(limit = 10) {
  const { data, error } = await supabase
    .from('pametno_products')
    .select(`
      *,
      brand:pametno_brands(id, name, slug, logo_url),
      pametno_product_categories(category:pametno_categories(id, name, slug))
    `)
    .eq('featured', true)
    .eq('is_published', true)
    .order('display_order', { ascending: true })
    .limit(limit);

  if (error) throw error;

  return (data || []).map(product => ({
    ...product,
    brand_name: product.brand?.name || null,
    brand_slug: product.brand?.slug || null,
    brand_logo: product.brand?.logo_url || null,
    categories: product.pametno_product_categories?.map(pc => pc.category).filter(c => c?.id) || []
  }));
}

module.exports = {
  getAllProducts,
  getProductById,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  getFeaturedProducts
};
