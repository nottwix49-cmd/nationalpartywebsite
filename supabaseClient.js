/**
 * Supabase client (ES module).
 *
 * Keys come from supabase-config.js (window.SUPABASE_URL / window.SUPABASE_ANON_KEY).
 * If you use a bundler (Vite, etc.), you can replace those with:
 *   import.meta.env.VITE_SUPABASE_URL
 *   import.meta.env.VITE_SUPABASE_ANON_KEY
 */

import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const supabaseUrl =
  typeof window !== "undefined" && window.SUPABASE_URL
    ? String(window.SUPABASE_URL).trim()
    : "";
const supabaseKey =
  typeof window !== "undefined" && window.SUPABASE_ANON_KEY
    ? String(window.SUPABASE_ANON_KEY).trim()
    : "";

if (!supabaseUrl || !supabaseKey) {
  console.warn(
    "[NPW Supabase] SUPABASE_URL or SUPABASE_ANON_KEY is missing. Edit supabase-config.js."
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
