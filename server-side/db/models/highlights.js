const { supabase } = require('../index');

/**
 * HIGHLIGHTS MODEL
 * 
 * Unified model for querying premium highlights and regular highlights
 * across all place types (businesses, attractions, events) with context-aware filtering.
 * 
 * Supports:
 * - Time-bound promotions (start_at, end_at)
 * - Context filtering (category, type, section)
 * - Multiple place types in one query
 */

/**
 * Get highlights with flexible filtering
 * 
 * @param {Object} filters
 * @param {string} filters.place_type - 'business' | 'attraction' | 'event' | 'all'
 * @param {string} filters.level - 'premium' | 'highlight' | 'all'
 * @param {string} filters.context - 'category' | 'type' | 'section' | 'homepage'
 * @param {number} filters.context_id - ID of category/type/section
 * @param {number} filters.section_id - Filter by section (works with any context)
 * @param {boolean} filters.active_only - Only return currently active promotions (respects start_at/end_at)
 * @param {number} filters.limit - Max results to return
 */
async function getHighlights(filters = {}) {
  const {
    place_type = 'all',
    level = 'all',
    context = 'homepage',
    context_id = null,
    section_id = null,
    active_only = true,
    limit = 50
  } = filters;

  const results = [];
  const now = new Date().toISOString();

  // Determine which place types to query
  const placeTypes = place_type === 'all' 
    ? ['business', 'attraction', 'event'] 
    : [place_type];

  // Pass filter params instead of building SQL strings
  const filterParams = {
    active_only,
    now,
    level
  };

  // BUSINESSES
  if (placeTypes.includes('business')) {
    const businessResults = await getBusinessHighlights({
      ...filterParams,
      context,
      context_id,
      section_id,
      limit
    });
    results.push(...businessResults);
  }

  // ATTRACTIONS
  if (placeTypes.includes('attraction')) {
    const attractionResults = await getAttractionHighlights({
      ...filterParams,
      context,
      context_id,
      section_id,
      limit
    });
    results.push(...attractionResults);
  }

  // EVENTS
  if (placeTypes.includes('event')) {
    const eventResults = await getEventHighlights({
      ...filterParams,
      context,
      context_id,
      section_id,
      limit
    });
    results.push(...eventResults);
  }

  // Sort by display_order and limit
  return results
    .sort((a, b) => (a.display_order || 0) - (b.display_order || 0))
    .slice(0, limit);
}

/**
 * Get business highlights based on context
 */
