import type messages from "../messages/vi.json";
import type { Locale } from "@/i18n/config";

// Kiểm tra khoá dịch lúc biên dịch: t("khoá.sai") sẽ báo lỗi TypeScript.
declare module "next-intl" {
  interface AppConfig {
    Locale: Locale;
    Messages: typeof messages;
  }
}
