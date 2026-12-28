import { NextResponse, type NextRequest } from "next/server";
import { timingSafeEqualString } from "@/lib/mission-control/crypto";
import { runAllPlatformSync } from "@/lib/mission-control/store";

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  if (!cronSecret) {
    return NextResponse.json(
      { error: "CRON_SECRET belum dikonfigurasi di environment variables." },
      { status: 500 }
    );
  }

  const authHeader = request.headers.get("authorization") || "";
  const expected = `Bearer ${cronSecret}`;
  if (!timingSafeEqualString(authHeader, expected)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await runAllPlatformSync(true);
  return NextResponse.json({ ok: true, ...result });
}
