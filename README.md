# Nhịp

Web "sổ tay cuộc sống" lấy thói quen làm lõi: thói quen theo ngày, tuần hoặc tháng, theo dõi trên lưới tháng kiểu bullet journal, có bé Nhịp đổi biểu cảm theo tiến độ hôm nay.

Kế hoạch sản phẩm và các quyết định đã chốt: [docs/ke-hoach.md](docs/ke-hoach.md).

**Trạng thái:** đang ở bước dựng khung (tuần 0–1). Đã có: khung giao diện và điều hướng, đăng nhập Google + link email, sáng/tối, đa ngôn ngữ (tiếng Việt), schema database cho MVP. Tiếp theo: tạo/sửa thói quen.

## Công nghệ

Next.js 16 (App Router, Turbopack, Cache Components) · TypeScript · Tailwind CSS 4 · shadcn/ui · Supabase (Postgres + Auth) · next-intl · next-themes · date-fns · Motion.

## Chạy trên máy

Cần Node.js 20.9 trở lên.

```bash
npm install
npm run dev
```

Mở http://localhost:3000. Khi chưa có file `.env.local`, ứng dụng chạy ở **chế độ xem thử**: xem được giao diện nhưng chưa đăng nhập và chưa lưu dữ liệu.

## Cấu hình Supabase

1. **Tạo project** tại [supabase.com](https://supabase.com). Nên chọn region Singapore cho gần Việt Nam.
2. **Tạo bảng:** vào **SQL Editor**, dán toàn bộ nội dung file [`supabase/migrations/20261207000000_mvp_core.sql`](supabase/migrations/20261207000000_mvp_core.sql) rồi bấm **Run**.
   Nếu dùng Supabase CLI thì chạy `npx supabase link` rồi `npx supabase db push`.
3. **Khai báo khoá:** chép `.env.example` thành `.env.local`, điền **Project URL** và **Publishable key** lấy ở **Project Settings → API Keys**. Không commit file `.env.local`.
4. **Địa chỉ quay về sau đăng nhập:** vào **Authentication → URL Configuration**:
   - Site URL: `http://localhost:3000` (đổi thành tên miền Vercel khi deploy)
   - Redirect URLs: thêm `http://localhost:3000/auth/callback`, sau này thêm `https://<tên-miền>/auth/callback`
5. **Đăng nhập bằng link email:** bật sẵn. Lưu ý: hộp thư mặc định của Supabase chỉ gửi tới email của thành viên trong project và gửi được rất ít thư mỗi giờ. Dùng một mình thì đủ; khi mở cho người khác thì cần cài SMTP riêng (vd Resend) ở **Authentication → Emails → SMTP Settings**.
6. **Đăng nhập Google:**
   - Ở [Google Cloud Console](https://console.cloud.google.com/apis/credentials), tạo **OAuth client ID** loại *Web application*, thêm *Authorized redirect URI*: `https://<project-ref>.supabase.co/auth/v1/callback`.
   - Dán Client ID và Client Secret vào **Authentication → Sign In / Providers → Google** trên Supabase.

Khi một tài khoản mới đăng nhập lần đầu, database tự tạo hồ sơ và 4 mảng sống mặc định: Sức khỏe, Học tập, Tài chính, Tinh thần.

### Tạo lại kiểu dữ liệu

`src/lib/supabase/database.types.ts` đang được viết tay theo migration. Khi đổi schema, tạo lại bằng:

```bash
npx supabase login
npx supabase gen types typescript --project-id <project-ref> --schema public > src/lib/supabase/database.types.ts
```

## Lệnh

| Lệnh | Việc |
| --- | --- |
| `npm run dev` | Chạy bản phát triển |
| `npm run build` | Build bản production |
| `npm run lint` | Kiểm tra ESLint |
| `npm run typecheck` | Kiểm tra TypeScript |

## Cấu trúc thư mục

```
messages/vi.json            Toàn bộ chữ hiển thị (tiếng Việt)
supabase/migrations/        Schema database (SQL)
src/proxy.ts                Làm mới phiên đăng nhập, chuyển người chưa đăng nhập về /login
src/app/(app)/              Các màn hình sau đăng nhập: Hôm nay, Tháng, Thói quen, Thống kê, Cài đặt
src/app/login/              Trang đăng nhập
src/app/auth/callback/      Nơi Supabase trả về sau khi đăng nhập
src/components/             Thành phần giao diện (bé Nhịp, thanh điều hướng, ui/ của shadcn)
src/lib/supabase/           Supabase client cho trình duyệt, server, proxy
src/lib/auth.ts             Lấy người dùng và hồ sơ đang đăng nhập
src/i18n/                   Cấu hình next-intl
```

## Quy ước

- Không viết cứng chữ trong component: thêm khoá vào `messages/vi.json` rồi gọi `useTranslations` / `getTranslations`. Khi làm bản tiếng Anh chỉ cần thêm `messages/en.json`.
- Cột `date` của check-in là ngày theo múi giờ của người dùng (mặc định `Asia/Ho_Chi_Minh`), do ứng dụng tính rồi gửi lên.
- Bảo mật dữ liệu dựa vào Row Level Security trong database; `proxy.ts` chỉ là lớp chuyển hướng cho tiện.
- Đổi schema bằng cách thêm file migration mới, không sửa file đã chạy.
