---
name: recap
description: Summarize the last topic discussed and output a concise Done vs. Not Done Yet task checklist for the current conversation. Trigger when the user says "recap" or invokes /recap.
---

# Recap — Conversation Checkpoint

When the user says **`recap`** or invokes **`/recap`**:

1. Output **### Summary of Last Topic**: 2–4 concise sentences covering the most recent topic discussed, actions taken, and current state.
2. Output **### Conversation To-Do List** split into:
   - **#### Done** (`- [x]`) — completed and verified work from this conversation, with clickable `file://` links to relevant files.
   - **#### Not Done Yet** (`- [ ]`) — open follow-ups, pending user actions, and agreed next steps.
3. Keep it factual, concise, and read-only (do not edit files or start pending tasks until asked).
