"use client";

import type { WebEventName } from "./types";

interface TrackOptions {
  event_name: WebEventName;
  route?: string;
  monster_slug?: string | null;
  meta?: Record<string, string | number | boolean | null>;
}

export function trackWebEvent(options: TrackOptions): void {
  if (typeof window === "undefined") return;
  const route = options.route ?? window.location.pathname;
  if (route.startsWith("/dashboard")) return; // Never pollute public stats with admin sessions

  const payload = JSON.stringify({
    event_name: options.event_name,
    route,
    monster_slug: options.monster_slug ?? null,
    meta: options.meta ?? {},
  });

  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/telemetry/track", blob);
      return;
    }
    void fetch("/api/telemetry/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    });
  } catch {
    // Non-blocking telemetry
  }
}
