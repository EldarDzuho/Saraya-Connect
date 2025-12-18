-- Add missing columns to pametno_brands
ALTER TABLE pametno_brands ADD COLUMN IF NOT EXISTS logo_url TEXT;
ALTER TABLE pametno_brands ADD COLUMN IF NOT EXISTS website_url TEXT;

-- Add missing columns to pametno_categories  
ALTER TABLE pametno_categories ADD COLUMN IF NOT EXISTS parent_id INTEGER REFERENCES pametno_categories(id) ON DELETE SET NULL;

-- Create index for parent_id
CREATE INDEX IF NOT EXISTS idx_pametno_categories_parent ON pametno_categories(parent_id);
