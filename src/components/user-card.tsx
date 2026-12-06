import { Settings2 } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getCurrentUser, getProfile } from "@/lib/auth";

/** Thẻ người dùng cuối thanh điều hướng. Đọc phiên đăng nhập nên phải nằm trong <Suspense>. */
export async function UserCard() {
  const t = await getTranslations("user");
  const user = await getCurrentUser();
  const profile = await getProfile();
  const name = profile.displayName || t("guest");

  return (
    <UserCardFrame
      initial={name.charAt(0).toUpperCase()}
      name={name}
      detail={user?.email ?? t("preview")}
      settingsLabel={t("settings")}
    />
  );
}

export function UserCardSkeleton() {
  return <div className="h-[66px] animate-pulse rounded-2xl border bg-card" />;
}

function UserCardFrame({
  initial,
  name,
  detail,
  settingsLabel,
}: {
  initial: string;
  name: string;
  detail: string;
  settingsLabel: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-card p-3">
      <span
        aria-hidden
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-lavender-tint font-extrabold text-ink"
      >
        {initial}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[15px] font-bold">{name}</div>
        <div className="truncate text-xs text-muted-foreground">{detail}</div>
      </div>
      <Link
        href="/settings"
        aria-label={settingsLabel}
        className="flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors hover:bg-sidebar-accent"
      >
        <Settings2 className="size-5" aria-hidden />
      </Link>
    </div>
  );
}
