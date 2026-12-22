import { motion } from 'framer-motion';
import { useSkillTree } from '@/contexts/SkillTreeContext';

interface SkillConnectionProps {
  fromId: string;
  toId: string;
}

const CATEGORY_COLORS = {
  core: '#8b5cf6',
  cs: '#10b981',
  math: '#f59e0b',
  finance: '#3b82f6',
};

export default function SkillConnection({ fromId, toId }: SkillConnectionProps) {
  const { getNode } = useSkillTree();
  
  const fromNode = getNode(fromId);
  const toNode = getNode(toId);
  
  if (!fromNode || !toNode) return null;
  
  const isUnlocked = fromNode.unlocked && toNode.unlocked;
  const isPartiallyUnlocked = fromNode.unlocked || toNode.unlocked;
  const color = CATEGORY_COLORS[toNode.category];
  
  // Calculate line coordinates
  const x1 = fromNode.position.x;
  const y1 = fromNode.position.y;
  const x2 = toNode.position.x;
  const y2 = toNode.position.y;

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    >
      <defs>
        <linearGradient
          id={`gradient-${fromId}-${toId}`}
          x1={`${x1}%`}
          y1={`${y1}%`}
          x2={`${x2}%`}
          y2={`${y2}%`}
        >
          <stop offset="0%" stopColor={CATEGORY_COLORS[fromNode.category]} stopOpacity={isUnlocked ? 0.8 : 0.2} />
          <stop offset="100%" stopColor={color} stopOpacity={isUnlocked ? 0.8 : 0.2} />
        </linearGradient>
        
        {/* Glow filter */}
        <filter id={`glow-${fromId}-${toId}`}>
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      
      {/* Background line (always visible) */}
      <line
        x1={`${x1}%`}
        y1={`${y1}%`}
        x2={`${x2}%`}
        y2={`${y2}%`}
        stroke="rgba(255, 255, 255, 0.1)"
        strokeWidth="2"
        strokeDasharray={isPartiallyUnlocked ? "0" : "4 4"}
      />
      
      {/* Animated connection line */}
      <motion.line
        x1={`${x1}%`}
        y1={`${y1}%`}
        x2={`${x2}%`}
        y2={`${y2}%`}
        stroke={`url(#gradient-${fromId}-${toId})`}
        strokeWidth={isUnlocked ? 3 : 2}
        strokeLinecap="round"
        filter={isUnlocked ? `url(#glow-${fromId}-${toId})` : undefined}
        initial={{ pathLength: 0 }}
        animate={{ pathLength: isPartiallyUnlocked ? 1 : 0.3 }}
        transition={{ duration: 1.5, ease: 'easeInOut' }}
      />
      
      {/* Energy particles flowing along connection */}
      {isUnlocked && (
        <>
          <motion.circle
            cx={`${x1}%`}
            cy={`${y1}%`}
            r="3"
            fill={color}
            filter={`url(#glow-${fromId}-${toId})`}
            initial={{ opacity: 0, cx: `${x1}%`, cy: `${y1}%` }}
            animate={{
              opacity: [0, 1, 1, 0],
              cx: [`${x1}%`, `${x1}%`, `${x2}%`, `${x2}%`],
              cy: [`${y1}%`, `${y1}%`, `${y2}%`, `${y2}%`],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
              ease: 'easeInOut',
            }}
          />
          <motion.circle
            cx={`${x1}%`}
            cy={`${y1}%`}
            r="2"
            fill="white"
            initial={{ opacity: 0, cx: `${x1}%`, cy: `${y1}%` }}
            animate={{
              opacity: [0, 0.8, 0.8, 0],
              cx: [`${x1}%`, `${x1}%`, `${x2}%`, `${x2}%`],
              cy: [`${y1}%`, `${y1}%`, `${y2}%`, `${y2}%`],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
              delay: 0.5,
              ease: 'easeInOut',
            }}
          />
        </>
      )}
    </svg>
  );
}
