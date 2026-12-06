# Kế hoạch web Habit Tracker mở rộng

Dec 6, 2026 · @Ái

## Tầm nhìn sản phẩm

Đề xuất: một web **"sổ tay cuộc sống"** (tên tạm: **Nhịp**), lấy thói quen làm lõi nhưng nối nó với mục tiêu, kế hoạch tuần/tháng, nhật ký và tâm trạng, để người dùng thấy được thói quen đang đưa mình đi đâu.

- **Cho ai:** người trẻ, sinh viên, người đi làm muốn tự quản lý bản thân, quen với bullet journal hoặc Notion nhưng thấy chúng quá rời rạc.
- **Khác habit tracker thường ở 3 điểm:**
  1. **Chu kỳ linh hoạt:** mỗi thói quen chạy theo ngày, theo tuần ("3 lần/tuần") hoặc theo tháng ("đọc 2 cuốn sách/tháng"), và có thể đặt thành **thử thách 30 ngày** hay **kế hoạch tháng**.
  2. **Thói quen gắn với mục tiêu:** mục tiêu lớn ("chạy 10 km") được chia thành các thói quen nhỏ, tiến độ mục tiêu tự tính từ việc check-in.
  3. **Nhìn lại có ý nghĩa:** mỗi tuần và mỗi tháng có màn hình review, ghép thói quen, tâm trạng, ghi chú để tìm ra quy luật (ví dụ: ngủ đủ thì tâm trạng tốt hơn).

## Ý tưởng tính năng

Các tính năng chia thành 7 nhóm. Cột "Giai đoạn" là đề xuất của mình, Ái có thể đổi.

| Nhóm | Tính năng | Giai đoạn |
| --- | --- | --- |
| Thói quen | Tạo thói quen với chu kỳ ngày / tuần / tháng, số lần mục tiêu (vd 3 lần/tuần), chọn ngày cụ thể trong tuần | MVP |
| Thói quen | Kiểu đo: có/không, đếm số (8 ly nước), thời lượng (30 phút), thói quen cần bỏ (không hút thuốc) | MVP |
| Thói quen | Nhóm theo mảng sống: Sức khỏe, Học tập, Tài chính, Tinh thần; màu và icon riêng | MVP |
| Theo dõi | Check-in nhanh trong màn hình Hôm nay, kèm ghi chú ngắn | MVP |
| Theo dõi | Lưới tháng kiểu bullet journal (hàng = thói quen, cột = ngày), bấm ô để tích | MVP |
| Theo dõi | Chuỗi ngày (streak), tỷ lệ hoàn thành, heatmap cả năm | MVP |
| Kế hoạch | Kế hoạch tuần và kế hoạch tháng: chọn thói quen trọng tâm, 3 việc ưu tiên, ghi ý định | Giai đoạn 2 |
| Kế hoạch | Thử thách có thời hạn (21, 30, 66 ngày) với ngày bắt đầu, kết thúc | Giai đoạn 2 |
| Mục tiêu | Mục tiêu có hạn chót, gắn nhiều thói quen, thanh tiến độ tự tính | Giai đoạn 2 |
| Mục tiêu | Mục tiêu đo bằng số (đọc 12 cuốn sách, tiết kiệm 10 triệu) | Giai đoạn 2 |
| Nhật ký | Nhật ký ngày, chấm tâm trạng 1–5, năng lượng, giờ ngủ | Giai đoạn 2 |
| Nhật ký | Review cuối tuần / cuối tháng: câu hỏi gợi ý, tự tổng hợp số liệu | Giai đoạn 2 |
| Việc cần làm | Todo theo ngày, kéo việc chưa xong sang hôm sau | Giai đoạn 3 |
| Thống kê | Biểu đồ theo thói quen, so sánh tuần này với tuần trước, tương quan tâm trạng và thói quen | Giai đoạn 3 |
| Động lực | Điểm kinh nghiệm, cấp độ, huy hiệu, "ngày nghỉ" không làm gãy streak | Giai đoạn 3 |
| Động lực | Nhắc nhở qua thông báo trình duyệt, cài được như app (PWA) | Giai đoạn 3 |
| Mở rộng | Template có sẵn (Buổi sáng hiệu quả, Sống khỏe, Học ngoại ngữ), xuất dữ liệu CSV | Giai đoạn 4 |
| Mở rộng | Bạn đồng hành: chia sẻ tiến độ với 1–2 người bạn, thử thách nhóm | Giai đoạn 4 |
| Mở rộng | Gợi ý bằng AI: tóm tắt tháng, đề xuất điều chỉnh thói quen | Giai đoạn 4 |

