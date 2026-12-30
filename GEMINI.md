---
description: Project-wide shortcuts and conventions for the Sugar Is Monster workspace.
---

# Sugar Is Monster — Workspace Rules

## Keyword Shortcut: `recap`

Whenever the user sends **`recap`** (case-insensitive, standalone or with `/recap`), immediately respond with a concise, factual progress checkpoint for the **current conversation** using this exact structure:

1. **### Summary of Last Topic**
   - 2–4 clear sentences summarizing the most recent topic discussed, what was checked or changed, and its current status.
2. **### Conversation To-Do List**
   - **#### Done** — Markdown checklist (`- [x] ...`) of concrete work actually completed and verified in this conversation (include clickable `file://` links for key files).
   - **#### Not Done Yet** — Markdown checklist (`- [ ] ...`) of remaining follow-ups, user actions, or next steps explicitly left pending.

**Rules for `recap`:**
- Stay strictly factual to the current conversation (never invent tasks or claim unverified work is done).
- Do not modify files or start executing pending items unless the user asks.
- Keep the response crisp, scannable, and directly in chat (no separate artifact needed).
