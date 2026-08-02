import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "lead_stats",
  title: "Lead stats",
  description:
    "Summarize the lead pipeline: totals by status and source, average AI score, and leads created in the last N days.",
  inputSchema: {
    days: z.number().int().min(1).max(365).optional().describe("Window for recent leads (default 30)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ days }, ctx) => {
    if (!ctx.isAuthenticated())
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    const supabase = supabaseForUser(ctx);
    const { data, error } = await supabase.from("leads").select("status,source,ai_score,created_at");
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    const rows = data ?? [];
    const window = days ?? 30;
    const since = Date.now() - window * 24 * 60 * 60 * 1000;

    const byStatus: Record<string, number> = {};
    const bySource: Record<string, number> = {};
    let scoreSum = 0;
    let scored = 0;
    let recent = 0;
    for (const row of rows) {
      byStatus[row.status] = (byStatus[row.status] ?? 0) + 1;
      bySource[row.source] = (bySource[row.source] ?? 0) + 1;
      if (typeof row.ai_score === "number") {
        scoreSum += row.ai_score;
        scored += 1;
      }
      if (new Date(row.created_at).getTime() >= since) recent += 1;
    }
    const stats = {
      total: rows.length,
      byStatus,
      bySource,
      averageAiScore: scored ? Math.round((scoreSum / scored) * 10) / 10 : null,
      recent: { days: window, count: recent },
    };
    return {
      content: [{ type: "text", text: JSON.stringify(stats, null, 2) }],
      structuredContent: stats,
    };
  },
});