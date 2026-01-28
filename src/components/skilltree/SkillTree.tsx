import { motion } from 'framer-motion';
import { useSkillTree } from '@/contexts/SkillTreeContext';
import SkillNode from './SkillNode';
import SkillConnection from './SkillConnection';

// Define all connections between nodes
const CONNECTIONS = [
  // Core connections
  { from: 'core', to: 'cs-basics' },
  { from: 'core', to: 'math-basics' },
  { from: 'core', to: 'finance-basics' },
  
  // CS branch
  { from: 'cs-basics', to: 'algorithms' },
  { from: 'cs-basics', to: 'data-structures' },
  { from: 'algorithms', to: 'system-design' },
  { from: 'data-structures', to: 'system-design' },
  { from: 'algorithms', to: 'machine-learning' },
  
  // Math branch
  { from: 'math-basics', to: 'calculus' },
  { from: 'math-basics', to: 'linear-algebra' },
  { from: 'math-basics', to: 'statistics' },
  { from: 'calculus', to: 'optimization' },
  { from: 'linear-algebra', to: 'optimization' },
  
  // Finance branch
  { from: 'finance-basics', to: 'quant-analysis' },
  { from: 'finance-basics', to: 'risk-management' },
  { from: 'statistics', to: 'quant-analysis' },
  { from: 'quant-analysis', to: 'portfolio-theory' },
  { from: 'risk-management', to: 'portfolio-theory' },
  { from: 'optimization', to: 'portfolio-theory' },
];

export default function SkillTree() {
  const { nodes, totalXp, unlockedCount } = useSkillTree();

  return (
    <div className="relative w-full h-full">
      {/* Background grid */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
      
      {/* Radial gradient from center */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
        }}
      />
      
      {/* Connections layer */}
      <div className="absolute inset-0">
        {CONNECTIONS.map((conn) => (
          <SkillConnection
            key={`${conn.from}-${conn.to}`}
            fromId={conn.from}
            toId={conn.to}
          />
        ))}
      </div>
      
      {/* Nodes layer */}
      <div className="absolute inset-0">
        {nodes.map((node) => (
          <SkillNode key={node.id} node={node} />
        ))}
      </div>
      
      {/* Stats overlay */}
      <motion.div
        className="absolute top-4 left-4 p-3 rounded-lg bg-slate-900/80 backdrop-blur-sm border border-white/10"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center gap-4 text-sm">
          <div>
            <span className="text-white/50">Skills:</span>{' '}
            <span className="text-emerald-400 font-bold">{unlockedCount}</span>
            <span className="text-white/30">/{nodes.length}</span>
          </div>
          <div className="w-px h-4 bg-white/20" />
          <div>
            <span className="text-white/50">Total XP:</span>{' '}
            <span className="text-amber-400 font-bold">{totalXp}</span>
          </div>
        </div>
      </motion.div>
      
      {/* Legend */}
      <motion.div
        className="absolute bottom-4 left-4 p-3 rounded-lg bg-slate-900/80 backdrop-blur-sm border border-white/10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <div className="flex flex-wrap gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-violet-500 to-purple-600" />
            <span className="text-white/70">Core</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600" />
            <span className="text-white/70">CS</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-amber-500 to-orange-600" />
            <span className="text-white/70">Math</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600" />
            <span className="text-white/70">Finance</span>
          </div>
        </div>
      </motion.div>
      
      {/* Instructions */}
      <motion.div
        className="absolute bottom-4 right-4 p-2 rounded-lg bg-slate-900/60 backdrop-blur-sm text-white/50 text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Click unlockable nodes to master new skills
      </motion.div>
    </div>
  );
}
