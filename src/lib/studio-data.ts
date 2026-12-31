import fs from "fs";
import path from "path";

export type PipelineStage =
  | "PLANNED"
  | "DRAFTING"
  | "LOCKED_FOR_PRODUCTION"
  | "IN_PRODUCTION"
  | "READY_TO_PUBLISH"
  | "PUBLISHED";

export const PIPELINE_STAGES: {
  id: PipelineStage;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: "PLANNED",
    label: "Planned",
    shortLabel: "PLANNED",
    description: "Topic & sugar data verified in content research",
  },
  {
    id: "DRAFTING",
    label: "Drafting",
    shortLabel: "DRAFTING",
    description: "Script, storyboard & carousel in progress",
  },
  {
    id: "LOCKED_FOR_PRODUCTION",
    label: "Locked",
    shortLabel: "LOCKED_FOR_PRODUCTION",
    description: "Passed brand & safety gates; frozen for Production",
  },
  {
    id: "IN_PRODUCTION",
    label: "In Production",
    shortLabel: "IN_PRODUCTION",
    description: "Generating sheets, keyframes, VO/SFX & video",
  },
  {
    id: "READY_TO_PUBLISH",
    label: "Ready",
    shortLabel: "READY_TO_PUBLISH",
    description: "Final MP4 & carousel exported for Ahli Gizi check",
  },
  {
    id: "PUBLISHED",
    label: "Published",
    shortLabel: "PUBLISHED",
    description: "Live on YouTube Shorts, IG, TikTok & Website",
  },
];

export interface OutputFileCheck {
  relativePath: string;
  category: "sheets" | "keyframes" | "audio" | "video" | "carousel" | "other";
  exists: boolean;
  sizeBytes: number;
}

export interface AutoSyncedEpisode {
  episodeId: string;
  episodeNumber: number;
  slug: string;
  monsterNumber: string;
  titleWorking: string;
  status: PipelineStage;
  lockedDate: string | null;
  targetDurationSeconds: number;
  genericDrink: string;
  teaspoonsRange: string;
  gramsRange: string;
  hasScriptDoc: boolean;
  hasCarouselDoc: boolean;
  outputsBaseDir: string;
  requiredFiles: OutputFileCheck[];
  presentCount: number;
  totalCount: number;
  progressPct: number;
  categoryCounts: Record<string, { present: number; total: number }>;
}

export interface RoadmapEpisode {
  epNumber: number;
  epCode: string;
  arcNumber: number;
  arcTitle: string;
  monsterTitle: string;
  archetype: string;
  sugarEstimate: string;
  disguiseTrick: string;
  scaryOutput: string;
  smartSwap: string;
  priority: "S-Tier" | "A-Tier" | "Standard";
  status: PipelineStage;
  briefSlug: string | null;
}

export interface RoadmapArc {
  arcNumber: number;
  title: string;
  windowLabel: string;
  episodes: RoadmapEpisode[];
}

export interface WorkstreamColumn {
  done: string[];
  undergoing: string[];
  notBuiltYet: string[];
}

export interface WorkstreamRow {
  id: "brand" | "content" | "production" | "website";
  name: string;
  ownerLabel: string;
  columns: WorkstreamColumn;
}

export interface LaunchScheduleItem {
  id: string;
  dateLabel: string;
  dayTag: string;
  postingTimeWib: string;
  episodeNumber: number;
  deliverable: string;
  formatType: "Short" | "Carousel";
  platforms: string[];
  behindTheScenes: string;
  status: PipelineStage;
}

export interface WeeklyCadenceSlot {
  day: string;
  timeWib: string;
  deliverable: string;
  windowNote: string;
  platforms: string;
}

export interface StudioDashboardData {
  scannedAt: string;
  pipelineCounts: Record<PipelineStage, number>;
  launchSchedule: LaunchScheduleItem[];
  weeklyCadence: WeeklyCadenceSlot[];
  episodes: AutoSyncedEpisode[];
  arcs: RoadmapArc[];
  totalRoadmapEpisodes: number;
  workstreams: WorkstreamRow[];
}

const VALID_STAGES = new Set<PipelineStage>(PIPELINE_STAGES.map((s) => s.id));

