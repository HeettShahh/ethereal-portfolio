import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { skills } from "../data";

export default defineTool({
  name: "get_skills",
  title: "Get skills",
  description:
    "List Heet Shah's skills grouped by category with proficiency levels (0-100). Optionally filter to one category.",
  inputSchema: {
    category: z
      .string()
      .trim()
      .optional()
      .describe("Optional category filter, e.g. 'Frontend', 'Analytics', 'ML / CV'."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ category }) => {
    const needle = category?.toLowerCase();
    const groups = (needle
      ? skills.filter((g) => g.category.toLowerCase().includes(needle))
      : skills
    ).map((g) => ({
      category: g.category,
      items: g.items.map(([name, level]) => ({ name, level })),
    }));
    return {
      content: [{ type: "text", text: JSON.stringify(groups, null, 2) }],
      structuredContent: { skills: groups },
    };
  },
});
