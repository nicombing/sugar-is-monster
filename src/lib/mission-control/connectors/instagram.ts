import { matchMonsterSlug } from "../monster-matcher";

export interface InstagramSyncResult {
  connected: boolean;
  error?: string;
  quotaUnitsUsed: number;
  snapshot?: {
    followers: number;
    totalViews: number;
    totalLikes: number;
    totalComments: number;
    totalShares: number;
  };
  media: Array<{
    externalId: string;
    title: string;
    contentType: "reel" | "carousel";
    monsterSlug: string | null;
    publishedAt: string;
    views: number;
    likes: number;
    comments: number;
    shares: number;
    saves: number;
    permalink: string;
  }>;
}

export async function syncInstagramAccount(): Promise<InstagramSyncResult> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const igUserId = process.env.INSTAGRAM_BUSINESS_ACCOUNT_ID;

  if (!token || !igUserId) {
    return {
      connected: false,
      error: "INSTAGRAM_ACCESS_TOKEN & INSTAGRAM_BUSINESS_ACCOUNT_ID belum diatur.",
      quotaUnitsUsed: 0,
      media: [],
    };
  }

  let quotaUnitsUsed = 0;

  try {
    const profileRes = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(igUserId)}?fields=username,followers_count,media_count&access_token=${encodeURIComponent(token)}`,
      { cache: "no-store" }
    );
    quotaUnitsUsed += 1;

    if (!profileRes.ok) {
      return {
        connected: false,
        error: `Meta Graph API HTTP ${profileRes.status}`,
        quotaUnitsUsed,
        media: [],
      };
    }

    const profile = (await profileRes.json()) as { followers_count?: number };

    const mediaRes = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(igUserId)}/media?fields=id,caption,media_type,permalink,timestamp,like_count,comments_count&limit=12&access_token=${encodeURIComponent(token)}`,
      { cache: "no-store" }
    );
    quotaUnitsUsed += 1;

    const media: InstagramSyncResult["media"] = [];

    if (mediaRes.ok) {
      const mediaData = (await mediaRes.json()) as {
        data?: Array<{
          id: string;
          caption?: string;
          media_type?: string;
          permalink?: string;
          timestamp?: string;
          like_count?: number;
          comments_count?: number;
        }>;
      };

      for (const item of mediaData.data || []) {
        let reach = 0;
        let saves = 0;
        let shares = 0;

        try {
          const insRes = await fetch(
            `https://graph.facebook.com/v21.0/${encodeURIComponent(item.id)}/insights?metric=reach,saved,shares&access_token=${encodeURIComponent(token)}`,
            { cache: "no-store" }
          );
          quotaUnitsUsed += 1;
          if (insRes.ok) {
            const ins = (await insRes.json()) as {
              data?: Array<{ name: string; values?: Array<{ value?: number }> }>;
            };
            for (const m of ins.data || []) {
              const val = Number(m.values?.[0]?.value || 0);
              if (m.name === "reach") reach = val;
              if (m.name === "saved") saves = val;
              if (m.name === "shares") shares = val;
            }
          }
        } catch {
          // Ignore single-item insight failures
        }

        const caption = item.caption || "Instagram Post";
        media.push({
          externalId: item.id,
          title: caption.slice(0, 90),
          contentType: item.media_type === "CAROUSEL_ALBUM" ? "carousel" : "reel",
          monsterSlug: matchMonsterSlug(caption),
          publishedAt: item.timestamp || new Date().toISOString(),
          views: reach,
          likes: Number(item.like_count || 0),
          comments: Number(item.comments_count || 0),
          shares,
          saves,
          permalink: item.permalink || "https://www.instagram.com/sugarismonster",
        });
      }
    }

    return {
      connected: true,
      quotaUnitsUsed,
      snapshot: {
        followers: Number(profile.followers_count || 0),
        totalViews: media.reduce((s, m) => s + m.views, 0),
        totalLikes: media.reduce((s, m) => s + m.likes, 0),
        totalComments: media.reduce((s, m) => s + m.comments, 0),
        totalShares: media.reduce((s, m) => s + m.shares, 0),
      },
      media,
    };
  } catch (err) {
    return {
      connected: false,
      error: err instanceof Error ? err.message : "Gagal terhubung ke Instagram Graph API",
      quotaUnitsUsed,
      media: [],
    };
  }
}
