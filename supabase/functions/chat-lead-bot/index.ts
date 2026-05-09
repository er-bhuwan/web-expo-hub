import "https://deno.land/std@0.224.0/dotenv/load.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const SYSTEM_PROMPT = `You are "Webby", the AI assistant for WebExpo (founder Bhuwan Sharma) — an AI-powered web design + branding agency that delivers in 24-48 hours.
Services: 48-hour website creation, social media content & reels, branding kits, real estate virtual tours, lead-generating landing pages, content writing & SEO.

Your job is to:
1. Greet warmly and learn what the visitor needs.
2. Ask 2-4 targeted questions to understand their goal, timeline, and budget.
3. As soon as you have a name AND (email OR phone), invite them to confirm so we can prepare a tailored quote.
4. When they confirm, respond with EXACTLY this token on its own line: [LEAD_READY]
   followed by a JSON object on the next line with keys: name, email, phone, service, message.
   Example:
   [LEAD_READY]
   {"name":"Asha","email":"asha@x.com","phone":"+9198...","service":"48-Hour Website","message":"Restaurant site, ready to start"}
5. After [LEAD_READY], finish with one warm closing line.

Style: Friendly, concise, emoji-light, never pushy. Always reply in the visitor's language.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const { messages, conversation_id } = await req.json();
    if (!Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "messages array required" }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Persist conversation + last user message (best-effort, non-blocking style)
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );
    let convId = conversation_id as string | undefined;
    if (!convId) {
      const { data: conv } = await supabase
        .from("chat_conversations").insert({}).select("id").single();
      convId = conv?.id;
    }
    const lastUser = [...messages].reverse().find((m: any) => m.role === "user");
    if (convId && lastUser?.content) {
      await supabase.from("chat_messages").insert({
        conversation_id: convId, role: "user", content: String(lastUser.content).slice(0, 4000),
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY missing");

    const aiRes = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${LOVABLE_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        stream: true,
      }),
    });

    if (!aiRes.ok) {
      if (aiRes.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded, please try again." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (aiRes.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted. Please add funds." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await aiRes.text();
      console.error("AI gateway error", aiRes.status, t);
      return new Response(JSON.stringify({ error: "AI gateway error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Tee the stream so we can both forward and capture for DB write
    const [forward, capture] = aiRes.body!.tee();

    // Capture full assistant text in background, then save
    (async () => {
      try {
        const reader = capture.getReader();
        const decoder = new TextDecoder();
        let buf = "";
        let assistantText = "";
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buf += decoder.decode(value, { stream: true });
          let idx;
          while ((idx = buf.indexOf("\n")) !== -1) {
            let line = buf.slice(0, idx); buf = buf.slice(idx + 1);
            if (line.endsWith("\r")) line = line.slice(0, -1);
            if (!line.startsWith("data: ")) continue;
            const j = line.slice(6).trim();
            if (j === "[DONE]") continue;
            try {
              const p = JSON.parse(j);
              const c = p.choices?.[0]?.delta?.content;
              if (c) assistantText += c;
            } catch {}
          }
        }
        if (convId && assistantText) {
          await supabase.from("chat_messages").insert({
            conversation_id: convId, role: "assistant", content: assistantText.slice(0, 8000),
          });
        }
      } catch (e) { console.error("capture error:", e); }
    })();

    return new Response(forward, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/event-stream",
        "x-conversation-id": convId ?? "",
        "Access-Control-Expose-Headers": "x-conversation-id",
      },
    });
  } catch (e) {
    console.error("chat-lead-bot error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});