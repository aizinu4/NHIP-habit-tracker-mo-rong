import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { defaultTimeZone } from "@/i18n/config";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export type CurrentUser = {
  id: string;
  email: string | null;
};

/**
 * Người dùng đang đăng nhập. Trả về null khi chưa cấu hình Supabase (chế độ xem thử);
 * chuyển về /login khi đã cấu hình mà chưa đăng nhập.
 * Đọc cookie nên chỉ gọi trong component nằm bên trong <Suspense>.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  if (!isSupabaseConfigured) return null;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) redirect("/login");

  return { id: data.claims.sub, email: data.claims.email ?? null };
});

export type Profile = {
  displayName: string;
  timeZone: string;
  weekStart: 0 | 1;
};

const fallbackProfile: Profile = { displayName: "", timeZone: defaultTimeZone, weekStart: 1 };

/** Hồ sơ của người dùng đang đăng nhập; giá trị mặc định khi chưa có hồ sơ hoặc đang xem thử. */
export const getProfile = cache(async (): Promise<Profile> => {
  const user = await getCurrentUser();
  if (!user) return fallbackProfile;

  const supabase = await createClient();
  const { data } = await supabase
    .from("profiles")
    .select("display_name, timezone, week_start")
    .eq("id", user.id)
    .maybeSingle();

  if (!data) return { ...fallbackProfile, displayName: user.email?.split("@")[0] ?? "" };

  return {
    displayName: data.display_name,
    timeZone: data.timezone,
    weekStart: data.week_start === 0 ? 0 : 1,
  };
});
