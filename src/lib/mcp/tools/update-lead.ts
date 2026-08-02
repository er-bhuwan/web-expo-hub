import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "update_lead",
  title: "Update lead",
  description:
    "Update a lead's pipeline status and/or internal notes. Provide at least one of status or notes.",
  inputSchema: {
    id: z.string().uuid().describe("The lead id."),
    status: z
      .enum(["new", "contacted", "qualified", "won", "lost"])
      .optional()
      .describe("New pipeline status."),
    notes: z.string().max(4000).optional().describe("Replaces the internal notes for this lead."),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  handler: async ({ id, status, notes }, ctx) => {
    if (!ctx.isAuthenticated())
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    if (status === undefined && notes === undefined)
      return { content: [{ type: "text", text: "Provide status and/or notes to update." }], isError: true };
    const supabase = supabaseForUser(ctx);
    const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (status !== undefined) patch.status = status;
    if (notes !== undefined) patch.notes = notes;
    const { data, error } = await supabase.from("leads").update(patch).eq("id", id).select().maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    if (!data)
      return {
        content: [{ type: "text", text: `No lead updated — id ${id} not found or not permitted.` }],
        isError: true,
      };
    return {
      content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
      structuredContent: { lead: data },
    };
  },
});