## Phạm vi MVP và các giai đoạn

MVP chỉ làm thật tốt một việc: **tạo thói quen theo ngày/tuần/tháng và theo dõi được trên lưới tháng**. Mọi thứ "mở rộng" đi vào sau, khi phần lõi đã dùng hằng ngày được.

1. **MVP – Lõi thói quen:** đăng nhập, tạo/sửa/lưu trữ thói quen với 3 chu kỳ và 4 kiểu đo, màn hình Hôm nay, lưới tháng, streak và tỷ lệ hoàn thành, giao diện sáng/tối, tối ưu cho máy tính, dựng sẵn chuyển ngôn ngữ Việt/Anh.
   - Xong khi: Ái dùng nó mỗi ngày trong 2 tuần mà không cần quay lại sổ giấy hay app khác.
2. **Giai đoạn 2 – Kế hoạch và mục tiêu:** kế hoạch tuần/tháng, thử thách có thời hạn, mục tiêu gắn thói quen, nhật ký và tâm trạng, review cuối tuần/tháng.
3. **Giai đoạn 3 – Thống kê và động lực:** dashboard biểu đồ, tương quan tâm trạng và thói quen, todo, gamification, nhắc nhở, PWA.
4. **Giai đoạn 4 – Mở rộng:** template, bạn đồng hành, gợi ý AI, xuất dữ liệu.

Ngoài phạm vi (ít nhất đến hết giai đoạn 3): giao diện điện thoại, app mobile native, mạng xã hội công khai, thanh toán.

## Màn hình và luồng chính

MVP cần 5 màn hình; giai đoạn 2–3 thêm 4 màn hình nữa. Thanh điều hướng bên trái gồm: Hôm nay · Tháng · Thói quen · Thống kê.

| Màn hình | Nội dung chính | Giai đoạn |
| --- | --- | --- |
| Hôm nay | Danh sách thói quen đến hạn hôm nay, nhóm theo buổi (sáng/chiều/tối); thói quen theo tuần/tháng hiện "còn 2/3 lần tuần này"; một chạm để check-in | MVP |
| Lưới tháng | Bảng tháng kiểu bullet journal, chuyển tháng trước/sau, chuyển sang chế độ xem tuần | MVP |
| Thói quen | Danh sách, tạo/sửa thói quen: tên, icon, màu, mảng sống, chu kỳ, kiểu đo, mục tiêu, ngày bắt đầu | MVP |
| Chi tiết thói quen | Streak hiện tại và dài nhất, tỷ lệ hoàn thành, heatmap năm, lịch sử ghi chú | MVP |
| Cài đặt | Tài khoản, ngày bắt đầu tuần (Thứ 2 hay Chủ nhật), sáng/tối, ngôn ngữ | MVP |
| Kế hoạch tuần/tháng | Chọn thói quen trọng tâm, 3 ưu tiên, ý định; cuối kỳ mở review | Giai đoạn 2 |
| Mục tiêu | Danh sách mục tiêu, thanh tiến độ, thói quen gắn kèm | Giai đoạn 2 |
| Nhật ký | Một trang mỗi ngày: tâm trạng, năng lượng, giấc ngủ, ghi chú | Giai đoạn 2 |
| Thống kê | Biểu đồ tuần/tháng/năm, tương quan tâm trạng và thói quen | Giai đoạn 3 |