function normalizeStage(raw: unknown): PipelineStage {
  if (typeof raw === "string" && VALID_STAGES.has(raw as PipelineStage)) {
    return raw as PipelineStage;
  }
  return "PLANNED";
}

function classifyOutputCategory(relPath: string): OutputFileCheck["category"] {
  const prefix = relPath.split("/")[0]?.toLowerCase();
  if (
    prefix === "sheets" ||
    prefix === "keyframes" ||
    prefix === "audio" ||
    prefix === "video" ||
    prefix === "carousel"
  ) {
    return prefix;
  }
  return "other";
}

function parseEpisodeNumber(episodeId: string, slug: string): number {
  const fromId = episodeId.match(/\d+/);
  if (fromId) return Number(fromId[0]);
  const fromSlug = slug.match(/\d+/);
  if (fromSlug) return Number(fromSlug[0]);
  return 0;
}

function stripMarkdown(input: string): string {
  return input
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/`/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function scanEpisodesFromDisk(): AutoSyncedEpisode[] {
  const cwd = process.cwd();
  const episodesRoot = path.join(cwd, "episodes");
  if (!fs.existsSync(episodesRoot)) return [];

  const entries = fs.readdirSync(episodesRoot, { withFileTypes: true });
  const results: AutoSyncedEpisode[] = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const epDir = path.join(episodesRoot, entry.name);
    const briefPath = path.join(epDir, "brief.json");
    if (!fs.existsSync(briefPath)) continue;

    try {
      const raw = JSON.parse(fs.readFileSync(briefPath, "utf8")) as {
        episodeId?: string;
        slug?: string;
        monsterNumber?: string;
        titleWorking?: string;
        status?: string;
        lockedDate?: string;
        format?: { targetDurationSeconds?: number };
        nutritionFacts?: {
          genericDrink?: string;
          gramsRange?: [number, number];
          teaspoonsRange?: [number, number];
        };
        productionOutputs?: {
          baseDir?: string;
          requiredFiles?: string[];
        };
      };

      const slug = raw.slug || entry.name;
      const episodeId = raw.episodeId || slug;
      const baseDir = raw.productionOutputs?.baseDir || `episodes/${entry.name}/outputs`;
      const absOutputsDir = path.join(cwd, baseDir);
      const hasOutputsDirOnDisk = fs.existsSync(absOutputsDir);
      const manifestPath = path.join(epDir, "outputs-manifest.json");
      let manifestMap: Record<string, { exists: boolean; sizeBytes: number }> = {};

      if (!hasOutputsDirOnDisk && fs.existsSync(manifestPath)) {
        try {
          const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as {
            files?: Record<string, { exists: boolean; sizeBytes: number }>;
          };
          manifestMap = manifest.files || {};
        } catch {
          manifestMap = {};
        }
      }

      const requiredList = raw.productionOutputs?.requiredFiles || [];

      const categoryCounts: Record<string, { present: number; total: number }> = {};

      const requiredFiles: OutputFileCheck[] = requiredList.map((relPath) => {
        let exists = false;
        let sizeBytes = 0;

        if (hasOutputsDirOnDisk) {
          const fullPath = path.join(absOutputsDir, ...relPath.split("/"));
          if (fs.existsSync(fullPath)) {
            const stat = fs.statSync(fullPath);
            exists = stat.isFile() && stat.size > 0;
            sizeBytes = stat.size;
          }
        } else if (manifestMap[relPath]) {
          exists = Boolean(manifestMap[relPath].exists);
          sizeBytes = Number(manifestMap[relPath].sizeBytes || 0);
        }

        const category = classifyOutputCategory(relPath);
        if (!categoryCounts[category]) {
          categoryCounts[category] = { present: 0, total: 0 };
        }
        categoryCounts[category].total += 1;
        if (exists) categoryCounts[category].present += 1;

        return { relativePath: relPath, category, exists, sizeBytes };
      });

      const presentCount = requiredFiles.filter((f) => f.exists).length;
      const totalCount = requiredFiles.length;
      const progressPct = totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0;

      const grams = raw.nutritionFacts?.gramsRange;
      const sdt = raw.nutritionFacts?.teaspoonsRange;

      results.push({
        episodeId,
        episodeNumber: parseEpisodeNumber(episodeId, slug),
        slug,
        monsterNumber: raw.monsterNumber || `#${String(parseEpisodeNumber(episodeId, slug)).padStart(2, "0")}`,
        titleWorking: raw.titleWorking || slug,
        status: normalizeStage(raw.status),
        lockedDate: raw.lockedDate || null,
        targetDurationSeconds: raw.format?.targetDurationSeconds || 55,
        genericDrink: raw.nutritionFacts?.genericDrink || "",
        gramsRange: grams ? `±${grams[0]}–${grams[1]} g` : "—",
        teaspoonsRange: sdt ? `±${sdt[0]}–${sdt[1]} sdt` : "—",
        hasScriptDoc: fs.existsSync(path.join(epDir, "script-and-storyboard.md")),
        hasCarouselDoc: fs.existsSync(path.join(epDir, "carousel-6-slide.md")),
        outputsBaseDir: baseDir,
        requiredFiles,
        presentCount,
        totalCount,
        progressPct,
        categoryCounts,
      });
    } catch {
      // Skip malformed brief.json gracefully
    }
  }

  return results.sort((a, b) => a.episodeNumber - b.episodeNumber);
}

