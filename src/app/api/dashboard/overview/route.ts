import { NextResponse, type NextRequest } from "next/server";
import { isDashboardAuthenticated } from "@/lib/mission-control/auth";
import { getDashboardOverview, syncIfStale } from "@/lib/mission-control/store";
import type { TimeRange } from "@/lib/mission-control/types";

const VALID_RANGES = new Set<TimeRange>(["24h", "7d", "30d", "90d"]);

export async function GET(request: NextRequest) {
  const authed = await isDashboardAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Vercel Hobby-friendly auto-sync: automatically refreshes connected social APIs every 5 min while dashboard is active
  await syncIfStale(5 * 60 * 1000);

  const rawRange = request.nextUrl.searchParams.get("range") as TimeRange | null;
  const range: TimeRange = rawRange && VALID_RANGES.has(rawRange) ? rawRange : "7d";

  const payload = await getDashboardOverview(range);
  return NextResponse.json(payload, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