async function getBusinessHighlights({ level, active_only, now, context, context_id, section_id, limit }) {
  let query;

  if (context === 'category' && context_id) {
    // Category context
    query = supabase
      .from('business_categories')
      .select(`
        business_id,
        is_highlight,
        is_premium,
        display_order,
        start_at,
        end_at,
        business:businesses(*)
      `)
      .eq('category_id', context_id);
    
    // Apply level filter
    if (level === 'premium') {
      query = query.eq('is_premium', true);
    } else if (level === 'highlight') {
      query = query.eq('is_highlight', true).eq('is_premium', false);
    } else {
      // all - get both highlights and premium
      query = query.or('is_highlight.eq.true,is_premium.eq.true');
    }
    
    const { data, error } = await query.limit(limit * 2); // Get more for filtering
    
    if (error) throw error;
    
    // Filter active promotions in JavaScript (more reliable than complex SQL)
    let filtered = (data || []).filter(d => d.business);
    
    if (active_only) {
      filtered = filtered.filter(d => {
        const startOk = !d.start_at || new Date(d.start_at) <= new Date(now);
        const endOk = !d.end_at || new Date(d.end_at) >= new Date(now);
        return startOk && endOk;
      });
    }
    
    return filtered.slice(0, limit).map(d => ({
      ...d.business,
      place_type: 'business',
      is_highlight: d.is_highlight,
      is_premium: d.is_premium,
      display_order: d.display_order,
      highlight_context: 'category',
      context_id
    }));
  }
  
  if (context === 'type' && context_id) {
    // Type context
    query = supabase
      .from('business_types')
      .select(`
        business_id,
        is_highlight,
        is_premium,
        display_order,
        start_at,
        end_at,
        business:businesses(*)
      `)
      .eq('type_id', context_id);
    
    if (level === 'premium') {
      query = query.eq('is_premium', true);
    } else if (level === 'highlight') {
      query = query.eq('is_highlight', true).eq('is_premium', false);
    } else {
      query = query.or('is_highlight.eq.true,is_premium.eq.true');
    }
    
    const { data, error } = await query.limit(limit * 2);
    
    if (error) throw error;
    
    let filtered = (data || []).filter(d => d.business);
    
    if (active_only) {
      filtered = filtered.filter(d => {
        const startOk = !d.start_at || new Date(d.start_at) <= new Date(now);
        const endOk = !d.end_at || new Date(d.end_at) >= new Date(now);
        return startOk && endOk;
      });
    }
    
    return filtered.slice(0, limit).map(d => ({
      ...d.business,
      place_type: 'business',
      is_highlight: d.is_highlight,
      is_premium: d.is_premium,
      display_order: d.display_order,
      highlight_context: 'type',
      context_id
    }));
  }
  
  if (context === 'section' && (section_id || context_id)) {
    // Section context
    const secId = section_id || context_id;
    query = supabase
      .from('section_businesses')
      .select(`
        business_id,
        is_highlight,
        is_premium,
        display_order,
        start_at,
        end_at,
        business:businesses(*)
      `)
      .eq('section_id', secId);
    
    if (level === 'premium') {
      query = query.eq('is_premium', true);
    } else if (level === 'highlight') {
      query = query.eq('is_highlight', true).eq('is_premium', false);
    } else {
      query = query.or('is_highlight.eq.true,is_premium.eq.true');
    }
    
    const { data, error } = await query.limit(limit * 2);
    
    if (error) throw error;
    
    let filtered = (data || []).filter(d => d.business);
    
    if (active_only) {
      filtered = filtered.filter(d => {
        const startOk = !d.start_at || new Date(d.start_at) <= new Date(now);
        const endOk = !d.end_at || new Date(d.end_at) >= new Date(now);
        return startOk && endOk;
      });
    }
    
    return filtered.slice(0, limit).map(d => ({
      ...d.business,
      place_type: 'business',
      is_highlight: d.is_highlight,
      is_premium: d.is_premium,
      display_order: d.display_order,
      highlight_context: 'section',
      context_id: secId
    }));
  }
  
  // Homepage context - get from any category with highlights
  if (context === 'homepage') {
    query = supabase
      .from('business_categories')
      .select(`
        business_id,
        is_highlight,
        is_premium,
        display_order,
        start_at,
        end_at,
        business:businesses(*)
      `);
    
    if (level === 'premium') {
      query = query.eq('is_premium', true);
    } else if (level === 'highlight') {
      query = query.eq('is_highlight', true).eq('is_premium', false);
    } else {
      query = query.or('is_highlight.eq.true,is_premium.eq.true');
    }
    
    const { data, error } = await query.limit(limit * 3);
    
    if (error) throw error;
    
    let filtered = (data || []).filter(d => d.business);
    
    if (active_only) {
      filtered = filtered.filter(d => {
        const startOk = !d.start_at || new Date(d.start_at) <= new Date(now);
        const endOk = !d.end_at || new Date(d.end_at) >= new Date(now);
        return startOk && endOk;
      });
    }
    
    // Deduplicate businesses (a business might be highlighted in multiple categories)
    const seen = new Set();
    return filtered
      .filter(d => {
        if (seen.has(d.business_id)) return false;
        seen.add(d.business_id);
        return true;
      })
      .slice(0, limit)
      .map(d => ({
        ...d.business,
        place_type: 'business',
        is_highlight: d.is_highlight,
        is_premium: d.is_premium,
        display_order: d.display_order,
        highlight_context: 'homepage'
      }));
  }

  return [];
}

/**
 * Get attraction highlights based on context
 */
async function getAttractionHighlights({ level, active_only, now, context, context_id, section_id, limit }) {
  let query;

  if (context === 'category' && context_id) {
    query = supabase
      .from('attraction_categories')
      .select(`
        attraction_id,
        is_highlight,
        is_premium,
        display_order,
        attraction:attractions(*)
      `)
      .eq('category_id', context_id);
    
    if (timeFilter) query = query.or(timeFilter);
    
    const { data, error } = await query.filter(level).limit(limit);
    
    if (error) throw error;
    
    return (data || [])
      .filter(d => d.attraction)
      .map(d => ({
        ...d.attraction,
        place_type: 'attraction',
        is_highlight: d.is_highlight,
        is_premium: d.is_premium,
        display_order: d.display_order,
        highlight_context: 'category',
        context_id
      }));
  }
  
  if (context === 'section' && (section_id || context_id)) {
    const secId = section_id || context_id;
    query = supabase
      .from('section_attractions')
      .select(`
        attraction_id,
        is_highlight,
        is_premium,
        display_order,
        attraction:attractions(*)
      `)
      .eq('section_id', secId);
    
    if (timeFilter) query = query.or(timeFilter);
    
    const { data, error } = await query.filter(level).limit(limit);
    
    if (error) throw error;
    
    return (data || [])
      .filter(d => d.attraction)
      .map(d => ({
        ...d.attraction,
        place_type: 'attraction',
        is_highlight: d.is_highlight,
        is_premium: d.is_premium,
        display_order: d.display_order,
        highlight_context: 'section',
        context_id: secId
      }));
  }
  
  if (context === 'homepage') {
    query = supabase
      .from('attraction_categories')
      .select(`
        attraction_id,
        is_highlight,
        is_premium,
        display_order,
        attraction:attractions(*)
      `);
    
    if (timeFilter) query = query.or(timeFilter);
    
    const { data, error } = await query.filter(level).limit(limit);
    
    if (error) throw error;
    
    const seen = new Set();
    return (data || [])
      .filter(d => d.attraction)
      .filter(d => {
        if (seen.has(d.attraction_id)) return false;
        seen.add(d.attraction_id);
        return true;
      })
      .map(d => ({
        ...d.attraction,
        place_type: 'attraction',
        is_highlight: d.is_highlight,
        is_premium: d.is_premium,
        display_order: d.display_order,
        highlight_context: 'homepage'
      }));
  }

  return [];
}

