"use client";

import { Mail } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { safeNext } from "@/lib/safe-next";
import { createClient } from "@/lib/supabase/client";

type Status = "idle" | "google" | "sending" | "sent" | "error";

export function LoginForm({ configured }: { configured: boolean }) {
  const t = useTranslations("auth");
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const busy = status === "google" || status === "sending";
  const callbackUrl = () =>
    `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;

  async function signInWithGoogle() {
    setStatus("google");
    const { error } = await createClient().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: callbackUrl() },
    });
    // Thành công thì trình duyệt đã chuyển sang Google; chỉ cần xử lý khi lỗi.
    if (error) setStatus("error");
  }

  async function sendMagicLink(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const { error } = await createClient().auth.signInWithOtp({
      email,
      options: { emailRedirectTo: callbackUrl() },
    });
    setStatus(error ? "error" : "sent");
  }

  if (status === "sent") {
    return (
      <div role="status" className="mt-8 rounded-2xl bg-mint-tint p-5 text-center text-ink">
        <p className="font-bold">{t("sentTitle")}</p>
        <p className="mt-1 text-sm">{t("sentBody", { email })}</p>
        <Button variant="link" className="mt-2 text-ink" onClick={() => setStatus("idle")}>
          {t("useAnotherEmail")}
        </Button>
      </div>
    );
  }

  const errorMessage =
    status === "error"
      ? t("error")
      : params.get("error")
        ? t("callbackError")
        : !configured
          ? t("notConfigured")
          : null;

  return (
    <div className="mt-8 flex flex-col gap-5">
      {errorMessage && (
        <p role="alert" className="rounded-2xl bg-peach-tint px-4 py-3 text-sm text-ink">
          {errorMessage}
        </p>
      )}

      <Button
        type="button"
        variant="outline"
        size="xl"
        className="w-full"
        disabled={!configured || busy}
        onClick={signInWithGoogle}
      >
        <GoogleMark />
        {status === "google" ? t("redirecting") : t("google")}
      </Button>

      <div className="flex items-center gap-3 text-sm text-muted-foreground">
        <span className="h-px flex-1 bg-border" />
        {t("or")}
        <span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={sendMagicLink} className="flex flex-col gap-3">
        <Label htmlFor="email">{t("emailLabel")}</Label>
        <Input
          id="email"
          type="email"
          required
          autoComplete="email"
          placeholder={t("emailPlaceholder")}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={!configured || busy}
          className="h-11 rounded-xl px-4 text-[15px]"
        />
        <Button type="submit" size="xl" className="w-full" disabled={!configured || busy}>
          <Mail aria-hidden />
          {status === "sending" ? t("sending") : t("sendLink")}
        </Button>
      </form>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-[18px]">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.94l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}
