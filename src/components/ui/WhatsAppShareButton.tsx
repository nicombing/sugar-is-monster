"use client";

import { useState } from "react";
import { ShareNetwork, Check } from "@phosphor-icons/react";
import { trackWebEvent } from "@/lib/mission-control/track-client";

interface WhatsAppShareButtonProps {
  message: string;
  label?: string;
  monsterSlug?: string | null;
  className?: string;
}

export function WhatsAppShareButton({
  message,
  label = "Bagikan ke WhatsApp Orang Tua",
  monsterSlug = null,
  className = "",
}: WhatsAppShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;

  const handleCopyFallback = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      trackWebEvent({
        event_name: "whatsapp_share",
        monster_slug: monsterSlug,
        meta: { method: "copy" },
      });
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable; link still opens WhatsApp
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <a
        href={shareUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackWebEvent({
            event_name: "whatsapp_share",
            monster_slug: monsterSlug,
            meta: { method: "whatsapp_link" },
          })
        }
        className="sim-tactile-sm inline-flex items-center gap-2 rounded-xl border border-emerald-700 bg-emerald-700 px-4 py-2.5 font-display text-sm font-bold text-white hover:bg-emerald-800"
      >
        <ShareNetwork size={18} weight="bold" aria-hidden="true" />
        <span>{label}</span>
      </a>
      <button
        type="button"
        onClick={handleCopyFallback}
        className="sim-tactile-sm inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DDD4DC] bg-white px-3.5 py-2.5 text-xs font-semibold text-plum-ink hover:bg-[#FAF8F6]"
      >
        {copied ? (
          <>
            <Check size={16} weight="bold" aria-hidden="true" />
            <span>Teks tersalin!</span>
          </>
        ) : (
          <span>Salin teks</span>
        )}
      </button>
    </div>
  );
}
