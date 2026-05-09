## AI Lead Generation System

Build a complete AI-driven lead capture + automation layer on top of the existing site, with admin dashboard and WhatsApp automations.

### 1. Backend (Lovable Cloud)
Enable Lovable Cloud, then create:

- `leads` table — name, email, phone, service, message, source (`chatbot` | `form`), ai_score (0–100), ai_summary, ai_intent, status (`new`/`contacted`/`qualified`/`won`/`lost`), notes, created_at
- `chat_conversations` + `chat_messages` tables for the AI chatbot history
- `app_role` enum + `user_roles` table + `has_role()` security-definer function (admin-only access pattern)
- RLS: public can INSERT leads & chat messages; only admins can SELECT/UPDATE
- Auth: email + password, plus Google sign-in (admin login only)

### 2. Edge Functions
- `chat-lead-bot` — streaming AI chatbot via Lovable AI Gateway (`google/gemini-3-flash-preview`). System prompt qualifies the visitor, collects contact details, and calls a `save_lead` tool when ready.
- `qualify-lead` — runs on every form/chat submission: AI scores intent (0–100), generates a 1-line summary, drafts a personalized reply, then writes to DB and triggers WhatsApp.
- `send-whatsapp` — sends two messages via Twilio WhatsApp:
  1. Notification to owner (+917597347677) with full lead + AI score
  2. Auto-reply to the lead with the AI-drafted welcome message

### 3. Frontend
- **Floating AI chatbot widget** (bottom-right, replaces/sits beside WhatsApp FAB) — streaming responses, markdown render, mobile-friendly
- **Smart form** — existing `ConsultationSection` rewired to call `qualify-lead` instead of the placeholder Google Script; keeps zod validation
- **`/admin` route** — protected by auth + admin role check
  - Login page (`/auth`)
  - Dashboard: leads table with score badge, AI summary, status dropdown, notes, search/filter, click-to-WhatsApp
- Header: small "Admin" link only visible when logged in

### 4. Integrations needed
- **Twilio** connector (for sending WhatsApp from the server). Requires a Twilio account with WhatsApp sender enabled. I'll guide you through connecting it.
- **Lovable AI** (auto-enabled with Cloud) — powers the chatbot and lead qualification.

### 5. After deploy
- You log in at `/auth` → I grant your account the `admin` role via SQL → you see the dashboard.
- Every new lead (chat or form) → saved to DB + WhatsApp ping to you + auto-reply to the lead.

### Technical notes
- AI tool-calling used for structured lead extraction (no JSON-in-prompt hacks).
- All WhatsApp/AI calls happen server-side; no secrets in client code.
- Streaming SSE for the chatbot, line-by-line parsing.
- Zod validation on every edge function input.

Shall I proceed? I'll start by enabling Lovable Cloud and connecting Twilio.