# Sugar Is Monster — Automation & Analytics Setup (Option #2)

This folder holds your **portable, website-independent** automation stack (**n8n + Postiz**) while your public site (`sugarismonster.my.id`) uses **Umami Cloud Free Tier** for 24/7 website analytics.

When you later provision a free **Oracle Cloud Always Free ARM VPS (24 GB RAM)**, you can copy this entire `automation/` folder directly to the VPS and run the exact same `docker compose up -d`.

---

## Step 1: Set Up Umami Cloud Free Tier (5 minutes, \$0)

Your Next.js site is already wired to load Umami automatically and forward custom events (like `whatsapp_share` and Sugar Calculator interactions).

1. Create a free Hobby account at [cloud.umami.is](https://cloud.umami.is) (100K events/month, 1 website, \$0).
2. Add website: **`sugarismonster.my.id`** → copy the **Website ID** (UUID).
3. Add these two lines to your project's `.env.local` (and to Vercel Environment Variables when deploying):
   ```env
   NEXT_PUBLIC_UMAMI_WEBSITE_ID=your-umami-website-uuid
   NEXT_PUBLIC_UMAMI_SCRIPT_URL=https://cloud.umami.is/script.js
   ```
4. *(Later on Oracle VPS)* Self-host Umami at `analytics.sugarismonster.my.id` and only change `NEXT_PUBLIC_UMAMI_SCRIPT_URL` + `NEXT_PUBLIC_UMAMI_WEBSITE_ID` — zero code changes required.

---

## Step 2: Start Local `n8n` + `Postiz` (Docker Desktop)

1. Open **Docker Desktop** on Windows and wait until it's running.
2. In PowerShell inside `g:\Playground\Sugar Is Monster\automation`:
   ```powershell
   Copy-Item env.example .env
   ```
3. Open `automation\.env` and replace the placeholder secrets:
   - `N8N_ENCRYPTION_KEY`
   - `POSTIZ_JWT_SECRET`
   - `POSTIZ_DB_PASSWORD`
   - `TEMPORAL_DB_PASSWORD`
4. Start the stack:
   ```powershell
   docker compose up -d
   ```
   *(First boot downloads images and initializes Temporal + Elasticsearch; give Postiz ~60–90 seconds to become healthy.)*
5. Open your local tools:
   - **Postiz:** http://localhost:4007 → create your owner account, then set `POSTIZ_DISABLE_REGISTRATION=true` in `.env` and run `docker compose up -d postiz`.
   - **n8n:** http://localhost:5678 → create your local owner account.
   - *(Optional Temporal debugger UI: `docker compose --profile debug up -d` → http://127.0.0.1:8080)*

---

## Step 3: Connect `n8n` ↔ `Postiz` (Internal Docker Network)

Because both containers share `postiz-network`:
- Inside **Postiz** (`Settings` → `Public API`), copy your **Postiz API Key**.
- Inside **n8n**, install the community node `n8n-nodes-postiz` (or use the standard HTTP Request node) pointing to:
  - **Internal Base URL:** `http://postiz:5000/api/public/v1`
  - **Header:** `Authorization: <YOUR_POSTIZ_API_KEY>`
- Drop media files into `automation/shared-assets/` on Windows — `n8n` sees them immediately inside `/files/`!

---

## Step 4: Expose HTTPS for YouTube / Instagram / TikTok OAuth (Free)

YouTube, Meta (Instagram), and TikTok require real **HTTPS callback URLs** (they reject `http://localhost`). When you're ready to connect live social accounts from your local PC:

1. Add `sugarismonster.my.id` to **Cloudflare Free DNS**.
2. In Cloudflare Zero Trust → **Networks → Tunnels**, create a tunnel and point:
   - `postiz.sugarismonster.my.id` → `http://postiz:5000`
   - `n8n.sugarismonster.my.id` → `http://n8n:5678`
3. Paste the tunnel token into `CLOUDFLARE_TUNNEL_TOKEN` in `automation\.env`, update the `POSTIZ_*_URL` and `N8N_WEBHOOK_URL` values to `https://postiz.sugarismonster.my.id` / `https://n8n.sugarismonster.my.id`, and run:
   ```powershell
   docker compose --profile tunnel up -d
   ```

### Developer App Checklist (Start Early — Reviews Take 1–2 Weeks)
- **YouTube:** Google Cloud Console → enable **YouTube Data API v3** → create OAuth 2.0 Web Client → Authorized Redirect URI: `https://postiz.sugarismonster.my.id/integrations/social/youtube`. *(Note: submit YouTube API compliance audit so API uploads can publish publicly instead of staying Private.)*
- **Instagram:** Meta for Developers → create Business app → add **Instagram Graph API** + **Facebook Login for Business** → link `@sugarismonster` (Professional/Creator account) to a Facebook Page → Redirect URI: `https://postiz.sugarismonster.my.id/integrations/social/instagram`.
- **TikTok:** TikTok for Developers → create app → enable **Login Kit** + **Content Posting API** → Redirect URI: `https://postiz.sugarismonster.my.id/integrations/social/tiktok`.

---

## Step 5: Debut Human-in-the-Loop Workflow Blueprint (in `n8n`)

Build this 1 workflow in `n8n` so you stay 100% in control during launch, and flip to autopilot later by removing a single node:

1. **Trigger:** Watch `automation/shared-assets/ready/` (or a Google Drive / Notion row marked `Ready`).
2. **Format Node:** Build platform-specific copy (YouTube Shorts title + disclaimer, IG caption + 5 hashtags, TikTok short hook + tags) using your `Sugar Is Monster` brand voice.
3. **Human Approval Node (`Wait` / Telegram Bot):** Sends you the video filename + generated captions with **Approve / Reject** buttons.
4. **Postiz Node:** Uploads media and creates a **Draft** (during debut) or **Scheduled Post** (once trusted) across YouTube Shorts, Instagram Reels, and TikTok.
5. **Weekly KPI Digest (separate cron workflow):** Runs every Monday `08:00 WIB` → fetches Postiz analytics via API → sends you a concise Telegram/email weekly scorecard.

---

## Moving to Oracle Cloud Free ARM VPS Later

1. Copy `automation/` (including your `n8n` workflow JSON exports) to the Oracle VM.
2. Put your public subdomains (`postiz.sugarismonster.my.id`, `n8n.sugarismonster.my.id`) in `.env` behind Caddy/Nginx or the same Cloudflare Tunnel.
3. Run `docker compose up -d` — now everything runs **24/7 for \$0/month**.
