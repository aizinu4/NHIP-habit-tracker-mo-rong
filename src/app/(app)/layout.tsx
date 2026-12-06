import { Suspense } from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { SetupNotice } from "@/components/setup-notice";
import { UserCard, UserCardSkeleton } from "@/components/user-card";
import { isSupabaseConfigured } from "@/lib/supabase/env";

/** Khung chung của các màn hình sau đăng nhập: thanh điều hướng trái + nội dung. */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-screen flex-wrap">
      <AppSidebar
        footer={
          <Suspense fallback={<UserCardSkeleton />}>
            <UserCard />
          </Suspense>
        }
      />
      <main className="min-w-0 flex-[999_1_560px] px-10 pt-8 pb-12">
        <div className="mx-auto max-w-[1140px]">
          {!isSupabaseConfigured && <SetupNotice />}
          {children}
        </div>
      </main>
    </div>
  );
}
