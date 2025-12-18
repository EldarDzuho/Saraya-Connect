const { supabase } = require('../index');

// Get all attractions with related data
async function getAllAttractions(filters = {}) {
  let query = supabase
    .from('attractions')
    .select(`*, attraction_categories(category:categories(id, name), is_highlight, is_premium), attraction_types(type:types(id, name)), section_attractions(section:sections(id, name, slug), is_highlight, is_premium)`);
  
  if (filters.featured !== undefined) {
    query = query.eq('featured_location', filters.featured);
  }
  
  if (filters.search) {
    query = query.or(`name.ilike.%${filters.search}%,slug.ilike.%${filters.search}%`);
  }
  
  // Order by display_order when available so admin reordering persists,
  // then fallback to name for stable secondary ordering.
  query = query.order('display_order', { ascending: true }).order('name', { ascending: true });
  
  const { data, error } = await query;
  
  if (error) throw error;
  
  // Transform nested data to match expected format
  return (data || []).map(attraction => ({
    ...attraction,
    categories: (attraction.attraction_categories || []).map(ac => ({
      ...ac.category,
      is_highlight: ac.is_highlight || false,
      is_premium: ac.is_premium || false
    })).filter(Boolean),
    category_ids: (attraction.attraction_categories || []).map(ac => ac.category?.id).filter(Boolean) || [],
    attraction_categories: undefined,
    types: (attraction.attraction_types || []).map(at => at.type).filter(Boolean),
    type_ids: (attraction.attraction_types || []).map(at => at.type?.id).filter(Boolean),
    attraction_types: undefined,
    sections: attraction.section_attractions?.map(sa => ({
      ...sa.section,
      is_highlight: sa.is_highlight || false,
      is_premium: sa.is_premium || false
    })).filter(s => s && s.id) || [],
    section_ids: attraction.section_attractions?.map(sa => sa.section?.id).filter(Boolean) || []
  }));
}

// Get single attraction by ID
async function getAttractionById(id) {
  const { data, error } = await supabase
    .from('attractions')
    .select(`*, attraction_categories(category:categories(id, name), is_highlight, is_premium), attraction_types(type:types(id, name)), section_attractions(section:sections(id, name, slug), is_highlight, is_premium)`)
    .eq('id', id)
    .single();
  
  if (error) throw error;
  
  // Transform nested data
  return {
    ...data,
    categories: (data.attraction_categories || []).map(ac => ({
      ...ac.category,
      is_highlight: ac.is_highlight || false,
      is_premium: ac.is_premium || false
    })).filter(Boolean),
    category_ids: (data.attraction_categories || []).map(ac => ac.category?.id).filter(Boolean) || [],
    attraction_categories: undefined,
    types: (data.attraction_types || []).map(at => at.type).filter(Boolean),
    type_ids: (data.attraction_types || []).map(at => at.type?.id).filter(Boolean),
    attraction_types: undefined,
    sections: data.section_attractions?.map(sa => ({
      ...sa.section,
      is_highlight: sa.is_highlight || false,
      is_premium: sa.is_premium || false
    })).filter(s => s && s.id) || [],
    section_ids: data.section_attractions?.map(sa => sa.section?.id).filter(Boolean) || []
  };
}

// Create attraction
async function createAttraction(data) {
  const {
    name, slug, description, address, location,
    featured_location, media,
    category_ids = [], type_ids = [], section_ids = [],
    category_relationships, type_relationships, section_relationships
  } = data;
  
  try {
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
    
    // Insert categories (support both old array format and new relationship format)
    const catRels = category_relationships || (category_ids || []).map(id => ({ id, is_highlight: false, is_premium: false }));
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
    const typeRels = type_relationships || (type_ids || []).map(id => ({ id, is_highlight: false, is_premium: false }));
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

    // Insert sections (support relationship payload)
    const secRels = section_relationships || (section_ids || []).map(id => ({ id, is_highlight: false, is_premium: false }));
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
    
    return await getAttractionById(attraction.id);
  } catch (err) {
    throw err;
  }
}

// Update attraction
async function updateAttraction(id, data) {
  const {
    name, slug, description, address, location,
    featured_location, media,
    category_ids, type_ids, section_ids,
    category_relationships, type_relationships, section_relationships
  } = data;
  
  try {
    // Build update object
    const updates = {};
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
    
    // Update categories if provided (support both old and new format)
    const catRels = category_relationships || (category_ids !== undefined ? (category_ids || []).map(id => ({ id, is_highlight: false, is_premium: false })) : undefined);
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
    
    // Update types if provided (support relationship payload)
    const typeRels = type_relationships || (type_ids !== undefined ? (type_ids || []).map(id => ({ id, is_highlight: false, is_premium: false })) : undefined);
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

    // Update sections if provided (support relationship payload)
    const secRels = section_relationships || (section_ids !== undefined ? (section_ids || []).map(id => ({ id, is_highlight: false, is_premium: false })) : undefined);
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
    
    return await getAttractionById(id);
  } catch (err) {
    throw err;
  }
}

// Delete attraction
async function deleteAttraction(id) {
  try {
    await supabase.from('attraction_categories').delete().eq('attraction_id', id);
    await supabase.from('attraction_types').delete().eq('attraction_id', id);
    
    const { error } = await supabase
      .from('attractions')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  } catch (err) {
    throw err;
  }
}

// Reorder attractions
async function reorderAttractions(orderedIds) {
  try {
    for (let i = 0; i < orderedIds.length; i++) {
      const { error } = await supabase
        .from('attractions')
        .update({ display_order: i })
        .eq('id', orderedIds[i]);

      if (error) {
        console.error('Error updating attraction order:', error);
        throw error;
      }
    }

    return true;
  } catch (error) {
    console.error('Reorder attractions error:', error);
    throw error;
  }
}

// Helper: generate slug from name
function generateSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

module.exports = {
  getAllAttractions,
  getAttractionById,
  createAttraction,
  updateAttraction,
  deleteAttraction
  , reorderAttractions
};

