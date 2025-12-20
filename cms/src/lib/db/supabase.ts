import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL!;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY!;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.error('⚠️  Supabase credentials missing in .env file');
  console.error('Required: SUPABASE_URL and SUPABASE_ANON_KEY');
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export async function testConnection(): Promise<boolean> {
  try {
    const { error } = await supabase.from('categories').select('count').limit(1);
    if (error && error.code !== 'PGRST116') throw error;
    return true;
  } catch (err) {
    throw err;
  }
}

export default supabase;
