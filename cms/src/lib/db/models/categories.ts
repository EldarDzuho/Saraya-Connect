import { supabase } from '../supabase';

// Get all categories
export async function getAllCategories() {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('display_order', { ascending: true });
  
  if (error) throw error;
  return data || [];
}

// Get single category by ID
export async function getCategoryById(id: number) {
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  
  if (error) throw error;
  return data;
}

// Create category
export async function createCategory(data: {
  name: string;
  slug?: string;
  description?: string;
  image?: string | null;
  featured_category?: boolean;
}) {
  const { name, slug, description, image, featured_category } = data;
  
  const { data: category, error } = await supabase
    .from('categories')
    .insert([{
      name,
      slug: slug || generateSlug(name),
      description: description || '',
      image: image || null,
      featured_category: featured_category || false
    }])
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return category;
}

// Update category
export async function updateCategory(id: number, data: Partial<{
  name: string;
  slug: string;
  description: string;
  image: string | null;
  featured_category: boolean;
}>) {
  const updates: Record<string, unknown> = {};
  if (data.name !== undefined) updates.name = data.name;
  if (data.featured_category !== undefined) updates.featured_category = data.featured_category;
  if (data.slug !== undefined) updates.slug = data.slug;
  if (data.description !== undefined) updates.description = data.description;
  if (data.image !== undefined) updates.image = data.image;
  
  const { data: category, error } = await supabase
    .from('categories')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return category;
}

// Delete category
export async function deleteCategory(id: number) {
  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
  return true;
}

// Get usage count (businesses + attractions + events)
export async function getCategoryUsageCount(id: number): Promise<number> {
  const [businessCount, attractionCount, eventCount, subEventCount] = await Promise.all([
    supabase.from('business_categories').select('*', { count: 'exact', head: true }).eq('category_id', id),
    supabase.from('attraction_categories').select('*', { count: 'exact', head: true }).eq('category_id', id),
    supabase.from('event_categories').select('*', { count: 'exact', head: true }).eq('category_id', id),
    supabase.from('sub_event_categories').select('*', { count: 'exact', head: true }).eq('category_id', id)
  ]);
  
  return (businessCount.count || 0) + (attractionCount.count || 0) + (eventCount.count || 0) + (subEventCount.count || 0);
}

// Reorder categories
export async function reorderCategories(orderedIds: number[]) {
  for (let i = 0; i < orderedIds.length; i++) {
    const { error } = await supabase
      .from('categories')
      .update({ display_order: i })
      .eq('id', orderedIds[i]);
    
    if (error) throw error;
  }
  return true;
}

// Helper: generate slug from name
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