**Luồng người mới:** đăng ký → chọn 1–3 mảng sống muốn cải thiện → chọn thói quen gợi ý hoặc tự tạo → vào thẳng màn hình Hôm nay. Mục tiêu là check-in lần đầu trong dưới 1 phút.

## Mô hình dữ liệu

Điểm mấu chốt: chu kỳ của thói quen được lưu thành `period` + `target_per_period`, nên một thói quen "3 lần/tuần" hay "2 lần/tháng" dùng chung một bảng check-in với thói quen hằng ngày; tiến độ được tính bằng cách đếm check-in trong tuần/tháng đó.

| Bảng | Trường chính | Giai đoạn |
| --- | --- | --- |
| users | id, email, tên, múi giờ, ngày bắt đầu tuần | MVP |
| areas (mảng sống) | id, user\_id, tên, màu, icon | MVP |
| habits | id, user\_id, area\_id, tên, icon, màu, `period` (day / week / month), `target_per_period`, `days_of_week` (tuỳ chọn), `measure` (check / count / duration / avoid), `unit`, `target_value`, start\_date, end\_date, archived | MVP |
| check\_ins | id, habit\_id, `date`, `value`, note, created\_at (mỗi thói quen tối đa 1 dòng mỗi ngày) | MVP |
| goals | id, user\_id, tên, hạn chót, `target_value`, unit, trạng thái | Giai đoạn 2 |
| goal\_habits | goal\_id, habit\_id | Giai đoạn 2 |
| plans | id, user\_id, `kind` (week / month / challenge), start\_date, end\_date, ý định, 3 ưu tiên, bài review | Giai đoạn 2 |
| plan\_habits | plan\_id, habit\_id | Giai đoạn 2 |
| journal\_entries | id, user\_id, `date`, mood (1–5), energy (1–5), giờ ngủ, nội dung | Giai đoạn 2 |
| tasks | id, user\_id, tên, ngày, xong chưa | Giai đoạn 3 |

Streak tính theo chu kỳ: với thói quen theo tuần, streak là số tuần liên tiếp đạt đủ `target_per_period`. Tất cả ngày lưu theo múi giờ của người dùng để không bị lệch ngày lúc nửa đêm.

## Đề xuất công nghệ

Đề xuất bộ công nghệ phổ biến, miễn phí ở quy mô cá nhân và dễ tìm tài liệu tiếng Việt:

| Phần | Lựa chọn | Lý do |
| --- | --- | --- |
| Giao diện | Next.js + TypeScript + Tailwind CSS + shadcn/ui | Một dự án làm cả frontend lẫn API, nhiều component sẵn |
| Dữ liệu + đăng nhập | Supabase (Postgres, Auth đăng nhập Google/email) | Có gói miễn phí, bảng quan hệ hợp với mô hình ở trên, phân quyền theo user sẵn |
| Biểu đồ | Recharts | Đủ cho heatmap, đường, cột |
| Xử lý ngày | date-fns | Tính tuần/tháng, múi giờ |
| Triển khai | Vercel | Đẩy code lên GitHub là tự deploy |
| Cài như app | PWA (giai đoạn 3) | Có icon trên màn hình điện thoại, nhận thông báo |

Thêm vào bộ trên: **next-intl** cho chuyển ngôn ngữ Việt/Anh và **Framer Motion** cho hiệu ứng check-in và biểu cảm của bé Nhịp. Đăng nhập làm ngay từ MVP nên không dùng phương án lưu trên trình duyệt.

## Lộ trình triển khai

Lộ trình giả định làm bán thời gian, khoảng 10–15 giờ mỗi tuần; MVP xong sau khoảng 3 tuần, và chỉ sang giai đoạn 2 khi Ái đã thật sự dùng nó hằng ngày trong 2 tuần.

