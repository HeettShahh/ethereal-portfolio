import { useEffect, useRef } from 'react';
import { useScrollProgress } from '@/contexts/ScrollContext';

interface UseScrollXPOptions {
  onXPGain?: (sectionId: string, xpAmount: number) => void;
  sections?: string[];
}

// Map scroll sections to skill node IDs
const SECTION_TO_SKILL_MAP: Record<string, string[]> = {
  hero: ['core'],
  about: ['core'],
  galaxy: ['cs-basics', 'math-basics', 'finance-basics'],
  'skill-tree': ['algorithms', 'data-structures'],
  skills: ['calculus', 'linear-algebra', 'statistics'],
  projects: ['system-design', 'machine-learning'],
  experience: ['quant-analysis', 'risk-management'],
  education: ['optimization'],
  certificates: ['portfolio-theory'],
};

export function useScrollXP({ onXPGain }: UseScrollXPOptions = {}) {
  const { progress, currentStage } = useScrollProgress();
  const lastProgress = useRef(0);
  const unlockedSections = useRef<Set<string>>(new Set());

  useEffect(() => {
    // Only trigger XP gain when scrolling down and passing thresholds
    if (progress > lastProgress.current) {
      const progressDelta = progress - lastProgress.current;
      
      // Award XP every 5% of scroll progress
      if (progressDelta >= 0.05) {
        const skills = SECTION_TO_SKILL_MAP[currentStage] || [];
        skills.forEach(skillId => {
          onXPGain?.(skillId, 10);
        });
        lastProgress.current = progress;
      }
      
      // Track section visits for unlocking
      if (!unlockedSections.current.has(currentStage)) {
        unlockedSections.current.add(currentStage);
        const skills = SECTION_TO_SKILL_MAP[currentStage] || [];
        skills.forEach(skillId => {
          onXPGain?.(skillId, 25); // Bonus XP for first visit
        });
      }
    }
  }, [progress, currentStage, onXPGain]);

  return {
    currentSection: currentStage,
    visitedSections: Array.from(unlockedSections.current),
  };
}
