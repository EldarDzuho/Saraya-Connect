require('dotenv').config();
const supabase = require('./db/supabase');

const OLD_URL = 'https://supa.halvooo.com';
const NEW_URL = 'https://supa.deployer3000.halvooo.com';

async function fixImageUrls() {
  console.log('Starting image URL update...\n');
  
  try {
    // Get all businesses
    const { data: businesses, error: busError } = await supabase
      .from('businesses')
      .select('id, name, media');
    
    if (busError) throw busError;
    
    console.log(`Found ${businesses.length} businesses`);
    let updated = 0;

    for (const biz of businesses) {
      if (biz.media) {
        let mediaArray = biz.media;
        
        // Parse if it's a string
        if (typeof biz.media === 'string') {
          try {
            mediaArray = JSON.parse(biz.media);
          } catch (e) {
            console.log(`⚠️  Skipping ${biz.name} - invalid JSON`);
            continue;
          }
        }
        
        if (Array.isArray(mediaArray)) {
          const newMedia = mediaArray.map(item => 
            typeof item === 'string' ? item.replace(OLD_URL, NEW_URL) : item
          );
          
          const oldStr = JSON.stringify(mediaArray);
          const newStr = JSON.stringify(newMedia);
          
          if (oldStr !== newStr) {
            // Store back as JSON string
            const { error } = await supabase
              .from('businesses')
              .update({ media: newStr })
              .eq('id', biz.id);
            
            if (!error) {
              updated++;
              console.log(`✓ Updated business: ${biz.name}`);
            } else {
              console.log(`✗ Error updating ${biz.name}:`, error.message);
            }
          }
        }
      }
    }
    
    console.log(`\n✅ Updated ${updated} businesses`);

    // Get all attractions
    const { data: attractions, error: attError } = await supabase
      .from('attractions')
      .select('id, name, media');
    
    if (attError) throw attError;
    
    console.log(`\nFound ${attractions.length} attractions`);
    let updatedAttr = 0;

    for (const attr of attractions) {
      if (attr.media) {
        let mediaArray = attr.media;
        
        // Parse if it's a string
        if (typeof attr.media === 'string') {
          try {
            mediaArray = JSON.parse(attr.media);
          } catch (e) {
            console.log(`⚠️  Skipping ${attr.name} - invalid JSON`);
            continue;
          }
        }
        
        if (Array.isArray(mediaArray)) {
          const newMedia = mediaArray.map(item => 
            typeof item === 'string' ? item.replace(OLD_URL, NEW_URL) : item
          );
          
          const oldStr = JSON.stringify(mediaArray);
          const newStr = JSON.stringify(newMedia);
          
          if (oldStr !== newStr) {
            // Store back as JSON string
            const { error } = await supabase
              .from('attractions')
              .update({ media: newStr })
              .eq('id', attr.id);
            
            if (!error) {
              updatedAttr++;
              console.log(`✓ Updated attraction: ${attr.name}`);
            } else {
              console.log(`✗ Error updating ${attr.name}:`, error.message);
            }
          }
        }
      }
    }
    
    console.log(`\n✅ Updated ${updatedAttr} attractions`);
    console.log('\n🎉 All done!');
    process.exit(0);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

fixImageUrls();
