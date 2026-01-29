import React, { createContext, useContext, useEffect, useState, useRef, useCallback } from 'react';
import { useScroll, useMotionValueEvent, MotionValue } from 'framer-motion';

export interface ScrollStage {
  id: string;
  name: string;
  progress: number; // 0-1 when this stage should be active
  unlocked: boolean;
}

interface ScrollContextType {
  scrollProgress: number; // 0-1 global scroll progress
  scrollY: MotionValue<number>;
  scrollYProgress: MotionValue<number>;
  currentStage: string;
  stages: ScrollStage[];
  velocity: number;
  direction: 'up' | 'down' | 'idle';
  isScrolling: boolean;
  scrollToStage: (stageId: string) => void;
  registerStage: (stage: Omit<ScrollStage, 'unlocked'>) => void;
}

const ScrollContext = createContext<ScrollContextType | undefined>(undefined);

const DEFAULT_STAGES: Omit<ScrollStage, 'unlocked'>[] = [
  { id: 'hero', name: 'Entry', progress: 0 },
  { id: 'about', name: 'About', progress: 0.1 },
  { id: 'skills', name: 'Skills', progress: 0.2 },
  { id: 'projects', name: 'Projects', progress: 0.35 },
  { id: 'experience', name: 'Experience', progress: 0.5 },
  { id: 'education', name: 'Education', progress: 0.6 },
  { id: 'certificates', name: 'Certificates', progress: 0.7 },
  { id: 'hobbies', name: 'Hobbies', progress: 0.8 },
  { id: 'contact', name: 'Contact', progress: 0.9 },
];

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [velocity, setVelocity] = useState(0);
  const [direction, setDirection] = useState<'up' | 'down' | 'idle'>('idle');
  const [isScrolling, setIsScrolling] = useState(false);
  const [stages, setStages] = useState<ScrollStage[]>(
    DEFAULT_STAGES.map(s => ({ ...s, unlocked: s.progress === 0 }))
  );
  const [currentStage, setCurrentStage] = useState('hero');
  
  const lastScrollY = useRef(0);
  const scrollTimeout = useRef<NodeJS.Timeout>();
  
  const { scrollY, scrollYProgress } = useScroll();

  // Track scroll progress
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setScrollProgress(latest);
    
    // Calculate velocity and direction
    const currentY = scrollY.get();
    const delta = currentY - lastScrollY.current;
    setVelocity(Math.abs(delta));
    setDirection(delta > 0 ? 'down' : delta < 0 ? 'up' : 'idle');
    lastScrollY.current = currentY;
    
    // Update scrolling state
    setIsScrolling(true);
    if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    scrollTimeout.current = setTimeout(() => {
      setIsScrolling(false);
      setDirection('idle');
    }, 150);
    
    // Unlock stages based on progress
    setStages(prev => prev.map(stage => ({
      ...stage,
      unlocked: latest >= stage.progress - 0.05
    })));
    
    // Determine current stage
    const reversedStages = [...stages].reverse();
    const active = reversedStages.find(s => latest >= s.progress - 0.02);
    if (active) setCurrentStage(active.id);
  });

  const scrollToStage = useCallback((stageId: string) => {
    const element = document.getElementById(stageId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const registerStage = useCallback((stage: Omit<ScrollStage, 'unlocked'>) => {
    setStages(prev => {
      if (prev.find(s => s.id === stage.id)) return prev;
      return [...prev, { ...stage, unlocked: scrollProgress >= stage.progress }].sort((a, b) => a.progress - b.progress);
    });
  }, [scrollProgress]);

  return (
    <ScrollContext.Provider value={{
      scrollProgress,
      scrollY,
      scrollYProgress,
      currentStage,
      stages,
      velocity,
      direction,
      isScrolling,
      scrollToStage,
      registerStage,
    }}>
      {children}
    </ScrollContext.Provider>
  );
}

export function useScrollContext() {
  const context = useContext(ScrollContext);
  if (context === undefined) {
    throw new Error('useScrollContext must be used within a ScrollProvider');
  }
  return context;
}

// Alias for convenience - includes both progress and currentStage
export function useScrollProgress() {
  const context = useScrollContext();
  return {
    progress: context.scrollProgress,
    currentStage: context.currentStage,
    velocity: context.velocity,
    direction: context.direction,
    isScrolling: context.isScrolling,
  };
}
