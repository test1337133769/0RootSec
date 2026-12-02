import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Creates a server-side Supabase client using the service role key.
 * NEVER import this module in client components.
 */
export function getSupabaseServerAdmin(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    return null;
  }

  return createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
