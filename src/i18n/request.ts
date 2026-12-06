import { getRequestConfig } from "next-intl/server";
import { defaultLocale, defaultTimeZone } from "./config";

// Hiện chỉ có tiếng Việt nên locale cố định, không đọc cookie/header:
// nhờ vậy layout gốc vẫn được prerender tĩnh khi bật cacheComponents.
export default getRequestConfig(async () => {
  const locale = defaultLocale;
  return {
    locale,
    timeZone: defaultTimeZone,
    messages: (await import(`../../messages/${locale}.json`)).default,
  };
});
