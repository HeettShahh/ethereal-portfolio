import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { projects } from "../data";

export default defineTool({
  name: "get_projects",
  title: "Get projects",
  description:
    "List Heet Shah's projects with the problem, solution, tech stack, and repository link. Optionally filter by a keyword matched against name, problem, solution, and tech.",
  inputSchema: {
    query: z
      .string()
      .trim()
      .optional()
      .describe("Optional keyword filter, e.g. 'YOLOv8' or 'logistics'."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query }) => {
    const needle = query?.toLowerCase();
    const results = needle
      ? projects.filter((p) =>
          [p.name, p.problem, p.solution, p.tech.join(" "), p.kind]
            .join(" ")
            .toLowerCase()
            .includes(needle),
        )
      : projects;
    return {
      content: [{ type: "text", text: JSON.stringify(results, null, 2) }],
      structuredContent: { count: results.length, projects: results },
    };
  },
});
