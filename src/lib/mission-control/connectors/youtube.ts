import { classifyCommentSentiment, detectNextMonsterVote, matchMonsterSlug } from "../monster-matcher";

export interface YouTubeSyncResult {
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
    permalink: string;
  }>;
  comments: Array<{
    externalCommentId: string;
    contentExternalId: string;
    authorName: string;
    body: string;
    detectedMonsterVote: string | null;
    sentimentTag: "positive" | "question" | "vote" | "neutral";
    publishedAt: string;
  }>;
}

export async function syncYouTubeChannel(): Promise<YouTubeSyncResult> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelIdEnv = process.env.YOUTUBE_CHANNEL_ID;
  const handleEnv = process.env.YOUTUBE_CHANNEL_HANDLE || "sugarismonster";

  if (!apiKey) {
    return {
      connected: false,
      error: "YOUTUBE_API_KEY belum diatur di Environment Variables.",
      quotaUnitsUsed: 0,
      videos: [],
      comments: [],
    };
  }

  let quotaUnitsUsed = 0;

  try {
    // 1. Resolve channel & uploads playlist (1 unit)
    const channelParam = channelIdEnv
      ? `id=${encodeURIComponent(channelIdEnv)}`
      : `forHandle=${encodeURIComponent(handleEnv.replace(/^@/, ""))}`;

    const chRes = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?part=statistics,contentDetails,snippet&${channelParam}&key=${encodeURIComponent(apiKey)}`,
      { cache: "no-store" }
    );
    quotaUnitsUsed += 1;

    if (!chRes.ok) {
      return {
        connected: false,
        error: `YouTube API HTTP ${chRes.status}`,
        quotaUnitsUsed,
        videos: [],
        comments: [],
      };
    }

    const chData = (await chRes.json()) as {
      items?: Array<{
        id: string;
        statistics?: { subscriberCount?: string; viewCount?: string };
        contentDetails?: { relatedPlaylists?: { uploads?: string } };
      }>;
    };

    const channel = chData.items?.[0];
    if (!channel) {
      return {
        connected: false,
        error: `Channel YouTube @${handleEnv.replace(/^@/, "")} belum ditemukan.`,
        quotaUnitsUsed,
        videos: [],
        comments: [],
      };
    }

    const followers = Number(channel.statistics?.subscriberCount || 0);
    const totalViews = Number(channel.statistics?.viewCount || 0);
    const uploadsPlaylistId = channel.contentDetails?.relatedPlaylists?.uploads;

    const videos: YouTubeSyncResult["videos"] = [];
    const comments: YouTubeSyncResult["comments"] = [];

    // 2. Fetch latest 12 uploads (1 unit)
    if (uploadsPlaylistId) {
      const plRes = await fetch(
        `https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&playlistId=${encodeURIComponent(uploadsPlaylistId)}&maxResults=12&key=${encodeURIComponent(apiKey)}`,
        { cache: "no-store" }
      );
      quotaUnitsUsed += 1;

      if (plRes.ok) {
        const plData = (await plRes.json()) as {
          items?: Array<{ contentDetails?: { videoId?: string } }>;
        };
        const videoIds = (plData.items || [])
          .map((item) => item.contentDetails?.videoId)
          .filter((id): id is string => Boolean(id));

        if (videoIds.length > 0) {
          // 3. Fetch video stats (1 unit)
          const vidRes = await fetch(
            `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${encodeURIComponent(videoIds.join(","))}&key=${encodeURIComponent(apiKey)}`,
            { cache: "no-store" }
          );
          quotaUnitsUsed += 1;

          if (vidRes.ok) {
            const vidData = (await vidRes.json()) as {
              items?: Array<{
                id: string;
                snippet?: { title?: string; description?: string; publishedAt?: string };
                statistics?: { viewCount?: string; likeCount?: string; commentCount?: string };
              }>;
            };

            for (const v of vidData.items || []) {
              const title = v.snippet?.title || "Untitled Short";
              videos.push({
                externalId: v.id,
                title,
                monsterSlug: matchMonsterSlug(`${title} ${v.snippet?.description || ""}`),
                publishedAt: v.snippet?.publishedAt || new Date().toISOString(),
                views: Number(v.statistics?.viewCount || 0),
                likes: Number(v.statistics?.likeCount || 0),
                comments: Number(v.statistics?.commentCount || 0),
                permalink: `https://www.youtube.com/shorts/${v.id}`,
              });
            }
          }

          // 4. Fetch latest comments on top 3 recent videos (1 unit each)
          for (const vid of videoIds.slice(0, 3)) {
            const cmRes = await fetch(
              `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId=${encodeURIComponent(vid)}&maxResults=10&order=time&key=${encodeURIComponent(apiKey)}`,
              { cache: "no-store" }
            );
            quotaUnitsUsed += 1;
            if (!cmRes.ok) continue;

            const cmData = (await cmRes.json()) as {
              items?: Array<{
                id: string;
                snippet?: {
                  topLevelComment?: {
                    snippet?: {
                      authorDisplayName?: string;
                      textOriginal?: string;
                      publishedAt?: string;
                    };
                  };
                };
              }>;
            };

            for (const thread of cmData.items || []) {
              const s = thread.snippet?.topLevelComment?.snippet;
              if (!s?.textOriginal) continue;
              const vote = detectNextMonsterVote(s.textOriginal);
              comments.push({
                externalCommentId: thread.id,
                contentExternalId: vid,
                authorName: s.authorDisplayName || "Penonton YouTube",
                body: s.textOriginal,
                detectedMonsterVote: vote,
                sentimentTag: classifyCommentSentiment(s.textOriginal, vote),
                publishedAt: s.publishedAt || new Date().toISOString(),
              });
            }
          }
        }
      }
    }

    const totalLikes = videos.reduce((acc, v) => acc + v.likes, 0);
    const totalComments = videos.reduce((acc, v) => acc + v.comments, 0);

    return {
      connected: true,
      quotaUnitsUsed,
      snapshot: {
        followers,
        totalViews,
        totalLikes,
        totalComments,
        totalShares: 0, // Populated via YouTube Analytics API when OAuth is enabled
      },
      videos,
      comments,
    };
  } catch (err) {
    return {
      connected: false,
      error: err instanceof Error ? err.message : "Gagal terhubung ke YouTube API",
      quotaUnitsUsed,
      videos: [],
      comments: [],
    };
  }
}
