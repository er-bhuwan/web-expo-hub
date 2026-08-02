import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listLeadsTool from "./tools/list-leads";
import getLeadTool from "./tools/get-lead";
import updateLeadTool from "./tools/update-lead";
import leadStatsTool from "./tools/lead-stats";

const projectRef = import.meta.env.VITE_SUPABASE_PROJECT_ID ?? "project-ref-unset";

export default defineMcp({
  name: "digital-growth-studio",
  title: "Digital Growth Studio",
  version: "0.1.0",
  instructions:
    "Tools for the WebExpo lead pipeline. Use `list_leads` to browse or search leads, `get_lead` for full detail plus the chatbot transcript, `update_lead` to change status or notes, and `lead_stats` for pipeline totals. All tools act as the signed-in user.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [listLeadsTool, getLeadTool, updateLeadTool, leadStatsTool],
});