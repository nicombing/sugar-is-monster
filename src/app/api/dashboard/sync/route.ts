import { NextResponse, type NextRequest } from "next/server";
import { isDashboardAuthenticated } from "@/lib/mission-control/auth";
import { runAllPlatformSync, saveManualPlatformSnapshot } from "@/lib/mission-control/store";

export async function POST() {
  const authed = await isDashboardAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await runAllPlatformSync(false);
  return NextResponse.json(result);
}

export async function PUT(request: NextRequest) {
  const authed = await isDashboardAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      platform?: string;
      followers?: number;
      totalViews?: number;
      totalLikes?: number;
      totalComments?: number;
      totalShares?: number;
    };

    if (
      body.platform !== "youtube" &&
      body.platform !== "instagram" &&
      body.platform !== "tiktok"
    ) {
      return NextResponse.json({ error: "Platform tidak valid" }, { status: 400 });
    }

    await saveManualPlatformSnapshot({
      platform: body.platform,
      followers: Math.max(0, Math.round(Number(body.followers || 0))),
      totalViews: Math.max(0, Math.round(Number(body.totalViews || 0))),
      totalLikes: Math.max(0, Math.round(Number(body.totalLikes || 0))),
      totalComments: Math.max(0, Math.round(Number(body.totalComments || 0))),
      totalShares: Math.max(0, Math.round(Number(body.totalShares || 0))),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal menyimpan snapshot manual" }, { status: 400 });
  }
}
