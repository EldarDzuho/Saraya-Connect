import { supabase } from '../supabase';

interface AttractionFilters {
  featured?: boolean;
  search?: string;
}

interface CategoryRelationship {
  id: number;
  is_highlight?: boolean;
  is_premium?: boolean;
}

interface TypeRelationship {
  id: number;
  is_highlight?: boolean;
  is_premium?: boolean;
}

interface SectionRelationship {
  id: number;
  is_highlight?: boolean;
  is_premium?: boolean;
}

// Get all attractions with related data
export async function getAllAttractions(filters: AttractionFilters = {}) {
  let query = supabase
    .from('attractions')
    .select(`*, attraction_categories(category:categories(id, name), is_highlight, is_premium), attraction_types(type:types(id, name)), section_attractions(section:sections(id, name, slug), is_highlight, is_premium)`);
  
  if (filters.featured !== undefined) {
    query = query.eq('featured_location', filters.featured);
  }
  
  if (filters.search) {
    query = query.or(`name.ilike.%${filters.search}%,slug.ilike.%${filters.search}%`);
  }
  
  query = query.order('display_order', { ascending: true }).order('name', { ascending: true });
  
  const { data, error } = await query;
  
  if (error) throw error;
  
  // Transform nested data to match expected format
  return (data || []).map(attraction => ({
    ...attraction,
    categories: (attraction.attraction_categories || []).map((ac: { category: { id: number; name: string }; is_highlight?: boolean; is_premium?: boolean }) => ({
      ...ac.category,
      is_highlight: ac.is_highlight || false,
      is_premium: ac.is_premium || false
    })).filter(Boolean),
    category_ids: (attraction.attraction_categories || []).map((ac: { category: { id?: number } }) => ac.category?.id).filter(Boolean) || [],
    attraction_categories: undefined,
    types: (attraction.attraction_types || []).map((at: { type: { id: number; name: string } }) => at.type).filter(Boolean),
    type_ids: (attraction.attraction_types || []).map((at: { type: { id?: number } }) => at.type?.id).filter(Boolean),
    attraction_types: undefined,
    sections: attraction.section_attractions?.map((sa: { section: { id: number; name: string; slug: string }; is_highlight?: boolean; is_premium?: boolean }) => ({
      ...sa.section,
      is_highlight: sa.is_highlight || false,
      is_premium: sa.is_premium || false
    })).filter((s: { id?: number }) => s && s.id) || [],
    section_ids: attraction.section_attractions?.map((sa: { section: { id?: number } }) => sa.section?.id).filter(Boolean) || []
  }));
}

// Get single attraction by ID
export async function getAttractionById(id: number) {
  const { data, error } = await supabase
    .from('attractions')
    .select(`*, attraction_categories(category:categories(id, name), is_highlight, is_premium), attraction_types(type:types(id, name)), section_attractions(section:sections(id, name, slug), is_highlight, is_premium)`)
    .eq('id', id)
    .single();
  
  if (error) throw error;
  
  // Transform nested data
  return {
    ...data,
    categories: (data.attraction_categories || []).map((ac: { category: { id: number; name: string }; is_highlight?: boolean; is_premium?: boolean }) => ({
      ...ac.category,
      is_highlight: ac.is_highlight || false,
      is_premium: ac.is_premium || false
    })).filter(Boolean),
    category_ids: (data.attraction_categories || []).map((ac: { category: { id?: number } }) => ac.category?.id).filter(Boolean) || [],
    attraction_categories: undefined,
    types: (data.attraction_types || []).map((at: { type: { id: number; name: string } }) => at.type).filter(Boolean),
    type_ids: (data.attraction_types || []).map((at: { type: { id?: number } }) => at.type?.id).filter(Boolean),
    attraction_types: undefined,
    sections: data.section_attractions?.map((sa: { section: { id: number; name: string; slug: string }; is_highlight?: boolean; is_premium?: boolean }) => ({
      ...sa.section,
      is_highlight: sa.is_highlight || false,
      is_premium: sa.is_premium || false
    })).filter((s: { id?: number }) => s && s.id) || [],
    section_ids: data.section_attractions?.map((sa: { section: { id?: number } }) => sa.section?.id).filter(Boolean) || []
  };
}

