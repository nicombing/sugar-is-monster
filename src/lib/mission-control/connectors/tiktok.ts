import { matchMonsterSlug } from "../monster-matcher";

export interface TikTokSyncResult {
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
  videos: Array<{
    externalId: string;
    title: string;
    monsterSlug: string | null;
    publishedAt: string;
    views: number;
    likes: number;
    comments: number;
    shares: number;
    permalink: string;
  }>;
}

export async function syncTikTokAccount(): Promise<TikTokSyncResult> {
  const accessToken = process.env.TIKTOK_ACCESS_TOKEN;

  if (!accessToken) {
    return {
      connected: false,
      error: "TIKTOK_ACCESS_TOKEN belum diatur (gunakan Input Snapshot Manual sementara menunggu review TikTok Display API).",
      quotaUnitsUsed: 0,
      videos: [],
    };
  }

  let quotaUnitsUsed = 0;

  try {
    const userRes = await fetch(
      "https://open.tiktokapis.com/v2/user/info/?fields=display_name,follower_count,likes_count,video_count",
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        cache: "no-store",
      }
    );
    quotaUnitsUsed += 1;

    if (!userRes.ok) {
      return {
        connected: false,
        error: `TikTok Display API HTTP ${userRes.status}`,
        quotaUnitsUsed,
        videos: [],
      };
    }

    const userData = (await userRes.json()) as {
      data?: { user?: { follower_count?: number; likes_count?: number } };
    };

    const listRes = await fetch(
      "https://open.tiktokapis.com/v2/video/list/?fields=id,title,create_time,share_url,view_count,like_count,comment_count,share_count",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ max_count: 12 }),
        cache: "no-store",
      }
    );
    quotaUnitsUsed += 1;

    const videos: TikTokSyncResult["videos"] = [];
    if (listRes.ok) {
      const listData = (await listRes.json()) as {
        data?: {
          videos?: Array<{
            id: string;
            title?: string;
            create_time?: number;
            share_url?: string;
            view_count?: number;
            like_count?: number;
            comment_count?: number;
            share_count?: number;
          }>;
        };
      };

      for (const v of listData.data?.videos || []) {
        const title = v.title || "TikTok Video";
        videos.push({
          externalId: v.id,
          title,
          monsterSlug: matchMonsterSlug(title),
          publishedAt: v.create_time
            ? new Date(v.create_time * 1000).toISOString()
            : new Date().toISOString(),
          views: Number(v.view_count || 0),
          likes: Number(v.like_count || 0),
          comments: Number(v.comment_count || 0),
          shares: Number(v.share_count || 0),
          permalink: v.share_url || "https://www.tiktok.com/@sugarismonster",
        });
      }
    }

    return {
      connected: true,
      quotaUnitsUsed,
      snapshot: {
        followers: Number(userData.data?.user?.follower_count || 0),
        totalViews: videos.reduce((s, v) => s + v.views, 0),
        totalLikes: Number(userData.data?.user?.likes_count || 0),
        totalComments: videos.reduce((s, v) => s + v.comments, 0),
        totalShares: videos.reduce((s, v) => s + v.shares, 0),
      },
      videos,
    };
  } catch (err) {
    return {
      connected: false,
      error: err instanceof Error ? err.message : "Gagal terhubung ke TikTok API",
      quotaUnitsUsed,
      videos: [],
    };
  }
}
