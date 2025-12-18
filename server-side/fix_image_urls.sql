-- Update image URLs from old domain to new domain

-- Update businesses table - images array
UPDATE businesses
SET images = (
  SELECT jsonb_agg(
    replace(value::text, '"https://supa.halvooo.com', '"https://supa.deployer3000.halvooo.com')::jsonb
  )
  FROM jsonb_array_elements(images)
)
WHERE images::text LIKE '%supa.halvooo.com%';

-- Update businesses table - single image column if exists
UPDATE businesses
SET image = replace(image, 'https://supa.halvooo.com', 'https://supa.deployer3000.halvooo.com')
WHERE image LIKE '%supa.halvooo.com%';

-- Update businesses table - logo column if exists
UPDATE businesses
SET logo = replace(logo, 'https://supa.halvooo.com', 'https://supa.deployer3000.halvooo.com')
WHERE logo LIKE '%supa.halvooo.com%';

-- Update attractions table - images array
UPDATE attractions
SET images = (
  SELECT jsonb_agg(
    replace(value::text, '"https://supa.halvooo.com', '"https://supa.deployer3000.halvooo.com')::jsonb
  )
  FROM jsonb_array_elements(images)
)
WHERE images::text LIKE '%supa.halvooo.com%';

-- Update attractions table - single image column if exists
UPDATE attractions
SET image = replace(image, 'https://supa.halvooo.com', 'https://supa.deployer3000.halvooo.com')
WHERE image LIKE '%supa.halvooo.com%';

-- Update categories
UPDATE categories
SET image = replace(image, 'https://supa.halvooo.com', 'https://supa.deployer3000.halvooo.com')
WHERE image LIKE '%supa.halvooo.com%';

UPDATE categories
SET icon = replace(icon, 'https://supa.halvooo.com', 'https://supa.deployer3000.halvooo.com')
WHERE icon LIKE '%supa.halvooo.com%';

-- Update events
UPDATE events
SET image = replace(image, 'https://supa.halvooo.com', 'https://supa.deployer3000.halvooo.com')
WHERE image LIKE '%supa.halvooo.com%';

-- Update types
UPDATE types
SET image = replace(image, 'https://supa.halvooo.com', 'https://supa.deployer3000.halvooo.com')
WHERE image LIKE '%supa.halvooo.com%';

UPDATE types
SET icon = replace(icon, 'https://supa.halvooo.com', 'https://supa.deployer3000.halvooo.com')
WHERE icon LIKE '%supa.halvooo.com%';

-- Update brands
UPDATE brands
SET image = replace(image, 'https://supa.halvooo.com', 'https://supa.deployer3000.halvooo.com')
WHERE image LIKE '%supa.halvooo.com%';

UPDATE brands
SET logo = replace(logo, 'https://supa.halvooo.com', 'https://supa.deployer3000.halvooo.com')
WHERE logo LIKE '%supa.halvooo.com%';

-- Update sections
UPDATE sections
SET image = replace(image, 'https://supa.halvooo.com', 'https://supa.deployer3000.halvooo.com')
WHERE image LIKE '%supa.halvooo.com%';
