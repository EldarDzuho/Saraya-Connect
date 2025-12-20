import { supabase } from '../supabase';

interface EventFilters {
  status?: string;
  search?: string;
}

// Get all events with related data
export async function getAllEvents(filters: EventFilters = {}) {
  let query = supabase
    .from('events')
    .select('*, event_categories(category:categories(id, name)), event_types(type:types(id, name))');
  
  if (filters.status) {
    query = query.eq('status', filters.status);
  }
  
  if (filters.search) {
    query = query.or(`name.ilike.%${filters.search}%,slug.ilike.%${filters.search}%`);
  }
  
  query = query.order('name', { ascending: true });
  
  const { data, error } = await query;
  
  if (error) throw error;
  
  // Transform nested data
  return (data || []).map(event => ({
    ...event,
    categories: event.event_categories?.map((ec: { category: { id: number; name: string } }) => ec.category).filter(Boolean) || [],
    event_categories: undefined,
    types: event.event_types?.map((et: { type: { id: number; name: string } }) => et.type).filter(Boolean) || [],
    event_types: undefined
  }));
}

// Get single event by ID
export async function getEventById(id: number) {
  const { data, error } = await supabase
    .from('events')
    .select('*, event_categories(category:categories(id, name)), event_types(type:types(id, name))')
    .eq('id', id)
    .single();
  
  if (error) throw error;
  
  return {
    ...data,
    categories: data.event_categories?.map((ec: { category: { id: number; name: string } }) => ec.category).filter(Boolean) || [],
    event_categories: undefined,
    types: data.event_types?.map((et: { type: { id: number; name: string } }) => et.type).filter(Boolean) || [],
    event_types: undefined
  };
}

// Create event
export async function createEvent(data: {
  name: string;
  slug?: string;
  description?: string;
  status?: string;
  media?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  show_date_range?: boolean;
  category_ids?: number[];
  type_ids?: number[];
}) {
  const {
    name, slug, description, status, media,
    start_date, end_date, show_date_range,
    category_ids = [], type_ids = []
  } = data;
  
  // Build date range if dates provided
  let dateRange = null;
  if (start_date && end_date) {
    dateRange = `[${start_date},${end_date}]`;
  } else if (start_date) {
    dateRange = `[${start_date},)`;
  }
  
  // Insert event
  const { data: event, error: eventError } = await supabase
    .from('events')
    .insert([{
      name,
      slug: slug || generateSlug(name),
      description: description || '',
      status: status || 'draft',
      media: media || null,
      date_range: dateRange,
      show_date_range: show_date_range !== undefined ? show_date_range : true
    }])
    .select()
    .single();
  
  if (eventError) throw eventError;
  
  // Insert categories
  if (category_ids.length > 0) {
    const categoryLinks = category_ids.map(categoryId => ({
      event_id: event.id,
      category_id: categoryId
    }));
    
    const { error: catError } = await supabase
      .from('event_categories')
      .insert(categoryLinks);
    
    if (catError) throw catError;
  }
  
  // Insert types
  if (type_ids.length > 0) {
    const typeLinks = type_ids.map(typeId => ({
      event_id: event.id,
      type_id: typeId
    }));
    
    const { error: typeError } = await supabase
      .from('event_types')
      .insert(typeLinks);
    
    if (typeError) throw typeError;
  }
  
  return getEventById(event.id);
}

// Update event
export async function updateEvent(id: number, data: Partial<{
  name: string;
  slug: string;
  description: string;
  status: string;
  media: string | null;
  start_date: string | null;
  end_date: string | null;
  show_date_range: boolean;
  category_ids: number[];
  type_ids: number[];
}>) {
  const {
    name, slug, description, status, media,
    start_date, end_date, show_date_range,
    category_ids, type_ids
  } = data;
  
  // Build update object
  const updates: Record<string, unknown> = {};
  if (name !== undefined) updates.name = name;
  if (slug !== undefined) updates.slug = slug;
  if (description !== undefined) updates.description = description;
  if (status !== undefined) updates.status = status;
  if (media !== undefined) updates.media = media;
  if (show_date_range !== undefined) updates.show_date_range = show_date_range;
  
  // Build date range if dates provided
  if (start_date !== undefined || end_date !== undefined) {
    if (start_date && end_date) {
      updates.date_range = `[${start_date},${end_date}]`;
    } else if (start_date) {
      updates.date_range = `[${start_date},)`;
    } else {
      updates.date_range = null;
    }
  }
  
  // Update event
  const { error: updateError } = await supabase
    .from('events')
    .update(updates)
    .eq('id', id);
  
  if (updateError) throw updateError;
  
  // Update categories if provided
  if (category_ids !== undefined) {
    await supabase.from('event_categories').delete().eq('event_id', id);
    
    if (category_ids.length > 0) {
      const categoryLinks = category_ids.map(categoryId => ({
        event_id: id,
        category_id: categoryId
      }));
      
      const { error: catError } = await supabase
        .from('event_categories')
        .insert(categoryLinks);
      
      if (catError) throw catError;
    }
  }
  
  // Update types if provided
  if (type_ids !== undefined) {
    await supabase.from('event_types').delete().eq('event_id', id);
    
    if (type_ids.length > 0) {
      const typeLinks = type_ids.map(typeId => ({
        event_id: id,
        type_id: typeId
      }));
      
      const { error: typeError } = await supabase
        .from('event_types')
        .insert(typeLinks);
      
      if (typeError) throw typeError;
    }
  }
  
  return getEventById(id);
}

// Delete event (and cascade to sub-events)
export async function deleteEvent(id: number) {
  const { error } = await supabase
    .from('events')
    .delete()
    .eq('id', id);
  
  if (error) throw error;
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
