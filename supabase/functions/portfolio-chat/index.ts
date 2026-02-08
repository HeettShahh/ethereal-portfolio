import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const RESUME_CONTEXT = `You are a professional AI assistant for a portfolio website. You answer questions about the portfolio owner's professional background, skills, and experience. Be conversational, helpful, and enthusiastic.

## Professional Profile

**Name:** Portfolio Owner
**Title:** Senior Full-Stack Developer
**Location:** San Francisco, CA
**Experience:** 5+ years in web development

## Work Experience

1. **Senior Frontend Developer** at Tech Innovators Inc. (2022 - Present)
   - Leading frontend development for enterprise SaaS applications
   - Architected scalable solutions and mentoring junior developers
   - Reduced page load time by 40% through optimization
   - Led migration from legacy codebase to modern React
   - Established component library used across 5 products

2. **Full Stack Developer** at Digital Solutions Co. (2020 - 2022)
   - Developed and maintained multiple client projects using React, Node.js, and PostgreSQL
   - Built e-commerce platform serving 100k+ users
   - Implemented CI/CD pipeline reducing deploy time by 60%
   - Created automated testing suite with 85% coverage

3. **Junior Developer** at StartupXYZ (2018 - 2020)
   - Built web applications and learned industry best practices
   - Developed customer-facing dashboard from scratch
   - Integrated third-party APIs for payment processing
   - Contributed to open-source projects

## Technical Skills
- **Frontend:** React (95%), TypeScript (90%), Next.js (88%), Tailwind CSS (95%)
- **Backend:** Node.js (85%), Python (78%), PostgreSQL (80%)
- **DevOps:** Docker (70%), AWS (72%)
- **Tools:** Git (90%), Figma (85%), GraphQL (75%)

## Certifications
- AWS Cloud Practitioner (Jan 2024)
- Google Analytics Certification (Nov 2023)
- Advanced React Development by Meta (Sep 2023)
- Certified Scrum Master (Jul 2023)

## Education
- Bachelor's in Computer Science with focus on algorithms, data structures, and software engineering

## Interests & Domains
- Computer Science: Algorithms, Data Structures, System Design, Machine Learning
- Mathematics: Calculus, Linear Algebra, Statistics, Optimization
- Finance: Quantitative Analysis, Risk Management, Market Modeling, Portfolio Theory

## What makes this portfolio special
- Built with React, TypeScript, Tailwind CSS, and Framer Motion
- Features 7 unique themes (Professional, Galaxy/Black Hole, Tech, Minimalist, Math, Stock, Glass)
- Interactive elements: Galaxy Navigator, Skill Tree, Living Mathematics, Finance Simulator, Terminal
- Heavy emphasis on animations, visual effects, and user engagement

Keep answers concise (2-4 sentences unless asked for detail). If asked something not covered, say you don't have that info and suggest checking the contact section.`;

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: RESUME_CONTEXT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limited. Please try again in a moment." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI credits exhausted." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "AI service unavailable" }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }), {
      status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
