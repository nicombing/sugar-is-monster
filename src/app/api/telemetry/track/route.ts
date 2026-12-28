import { NextResponse, type NextRequest } from "next/server";
import { createDailySessionHash } from "@/lib/mission-control/crypto";
import { recordWebEvent } from "@/lib/mission-control/store";
import type { WebEventName } from "@/lib/mission-control/types";

const ALLOWED_EVENTS = new Set<WebEventName>([
  "page_view",
  "hero_unmask",
  "cek_gula_run",
  "whatsapp_share",
  "outbound_social",
  "transcript_open",
]);

function isAllowedOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Same-origin sendBeacon / server calls
  const host = request.headers.get("host");
  if (host && origin.includes(host)) return true;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (siteUrl && origin.startsWith(siteUrl)) return true;
  if (origin.startsWith("http://localhost:") || origin.startsWith("http://127.0.0.1:")) return true;
  return false;
}

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Origin tidak diizinkan" }, { status: 403 });
  }

  try {
    const body = (await request.json()) as {
      event_name?: string;
      route?: string;
      monster_slug?: string | null;
      meta?: Record<string, unknown>;
    };

    if (!body.event_name || !ALLOWED_EVENTS.has(body.event_name as WebEventName)) {
      return NextResponse.json({ error: "Event tidak valid" }, { status: 400 });
    }

    const cleanMeta: Record<string, string | number | boolean | null> = {};
    if (body.meta && typeof body.meta === "object") {
      for (const [key, val] of Object.entries(body.meta).slice(0, 6)) {
        if (
          typeof val === "string" ||
          typeof val === "number" ||
          typeof val === "boolean" ||
          val === null
        ) {
          cleanMeta[key.slice(0, 32)] = typeof val === "string" ? val.slice(0, 80) : val;
        }
      }
    }

    const ua = request.headers.get("user-agent") || "anonymous";
    const sessionHash = createDailySessionHash(ua);

    const saved = await recordWebEvent({
      event_name: body.event_name as WebEventName,
      route: typeof body.route === "string" ? body.route : "/",
      monster_slug: typeof body.monster_slug === "string" ? body.monster_slug.slice(0, 64) : null,
      meta_json: cleanMeta,
      session_hash: sessionHash,
    });

    return NextResponse.json({ ok: true, id: saved.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Payload tidak valid" }, { status: 400 });
  }
}
