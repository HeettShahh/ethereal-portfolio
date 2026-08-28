import { defineTool } from "@lovable.dev/mcp-js";
import { profile, sections, themes } from "../data";

export default defineTool({
  name: "get_profile",
  title: "Get profile",
  description:
    "Get Heet Shah's public profile: headline, education, focus, summary, social links, plus the portfolio's sections and themes.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const payload = { profile, sections, themes };
    return {
      content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
      structuredContent: payload,
    };
  },
});
