import { supabase } from '../supabase';

// Get all types
export async function getAllTypes(filters: { category_id?: number } = {}) {
  let query = supabase
    .from('types')
    .select('*, category:categories!types_category_id_fkey(id, name, slug)')
    .order('display_order', { ascending: true })
    .order('name', { ascending: true });
  
  if (filters.category_id) {
    query = query.eq('category_id', filters.category_id);
  }
  
  const { data, error } = await query;
  
  if (error) throw error;
  return (data || []).map(type => ({
    ...type,
    category_name: type.category?.name || null,
    category_slug: type.category?.slug || null
  }));
}

// Get single type by ID
export async function getTypeById(id: number) {
  const { data, error } = await supabase
    .from('types')
    .select('*, category:categories!types_category_id_fkey(id, name, slug)')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return {
    ...data,
    category_name: data.category?.name || null,
    category_slug: data.category?.slug || null
  };
}

// Create type
export async function createType(data: {
  name: string;
  slug?: string;
  description?: string;
  image?: string | null;
  category_id?: number | null;
}) {
  const { name, slug, description, image, category_id } = data;
  
  const { data: newType, error } = await supabase
    .from('types')
    .insert([{
      name,
      slug: slug || generateSlug(name),
      description: description || '',
      image: image || null,
      category_id: category_id || null
    }])
    .select()
    .single();
  
  if (error) throw error;
  return getTypeById(newType.id);
}

// Update type
export async function updateType(id: number, data: Partial<{
  name: string;
  slug: string;
  description: string;
  image: string | null;
  category_id: number | null;
}>) {
  const updates: Record<string, unknown> = {};
  if (data.name !== undefined) updates.name = data.name;
  if (data.slug !== undefined) updates.slug = data.slug;
  if (data.description !== undefined) updates.description = data.description;
  if (data.image !== undefined) updates.image = data.image;
  if (data.category_id !== undefined) updates.category_id = data.category_id;
  
  const { error } = await supabase
    .from('types')
    .update(updates)
    .eq('id', id);
  
  if (error) throw error;
  return getTypeById(id);
}

// Delete type
export async function deleteType(id: number) {
  const { error } = await supabase
    .from('types')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
  return true;
}

// Get usage count
export async function getTypeUsageCount(id: number): Promise<number> {
  const [businessTypes, attractionTypes, eventTypes, subEventTypes] = await Promise.all([
    supabase.from('business_types').select('*', { count: 'exact', head: true }).eq('type_id', id),
    supabase.from('attraction_types').select('*', { count: 'exact', head: true }).eq('type_id', id),
    supabase.from('event_types').select('*', { count: 'exact', head: true }).eq('type_id', id),
    supabase.from('sub_event_types').select('*', { count: 'exact', head: true }).eq('type_id', id)
  ]);
  
  return (businessTypes.count || 0) + (attractionTypes.count || 0) + (eventTypes.count || 0) + (subEventTypes.count || 0);
}

// Reorder types
export async function reorderTypes(orderedIds: number[]) {
  for (let i = 0; i < orderedIds.length; i++) {
    const { error } = await supabase
      .from('types')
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