// Create attraction
export async function createAttraction(data: {
  name: string;
  slug?: string;
  description?: string;
  address?: string;
  location?: string;
  featured_location?: boolean;
  media?: string | null;
  category_ids?: number[];
  type_ids?: number[];
  section_ids?: number[];
  category_relationships?: CategoryRelationship[];
  type_relationships?: TypeRelationship[];
  section_relationships?: SectionRelationship[];
}) {
  const {
    name, slug, description, address, location,
    featured_location, media,
    category_ids = [], type_ids = [], section_ids = [],
    category_relationships, type_relationships, section_relationships
  } = data;
  
  // Insert attraction
  const { data: attraction, error: attractionError } = await supabase
    .from('attractions')
    .insert([{
      name,
      slug: slug || generateSlug(name),
      description: description || '',
      address: address || '',
      location: location || '',
      featured_location: featured_location || false,
      media: media || null
    }])
    .select()
    .single();
  
  if (attractionError) throw attractionError;
  
  // Insert categories
  const catRels = category_relationships || category_ids.map(id => ({ id, is_highlight: false, is_premium: false }));
  if (catRels.length > 0) {
    const categoryLinks = catRels.map(rel => ({
      attraction_id: attraction.id,
      category_id: rel.id,
      is_highlight: rel.is_highlight || false,
      is_premium: rel.is_premium || false
    }));

    const { error: catError } = await supabase
      .from('attraction_categories')
      .insert(categoryLinks);

    if (catError) throw catError;
  }
  
  // Insert types
  const typeRels = type_relationships || type_ids.map(id => ({ id, is_highlight: false, is_premium: false }));
  if (typeRels.length > 0) {
    const typeLinks = typeRels.map(rel => ({
      attraction_id: attraction.id,
      type_id: rel.id
    }));

    const { error: typeError } = await supabase
      .from('attraction_types')
      .insert(typeLinks);

    if (typeError) throw typeError;
  }

  // Insert sections
  const secRels = section_relationships || section_ids.map(id => ({ id, is_highlight: false, is_premium: false }));
  if (secRels.length > 0) {
    const sectionLinks = secRels.map(rel => ({
      attraction_id: attraction.id,
      section_id: rel.id,
      is_highlight: rel.is_highlight || false,
      is_premium: rel.is_premium || false
    }));

    const { error: secError } = await supabase
      .from('section_attractions')
      .insert(sectionLinks);

    if (secError) throw secError;
  }
  
  return getAttractionById(attraction.id);
}

// Update attraction
export async function updateAttraction(id: number, data: Partial<{
  name: string;
  slug: string;
  description: string;
  address: string;
  location: string;
  featured_location: boolean;
  media: string | null;
  category_ids: number[];
  type_ids: number[];
  section_ids: number[];
  category_relationships: CategoryRelationship[];
  type_relationships: TypeRelationship[];
  section_relationships: SectionRelationship[];
}>) {
  const {
    name, slug, description, address, location,
    featured_location, media,
    category_ids, type_ids, section_ids,
    category_relationships, type_relationships, section_relationships
  } = data;
  
  // Build update object
  const updates: Record<string, unknown> = {};
  if (name !== undefined) updates.name = name;
  if (slug !== undefined) updates.slug = slug;
  if (description !== undefined) updates.description = description;
  if (address !== undefined) updates.address = address;
  if (location !== undefined) updates.location = location;
  if (featured_location !== undefined) updates.featured_location = featured_location;
  if (media !== undefined) updates.media = media;
  
  // Update attraction
  const { error: updateError } = await supabase
    .from('attractions')
    .update(updates)
    .eq('id', id);
  
  if (updateError) throw updateError;
  
  // Update categories if provided
  const catRels = category_relationships || (category_ids !== undefined ? category_ids.map(catId => ({ id: catId, is_highlight: false, is_premium: false })) : undefined);
  if (catRels !== undefined) {
    await supabase.from('attraction_categories').delete().eq('attraction_id', id);

    if (catRels.length > 0) {
      const categoryLinks = catRels.map(rel => ({
        attraction_id: id,
        category_id: rel.id,
        is_highlight: rel.is_highlight || false,
        is_premium: rel.is_premium || false
      }));
      
      const { error: catError } = await supabase
        .from('attraction_categories')
        .insert(categoryLinks);
      
      if (catError) throw catError;
    }
  }
  
  // Update types if provided
  const typeRels = type_relationships || (type_ids !== undefined ? type_ids.map(typeId => ({ id: typeId, is_highlight: false, is_premium: false })) : undefined);
  if (typeRels !== undefined) {
    await supabase.from('attraction_types').delete().eq('attraction_id', id);

    if (typeRels.length > 0) {
      const typeLinks = typeRels.map(rel => ({
        attraction_id: id,
        type_id: rel.id
      }));
      
      const { error: typeError } = await supabase
        .from('attraction_types')
        .insert(typeLinks);
      
      if (typeError) throw typeError;
    }
  }

  // Update sections if provided
  const secRels = section_relationships || (section_ids !== undefined ? section_ids.map(secId => ({ id: secId, is_highlight: false, is_premium: false })) : undefined);
  if (secRels !== undefined) {
    await supabase.from('section_attractions').delete().eq('attraction_id', id);

    if (secRels.length > 0) {
      const sectionLinks = secRels.map(rel => ({
        attraction_id: id,
        section_id: rel.id,
        is_highlight: rel.is_highlight || false,
        is_premium: rel.is_premium || false
      }));
      
      const { error: secError } = await supabase
        .from('section_attractions')
        .insert(sectionLinks);
      
      if (secError) throw secError;
    }
  }
  
  return getAttractionById(id);
}

// Delete attraction
export async function deleteAttraction(id: number) {
  const { error } = await supabase
    .from('attractions')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
  return true;
}

// Reorder attractions
export async function reorderAttractions(orderedIds: number[]) {
  for (let i = 0; i < orderedIds.length; i++) {
    const { error } = await supabase
      .from('attractions')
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
