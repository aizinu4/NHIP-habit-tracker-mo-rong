/** Ngày hôm nay dạng yyyy-MM-dd theo múi giờ của người dùng (khớp cột date của check_ins). */
export function todayISO(timeZone: string, now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Giờ hiện tại (0–23) theo múi giờ của người dùng. */
export function hourIn(timeZone: string, now: Date = new Date()): number {
  return Number(
    new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", hourCycle: "h23" }).format(now),
  );
}

export type DayPart = "morning" | "afternoon" | "evening";

/** Buổi trong ngày để chào: từ 18 giờ đến trước 4 giờ sáng hôm sau đều tính là buổi tối. */
export function dayPart(hour: number): DayPart {
  if (hour >= 4 && hour < 12) return "morning";
  if (hour >= 12 && hour < 18) return "afternoon";
  return "evening";
}
