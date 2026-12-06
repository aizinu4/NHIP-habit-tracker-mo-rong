import { Plus } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { getFormatter, getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { Mascot } from "@/components/mascot";
import { buttonVariants } from "@/components/ui/button";
import { getCurrentUser, getProfile } from "@/lib/auth";
import { dayPart, hourIn } from "@/lib/dates";
import { createClient } from "@/lib/supabase/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("today");
  return { title: t("title") };
}

export default function TodayPage() {
  return (
    <Suspense fallback={<TodaySkeleton />}>
      <TodayContent />
    </Suspense>
  );
}

/** Số thói quen đang theo dõi; null khi chưa đọc được (vd chưa chạy migration). */
async function countActiveHabits(userId: string | undefined): Promise<number | null> {
  if (!userId) return 0;
  const supabase = await createClient();
  const { count, error } = await supabase
    .from("habits")
    .select("id", { count: "exact", head: true })
    .is("archived_at", null);
  return error ? null : (count ?? 0);
}

async function TodayContent() {
  // Ngày giờ phụ thuộc lúc truy cập, nên phần này luôn render theo request.
  await connection();
  const t = await getTranslations("today");
  const tUser = await getTranslations("user");
  const format = await getFormatter();
  const user = await getCurrentUser();
  const profile = await getProfile();
  const habitCount = await countActiveHabits(user?.id);

  const now = new Date();
  const name = profile.displayName || tUser("guest");
  const dateText = format.dateTime(now, {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: profile.timeZone,
  });

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1.5 text-[15px] font-medium text-muted-foreground first-letter:uppercase">
            {dateText}
          </p>
          <h1 className="text-[34px] font-extrabold tracking-tight">
            {t(`greeting.${dayPart(hourIn(profile.timeZone, now))}`, { name })}
          </h1>
        </div>
        <Link href="/habits" className={buttonVariants({ size: "xl" })}>
          <Plus aria-hidden />
          {t("createHabit")}
        </Link>
      </header>

      {habitCount === null ? (
        <p role="alert" className="rounded-2xl border border-destructive/40 bg-card px-5 py-4">
          {t("dbError")}
        </p>
      ) : habitCount === 0 ? (
        <section className="flex flex-wrap items-center gap-8 rounded-[28px] bg-card px-8 py-7 shadow-soft">
          <Mascot mood="sleepy" size={150} />
          <div className="max-w-xl">
            <h2 className="text-xl font-bold">{t("emptyTitle")}</h2>
            <p className="mt-2 text-muted-foreground">{t("emptyBody")}</p>
          </div>
        </section>
      ) : (
        <p className="rounded-2xl bg-card px-5 py-4 shadow-soft">{t("summary", { count: habitCount })}</p>
      )}
    </div>
  );
}

function TodaySkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy>
      <div className="h-[72px] w-2/3 animate-pulse rounded-2xl bg-track" />
      <div className="h-[200px] animate-pulse rounded-[28px] bg-card shadow-soft" />
    </div>
  );
}
