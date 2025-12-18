const { supabase } = require('../index');

// Get all tags
async function getAllTags() {
  const { data, error } = await supabase
    .from('pametno_tags')
    .select('*')
    .order('name', { ascending: true });

  if (error) throw error;
  return data || [];
}

// Get tag by ID
async function getTagById(id) {
  const { data, error } = await supabase
    .from('pametno_tags')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
}

// Create tag
async function createTag(tagData) {
  // Generate slug if not provided
  if (!tagData.slug && tagData.name) {
    tagData.slug = tagData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  const { data, error } = await supabase
    .from('pametno_tags')
    .insert(tagData)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Update tag
async function updateTag(id, tagData) {
  const { data, error } = await supabase
    .from('pametno_tags')
    .update(tagData)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Delete tag
async function deleteTag(id) {
  const { error } = await supabase
    .from('pametno_tags')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
}

module.exports = {
  getAllTags,
  getTagById,
  createTag,
  updateTag,
  deleteTag
};
