import { NextResponse, type NextRequest } from "next/server";
import { isDashboardAuthenticated } from "@/lib/mission-control/auth";
import { getDashboardOverview } from "@/lib/mission-control/store";
import type { TimeRange } from "@/lib/mission-control/types";

const VALID_RANGES = new Set<TimeRange>(["24h", "7d", "30d", "90d"]);

export async function GET(request: NextRequest) {
  const authed = await isDashboardAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const rawRange = request.nextUrl.searchParams.get("range") as TimeRange | null;
  const range: TimeRange = rawRange && VALID_RANGES.has(rawRange) ? rawRange : "7d";

  const payload = await getDashboardOverview(range);
  return NextResponse.json(payload, {
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}
