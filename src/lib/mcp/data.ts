/**
 * Public portfolio content exposed over MCP.
 * Derived from src/data/profile.ts so it always matches the site.
 */
import * as site from "../../data/profile";
import { themeConfig } from '../../data/themes';

export const profile = {
  name: site.profile.name,
  headline: site.profile.title,
  availability: site.profile.availability,
  location: site.profile.location,
  education:
    "University of Alabama at Birmingham: B.S. Mathematics (Applied Math & Scientific Computation) and B.A. Computer Science, Finance minor, expected May 2027. GPA 3.51.",
  focus: "Full-stack engineering, data analytics, and quantitative finance.",
  links: { linkedin: site.profile.linkedin, github: site.profile.github, resume: site.RESUME_URL },
  email: site.profile.email,
  summary: site.profile.summary,
};

export const experience = site.experience.map((e) => ({
  role: e.role,
  company: e.company,
  period: e.period,
  highlights: e.points,
  stack: e.stack,
}));

export const projects = site.projects.map((p) => ({
  name: p.name,
  kind: p.subtitle,
  problem: p.subtitle,
  solution: p.points.join(" "),
  tech: p.stack,
  repo: p.link ?? null,
}));

export const skills = site.skills.map((g) => ({ category: g.group, items: g.items }));

export const certifications = site.certifications;

export const sections = ["Hero", "About", "Experience", "Projects", "Skills", "Education", "Contact", "Lab"];

export const themes = Object.values(themeConfig).map(theme => theme.name);
