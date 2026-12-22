import { describe, it, expect } from 'vitest';
import { profile, experience, projects, skills } from '@/data/profile';
import { experience as agentExperience } from '@/lib/mcp/data';
import { portfolioData } from '../../supabase/functions/_shared/portfolio-data';

describe('verified career facts across portfolio channels', () => {
  it('records the research role from November 2026 with all supplied measurements', () => {
    const role = experience.find(e => e.role === 'Undergraduate Research Assistant');
    expect(role?.company).toBe('Banaszak Holl Lab, UAB School of Engineering');
    expect(role?.period).toBe('Nov 2026 – Present');
    const details = role?.points.join(' ');
    for (const fact of ['24 values', 'F1 reference table', '3.58 to 5.35 µm', '5.70 µm', 'seven test fields', 'D10', 'D50', 'D90', 'SPAN', 'GSD', 'Advair Diskus', 'Wixela Inhub']) expect(details).toContain(fact);
  });
  it('ends tutoring in December 2026 without changing availability', () => {
    expect(experience.find(e => e.role.includes('Tutor'))?.period).toBe('Aug 2025 – Dec 2026');
    expect(profile.availability).toContain('full-time');
    expect(profile.availability).toContain('anywhere in the USA');
  });
  it('keeps the assistant snapshot synchronized with the website', () => {
    expect(portfolioData.profile).toEqual(profile);
    expect(portfolioData.experience).toEqual(experience);
    expect(portfolioData.projects).toEqual(projects);
    expect(portfolioData.skills).toEqual(skills);
  });
  it('exposes exactly the website experience facts to outside assistants', () => {
    expect(agentExperience).toEqual(experience.map(e => ({ role: e.role, company: e.company, period: e.period, highlights: e.points, stack: e.stack })));
  });
  it('uses the new resume dates for ISS and retains the ended Kolossos engagement', () => {
    expect(experience.find(e => e.company === 'The International Sibling Society')?.period).toBe('Jun 2026 – Aug 2026');
    expect(experience.find(e => e.role === 'Associate Software Engineer')?.period).toBe('Sep 2026');
  });
});
