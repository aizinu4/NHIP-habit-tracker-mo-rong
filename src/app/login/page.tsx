import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { Mascot } from "@/components/mascot";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { LoginForm } from "./login-form";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("auth");
  return { title: t("title") };
}

export default async function LoginPage() {
  const t = await getTranslations("auth");
  const tApp = await getTranslations("app");

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md rounded-[28px] bg-card p-8 shadow-soft">
        <div className="flex flex-col items-center gap-3 text-center">
          <Mascot mood="happy" size={96} decorative />
          <h1 className="text-[28px] font-extrabold tracking-tight">{t("title")}</h1>
          <p className="text-muted-foreground">{tApp("tagline")}</p>
        </div>
        <Suspense fallback={<div className="mt-8 h-[196px]" />}>
          <LoginForm configured={isSupabaseConfigured} />
        </Suspense>
      </div>
    </main>
  );
}
