import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "./database.types";
import { supabaseKey, supabaseUrl } from "./env";

/**
 * Supabase client cho Server Component, Server Action và Route Handler.
 * Đọc cookie nên chỉ gọi bên trong <Suspense> (yêu cầu của cacheComponents).
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Server Component không ghi được cookie; proxy.ts đã làm mới phiên đăng nhập.
        }
      },
    },
  });
}