&#91;embedded content: Lộ trình · 5 chặng, 2 cổng\]

Việc cụ thể trong chặng chuẩn bị và MVP:

1. **Tuần 0:** mock giao diện và bé Nhịp để Ái duyệt, phác 5 màn hình MVP, tạo repo GitHub, dự án Supabase, các bảng `users`, `areas`, `habits`, `check_ins`.
2. **Tuần 1:** đăng nhập, khung giao diện và điều hướng, khung đa ngôn ngữ, tạo/sửa/lưu trữ thói quen với 3 chu kỳ và 4 kiểu đo.
3. **Tuần 2:** màn hình Hôm nay với check-in một chạm, lưới tháng và chế độ xem tuần, logic tính tiến độ theo chu kỳ.
4. **Tuần 3:** streak, tỷ lệ hoàn thành, trang chi tiết thói quen với heatmap, sáng/tối, bé Nhịp đổi biểu cảm theo tiến độ, deploy lên Vercel.
5. **Tuần 4–5 (song song giai đoạn 2):** Ái dùng thật mỗi ngày, ghi lại chỗ vướng để sửa trước khi thêm tính năng.

## Quyết định đã chốt

Ái đã chốt các điểm sau ngày 6/12/2026; kế hoạch ở trên đã cập nhật theo.

| Chủ đề | Quyết định |
| --- | --- |
| Người dùng | Ái dùng trước, khi ổn định sẽ mở cho nhiều người. Làm đăng nhập Supabase (Google + email) ngay từ MVP, vì thêm sau sẽ phải chuyển dữ liệu và gắn `user_id` lại cho mọi bảng. |
| Thiết bị | Chỉ làm giao diện máy tính trước. Giao diện điện thoại làm sau khi bản máy tính ổn định; dữ liệu đã nằm trên Supabase nên không phải đổi gì phía server. |
| Giai đoạn 2 | Theo đề xuất: kế hoạch tuần/tháng trước, rồi mục tiêu, rồi nhật ký và review. |
| Ngôn ngữ | Tiếng Việt trước. Dựng sẵn đa ngôn ngữ bằng next-intl: mọi chữ nằm trong `vi.json`, sau chỉ cần thêm `en.json`; nút chuyển Việt/Anh trong Cài đặt. |
| Giao diện | Bắt mắt, pastel nhiều màu, có nhân vật dễ thương (chi tiết bên dưới). |
| Tên | Nhịp. |
| Repo | Ái tạo project và repo GitHub rồi cấp quyền; mình dựng code, Ái review. |

### Hướng giao diện

- **Nhân vật "bé Nhịp":** một mầm cây tròn nhỏ có mặt, đề xuất làm linh vật. Bé đổi biểu cảm theo tiến độ hôm nay (ngái ngủ lúc chưa check-in, cười khi được nửa, nhảy ăn mừng khi xong hết) và lớn dần thành cây theo cấp độ ở giai đoạn 3. MVP vẽ bằng SVG đơn giản, sau có thể thuê vẽ lại.
- **Màu:** nền kem ấm; mỗi mảng sống một màu pastel riêng (hồng đào, xanh mint, tím lavender, vàng bơ, xanh trời) để lưới tháng nhìn như một trang bullet journal tô màu. Chế độ tối dùng các màu pastel đó trên nền xanh than.
- **Chữ:** font Be Vietnam Pro, hiển thị tiếng Việt đẹp và có sẵn trên Google Fonts.
- **Cảm giác:** góc bo tròn, bóng mềm, hiệu ứng nhỏ khi check-in (ô tô màu, confetti khi hoàn thành cả ngày).
- **Bước tiếp theo:** trước khi code, mình làm một bản mock giao diện màn hình Hôm nay và lưới tháng để Ái duyệt phong cách.
