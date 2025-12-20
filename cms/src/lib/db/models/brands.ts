import { supabase } from '../supabase';

// Get all brands with optional parent brand name
export async function getAllBrands() {
  const { data, error } = await supabase
    .from('brands')
    .select('*, parent_brand:brands!parent_brand_id(id, name)')
    .order('name', { ascending: true });
  
  if (error) throw error;
  
  // Get business counts for each brand
  const brandsWithCounts = await Promise.all(
    (data || []).map(async (brand) => {
      const { count } = await supabase
        .from('businesses')
        .select('*', { count: 'exact', head: true })
        .eq('brand_id', brand.id);
      
      return {
        ...brand,
        parent_brand_name: brand.parent_brand?.name || null,
        business_count: count || 0
      };
    })
  );
  
  return brandsWithCounts;
}

// Get single brand by ID
export async function getBrandById(id: number) {
  const { data, error } = await supabase
    .from('brands')
    .select('*, parent_brand:brands!parent_brand_id(id, name)')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  
  return {
    ...data,
    parent_brand_name: data.parent_brand?.name || null
  };
}

// Create brand
export async function createBrand(data: {
  name: string;
  slug?: string;
  description?: string;
  media?: string | null;
  business_id?: number | null;
  parent_brand_id?: number | null;
  brand_pdv?: string | null;
}) {
  const { name, slug, description, media, business_id, parent_brand_id, brand_pdv } = data;
  
  const { data: newBrand, error } = await supabase
    .from('brands')
    .insert([{
      name,
      slug: slug || generateSlug(name),
      description: description || '',
      media: media || null,
      business_id: business_id || null,
      parent_brand_id: parent_brand_id || null,
      brand_pdv: brand_pdv || null
    }])
    .select()
    .single();
  
  if (error) throw error;
  return newBrand;
}

// Update brand
export async function updateBrand(id: number, data: Partial<{
  name: string;
  slug: string;
  description: string;
  media: string | null;
  business_id: number | null;
  parent_brand_id: number | null;
  brand_pdv: string | null;
}>) {
  const updates: Record<string, unknown> = {};
  if (data.name !== undefined) updates.name = data.name;
  if (data.slug !== undefined) updates.slug = data.slug;
  if (data.description !== undefined) updates.description = data.description;
  if (data.media !== undefined) updates.media = data.media;
  if (data.business_id !== undefined) updates.business_id = data.business_id;
  if (data.parent_brand_id !== undefined) updates.parent_brand_id = data.parent_brand_id;
  if (data.brand_pdv !== undefined) updates.brand_pdv = data.brand_pdv;
  
  const { data: updatedBrand, error } = await supabase
    .from('brands')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  return updatedBrand;
}

// Delete brand
export async function deleteBrand(id: number) {
  const { error } = await supabase
    .from('brands')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
  return true;
}

// Search brands by name or slug
export async function searchBrands(searchTerm: string) {
  const { data, error } = await supabase
    .from('brands')
    .select('*, parent_brand:brands!parent_brand_id(id, name)')
    .or(`name.ilike.%${searchTerm}%,slug.ilike.%${searchTerm}%`)
    .order('name', { ascending: true });
  
  if (error) throw error;
  
  return (data || []).map(brand => ({
    ...brand,
    parent_brand_name: brand.parent_brand?.name || null
  }));
}

// Get brands by parent
export async function getBrandsByParent(parentId: number) {
  const { data, error } = await supabase
    .from('brands')
    .select('*')
    .eq('parent_brand_id', parentId)
    .order('name', { ascending: true });
  
  if (error) throw error;
  return data || [];
}

// Helper: generate slug from name
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
