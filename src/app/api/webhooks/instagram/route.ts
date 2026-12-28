import { NextResponse, type NextRequest } from "next/server";
import { verifyMetaSignature } from "@/lib/mission-control/crypto";
import { classifyCommentSentiment, detectNextMonsterVote } from "@/lib/mission-control/monster-matcher";
import { createServiceRoleClient } from "@/lib/mission-control/supabase";

// Meta Webhook Hub Verification
export async function GET(request: NextRequest) {
  const mode = request.nextUrl.searchParams.get("hub.mode");
  const token = request.nextUrl.searchParams.get("hub.verify_token");
  const challenge = request.nextUrl.searchParams.get("hub.challenge");

  if (
    mode === "subscribe" &&
    token &&
    process.env.INSTAGRAM_WEBHOOK_VERIFY_TOKEN &&
    token === process.env.INSTAGRAM_WEBHOOK_VERIFY_TOKEN
  ) {
    return new NextResponse(challenge || "", { status: 200 });
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

// Signature-Verified Meta Instagram Comment / Mention Listener
export async function POST(request: NextRequest) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-hub-signature-256");

  if (!verifyMetaSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
  }

  try {
    const payload = JSON.parse(rawBody) as {
      entry?: Array<{
        changes?: Array<{
          field?: string;
          value?: {
            id?: string;
            text?: string;
            from?: { username?: string };
            media?: { id?: string };
          };
        }>;
      }>;
    };

    const admin = createServiceRoleClient();
    if (admin) {
      for (const entry of payload.entry || []) {
        for (const change of entry.changes || []) {
          if (change.field === "comments" && change.value?.id && change.value?.text) {
            const text = change.value.text;
            const vote = detectNextMonsterVote(text);
            await admin.from("comment_inbox").upsert(
              {
                platform: "instagram",
                external_comment_id: change.value.id,
                content_external_id: change.value.media?.id || null,
                author_name: change.value.from?.username
                  ? `@${change.value.from.username}`
                  : "Pengguna Instagram",
                body: text,
                detected_monster_vote: vote,
                sentiment_tag: classifyCommentSentiment(text, vote),
                published_at: new Date().toISOString(),
              },
              { onConflict: "platform,external_comment_id" }
            );
          }
        }
      }
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Malformed webhook payload" }, { status: 400 });
  }
}
