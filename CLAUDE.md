@AGENTS.md

# Nhịp: ghi chú cho Claude

- Sản phẩm, phạm vi MVP và các quyết định đã chốt nằm ở `docs/ke-hoach.md`. Làm theo lộ trình trong đó; chỉ làm giao diện máy tính cho tới hết giai đoạn 3.
- Giao diện tiếng Việt. Mọi chữ hiển thị nằm trong `messages/vi.json` và được gọi qua next-intl (`useTranslations` / `getTranslations`); không viết cứng chữ trong component. Khoá dịch được kiểm tra kiểu qua `src/global.d.ts`.
- `cacheComponents` đang bật. Component nào đọc cookie hay phiên đăng nhập (`getCurrentUser`, `getProfile`, `createClient` phía server) hoặc dùng `new Date()` thì phải nằm trong `<Suspense>`; xem `node_modules/next/dist/docs/app/guides/authentication-with-cache-components.md`.
- Database: schema ở `supabase/migrations/`. Đổi schema bằng file migration mới, và cập nhật `src/lib/supabase/database.types.ts` cho khớp. Mọi bảng có `user_id` + Row Level Security; khoá ngoại ghép `(id, user_id)` giữ dữ liệu không lẫn giữa người dùng.
- Ngày check-in (`date`) tính theo múi giờ trong hồ sơ người dùng (`src/lib/dates.ts`), không dùng múi giờ của server.
- Màu mảng sống: `mint`, `sky`, `butter`, `lavender`, `peach`, dùng qua lớp `bg-<màu>-tint`, `bg-<màu>`, `text-<màu>-deep` (định nghĩa trong `src/app/globals.css`). Chữ trên nền pastel dùng `text-ink`.
- Kiểm tra trước khi giao: `npm run typecheck`, `npm run lint`, `npm run build`.
