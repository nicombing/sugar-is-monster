import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isDashboardAuthenticated, isDashboardAuthRequired } from "@/lib/mission-control/auth";
import { getDashboardOverview } from "@/lib/mission-control/store";
import { MissionControlClient } from "@/components/dashboard/MissionControlClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mission Control — Pemantauan Real-Time",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const authed = await isDashboardAuthenticated();
  if (!authed) {
    redirect("/dashboard/login");
  }

  const initialData = await getDashboardOverview("7d");
  return (
    <MissionControlClient
      initialData={initialData}
      authEnabled={isDashboardAuthRequired()}
    />
  );
}
