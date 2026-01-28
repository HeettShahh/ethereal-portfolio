import { motion } from 'framer-motion';
import { icons } from 'lucide-react';
import { useSkillTree, SkillNode as SkillNodeType } from '@/contexts/SkillTreeContext';

interface SkillNodeProps {
  node: SkillNodeType;
}

const CATEGORY_COLORS = {
  core: { bg: 'from-violet-500 to-purple-600', glow: 'rgba(139, 92, 246, 0.6)', ring: 'ring-violet-400' },
  cs: { bg: 'from-emerald-500 to-teal-600', glow: 'rgba(16, 185, 129, 0.6)', ring: 'ring-emerald-400' },
  math: { bg: 'from-amber-500 to-orange-600', glow: 'rgba(245, 158, 11, 0.6)', ring: 'ring-amber-400' },
  finance: { bg: 'from-blue-500 to-indigo-600', glow: 'rgba(59, 130, 246, 0.6)', ring: 'ring-blue-400' },
};

export default function SkillNodeComponent({ node }: SkillNodeProps) {
  const { canUnlock, unlockSkill, selectedNode, setSelectedNode } = useSkillTree();
  const isUnlockable = canUnlock(node.id);
  const isSelected = selectedNode === node.id;
  const colors = CATEGORY_COLORS[node.category];
  
  // Get icon component
  const IconComponent = icons[node.icon as keyof typeof icons] || icons.Circle;
  
  const progress = (node.xp / node.maxXp) * 100;

  const handleClick = () => {
    if (isUnlockable && !node.unlocked) {
      unlockSkill(node.id);
    }
    setSelectedNode(isSelected ? null : node.id);
  };

  return (
    <motion.div
      className="absolute"
      style={{
        left: `${node.position.x}%`,
        top: `${node.position.y}%`,
        transform: 'translate(-50%, -50%)',
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: node.level * 0.1, type: 'spring', stiffness: 200 }}
    >
      {/* Glow effect for unlocked nodes */}
      {node.unlocked && (
        <motion.div
          className="absolute inset-0 rounded-full blur-xl"
          style={{ backgroundColor: colors.glow }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      
      {/* Unlock pulse for unlockable nodes */}
      {isUnlockable && !node.unlocked && (
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-white/50"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.8, 0, 0.8],
          }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ width: 64, height: 64, marginLeft: -8, marginTop: -8 }}
        />
      )}
      
      {/* Main node */}
      <motion.button
        className={`relative w-12 h-12 rounded-full flex items-center justify-center cursor-pointer
          ${node.unlocked 
            ? `bg-gradient-to-br ${colors.bg} shadow-lg` 
            : isUnlockable 
              ? 'bg-slate-700/80 border-2 border-dashed border-white/30' 
              : 'bg-slate-800/60 border border-white/10'
          }
          ${isSelected ? `ring-2 ${colors.ring} ring-offset-2 ring-offset-slate-900` : ''}
        `}
        onClick={handleClick}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
      >
        <IconComponent 
          className={`w-5 h-5 ${node.unlocked ? 'text-white' : 'text-white/40'}`}
        />
        
        {/* Progress ring for partially filled nodes */}
        {!node.unlocked && progress > 0 && (
          <svg className="absolute inset-0 w-12 h-12 -rotate-90">
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-white/10"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke={colors.glow}
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: progress / 100 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{ 
                strokeDasharray: '138.23', 
                strokeDashoffset: `${138.23 * (1 - progress / 100)}` 
              }}
            />
          </svg>
        )}
        
        {/* Level indicator */}
        {node.level > 0 && (
          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center
            ${node.unlocked ? `bg-gradient-to-br ${colors.bg}` : 'bg-slate-700'} text-white border border-slate-900`}
          >
            {node.level}
          </div>
        )}
      </motion.button>
      
      {/* Node name */}
      <motion.div
        className={`absolute left-1/2 -translate-x-1/2 mt-2 whitespace-nowrap text-xs font-medium
          ${node.unlocked ? 'text-white' : 'text-white/50'}`}
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: node.level * 0.1 + 0.2 }}
      >
        {node.name}
      </motion.div>
      
      {/* Tooltip on selection */}
      {isSelected && (
        <motion.div
          className="absolute z-50 w-48 p-3 rounded-lg bg-slate-900/95 backdrop-blur-sm border border-white/20 shadow-xl"
          style={{
            left: node.position.x > 50 ? 'auto' : '100%',
            right: node.position.x > 50 ? '100%' : 'auto',
            marginLeft: node.position.x > 50 ? 0 : 16,
            marginRight: node.position.x > 50 ? 16 : 0,
            top: '50%',
            transform: 'translateY(-50%)',
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <h4 className="font-bold text-white text-sm mb-1">{node.name}</h4>
          <p className="text-white/70 text-xs mb-2">{node.description}</p>
          
          <div className="flex items-center gap-2 mb-2">
            <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${colors.bg}`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-[10px] text-white/60">{node.xp}/{node.maxXp} XP</span>
          </div>
          
          {isUnlockable && !node.unlocked && (
            <motion.div
              className={`text-[10px] text-center py-1 rounded bg-gradient-to-r ${colors.bg} text-white font-medium`}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            >
              Click to Unlock!
            </motion.div>
          )}
          
          {node.unlocked && (
            <div className="text-[10px] text-center py-1 rounded bg-white/10 text-emerald-400 font-medium">
              ✓ Mastered
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
