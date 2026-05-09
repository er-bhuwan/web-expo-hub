import "https://deno.land/std@0.224.0/dotenv/load.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

interface LeadInput {
  name: string;
  email?: string;
  phone?: string;
  service?: string;
  message?: string;
  source?: "form" | "chatbot";
  conversation_id?: string;
}

function validate(body: any): { ok: true; data: LeadInput } | { ok: false; error: string } {
  if (!body || typeof body !== "object") return { ok: false, error: "Invalid body" };
  const name = String(body.name ?? "").trim();
  if (!name || name.length > 100) return { ok: false, error: "Name required (max 100)" };
  const email = body.email ? String(body.email).trim().slice(0, 200) : undefined;
  const phone = body.phone ? String(body.phone).trim().slice(0, 30) : undefined;
  const service = body.service ? String(body.service).trim().slice(0, 100) : undefined;
  const message = body.message ? String(body.message).trim().slice(0, 2000) : undefined;
  const source = body.source === "chatbot" ? "chatbot" : "form";
  const conversation_id = body.conversation_id ? String(body.conversation_id) : undefined;
  if (!email && !phone) return { ok: false, error: "Email or phone required" };
  return { ok: true, data: { name, email, phone, service, message, source, conversation_id } };
}

async function qualifyWithAI(lead: LeadInput) {
  const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
  if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY missing");

  const sys = `You qualify website leads for WebExpo (a fast website + branding agency, 24-48h delivery, owner: Bhuwan Sharma, +91 7597347677).
Score the lead's intent 0-100 (100 = ready to pay now).
Return a one-sentence summary, the inferred intent (e.g. "Website MVP", "Logo design", "SEO help"),
and a friendly, personalized 2-3 sentence WhatsApp reply that opens the conversation, mentions their name and service, and proposes next step.`;

  const tools = [{
    type: "function",
    function: {
      name: "save_qualification",
      description: "Return the AI qualification of the lead",
      parameters: {
        type: "object",
        properties: {
          score: { type: "integer", minimum: 0, maximum: 100 },
          intent: { type: "string" },
          summary: { type: "string" },
          reply: { type: "string" },
        },
        required: ["score", "intent", "summary", "reply"],
        additionalProperties: false,
      },
    },
  }];

  const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${LOVABLE_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "google/gemini-3-flash-preview",
      messages: [
        { role: "system", content: sys },
        { role: "user", content: JSON.stringify(lead) },
      ],
      tools,
      tool_choice: { type: "function", function: { name: "save_qualification" } },
    }),
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(`AI gateway ${res.status}: ${t}`);
  }
  const data = await res.json();
  const args = data.choices?.[0]?.message?.tool_calls?.[0]?.function?.arguments;
  if (!args) throw new Error("AI returned no qualification");
  return JSON.parse(args) as { score: number; intent: string; summary: string; reply: string };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  try {
    const body = await req.json();
    const v = validate(body);
    if (!v.ok) {
      return new Response(JSON.stringify({ error: v.error }), {
        status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }
    const lead = v.data;

    let qual: { score: number; intent: string; summary: string; reply: string };
    try {
      qual = await qualifyWithAI(lead);
    } catch (e) {
      console.error("AI qualify failed:", e);
      qual = { score: 50, intent: lead.service ?? "General", summary: lead.message?.slice(0, 140) ?? "New lead", reply: `Hi ${lead.name}, thanks for reaching out to WebExpo! I'll get back to you shortly with a tailored plan.` };
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    const { data: inserted, error } = await supabase.from("leads").insert({
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      service: lead.service,
      message: lead.message,
      source: lead.source,
      conversation_id: lead.conversation_id ?? null,
      ai_score: qual.score,
      ai_intent: qual.intent,
      ai_summary: qual.summary,
      ai_reply: qual.reply,
    }).select().single();

    if (error) {
      console.error("DB insert error:", error);
      return new Response(JSON.stringify({ error: "DB error" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Build click-to-WhatsApp links the client can open
    const ownerNumber = "917597347677";
    const ownerMsg = `🔔 *New Lead* (Score: ${qual.score}/100)
👤 ${lead.name}
📧 ${lead.email ?? "-"}
📱 ${lead.phone ?? "-"}
🎯 ${lead.service ?? "-"}
💬 ${lead.message ?? "-"}

🤖 ${qual.summary}
Intent: ${qual.intent}`;
    const ownerWa = `https://wa.me/${ownerNumber}?text=${encodeURIComponent(ownerMsg)}`;

    let leadWa: string | null = null;
    if (lead.phone) {
      const cleaned = lead.phone.replace(/[^0-9]/g, "");
      if (cleaned.length >= 10) {
        leadWa = `https://wa.me/${cleaned}?text=${encodeURIComponent(qual.reply)}`;
      }
    }

    return new Response(JSON.stringify({ lead: inserted, qualification: qual, ownerWa, leadWa }), {
      status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("qualify-lead error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});