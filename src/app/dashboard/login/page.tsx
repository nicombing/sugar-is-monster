import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isDashboardAuthenticated, isDashboardAuthRequired } from "@/lib/mission-control/auth";
import { isSupabaseConfigured } from "@/lib/mission-control/supabase";
import { LoginClient } from "@/components/dashboard/LoginClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Login — Mission Control",
  robots: { index: false, follow: false },
};

export default async function DashboardLoginPage() {
  if (!isDashboardAuthRequired() || (await isDashboardAuthenticated())) {
    redirect("/dashboard");
  }

  return (
    <LoginClient
      supabaseEnabled={isSupabaseConfigured()}
      passcodeEnabled={Boolean(process.env.DASHBOARD_ADMIN_PASSCODE)}
    />
  );
}
