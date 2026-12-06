// Ngôn ngữ đang hỗ trợ. Thêm "en" vào đây cùng file messages/en.json khi làm bản tiếng Anh.
export const locales = ["vi"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "vi";

// Múi giờ mặc định khi người dùng chưa chọn (hồ sơ có cột timezone riêng).
export const defaultTimeZone = "Asia/Ho_Chi_Minh";
