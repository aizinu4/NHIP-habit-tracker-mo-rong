"use client";

import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const OPTIONS: { value: "light" | "dark" | "system"; icon: LucideIcon }[] = [
  { value: "light", icon: Sun },
  { value: "dark", icon: Moon },
  { value: "system", icon: Monitor },
];

const subscribe = () => () => {};

export function ThemeSwitcher() {
  const t = useTranslations("settings.theme");
  const { theme, setTheme } = useTheme();
  // Chủ đề chỉ biết được trên trình duyệt; trước khi hydrate thì chưa đánh dấu nút nào.
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  return (
    <div role="group" aria-label={t("label")} className="inline-flex flex-wrap gap-1 rounded-full bg-track p-1">
      {OPTIONS.map(({ value, icon: Icon }) => {
        const selected = mounted && theme === value;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={selected}
            onClick={() => setTheme(value)}
            className={cn(
              "flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors",
              selected ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-4" aria-hidden />
            {t(value)}
          </button>
        );
      })}
    </div>
  );
}
