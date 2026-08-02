import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_leads",
  title: "List leads",
  description:
    "List captured leads (name, contact, service, AI score/summary, status), newest first. Optionally filter by status or source and search by name/email/phone.",
  inputSchema: {
    status: z
      .enum(["new", "contacted", "qualified", "won", "lost"])
      .optional()
      .describe("Only return leads with this status."),
    source: z.enum(["chatbot", "form"]).optional().describe("Only return leads from this source."),
    search: z.string().trim().min(1).optional().describe("Match name, email, or phone."),
    limit: z.number().int().min(1).max(100).optional().describe("Max rows (default 20)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ status, source, search, limit }, ctx) => {
    if (!ctx.isAuthenticated())
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    const supabase = supabaseForUser(ctx);
    let query = supabase
      .from("leads")
      .select(
        "id,name,email,phone,service,message,source,status,ai_score,ai_summary,ai_intent,notes,created_at",
      )
      .order("created_at", { ascending: false })
      .limit(limit ?? 20);
    if (status) query = query.eq("status", status);
    if (source) query = query.eq("source", source);
    if (search) query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%,phone.ilike.%${search}%`);
    const { data, error } = await query;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return {
      content: [{ type: "text", text: JSON.stringify(data ?? [], null, 2) }],
      structuredContent: { leads: data ?? [], count: data?.length ?? 0 },
    };
  },
});