
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

// In this environment, we rely on injected environment variables.
// If they are missing, we provide a mechanism to fall back gracefully to local development mocks.
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || '';

// Detect if configuration is missing to avoid "Failed to fetch" on invalid URLs
export const isSupabaseConfigured = supabaseUrl !== '' && supabaseAnonKey !== '';

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : (null as any); // Type cast to prevent errors while allowing null checks
