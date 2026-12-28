import type { CommentInboxItem, MonsterVoteTally, PlatformKey } from "./types";

const MONSTER_SLUG_KEYWORDS: { slug: string; patterns: RegExp[] }[] = [
  {
    slug: "es-teh-jumbo",
    patterns: [/es\s*teh/i, /si\s*jumbo/i, /teh\s*manis/i, /jumbo/i],
  },
  {
    slug: "boba-milk-tea",
    patterns: [/boba/i, /milk\s*tea/i, /brown\s*sugar/i, /mutiara/i],
  },
  {
    slug: "kopi-susu-gula-aren",
    patterns: [/kopi\s*susu/i, /gula\s*aren/i, /si\s*aren/i, /kopsu/i],
  },
  {
    slug: "es-krim-minuman-kekinian",
    patterns: [/es\s*krim/i, /ice\s*cream/i, /sundae/i, /si\s*krim/i, /minuman\s*kekinian/i],
  },
];

const NEXT_MONSTER_VOTE_PATTERNS: { topic: string; patterns: RegExp[] }[] = [
  { topic: "Susu UHT / Susu Kotak Rasa", patterns: [/susu\s*(uht|kotak|rasa|cokelat|stroberi)/i] },
  { topic: "Minuman Teh Kemasan Botol/Gelas", patterns: [/teh\s*(kotak|botol|gelas|kemasan|pucuk)/i] },
  { topic: "Boba & Brown Sugar Milk", patterns: [/boba/i, /brown\s*sugar/i] },
  { topic: "Kopi Susu Gula Aren", patterns: [/kopi\s*susu/i, /gula\s*aren/i, /kopsu/i] },
  { topic: "Es Krim & Sundae Kekinian", patterns: [/es\s*krim/i, /sundae/i, /mixue/i, /gelato/i] },
  { topic: "Minuman Sachet / Pop Ice", patterns: [/sachet/i, /bubuk/i, /pop\s*ice/i, /jasjus/i, /marimas/i] },
  { topic: "Sirup & Es Buah Kental Manis", patterns: [/sirup/i, /kental\s*manis/i, /skm/i, /es\s*buah/i] },
  { topic: "Minuman Soda & Energi", patterns: [/soda/i, /cola/i, /energi/i, /energy/i] },
];

export function matchMonsterSlug(text: string): string | null {
  for (const entry of MONSTER_SLUG_KEYWORDS) {
    if (entry.patterns.some((re) => re.test(text))) {
      return entry.slug;
    }
  }
  return null;
}

export function detectNextMonsterVote(text: string): string | null {
  for (const entry of NEXT_MONSTER_VOTE_PATTERNS) {
    if (entry.patterns.some((re) => re.test(text))) {
      return entry.topic;
    }
  }
  return null;
}

export function classifyCommentSentiment(
  text: string,
  detectedVote: string | null
): CommentInboxItem["sentiment_tag"] {
  if (detectedVote && /(bongkar|episode|bahas|dong|coba|cek|berikut|next|selanjut)/i.test(text)) {
    return "vote";
  }
  if (/\?/.test(text) || /(berapa|apakah|boleh|gimana|bagaimana)/i.test(text)) {
    return "question";
  }
  if (/(bagus|keren|lucu|suka|bermanfaat|makasih|terima\s*kasih|setuju|anak\s*saya)/i.test(text)) {
    return "positive";
  }
  return detectedVote ? "vote" : "neutral";
}

export function aggregateMonsterVotes(comments: CommentInboxItem[]): MonsterVoteTally[] {
  const map = new Map<string, { votes: number; platforms: Set<PlatformKey> }>();

  for (const comment of comments) {
    const topic = comment.detected_monster_vote || detectNextMonsterVote(comment.body);
    if (!topic) continue;
    const current = map.get(topic) ?? { votes: 0, platforms: new Set<PlatformKey>() };
    current.votes += 1;
    current.platforms.add(comment.platform);
    map.set(topic, current);
  }

  return Array.from(map.entries())
    .map(([topic, info]) => ({
      topic,
      votes: info.votes,
      platforms: Array.from(info.platforms),
    }))
    .sort((a, b) => b.votes - a.votes);
}
