import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isDashboardAuthenticated } from "@/lib/mission-control/auth";
import { getDashboardOverview } from "@/lib/mission-control/store";
import { ConnectionsClient } from "@/components/dashboard/ConnectionsClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Koneksi API — Mission Control",
  robots: { index: false, follow: false },
};

export default async function DashboardConnectionsPage() {
  const authed = await isDashboardAuthenticated();
  if (!authed) {
    redirect("/dashboard/login");
  }

  const overview = await getDashboardOverview("7d");
  return (
    <ConnectionsClient
      initialConnections={overview.connections}
      supabaseConfigured={overview.supabaseConfigured}
    />
  );
}
