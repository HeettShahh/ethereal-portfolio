import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

export interface SkillNode {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'cs' | 'math' | 'finance' | 'core';
  level: number; // 0 = root, 1, 2, 3 = deeper specializations
  xp: number; // Experience points earned
  maxXp: number; // XP needed to unlock
  unlocked: boolean;
  prerequisites: string[]; // IDs of required skills
  position: { x: number; y: number };
  achievements?: Achievement[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  earnedAt?: Date;
}

interface SkillTreeContextType {
  nodes: SkillNode[];
  achievements: Achievement[];
  totalXp: number;
  unlockedCount: number;
  unlockSkill: (nodeId: string) => void;
  addXp: (nodeId: string, amount: number) => void;
  earnAchievement: (achievementId: string) => void;
  getNode: (nodeId: string) => SkillNode | undefined;
  canUnlock: (nodeId: string) => boolean;
  selectedNode: string | null;
  setSelectedNode: (nodeId: string | null) => void;
}

const SkillTreeContext = createContext<SkillTreeContextType | undefined>(undefined);

const INITIAL_NODES: SkillNode[] = [
  // Core node (center)
  {
    id: 'core',
    name: 'Foundation',
    description: 'The starting point of all knowledge',
    icon: 'Sparkles',
    category: 'core',
    level: 0,
    xp: 100,
    maxXp: 100,
    unlocked: true,
    prerequisites: [],
    position: { x: 50, y: 50 },
  },
  
  // CS Branch
  {
    id: 'cs-basics',
    name: 'Programming',
    description: 'Fundamentals of coding and software development',
    icon: 'Code',
    category: 'cs',
    level: 1,
    xp: 80,
    maxXp: 100,
    unlocked: true,
    prerequisites: ['core'],
    position: { x: 25, y: 30 },
  },
  {
    id: 'algorithms',
    name: 'Algorithms',
    description: 'Problem-solving patterns and computational thinking',
    icon: 'GitBranch',
    category: 'cs',
    level: 2,
    xp: 60,
    maxXp: 100,
    unlocked: false,
    prerequisites: ['cs-basics'],
    position: { x: 10, y: 15 },
  },
  {
    id: 'data-structures',
    name: 'Data Structures',
    description: 'Efficient organization and storage of data',
    icon: 'Database',
    category: 'cs',
    level: 2,
    xp: 45,
    maxXp: 100,
    unlocked: false,
    prerequisites: ['cs-basics'],
    position: { x: 25, y: 10 },
  },
  {
    id: 'system-design',
    name: 'System Design',
    description: 'Architecture of scalable distributed systems',
    icon: 'Server',
    category: 'cs',
    level: 3,
    xp: 30,
    maxXp: 100,
    unlocked: false,
    prerequisites: ['algorithms', 'data-structures'],
    position: { x: 5, y: 35 },
  },
  {
    id: 'machine-learning',
    name: 'Machine Learning',
    description: 'Algorithms that learn from data',
    icon: 'Brain',
    category: 'cs',
    level: 3,
    xp: 25,
    maxXp: 100,
    unlocked: false,
    prerequisites: ['algorithms'],
    position: { x: 15, y: 45 },
  },
  
  // Math Branch
  {
    id: 'math-basics',
    name: 'Mathematics',
    description: 'The language of logic and patterns',
    icon: 'Calculator',
    category: 'math',
    level: 1,
    xp: 75,
    maxXp: 100,
    unlocked: true,
    prerequisites: ['core'],
    position: { x: 75, y: 30 },
  },
  {
    id: 'calculus',
    name: 'Calculus',
    description: 'Study of continuous change',
    icon: 'TrendingUp',
    category: 'math',
    level: 2,
    xp: 50,
    maxXp: 100,
    unlocked: false,
    prerequisites: ['math-basics'],
    position: { x: 85, y: 15 },
  },
  {
    id: 'linear-algebra',
    name: 'Linear Algebra',
    description: 'Vectors, matrices, and transformations',
    icon: 'Grid3X3',
    category: 'math',
    level: 2,
    xp: 40,
    maxXp: 100,
    unlocked: false,
    prerequisites: ['math-basics'],
    position: { x: 90, y: 35 },
  },
  {
    id: 'statistics',
    name: 'Statistics',
    description: 'Data analysis and probability theory',
    icon: 'BarChart3',
    category: 'math',
    level: 2,
    xp: 55,
    maxXp: 100,
    unlocked: false,
    prerequisites: ['math-basics'],
    position: { x: 75, y: 10 },
  },
  {
    id: 'optimization',
    name: 'Optimization',
    description: 'Finding the best solutions under constraints',
    icon: 'Target',
    category: 'math',
    level: 3,
    xp: 20,
    maxXp: 100,
    unlocked: false,
    prerequisites: ['calculus', 'linear-algebra'],
    position: { x: 95, y: 50 },
  },
  
  // Finance Branch
  {
    id: 'finance-basics',
    name: 'Finance',
    description: 'Understanding markets and value',
    icon: 'Wallet',
    category: 'finance',
    level: 1,
    xp: 70,
    maxXp: 100,
    unlocked: true,
    prerequisites: ['core'],
    position: { x: 50, y: 75 },
  },
  {
    id: 'quant-analysis',
    name: 'Quantitative Analysis',
    description: 'Mathematical models for financial markets',
    icon: 'LineChart',
    category: 'finance',
    level: 2,
    xp: 35,
    maxXp: 100,
    unlocked: false,
    prerequisites: ['finance-basics', 'statistics'],
    position: { x: 65, y: 85 },
  },
  {
    id: 'risk-management',
    name: 'Risk Management',
    description: 'Measuring and mitigating financial risk',
    icon: 'Shield',
    category: 'finance',
    level: 2,
    xp: 30,
    maxXp: 100,
    unlocked: false,
    prerequisites: ['finance-basics'],
    position: { x: 35, y: 85 },
  },
  {
    id: 'portfolio-theory',
    name: 'Portfolio Theory',
    description: 'Optimal asset allocation strategies',
    icon: 'PieChart',
    category: 'finance',
    level: 3,
    xp: 15,
    maxXp: 100,
    unlocked: false,
    prerequisites: ['quant-analysis', 'risk-management', 'optimization'],
    position: { x: 50, y: 95 },
  },
];

const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'first-unlock', name: 'First Steps', description: 'Unlock your first skill', icon: 'Footprints', earned: false },
  { id: 'cs-master', name: 'Code Warrior', description: 'Unlock all CS skills', icon: 'Swords', earned: false },
  { id: 'math-master', name: 'Number Wizard', description: 'Unlock all Math skills', icon: 'Wand2', earned: false },
  { id: 'finance-master', name: 'Market Maven', description: 'Unlock all Finance skills', icon: 'Crown', earned: false },
  { id: 'full-tree', name: 'Renaissance Mind', description: 'Unlock the entire skill tree', icon: 'Trophy', earned: false },
  { id: 'xp-hunter', name: 'XP Hunter', description: 'Accumulate 500 total XP', icon: 'Gem', earned: false },
];

