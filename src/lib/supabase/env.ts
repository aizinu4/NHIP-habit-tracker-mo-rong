export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";

// Dự án Supabase mới dùng "publishable key"; dự án cũ dùng "anon key". Nhận cả hai.
export const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
  "";

// Khi chưa có .env.local, ứng dụng chạy ở chế độ xem thử thay vì báo lỗi.
export const isSupabaseConfigured = supabaseUrl !== "" && supabaseKey !== "";
