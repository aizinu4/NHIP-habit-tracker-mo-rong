import { getTranslations } from "next-intl/server";
import { Mascot } from "@/components/mascot";

/** Trang tạm cho các màn hình chưa làm, ghi rõ tuần dự kiến theo kế hoạch. */
export async function ComingSoon({ section }: { section: "month" | "habits" | "stats" }) {
  const t = await getTranslations(section);
  const tCommon = await getTranslations("comingSoon");

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-[34px] font-extrabold tracking-tight">{t("title")}</h1>
        <p className="mt-1.5 text-[15px] text-muted-foreground">{t("description")}</p>
      </header>
      <section className="flex flex-col items-center gap-4 rounded-3xl bg-card p-12 text-center shadow-soft">
        <Mascot mood="awake" size={120} decorative />
        <span className="rounded-full bg-butter-tint px-3 py-1 text-sm font-bold text-ink">
          {tCommon("badge")}
        </span>
        <p className="max-w-md text-muted-foreground">{t("plan")}</p>
      </section>
    </div>
  );
}