export function parseRoadmapFromContentResearch(
  syncedEpisodes: AutoSyncedEpisode[]
): RoadmapArc[] {
  const docPath = path.join(process.cwd(), "docs", "content-research.md");
  if (!fs.existsSync(docPath)) return [];

  const briefByNum = new Map<number, AutoSyncedEpisode>();
  for (const ep of syncedEpisodes) {
    briefByNum.set(ep.episodeNumber, ep);
  }

  const lines = fs.readFileSync(docPath, "utf8").split(/\r?\n/);
  const arcs: RoadmapArc[] = [];
  let currentArc: RoadmapArc | null = null;

  for (const line of lines) {
    const arcHeader = line.match(/^####\s+Arc\s+(\d+)\s+[—-]\s+(.+?)\s+\((.+)\)\s*$/);
    if (arcHeader) {
      currentArc = {
        arcNumber: Number(arcHeader[1]),
        title: stripMarkdown(arcHeader[2]),
        windowLabel: stripMarkdown(arcHeader[3]),
        episodes: [],
      };
      arcs.push(currentArc);
      continue;
    }

    if (!currentArc) continue;
    // Stop parsing arcs once section 5.3 starts
    if (line.startsWith("### 5.3")) {
      currentArc = null;
      continue;
    }

    // Parse episode markdown table rows: | **01** | **Si Jumbo** ... |
    if (line.trim().startsWith("| **")) {
      const cells = line
        .split("|")
        .slice(1, -1)
        .map((c) => stripMarkdown(c));

      if (cells.length >= 8 && /^\d+$/.test(cells[0])) {
        const epNumber = Number(cells[0]);
        const matchedBrief = briefByNum.get(epNumber);
        const rawPriority = cells[7];
        const priority: RoadmapEpisode["priority"] = rawPriority.includes("S-Tier")
          ? "S-Tier"
          : rawPriority.includes("A-Tier")
            ? "A-Tier"
            : "Standard";

        currentArc.episodes.push({
          epNumber,
          epCode: `EP ${String(epNumber).padStart(2, "0")}`,
          arcNumber: currentArc.arcNumber,
          arcTitle: currentArc.title,
          monsterTitle: cells[1],
          archetype: cells[2],
          sugarEstimate: cells[3],
          disguiseTrick: cells[4],
          scaryOutput: cells[5],
          smartSwap: cells[6],
          priority,
          status: matchedBrief ? matchedBrief.status : "PLANNED",
          briefSlug: matchedBrief ? matchedBrief.slug : null,
        });
      }
    }
  }

  return arcs;
}

export function getStudioDashboardData(): StudioDashboardData {
  const episodes = scanEpisodesFromDisk();
  const arcs = parseRoadmapFromContentResearch(episodes);

  const pipelineCounts: Record<PipelineStage, number> = {
    PLANNED: 0,
    DRAFTING: 0,
    LOCKED_FOR_PRODUCTION: 0,
    IN_PRODUCTION: 0,
    READY_TO_PUBLISH: 0,
    PUBLISHED: 0,
  };

  const countedEpisodeNums = new Set<number>();
  for (const arc of arcs) {
    for (const ep of arc.episodes) {
      pipelineCounts[ep.status] += 1;
      countedEpisodeNums.add(ep.epNumber);
    }
  }
  for (const ep of episodes) {
    if (!countedEpisodeNums.has(ep.episodeNumber)) {
      pipelineCounts[ep.status] += 1;
    }
  }

  const ep01 = episodes.find((e) => e.episodeNumber === 1);
  const ep01AssetSummary = ep01
    ? `EP 01 outputs auto-check: ${ep01.presentCount}/${ep01.totalCount} required files (${ep01.progressPct}%) in ${ep01.outputsBaseDir}`
    : "EP 01 output folder awaiting Production kickoff";

  const workstreams: WorkstreamRow[] = [
    {
      id: "brand",
      name: "Brand",
      ownerLabel: "Step 1 · Brand Guidelines",
      columns: {
        done: [
          "Brand Brief & Monster-Only Universe locked (brand-brief.md)",
          "Brand Guidelines v1.0 & print preview (docs/brand-guidelines.md)",
          "Design tokens synced (assets/design-tokens.css & .json)",
          "Logo suite locked (wordmark, transparent, dark sticker, YouTube avatar, O icon)",
          "Strict Non-Targeting & Whole-Fruit-Friendly compliance rules locked",
        ],
        undergoing: [
          "Ahli Gizi pre-publish review checklist & reviewer outreach",
        ],
        notBuiltYet: [
          "Printable parent & school cheat-sheet PDF kit",
          "Future merch & sticker pack starter specs",
        ],
      },
    },
    {
      id: "content",
      name: "Content",
      ownerLabel: "Step 4 · Content Research",
      columns: {
        done: [
          "90-Day Master Content Research Playbook (28 episodes across Arc 1–4)",
          "BPOM Nutri-Level 2026 & 10 Indonesian sugar myths verified",
          "Content → Production handoff contract (episodes/README.md)",
          "EP 01 Si Jumbo locked (brief.json, script-and-storyboard.md, carousel-6-slide.md)",
        ],
        undergoing: [
          "Arc 1 follow-up briefs: EP 02 Si Boba, EP 03 Si Aren, EP 04 Si Krim",
        ],
        notBuiltYet: [
          "Arc 2 Ramadan Takjil scripts & storyboards (EP 09–16)",
          "Arc 3 Lebaran & Nutri-Level Detective scripts (EP 17–22)",
          "Arc 4 Healthy Halo & Whole-Fruit Finale scripts (EP 23–28)",
        ],
      },
    },
    {
      id: "production",
      name: "Production",
      ownerLabel: "Step 5 · Visual, Audio & Video",
      columns: {
        done: [
          "EP 01 AI visual disguise reference (ep01-si-jumbo-disguise-ai-ref.jpg)",
          "Character prompt kit locked (assets/monsters/si-jumbo-prompts.md)",
          "8 web monster SVG illustrations (Si Jumbo, Si Boba, Si Aren, Si Krim)",
        ],
        undergoing: [
          ep01AssetSummary,
        ],
        notBuiltYet: [
          "1:1 model sheets & 9:16 shot keyframes (shots 01–10) for EP 01",
          "Bahasa Indonesia VO, SFX & master audio mix (ep01-master-mix.wav)",
          "Final 1080×1920 30fps master video + 6-slide carousel PNG exports",
        ],
      },
    },
    {
      id: "website",
      name: "Website",
      ownerLabel: "Step 2 & 3 · Web & Analytics",
      columns: {
        done: [
          "Live Next.js site deployed at sugarismonster.my.id (Vercel)",
          "Interactive Hero UnmaskStage, Cek Gula calculator & Arc 1 Monster Dossiers (#01–#08)",
          "EP 01 Si Jumbo production PNG sheets live on website",
          "Interactive BPOM Nutri-Level A–D calculator on /panduan-orang-tua",
          "Calm low-eye-strain palette refresh + self-hosted Fredoka & Plus Jakarta Sans",
          "Umami Cloud analytics (7fc2d78f...) + custom events live & verified",
          "Internal /studio Project Status & Production Flow Dashboard (noindex)",
        ],
        undergoing: [
          "Preparing YouTube Shorts youtubeId embed slots in src/data/episodes.ts",
        ],
        notBuiltYet: [
          "Monster Dossier pages for Arc 2–4 expansion (EP 09–28)",
          "YouTube / IG / TikTok profile bio & UTM campaign rollout",
        ],
      },
    },
  ];

  const totalRoadmapEpisodes = arcs.reduce((sum, arc) => sum + arc.episodes.length, 0);

  const stageByEpNum = new Map<number, PipelineStage>();
  for (const ep of episodes) {
    stageByEpNum.set(ep.episodeNumber, ep.status);
  }
  const getStage = (epNum: number): PipelineStage => stageByEpNum.get(epNum) ?? "PLANNED";

  const launchSchedule: LaunchScheduleItem[] = [
    {
      id: "launch-ep01-short",
      dateLabel: "Fri, Jan 1, 2027",
      dayTag: "Day 1 — Launch!",
      postingTimeWib: "09:30 or 16:00 WIB",
      episodeNumber: 1,
      deliverable: "EP 01 Short (Si Jumbo)",
      formatType: "Short",
      platforms: ["YouTube Shorts", "TikTok", "IG Reels"],
      behindTheScenes: "Launch! Pin the voting comment; let it breathe for 48h.",
      status: getStage(1),
    },
    {
      id: "launch-ep01-carousel",
      dateLabel: "Sun, Jan 3, 2027",
      dayTag: "Day 3",
      postingTimeWib: "19:30 WIB",
      episodeNumber: 1,
      deliverable: "EP 01 6-Slide Carousel (Si Jumbo)",
      formatType: "Carousel",
      platforms: ["IG Carousel", "TikTok Photo Mode", "WhatsApp"],
      behindTheScenes:
        "Captures saves & family forwards while 5) Production finishes EP 02 (Si Boba).",
      status: getStage(1),
    },
    {
      id: "launch-ep02-short",
      dateLabel: "Tue, Jan 5, 2027",
      dayTag: "Day 5",
      postingTimeWib: "16:00 WIB",
      episodeNumber: 2,
      deliverable: "EP 02 Short (Si Boba)",
      formatType: "Short",
      platforms: ["YouTube Shorts", "TikTok", "IG Reels"],
      behindTheScenes: "Check Ep 01 retention & top comments to tune EP 03 (Si Aren).",
      status: getStage(2),
    },
    {
      id: "launch-ep02-carousel",
      dateLabel: "Thu, Jan 7, 2027",
      dayTag: "Day 7",
      postingTimeWib: "19:30 WIB",
      episodeNumber: 2,
      deliverable: "EP 02 6-Slide Carousel (Si Boba)",
      formatType: "Carousel",
      platforms: ["IG Carousel", "TikTok Photo Mode", "WhatsApp"],
      behindTheScenes: "Lock EP 03 in Content + produce in Production.",
      status: getStage(2),
    },
    {
      id: "launch-ep03-short",
      dateLabel: "Sat, Jan 9, 2027",
      dayTag: "Day 9",
      postingTimeWib: "09:30 WIB",
      episodeNumber: 3,
      deliverable: "EP 03 Short (Si Aren)",
      formatType: "Short",
      platforms: ["YouTube Shorts", "TikTok", "IG Reels"],
      behindTheScenes: "Now tuned using real Ep 01 & Ep 02 performance data!",
      status: getStage(3),
    },
  ];

  const weeklyCadence: WeeklyCadenceSlot[] = [
    {
      day: "Tuesday",
      timeWib: "16:00 WIB",
      deliverable: "New Monster Short #1",
      windowNote: "After-school & commute window",
      platforms: "YouTube Shorts · TikTok · IG Reels",
    },
    {
      day: "Thursday",
      timeWib: "19:30 WIB",
      deliverable: "Companion 6-Slide Carousel",
      windowNote: "Family wind-down & save window",
      platforms: "IG Carousel · TikTok Photo · WhatsApp",
    },
    {
      day: "Saturday",
      timeWib: "09:30 WIB",
      deliverable: "New Monster Short #2",
      windowNote: "Weekend jajan window (on pace for Feb 8 Ramadan Arc)",
      platforms: "YouTube Shorts · TikTok · IG Reels",
    },
  ];

  return {
    scannedAt: new Date().toISOString(),
    pipelineCounts,
    launchSchedule,
    weeklyCadence,
    episodes,
    arcs,
    totalRoadmapEpisodes,
    workstreams,
  };
}
