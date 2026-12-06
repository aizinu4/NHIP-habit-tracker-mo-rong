import { LogOut } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth";
import { signOut } from "./actions";
import { ThemeSwitcher } from "./theme-switcher";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("settings");
  return { title: t("title") };
}

export default async function SettingsPage() {
  const t = await getTranslations("settings");

  return (
    <div className="flex max-w-2xl flex-col gap-6">
      <h1 className="text-[34px] font-extrabold tracking-tight">{t("title")}</h1>

      <SettingsSection title={t("account")}>
        <Suspense fallback={<div className="h-11 animate-pulse rounded-xl bg-track" />}>
          <AccountInfo />
        </Suspense>
      </SettingsSection>

      <SettingsSection title={t("appearance")}>
        <ThemeSwitcher />
      </SettingsSection>

      <SettingsSection title={t("language")}>
        <p className="font-semibold">{t("languageCurrent")}</p>
        <p className="mt-1 text-sm text-muted-foreground">{t("languageNote")}</p>
      </SettingsSection>
    </div>
  );
}

function SettingsSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl bg-card p-6 shadow-soft">
      <h2 className="mb-4 text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}

async function AccountInfo() {
  const t = await getTranslations("settings");
  const user = await getCurrentUser();

  if (!user) {
    return <p className="text-muted-foreground">{t("previewAccount")}</p>;
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <p>{t("signedInAs", { email: user.email ?? "" })}</p>
      <form action={signOut}>
        <Button type="submit" variant="outline" size="xl">
          <LogOut aria-hidden />
          {t("signOut")}
        </Button>
      </form>
    </div>
  );
}
