import { motion } from 'framer-motion';
import { icons } from 'lucide-react';
import { Achievement } from '@/contexts/SkillTreeContext';

interface AchievementBadgeProps {
  achievement: Achievement;
  index: number;
}

export default function AchievementBadge({ achievement, index }: AchievementBadgeProps) {
  const IconComponent = icons[achievement.icon as keyof typeof icons] || icons.Award;
  
  return (
    <motion.div
      className="relative group"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ 
        delay: index * 0.1, 
        type: 'spring', 
        stiffness: 200,
        damping: 15 
      }}
    >
      {/* Glow effect for earned badges */}
      {achievement.earned && (
        <motion.div
          className="absolute inset-0 rounded-xl blur-lg"
          style={{
            background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      
      {/* Badge container */}
      <motion.div
        className={`relative w-16 h-16 rounded-xl flex items-center justify-center cursor-pointer overflow-hidden
          ${achievement.earned 
            ? 'bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-500 shadow-lg shadow-amber-500/30' 
            : 'bg-slate-800/60 border border-white/10'
          }`}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Shine effect for earned badges */}
        {achievement.earned && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          />
        )}
        
        <IconComponent 
          className={`w-7 h-7 ${achievement.earned ? 'text-white' : 'text-white/30'}`}
        />
        
        {/* Lock overlay for unearned */}
        {!achievement.earned && (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50">
            <icons.Lock className="w-4 h-4 text-white/40" />
          </div>
        )}
      </motion.div>
      
      {/* Tooltip */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-36 p-2 rounded-lg bg-slate-900/95 backdrop-blur-sm border border-white/20 shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none z-50"
        initial={{ y: 10 }}
        whileHover={{ y: 0 }}
      >
        <h4 className={`font-bold text-xs mb-0.5 ${achievement.earned ? 'text-amber-400' : 'text-white/70'}`}>
          {achievement.name}
        </h4>
        <p className="text-white/60 text-[10px]">{achievement.description}</p>
        {achievement.earned && achievement.earnedAt && (
          <p className="text-amber-400/60 text-[9px] mt-1">
            Earned {achievement.earnedAt.toLocaleDateString()}
          </p>
        )}
      </motion.div>
      
      {/* Earned indicator */}
      {achievement.earned && (
        <motion.div
          className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center border-2 border-slate-900"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring' }}
        >
          <icons.Check className="w-3 h-3 text-white" />
        </motion.div>
      )}
    </motion.div>
  );
}
