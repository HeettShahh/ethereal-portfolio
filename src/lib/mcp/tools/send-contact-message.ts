import { ToolError, defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseAnon } from "../supabase";

export default defineTool({
  name: "send_contact_message",
  title: "Send a contact message",
  description:
    "Send Heet Shah a message through the portfolio contact form. Use only with details the person explicitly provided.",
  inputSchema: {
    name: z.string().trim().describe("Sender's name."),
    email: z.string().trim().describe("Sender's email address."),
    message: z.string().trim().describe("Message body."),
  },
  annotations: { readOnlyHint: false, destructiveHint: false, openWorldHint: false },
  handler: async ({ name, email, message }) => {
    if (!name || !email || !message) {
      throw new ToolError("name, email, and message are all required.");
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new ToolError("email must be a valid email address.");
    }
    if (message.length > 5000) {
      throw new ToolError("message must be 5000 characters or fewer.");
    }

    const supabase = supabaseAnon();
    const { error } = await supabase
      .from("contact_messages")
      .insert({ name, email, message });

    if (error) {
      return { content: [{ type: "text", text: error.message }], isError: true };
    }
    return {
      content: [{ type: "text", text: "Message sent to Heet Shah." }],
      structuredContent: { sent: true },
    };
  },
});
