import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ComingSoon } from "@/components/coming-soon";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("month");
  return { title: t("title") };
}

export default function MonthPage() {
  return <ComingSoon section="month" />;
}
