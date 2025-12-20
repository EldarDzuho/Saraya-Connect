import { supabase } from '../supabase';

// Get all sections
export async function getAllSections() {
  const { data, error } = await supabase
    .from('sections')
    .select('*')
    .order('display_order', { ascending: true });
  
  if (error) throw error;
  return data || [];
}

// Get single section by ID
export async function getSectionById(id: number) {
  const { data, error } = await supabase
    .from('sections')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  
  if (error) throw error;
  return data;
}

// Get section by slug
export async function getSectionBySlug(slug: string) {
  const { data, error } = await supabase
    .from('sections')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();
  
  if (error) throw error;
  return data;
}

// Create section
export async function createSection(data: {
  name: string;
  slug?: string;
  description?: string;
  domain?: string | null;
  image?: string | null;
  is_active?: boolean;
  featured?: boolean;
  meta?: Record<string, unknown>;
}) {
  const { name, slug, description, domain, image, is_active, featured, meta } = data;
  
  const { data: section, error } = await supabase
    .from('sections')
    .insert([{
      name,
      slug: slug || generateSlug(name),
      description: description || '',
      domain: domain || null,
      image: image || null,
      is_active: is_active !== undefined ? is_active : true,
      featured: featured !== undefined ? featured : false,
      meta: meta || {}
    }])
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return section;
}

// Update section
export async function updateSection(id: number, data: Partial<{
  name: string;
  slug: string;
  description: string;
  domain: string | null;
  image: string | null;
  is_active: boolean;
  featured: boolean;
  meta: Record<string, unknown>;
}>) {
  const updates: Record<string, unknown> = {};
  if (data.name !== undefined) updates.name = data.name;
  if (data.slug !== undefined) updates.slug = data.slug;
  if (data.description !== undefined) updates.description = data.description;
  if (data.domain !== undefined) updates.domain = data.domain;
  if (data.image !== undefined) updates.image = data.image;
  if (data.is_active !== undefined) updates.is_active = data.is_active;
  if (data.featured !== undefined) updates.featured = data.featured;
  if (data.meta !== undefined) updates.meta = data.meta;
  
  const { data: section, error } = await supabase
    .from('sections')
    .update(updates)
    .eq('id', id)
    .select()
    .maybeSingle();
  
  if (error) throw error;
  return section;
}

// Delete section
export async function deleteSection(id: number) {
  const { error } = await supabase
    .from('sections')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
  return true;
}

// Reorder sections
export async function reorderSections(orderedIds: number[]) {
  for (let i = 0; i < orderedIds.length; i++) {
    const { error } = await supabase
      .from('sections')
      .update({ display_order: i })
      .eq('id', orderedIds[i]);
    
    if (error) throw error;
  }
  return true;
}

// Get section usage count
export async function getSectionUsageCount(id: number): Promise<number> {
  const [businessCount, attractionCount, eventCount] = await Promise.all([
    supabase.from('section_businesses').select('*', { count: 'exact', head: true }).eq('section_id', id),
    supabase.from('section_attractions').select('*', { count: 'exact', head: true }).eq('section_id', id),
    supabase.from('section_events').select('*', { count: 'exact', head: true }).eq('section_id', id)
  ]);
  
  return (businessCount.count || 0) + (attractionCount.count || 0) + (eventCount.count || 0);
}

// Helper: generate slug from name
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
