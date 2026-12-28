"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackWebEvent } from "@/lib/mission-control/track-client";

export function PageViewTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || pathname.startsWith("/dashboard")) return;
    if (lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;

    const monsterMatch = pathname.match(/^\/monster\/([^/]+)/);
    trackWebEvent({
      event_name: "page_view",
      route: pathname,
      monster_slug: monsterMatch ? monsterMatch[1] : null,
    });
  }, [pathname]);

  return null;
}
