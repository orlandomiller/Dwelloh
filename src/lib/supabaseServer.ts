import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/**
 * Supabase client for server-side use (API routes, server components).
 * For authenticated server actions, pass the user's token when we add auth.
 */
export function createServerClient() {
  return createClient(supabaseUrl, supabaseAnonKey);
}
