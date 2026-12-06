import { useTranslations } from "next-intl";

/** Nhắc cấu hình Supabase khi ứng dụng đang chạy ở chế độ xem thử. */
export function SetupNotice() {
  const t = useTranslations("setup");

  return (
    <div role="status" className="mb-6 rounded-2xl border border-butter bg-butter-tint px-5 py-4 text-ink">
      <p className="font-bold">{t("title")}</p>
      <p className="mt-1 text-sm">{t("body")}</p>
    </div>
  );
}
