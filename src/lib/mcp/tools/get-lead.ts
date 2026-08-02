import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "get_lead",
  title: "Get lead",
  description:
    "Fetch one lead by id, including its AI qualification fields and the chatbot conversation transcript when the lead came from the chatbot.",
  inputSchema: { id: z.string().uuid().describe("The lead id.") },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ id }, ctx) => {
    if (!ctx.isAuthenticated())
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    const supabase = supabaseForUser(ctx);
    const { data: lead, error } = await supabase.from("leads").select("*").eq("id", id).maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    if (!lead) return { content: [{ type: "text", text: `No lead found with id ${id}` }], isError: true };

    let transcript: { role: string; content: string; created_at: string }[] = [];
    if (lead.conversation_id) {
      const { data: msgs } = await supabase
        .from("chat_messages")
        .select("role,content,created_at")
        .eq("conversation_id", lead.conversation_id)
        .order("created_at", { ascending: true });
      transcript = msgs ?? [];
    }
    return {
      content: [{ type: "text", text: JSON.stringify({ lead, transcript }, null, 2) }],
      structuredContent: { lead, transcript },
    };
  },
});