export function SkillTreeProvider({ children }: { children: React.ReactNode }) {
  const [nodes, setNodes] = useState<SkillNode[]>(INITIAL_NODES);
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const totalXp = nodes.reduce((sum, node) => sum + node.xp, 0);
  const unlockedCount = nodes.filter(n => n.unlocked).length;

  const getNode = useCallback((nodeId: string) => {
    return nodes.find(n => n.id === nodeId);
  }, [nodes]);

  const canUnlock = useCallback((nodeId: string) => {
    const node = getNode(nodeId);
    if (!node || node.unlocked) return false;
    
    // Check if all prerequisites are unlocked
    return node.prerequisites.every(prereqId => {
      const prereq = getNode(prereqId);
      return prereq?.unlocked ?? false;
    });
  }, [getNode]);

  const unlockSkill = useCallback((nodeId: string) => {
    if (!canUnlock(nodeId)) return;
    
    setNodes(prev => prev.map(node => 
      node.id === nodeId ? { ...node, unlocked: true, xp: node.maxXp } : node
    ));
  }, [canUnlock]);

  const addXp = useCallback((nodeId: string, amount: number) => {
    setNodes(prev => prev.map(node => {
      if (node.id !== nodeId) return node;
      const newXp = Math.min(node.xp + amount, node.maxXp);
      const shouldUnlock = newXp >= node.maxXp && canUnlock(nodeId);
      return { ...node, xp: newXp, unlocked: shouldUnlock || node.unlocked };
    }));
  }, [canUnlock]);

  const earnAchievement = useCallback((achievementId: string) => {
    setAchievements(prev => prev.map(achievement =>
      achievement.id === achievementId && !achievement.earned
        ? { ...achievement, earned: true, earnedAt: new Date() }
        : achievement
    ));
  }, []);

  // Check for achievements
  useEffect(() => {
    // First unlock
    if (unlockedCount > 4 && !achievements.find(a => a.id === 'first-unlock')?.earned) {
      earnAchievement('first-unlock');
    }
    
    // XP Hunter
    if (totalXp >= 500 && !achievements.find(a => a.id === 'xp-hunter')?.earned) {
      earnAchievement('xp-hunter');
    }
    
    // Category masters
    const csNodes = nodes.filter(n => n.category === 'cs');
    const mathNodes = nodes.filter(n => n.category === 'math');
    const financeNodes = nodes.filter(n => n.category === 'finance');
    
    if (csNodes.every(n => n.unlocked) && !achievements.find(a => a.id === 'cs-master')?.earned) {
      earnAchievement('cs-master');
    }
    if (mathNodes.every(n => n.unlocked) && !achievements.find(a => a.id === 'math-master')?.earned) {
      earnAchievement('math-master');
    }
    if (financeNodes.every(n => n.unlocked) && !achievements.find(a => a.id === 'finance-master')?.earned) {
      earnAchievement('finance-master');
    }
    
    // Full tree
    if (nodes.every(n => n.unlocked) && !achievements.find(a => a.id === 'full-tree')?.earned) {
      earnAchievement('full-tree');
    }
  }, [nodes, unlockedCount, totalXp, achievements, earnAchievement]);

  return (
    <SkillTreeContext.Provider value={{
      nodes,
      achievements,
      totalXp,
      unlockedCount,
      unlockSkill,
      addXp,
      earnAchievement,
      getNode,
      canUnlock,
      selectedNode,
      setSelectedNode,
    }}>
      {children}
    </SkillTreeContext.Provider>
  );
}

export function useSkillTree() {
  const context = useContext(SkillTreeContext);
  if (context === undefined) {
    throw new Error('useSkillTree must be used within a SkillTreeProvider');
  }
  return context;
}
