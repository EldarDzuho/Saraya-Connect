require('dotenv').config();
const supabase = require('./db/supabase');

const OLD_DOMAIN = 'https://supa.halvooo.com';
const NEW_DOMAIN = 'https://supa.deployer3000.halvooo.com';

async function updateImageUrls() {
  console.log('Starting to update image URLs from old domain to new domain...\n');
  
  const tables = [
    { name: 'categories', columns: ['image', 'icon'] },
    { name: 'businesses', columns: ['image', 'logo', 'images'] },
    { name: 'attractions', columns: ['image', 'images'] },
    { name: 'events', columns: ['image'] },
    { name: 'subevents', columns: ['image'] },
    { name: 'types', columns: ['image', 'icon'] },
    { name: 'brands', columns: ['image', 'logo'] },
    { name: 'sections', columns: ['image'] },
    { name: 'highlights', columns: ['image'] }
  ];

  for (const table of tables) {
    console.log(`\n=== Updating table: ${table.name} ===`);
    
    try {
      // Fetch all rows
      const { data: rows, error: fetchError } = await supabase
        .from(table.name)
        .select('*');

      if (fetchError) {
        console.error(`Error fetching ${table.name}:`, fetchError.message);
        continue;
      }

      if (!rows || rows.length === 0) {
        console.log(`No rows found in ${table.name}`);
        continue;
      }

      console.log(`Found ${rows.length} rows in ${table.name}`);
      let updatedCount = 0;

      for (const row of rows) {
        let needsUpdate = false;
        const updates = {};

        // Check each column for old domain
        for (const col of table.columns) {
          const value = row[col];
          
          // Handle array columns (like images)
          if (Array.isArray(value)) {
            const updatedArray = value.map(item => {
              if (typeof item === 'string' && item.includes(OLD_DOMAIN)) {
                return item.replace(OLD_DOMAIN, NEW_DOMAIN);
              }
              return item;
            });
            
            // Check if any item was actually changed
            if (JSON.stringify(value) !== JSON.stringify(updatedArray)) {
              updates[col] = updatedArray;
              needsUpdate = true;
            }
          }
          // Handle string columns
          else if (value && typeof value === 'string' && value.includes(OLD_DOMAIN)) {
            updates[col] = value.replace(OLD_DOMAIN, NEW_DOMAIN);
            needsUpdate = true;
          }
        }

        if (needsUpdate) {
          const { error: updateError } = await supabase
            .from(table.name)
            .update(updates)
            .eq('id', row.id);

          if (updateError) {
            console.error(`Error updating ${table.name} id=${row.id}:`, updateError.message);
          } else {
            updatedCount++;
            console.log(`✓ Updated ${table.name} id=${row.id}`);
          }
        }
      }

      console.log(`Updated ${updatedCount} rows in ${table.name}`);
    } catch (err) {
      console.error(`Error processing table ${table.name}:`, err.message);
    }
  }

  console.log('\n=== Update complete! ===');
}

updateImageUrls()
  .then(() => {
    console.log('\nAll done!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Fatal error:', err);
    process.exit(1);
  });
