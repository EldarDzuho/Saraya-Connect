-- ============================================
-- OPTIMIZE INDEXES FOR HIGHLIGHTS SYSTEM
-- Run this in Supabase SQL Editor
-- ============================================
-- This optimizes queries for the highlights/premium system
-- Uses existing featured_business and featured_location fields for homepage listing

-- Add indexes for existing featured fields (homepage listing tier)
CREATE INDEX IF NOT EXISTS idx_businesses_featured ON businesses(featured_business) WHERE featured_business = true;
CREATE INDEX IF NOT EXISTS idx_attractions_featured ON attractions(featured_location) WHERE featured_location = true;

-- Add composite indexes for common queries (highlight + premium combinations)
CREATE INDEX IF NOT EXISTS idx_business_categories_highlight_premium ON business_categories(category_id, is_highlight, is_premium) WHERE is_highlight = true OR is_premium = true;
CREATE INDEX IF NOT EXISTS idx_business_types_highlight_premium ON business_types(type_id, is_highlight, is_premium) WHERE is_highlight = true OR is_premium = true;
CREATE INDEX IF NOT EXISTS idx_section_businesses_highlight_premium ON section_businesses(section_id, is_highlight, is_premium) WHERE is_highlight = true OR is_premium = true;

CREATE INDEX IF NOT EXISTS idx_attraction_categories_highlight_premium ON attraction_categories(category_id, is_highlight, is_premium) WHERE is_highlight = true OR is_premium = true;
CREATE INDEX IF NOT EXISTS idx_section_attractions_highlight_premium ON section_attractions(section_id, is_highlight, is_premium) WHERE is_highlight = true OR is_premium = true;

CREATE INDEX IF NOT EXISTS idx_event_categories_highlight_premium ON event_categories(category_id, is_highlight, is_premium) WHERE is_highlight = true OR is_premium = true;
CREATE INDEX IF NOT EXISTS idx_section_events_highlight_premium ON section_events(section_id, is_highlight, is_premium) WHERE is_highlight = true OR is_premium = true;

-- Add indexes for time-bound queries (will be filtered in application code)
CREATE INDEX IF NOT EXISTS idx_business_categories_dates ON business_categories(category_id, start_at, end_at);
CREATE INDEX IF NOT EXISTS idx_business_types_dates ON business_types(type_id, start_at, end_at);
CREATE INDEX IF NOT EXISTS idx_section_businesses_dates ON section_businesses(section_id, start_at, end_at);

CREATE INDEX IF NOT EXISTS idx_attraction_categories_dates ON attraction_categories(category_id, start_at, end_at);
CREATE INDEX IF NOT EXISTS idx_section_attractions_dates ON section_attractions(section_id, start_at, end_at);

CREATE INDEX IF NOT EXISTS idx_event_categories_dates ON event_categories(category_id, start_at, end_at);
CREATE INDEX IF NOT EXISTS idx_section_events_dates ON section_events(section_id, start_at, end_at);

-- Comments for documentation
COMMENT ON COLUMN businesses.featured_business IS 'Third-tier visibility: appears in homepage listing section (below highlights, above basic). Also used for general featured status.';
COMMENT ON COLUMN attractions.featured_location IS 'Third-tier visibility: appears in homepage listing section (below highlights, above basic). Also used for general featured status.';

-- ============================================
-- MIGRATION COMPLETE
-- ============================================
-- Summary:
-- ✅ Created indexes for existing featured fields (homepage listing)
-- ✅ Created indexes for highlight/premium filtering
-- ✅ Created indexes for time-bound active promotions
-- 
-- Visibility Tiers Available:
-- 1. Premium (Hero) = is_premium: true in junction tables
-- 2. Highlights (Our Picks) = is_highlight: true in junction tables
-- 3. Homepage Listing = featured_business/featured_location: true in main tables
-- 4. Basic Listing = default (appears in category/type listings)
-- ============================================
