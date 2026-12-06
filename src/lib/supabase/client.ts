import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./database.types";
import { supabaseKey, supabaseUrl } from "./env";

/** Supabase client cho Client Component (chạy trên trình duyệt). */
export function createClient() {
  return createBrowserClient<Database>(supabaseUrl, supabaseKey);
}
