# Sugar Is Monster — Content → Production Handoff Hub (`episodes/`)

> **Purpose:** Single clean contract between **Content & Research (Step 4)** and **Production (Step 5)**.  
> Any episode marked `LOCKED_FOR_PRODUCTION` below is self-contained, brand-checked, and ready to generate visuals, voiceover, SFX, animated video, and companion carousel assets with zero extra research needed.

---

## 1. Episode Pipeline Status Board

| Episode | Folder | Status | Deliverables Locked | Target Output Folder (for Production) |
| :---: | --- | :---: | --- | --- |
| **EP 01** | [`ep01-si-jumbo/`](./ep01-si-jumbo/) | **`READY_TO_PUBLISH`** | `brief.json`, `script-and-storyboard.md`, `carousel-6-slide.md` | `episodes/ep01-si-jumbo/outputs/` |
| **EP 02** | [`ep02-si-boba/`](./ep02-si-boba/) | **`IN_PRODUCTION`** | `brief.json`, `script-and-storyboard.md`, `carousel-6-slide.md` | `episodes/ep02-si-boba/outputs/` |
| **EP 03** | `ep03-si-aren/` | `PLANNED` | Research in [`docs/content-research.md`](../docs/content-research.md) | — |
| **EP 04** | `ep04-si-krim/` | `PLANNED` | Research in [`docs/content-research.md`](../docs/content-research.md) | — |

---

## 2. Standard Episode Folder Contract

Every locked episode folder (`episodes/epXX-<slug>/`) follows this exact structure:

```text
episodes/epXX-<slug>/
├── brief.json                  # Machine-readable manifest (timings, beats, colors, captions, asset refs, checklist)
├── script-and-storyboard.md    # Authoritative Bahasa Indonesia script, 10-shot storyboard, VO/SFX & 9:16 prompts
├── carousel-6-slide.md         # Companion 6-slide saveable carousel (1080×1350, IG / TikTok / WhatsApp)
└── outputs/                    # Created by Production (Step 5)
    ├── sheets/                 # 1:1 character model sheets (disguise + reveal)
    ├── keyframes/              # 9:16 shot keyframes (shot-01.png ... shot-10.png)
    ├── audio/                  # Bahasa Indonesia VO tracks, SFX, BGM stems
    ├── video/                  # Rendered 1080×1920 30fps master (epXX-final-9x16.mp4) + thumbnail.png
    └── carousel/               # Exported 1080×1350 slides (slide-01.png ... slide-06.png)
```

### Status Lifecycle Rules
1. **`PLANNED`** — Topic & verified sugar numbers exist in [`docs/content-research.md`](../docs/content-research.md).
2. **`DRAFTING`** — Script/prompts in progress inside Content conversation.
3. **`LOCKED_FOR_PRODUCTION`** — Passed all 8 brand-safety & compliance checks; frozen for Production conversation.
4. **`IN_PRODUCTION`** — Production conversation is generating sheets, keyframes, VO/SFX, video, and carousel into `outputs/`.
5. **`READY_TO_PUBLISH`** — Final MP4, thumbnail, and carousel exported; ready for Ahli Gizi sanity-check & YouTube upload.
6. **`PUBLISHED`** — Uploaded; update `youtubeId` in [`src/data/episodes.ts`](../src/data/episodes.ts).

---

## 3. Mandatory Brand Guardrails for Production (Read Before Generating Anything)

Before generating ANY image, voice clip, caption, or video frame, Production MUST verify these 5 non-negotiable rules from [`docs/brand-guidelines.md`](../docs/brand-guidelines.md):

1. **Monster-Only Universe:** **Zero human characters** visually or verbally. Only Permen Monster `"O"` + Disguised Sugar Monsters.
2. **Strict Non-Targeting Policy:** Purely family-friendly educational content. **Never** name, parody, criticize, boycott, or implicate any **institution, brand, company, franchise, street vendor, or school**—visually or verbally. Cups/packaging must be 100% generic fictional archetypes.
3. **Locked Visual Style & Reference Anchors:** Always pass:
   - [`assets/logo/sugar-is-monster-logo.jpg`](../assets/logo/sugar-is-monster-logo.jpg)
   - [`assets/logo/sugar-is-monster-avatar-youtube.png`](../assets/logo/sugar-is-monster-avatar-youtube.png)
   - Brand tokens in [`assets/design-tokens.json`](../assets/design-tokens.json) (`#311832` outlines — never `#000000`, `#6D4467`, `#FEFDF9`, `#FCEBD1`, `#F6B0B0`, `#E75B62`, `#DA934B`, `#7EC499`).
4. **YouTube Shorts `1080×1920` Safe Zones:**
   - Primary focal box: `x = 80–900 px`, `y = 220–1260 px`
   - Subtitles (`Fredoka Bold`, 64–76 px, `#FEFDF9` + `8–10 px` `#311832` stroke): centered at `y = 1280–1480 px`
   - Keep clear: Top `0–180 px`, Right rail `920–1080 px` (`y = 950–1650 px`), Bottom `1520–1920 px`
5. **Verbatim Standard Disclaimer** (video description & carousel footer):
   > *Catatan: Konten ini dibuat murni untuk edukasi keluarga mengenai gula tersembunyi dan tidak merujuk pada merek, perusahaan, atau institusi tertentu. Takaran gula tiap minuman dapat berbeda-beda; informasi ini mengacu pada panduan gizi umum dan bukan pengganti saran medis atau ahli gizi.*

---

## 4. Quick Kickoff Prompts for Conversation `5) Production`

Copy and paste the prompt for the next locked episode into your **Production** conversation:

### EP 02 — Si Boba (`LOCKED_FOR_PRODUCTION`)
```text
5) Production — Produce EP 02 (Si Boba).
Read episodes/README.md, episodes/ep02-si-boba/brief.json, episodes/ep02-si-boba/script-and-storyboard.md, episodes/ep02-si-boba/carousel-6-slide.md, and assets/monsters/si-boba-prompts.md first.
Save all generated assets under episodes/ep02-si-boba/outputs/ following the folder contract and brand guardrails.
```

### EP 01 — Si Jumbo (`READY_TO_PUBLISH`)
```text
5) Production — Produce EP 01 (Si Jumbo).
Read episodes/README.md, episodes/ep01-si-jumbo/brief.json, episodes/ep01-si-jumbo/script-and-storyboard.md, and assets/monsters/si-jumbo-prompts.md first.
Save all generated assets under episodes/ep01-si-jumbo/outputs/ following the folder contract and brand guardrails.
```
