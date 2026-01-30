import { useEffect, useRef, useCallback } from 'react';
import { useScrollProgress } from '@/contexts/ScrollContext';

interface UseScrollXPOptions {
  onXPGain?: (sectionId: string, xpAmount: number) => void;
  onSectionUnlock?: (sectionId: string) => void;
}

// Map scroll sections to skill node IDs with unlock thresholds
const SECTION_TO_SKILL_MAP: Record<string, { skills: string[]; unlockThreshold: number }> = {
  hero: { skills: ['core'], unlockThreshold: 0 },
  about: { skills: ['core'], unlockThreshold: 0.05 },
  galaxy: { skills: ['cs-basics', 'math-basics', 'finance-basics'], unlockThreshold: 0.15 },
  'skill-tree': { skills: ['algorithms', 'data-structures'], unlockThreshold: 0.25 },
  'living-math': { skills: ['calculus', 'linear-algebra'], unlockThreshold: 0.35 },
  skills: { skills: ['statistics'], unlockThreshold: 0.45 },
  projects: { skills: ['system-design', 'machine-learning'], unlockThreshold: 0.55 },
  experience: { skills: ['quant-analysis'], unlockThreshold: 0.65 },
  education: { skills: ['optimization'], unlockThreshold: 0.75 },
  certificates: { skills: ['risk-management'], unlockThreshold: 0.85 },
  hobbies: { skills: ['portfolio-theory'], unlockThreshold: 0.9 },
  contact: { skills: [], unlockThreshold: 0.95 },
};

// XP thresholds for skill unlocking
const XP_UNLOCK_THRESHOLD = 75;
const XP_PER_SCROLL_TICK = 5;
const XP_FIRST_VISIT_BONUS = 50;

export function useScrollXP({ onXPGain, onSectionUnlock }: UseScrollXPOptions = {}) {
  const { progress, currentStage } = useScrollProgress();
  const lastProgress = useRef(0);
  const visitedSections = useRef<Set<string>>(new Set());
  const accumulatedXP = useRef<Record<string, number>>({});

  // Award XP to skills when scrolling
  const awardXP = useCallback((skillIds: string[], amount: number) => {
    skillIds.forEach(skillId => {
      const current = accumulatedXP.current[skillId] || 0;
      const newXP = current + amount;
      accumulatedXP.current[skillId] = newXP;
      
      // Notify about XP gain
      onXPGain?.(skillId, amount);
      
      // Check for unlock
      if (current < XP_UNLOCK_THRESHOLD && newXP >= XP_UNLOCK_THRESHOLD) {
        onSectionUnlock?.(skillId);
      }
    });
  }, [onXPGain, onSectionUnlock]);

  useEffect(() => {
    // Only trigger XP gain when scrolling down and passing thresholds
    const progressDelta = progress - lastProgress.current;
    
    if (progressDelta > 0.01) { // Scrolling down
      const sectionConfig = SECTION_TO_SKILL_MAP[currentStage];
      
      if (sectionConfig) {
        // Award XP for scrolling through this section
        awardXP(sectionConfig.skills, XP_PER_SCROLL_TICK);
        
        // First visit bonus
        if (!visitedSections.current.has(currentStage)) {
          visitedSections.current.add(currentStage);
          awardXP(sectionConfig.skills, XP_FIRST_VISIT_BONUS);
        }
      }
      
      lastProgress.current = progress;
    }
  }, [progress, currentStage, awardXP]);

  // Get unlock status for all skills
  const getSkillUnlockStatus = useCallback(() => {
    const status: Record<string, { xp: number; unlocked: boolean }> = {};
    
    Object.values(SECTION_TO_SKILL_MAP).forEach(({ skills }) => {
      skills.forEach(skillId => {
        const xp = accumulatedXP.current[skillId] || 0;
        status[skillId] = {
          xp,
          unlocked: xp >= XP_UNLOCK_THRESHOLD,
        };
      });
    });
    
    return status;
  }, []);

  return {
    currentSection: currentStage,
    visitedSections: Array.from(visitedSections.current),
    getSkillUnlockStatus,
    totalVisitedSections: visitedSections.current.size,
  };
}

// Hook to automatically unlock skills in the skill tree context
export function useAutoSkillUnlock(
  unlockSkill: (nodeId: string) => void,
  addXp: (nodeId: string, amount: number) => void
) {
  const handleXPGain = useCallback((skillId: string, amount: number) => {
    addXp(skillId, amount);
  }, [addXp]);

  const handleSectionUnlock = useCallback((skillId: string) => {
    // Small delay for visual effect
    setTimeout(() => {
      unlockSkill(skillId);
    }, 300);
  }, [unlockSkill]);

  return useScrollXP({
    onXPGain: handleXPGain,
    onSectionUnlock: handleSectionUnlock,
  });
}
