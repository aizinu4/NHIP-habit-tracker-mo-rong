"use client";

import { CalendarDays, ChartColumn, Sprout, Sun, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Mascot } from "@/components/mascot";
import { cn } from "@/lib/utils";

type NavKey = "today" | "month" | "habits" | "stats";

const NAV: { href: string; key: NavKey; icon: LucideIcon }[] = [
  { href: "/", key: "today", icon: Sun },
  { href: "/month", key: "month", icon: CalendarDays },
  { href: "/habits", key: "habits", icon: Sprout },
  { href: "/stats", key: "stats", icon: ChartColumn },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Thanh điều hướng bên trái. footer nhận thẻ người dùng (Server Component trong Suspense). */
export function AppSidebar({ footer }: { footer: ReactNode }) {
  const pathname = usePathname();
  const t = useTranslations("nav");
  const tApp = useTranslations("app");

  return (
    <nav
      aria-label={t("label")}
      className="flex flex-[1_1_220px] flex-col gap-7 border-r border-sidebar-border bg-sidebar px-4 py-7 text-sidebar-foreground"
    >
      <Link href="/" className="flex items-center gap-2.5 rounded-2xl px-2.5">
        <Mascot mood="happy" size={44} decorative />
        <span className="text-[26px] font-extrabold tracking-tight">{tApp("name")}</span>
      </Link>

      <ul className="flex flex-col gap-1.5">
        {NAV.map(({ href, key, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-3.5 py-3 text-[15px] transition-colors",
                  active
                    ? "bg-sidebar-primary font-bold text-sidebar-primary-foreground"
                    : "font-medium hover:bg-sidebar-accent",
                )}
              >
                <Icon className="size-5" aria-hidden />
                {t(key)}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-auto">{footer}</div>
    </nav>
  );
}
