const supabase = require('../supabase');

/**
 * SIMPLIFIED HIGHLIGHTS MODEL
 * Uses application-side filtering for complex conditions
 */

/**
 * Helper to apply level and time filters in JavaScript
 */
function applyFilters(items, { level, active_only, now }) {
  let filtered = items;
  
  // Apply level filter
  if (level === 'premium') {
    filtered = filtered.filter(item => item.is_premium === true);
  } else if (level === 'highlight') {
    filtered = filtered.filter(item => item.is_highlight === true && item.is_premium !== true);
  } else {
    // 'all' - must have either highlight or premium
    filtered = filtered.filter(item => item.is_highlight === true || item.is_premium === true);
  }
  
  // Apply time filter
  if (active_only) {
    filtered = filtered.filter(item => {
      const startOk = !item.start_at || new Date(item.start_at) <= new Date(now);
      const endOk = !item.end_at || new Date(item.end_at) >= new Date(now);
      return startOk && endOk;
    });
  }
  
  return filtered;
}

/**
 * Get highlights with flexible filtering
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

  const now = new Date().toISOString();
  const results = [];

  // BUSINESSES
  if (place_type === 'all' || place_type === 'business') {
    let query;
    
    if (context === 'homepage') {
      // Get all businesses with highlights from any category
      const { data, error } = await supabase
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
        .limit(limit * 3);
      
      if (!error && data) {
        const filtered = applyFilters(data, { level, active_only, now });
        
        // Deduplicate by business_id
        const seen = new Set();
        const unique = filtered
          .filter(d => d.business && !seen.has(d.business_id) && seen.add(d.business_id))
          .slice(0, limit);
        
        results.push(...unique.map(d => ({
          ...d.business,
          place_type: 'business',
          is_highlight: d.is_highlight,
          is_premium: d.is_premium,
          display_order: d.display_order
        })));
      }
    } else if (context === 'category' && context_id) {
      const { data, error } = await supabase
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
        .eq('category_id', context_id)
        .limit(limit * 2);
      
      if (!error && data) {
        const filtered = applyFilters(data.filter(d => d.business), { level, active_only, now });
        results.push(...filtered.slice(0, limit).map(d => ({
          ...d.business,
          place_type: 'business',
          is_highlight: d.is_highlight,
          is_premium: d.is_premium,
          display_order: d.display_order
        })));
      }
    }
  }

  // ATTRACTIONS
  if (place_type === 'all' || place_type === 'attraction') {
    if (context === 'homepage') {
      const { data, error } = await supabase
        .from('attraction_categories')
        .select(`
          attraction_id,
          is_highlight,
          is_premium,
          display_order,
          start_at,
          end_at,
          attraction:attractions(*)
        `)
        .limit(limit * 3);
      
      if (!error && data) {
        const filtered = applyFilters(data, { level, active_only, now });
        
        const seen = new Set();
        const unique = filtered
          .filter(d => d.attraction && !seen.has(d.attraction_id) && seen.add(d.attraction_id))
          .slice(0, limit);
        
        results.push(...unique.map(d => ({
          ...d.attraction,
          place_type: 'attraction',
          is_highlight: d.is_highlight,
          is_premium: d.is_premium,
          display_order: d.display_order
        })));
      }
    } else if (context === 'category' && context_id) {
      const { data, error } = await supabase
        .from('attraction_categories')
        .select(`
          attraction_id,
          is_highlight,
          is_premium,
          display_order,
          start_at,
          end_at,
          attraction:attractions(*)
        `)
        .eq('category_id', context_id)
        .limit(limit * 2);
      
      if (!error && data) {
        const filtered = applyFilters(data.filter(d => d.attraction), { level, active_only, now });
        results.push(...filtered.slice(0, limit).map(d => ({
          ...d.attraction,
          place_type: 'attraction',
          is_highlight: d.is_highlight,
          is_premium: d.is_premium,
          display_order: d.display_order
        })));
      }
    }
  }

  // Sort and return
  return results
    .sort((a, b) => (b.display_order || 0) - (a.display_order || 0))
    .slice(0, limit);
}

/**
 * Get homepage listing (featured items)
 */
async function getHomePageListing(filters = {}) {
  const { place_type = 'all', limit = 50 } = filters;
  const results = [];

  // Get featured businesses
  if (place_type === 'all' || place_type === 'business') {
    const { data, error } = await supabase
      .from('businesses')
      .select('*')
      .eq('featured_business', true)
      .limit(limit);
    
    if (!error && data) {
      results.push(...data.map(b => ({ ...b, place_type: 'business' })));
    }
  }

  // Get featured attractions
  if (place_type === 'all' || place_type === 'attraction') {
    const { data, error } = await supabase
      .from('attractions')
      .select('*')
      .eq('featured_location', true)
      .limit(limit);
    
    if (!error && data) {
      results.push(...data.map(a => ({ ...a, place_type: 'attraction' })));
    }
  }

  return results.slice(0, limit);
}

module.exports = {
  getHighlights,
  getHomePageListing
};
