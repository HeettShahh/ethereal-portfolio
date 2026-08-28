import { defineMcp } from "@lovable.dev/mcp-js";
import getProfileTool from "./tools/get-profile";
import getExperienceTool from "./tools/get-experience";
import getProjectsTool from "./tools/get-projects";
import getSkillsTool from "./tools/get-skills";
import sendContactMessageTool from "./tools/send-contact-message";

export default defineMcp({
  name: "ethereal-portfolio",
  title: "Ethereal Portfolio",
  version: "0.1.0",
  instructions:
    "Public tools for Heet Shah's portfolio. Use `get_profile` for the bio, education, and links; `get_experience` for roles and achievements; `get_projects` (optionally filtered) for project details and repos; `get_skills` for proficiency levels; and `send_contact_message` to reach out. All content is public portfolio data.",
  tools: [
    getProfileTool,
    getExperienceTool,
    getProjectsTool,
    getSkillsTool,
    sendContactMessageTool,
  ],
});
