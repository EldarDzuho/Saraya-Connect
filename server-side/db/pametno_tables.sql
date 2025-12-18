-- ============================================
-- Pametno Saraya Database Migration
-- Run in Supabase SQL Editor
-- All tables prefixed with pametno_
-- ============================================

-- ============================================
-- CORE TABLES
-- ============================================

-- Brands table (Apple, Samsung, Sony, etc.)
CREATE TABLE IF NOT EXISTS pametno_brands (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  logo TEXT,
  description TEXT,
  marketplace_url TEXT,
  founded TEXT,
  headquarters TEXT,
  values JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Categories table (Pametni uređaji, Snaga zvuka, etc.)
CREATE TABLE IF NOT EXISTS pametno_categories (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  image TEXT,
  icon TEXT,
  display_order INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Tags table (outdoor, eco, travel, etc.)
CREATE TABLE IF NOT EXISTS pametno_tags (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Collections table (Urednički izbor, etc.)
CREATE TABLE IF NOT EXISTS pametno_collections (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  title TEXT,
  subtitle TEXT,
  intro TEXT,
  background_image TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Products/Articles table (main content)
CREATE TABLE IF NOT EXISTS pametno_products (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  
  -- Basic info
  title TEXT NOT NULL,
  short_description TEXT,
  long_description TEXT,
  
  -- Media
  image_url TEXT,
  image_alt TEXT,
  gallery JSONB DEFAULT '[]'::jsonb,
  
  -- Classification
  brand_id INTEGER REFERENCES pametno_brands(id) ON DELETE SET NULL,
  type TEXT DEFAULT 'product',  -- product, article, review, etc.
  
  -- Features & Specs (editorial content)
  key_features JSONB DEFAULT '[]'::jsonb,
  specifications JSONB DEFAULT '{}'::jsonb,
  
  -- Ranking & Display
  ranking_score NUMERIC(3,2) DEFAULT 0.00,
  display_order INTEGER DEFAULT 0,
  featured BOOLEAN DEFAULT FALSE,
  badges JSONB DEFAULT '[]'::jsonb,
  
  -- Pricing (optional, for display only - not e-commerce)
  price NUMERIC(10,2),
  currency TEXT DEFAULT 'EUR',
  
  -- CTA
  cta_url TEXT,
  cta_text TEXT,
  
  -- Metadata
  published_at TIMESTAMPTZ,
  is_published BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- JUNCTION TABLES (Many-to-Many relationships)
-- ============================================

-- Product ↔ Categories
CREATE TABLE IF NOT EXISTS pametno_product_categories (
  product_id INTEGER REFERENCES pametno_products(id) ON DELETE CASCADE,
  category_id INTEGER REFERENCES pametno_categories(id) ON DELETE CASCADE,
  is_primary BOOLEAN DEFAULT FALSE,
  PRIMARY KEY (product_id, category_id)
);

-- Product ↔ Tags
CREATE TABLE IF NOT EXISTS pametno_product_tags (
  product_id INTEGER REFERENCES pametno_products(id) ON DELETE CASCADE,
  tag_id INTEGER REFERENCES pametno_tags(id) ON DELETE CASCADE,
  PRIMARY KEY (product_id, tag_id)
);

-- Collection ↔ Products
CREATE TABLE IF NOT EXISTS pametno_collection_products (
  collection_id INTEGER REFERENCES pametno_collections(id) ON DELETE CASCADE,
  product_id INTEGER REFERENCES pametno_products(id) ON DELETE CASCADE,
  display_order INTEGER DEFAULT 0,
  PRIMARY KEY (collection_id, product_id)
);

-- ============================================
-- SETTINGS TABLE
-- ============================================

-- Site settings (hero content, featured sections config, etc.)
CREATE TABLE IF NOT EXISTS pametno_settings (
  id SERIAL PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL,
  description TEXT,
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================
-- INDEXES
-- ============================================

-- Products indexes
CREATE INDEX IF NOT EXISTS idx_pametno_products_slug ON pametno_products(slug);
CREATE INDEX IF NOT EXISTS idx_pametno_products_brand ON pametno_products(brand_id);
CREATE INDEX IF NOT EXISTS idx_pametno_products_featured ON pametno_products(featured);
CREATE INDEX IF NOT EXISTS idx_pametno_products_published ON pametno_products(is_published);
CREATE INDEX IF NOT EXISTS idx_pametno_products_order ON pametno_products(display_order);

-- Brands indexes
CREATE INDEX IF NOT EXISTS idx_pametno_brands_slug ON pametno_brands(slug);

-- Categories indexes
CREATE INDEX IF NOT EXISTS idx_pametno_categories_slug ON pametno_categories(slug);
CREATE INDEX IF NOT EXISTS idx_pametno_categories_order ON pametno_categories(display_order);

-- Collections indexes
CREATE INDEX IF NOT EXISTS idx_pametno_collections_slug ON pametno_collections(slug);
CREATE INDEX IF NOT EXISTS idx_pametno_collections_active ON pametno_collections(is_active);

-- Tags indexes
CREATE INDEX IF NOT EXISTS idx_pametno_tags_slug ON pametno_tags(slug);

-- ============================================
-- DISABLE ROW LEVEL SECURITY (for development)
-- Enable RLS later for production with proper policies
-- ============================================

ALTER TABLE pametno_brands DISABLE ROW LEVEL SECURITY;
ALTER TABLE pametno_categories DISABLE ROW LEVEL SECURITY;
ALTER TABLE pametno_tags DISABLE ROW LEVEL SECURITY;
ALTER TABLE pametno_collections DISABLE ROW LEVEL SECURITY;
ALTER TABLE pametno_products DISABLE ROW LEVEL SECURITY;
ALTER TABLE pametno_product_categories DISABLE ROW LEVEL SECURITY;
ALTER TABLE pametno_product_tags DISABLE ROW LEVEL SECURITY;
ALTER TABLE pametno_collection_products DISABLE ROW LEVEL SECURITY;
ALTER TABLE pametno_settings DISABLE ROW LEVEL SECURITY;

-- ============================================
-- SEED DATA: Categories (from mock data)
-- ============================================

INSERT INTO pametno_categories (name, slug, description, display_order) VALUES
  ('Pametni uređaji', 'pametni-uredjaji', 'Ostanite povezani gdje god se nalazili', 1),
  ('Snaga zvuka', 'snaga-zvuka', 'Kvalitetan zvuk za svaki trenutak', 2),
  ('Vizuelna Elegancija', 'vizuelna-elegancija', 'Proizvodi koji oduševljavaju estetikom', 3),
  ('Dom pun doživljaja', 'dom-pun-dozivljaja', 'Vaši podaci su uvijek zaštićeni', 4),
  ('Uhvatite svaki trenutak', 'uhvatite-svaki-trenutak', 'Zabilježite svaki trenutak avanture', 5),
  ('Kontrola na dohvat ruke', 'kontrola-na-dohvat-ruke', 'Tehnologija koja olakšava život kod kuće', 6)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- SEED DATA: Default Collection
-- ============================================

INSERT INTO pametno_collections (name, slug, title, subtitle, intro, is_active, display_order) VALUES
  ('Urednički izbor', 'uredniski-izbor', 'Pametno odabrano: Urednički izbor', 'Najbolji proizvodi koje preporučuje naše uredništvo', 'Ova kolekcija donosi pažljivo odabrane uređaje koji spajaju performanse, stil i vrijednost. Istraži proizvode koji su zaslužili naše povjerenje.', TRUE, 1)
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- SEED DATA: Common Tags
-- ============================================

INSERT INTO pametno_tags (name, slug) VALUES
  ('outdoor', 'outdoor'),
  ('eco', 'eco'),
  ('travel', 'travel'),
  ('premium', 'premium'),
  ('budget', 'budget'),
  ('gaming', 'gaming'),
  ('productivity', 'productivity'),
  ('fitness', 'fitness'),
  ('home', 'home'),
  ('portable', 'portable')
ON CONFLICT (slug) DO NOTHING;

-- ============================================
-- SEED DATA: Default Settings
-- ============================================

INSERT INTO pametno_settings (key, value, description) VALUES
  ('hero', '{"title": "Pametno Odabrano", "subtitle": "Vaš vodič kroz svijet tehnologije", "background_image": null}', 'Homepage hero section settings'),
  ('featured_categories', '{"enabled": true, "limit": 6}', 'Featured categories section settings'),
  ('featured_products', '{"enabled": true, "limit": 8}', 'Featured products section settings')
ON CONFLICT (key) DO NOTHING;

-- ============================================
-- FUNCTION: Update timestamp trigger
-- (Only creates if not exists)
-- ============================================

DO $$
BEGIN
  -- Create the function only if it doesn't exist
  IF NOT EXISTS (
    SELECT 1 FROM pg_proc WHERE proname = 'pametno_update_timestamp'
  ) THEN
    CREATE FUNCTION pametno_update_timestamp()
    RETURNS TRIGGER AS $func$
    BEGIN
      NEW.updated_at = now();
      RETURN NEW;
    END;
    $func$ LANGUAGE plpgsql;
  END IF;
END
$$;

-- Apply triggers to tables with updated_at (only if not exists)
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'pametno_brands_updated_at') THEN
    CREATE TRIGGER pametno_brands_updated_at
      BEFORE UPDATE ON pametno_brands
      FOR EACH ROW EXECUTE FUNCTION pametno_update_timestamp();
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'pametno_categories_updated_at') THEN
    CREATE TRIGGER pametno_categories_updated_at
      BEFORE UPDATE ON pametno_categories
      FOR EACH ROW EXECUTE FUNCTION pametno_update_timestamp();
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'pametno_collections_updated_at') THEN
    CREATE TRIGGER pametno_collections_updated_at
      BEFORE UPDATE ON pametno_collections
      FOR EACH ROW EXECUTE FUNCTION pametno_update_timestamp();
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'pametno_products_updated_at') THEN
    CREATE TRIGGER pametno_products_updated_at
      BEFORE UPDATE ON pametno_products
      FOR EACH ROW EXECUTE FUNCTION pametno_update_timestamp();
  END IF;
  
  IF NOT EXISTS (SELECT 1 FROM pg_trigger WHERE tgname = 'pametno_settings_updated_at') THEN
    CREATE TRIGGER pametno_settings_updated_at
      BEFORE UPDATE ON pametno_settings
      FOR EACH ROW EXECUTE FUNCTION pametno_update_timestamp();
  END IF;
END
$$;

-- ============================================
-- DONE! 
-- Tables created:
--   - pametno_brands
--   - pametno_categories
--   - pametno_tags
--   - pametno_collections
--   - pametno_products
--   - pametno_product_categories
--   - pametno_product_tags
--   - pametno_collection_products
--   - pametno_settings
-- ============================================