/**
 * Get event highlights based on context
 */
async function getEventHighlights({ level, active_only, now, context, context_id, section_id, limit }) {
  let query;
  const now = new Date().toISOString();

  if (context === 'category' && context_id) {
    query = supabase
      .from('event_categories')
      .select(`
        event_id,
        is_highlight,
        is_premium,
        display_order,
        event:events(*)
      `)
      .eq('category_id', context_id);
    
    if (timeFilter) query = query.or(timeFilter);
    
    const { data, error } = await query.filter(level).limit(limit);
    
    if (error) throw error;
    
    return (data || [])
      .filter(d => d.event)
      .filter(d => !d.event.end_date || d.event.end_date >= now) // Auto-hide expired events
      .map(d => ({
        ...d.event,
        place_type: 'event',
        is_highlight: d.is_highlight,
        is_premium: d.is_premium,
        display_order: d.display_order,
        highlight_context: 'category',
        context_id
      }));
  }
  
  if (context === 'section' && (section_id || context_id)) {
    const secId = section_id || context_id;
    query = supabase
      .from('section_events')
      .select(`
        event_id,
        is_highlight,
        is_premium,
        display_order,
        event:events(*)
      `)
      .eq('section_id', secId);
    
    if (timeFilter) query = query.or(timeFilter);
    
    const { data, error } = await query.filter(level).limit(limit);
    
    if (error) throw error;
    
    return (data || [])
      .filter(d => d.event)
      .filter(d => !d.event.end_date || d.event.end_date >= now)
      .map(d => ({
        ...d.event,
        place_type: 'event',
        is_highlight: d.is_highlight,
        is_premium: d.is_premium,
        display_order: d.display_order,
        highlight_context: 'section',
        context_id: secId
      }));
  }
  
  if (context === 'homepage') {
    query = supabase
      .from('event_categories')
      .select(`
        event_id,
        is_highlight,
        is_premium,
        display_order,
        event:events(*)
      `);
    
    if (timeFilter) query = query.or(timeFilter);
    
    const { data, error } = await query.filter(level).limit(limit);
    
    if (error) throw error;
    
    const seen = new Set();
    return (data || [])
      .filter(d => d.event)
      .filter(d => !d.event.end_date || d.event.end_date >= now)
      .filter(d => {
        if (seen.has(d.event_id)) return false;
        seen.add(d.event_id);
        return true;
      })
      .map(d => ({
        ...d.event,
        place_type: 'event',
        is_highlight: d.is_highlight,
        is_premium: d.is_premium,
        display_order: d.display_order,
        highlight_context: 'homepage'
      }));
  }

  return [];
}

/**
 * Get homepage listing items (third-tier visibility)
 * Uses existing featured_business and featured_location fields
 */
async function getHomePageListing(filters = {}) {
  const {
    place_type = 'all',
    section_id = null,
    category_id = null,
    limit = 50
  } = filters;

  const results = [];

  // Businesses (use featured_business field)
  if (place_type === 'all' || place_type === 'business') {
    let query = supabase
      .from('businesses')
      .select('*')
      .eq('featured_business', true)
      .order('display_order', { ascending: true });
    
    if (limit) query = query.limit(limit);
    
    const { data, error } = await query;
    if (error) throw error;
    
    results.push(...(data || []).map(b => ({ ...b, place_type: 'business' })));
  }

  // Attractions (use featured_location field)
  if (place_type === 'all' || place_type === 'attraction') {
    let query = supabase
      .from('attractions')
      .select('*')
      .eq('featured_location', true)
      .order('display_order', { ascending: true });
    
    if (limit) query = query.limit(limit);
    
    const { data, error } = await query;
    if (error) throw error;
    
    results.push(...(data || []).map(a => ({ ...a, place_type: 'attraction' })));
  }

  // Events (no featured field, so we can filter differently or skip)
  if (place_type === 'all' || place_type === 'event') {
    const now = new Date().toISOString();
    let query = supabase
      .from('events')
      .select('*')
      .eq('status', 'active')
      .gte('end_date', now) // Only active events
      .order('display_order', { ascending: true });
    
    if (limit) query = query.limit(limit);
    
    const { data, error } = await query;
    if (error) throw error;
    
    // For events, we can use them if they're in any highlight context
    // or just return active events for homepage
    results.push(...(data || []).map(e => ({ ...e, place_type: 'event' })));
  }

  // Optional: filter by section or category if needed
  // This would require additional queries through junction tables

  return results.slice(0, limit);
}

module.exports = {
  getHighlights,
  getHomePageListing
};
