import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, Trophy } from 'lucide-react';
import { SkillTreeProvider, useSkillTree } from '@/contexts/SkillTreeContext';
import { SkillTree } from '@/components/skilltree';
import AchievementBadge from '@/components/skilltree/AchievementBadge';

function SkillTreeContent() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-10%' });
  const { achievements, unlockedCount, nodes } = useSkillTree();
  
  const earnedCount = achievements.filter(a => a.earned).length;
  const progressPercent = Math.round((unlockedCount / nodes.length) * 100);

  return (
    <section
      ref={sectionRef}
      id="skill-tree"
      className="relative py-20 min-h-screen"
    >
      {/* Section header */}
      <motion.div
        className="container mx-auto px-4 text-center mb-8"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-500/20 to-purple-500/20 border border-violet-500/30 mb-4"
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          <Sparkles className="w-4 h-4 text-violet-400" />
          <span className="text-sm text-violet-300">RPG Skill System</span>
        </motion.div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 via-violet-400 to-amber-400 bg-clip-text text-transparent">
          Skill Tree
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
          Every skill earned through real achievements. Click nodes to unlock new abilities 
          and watch your expertise grow across CS, Math, and Finance.
        </p>
        
        {/* Progress bar */}
        <motion.div
          className="max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
        >
          <div className="flex justify-between text-sm mb-2">
            <span className="text-white/60">Mastery Progress</span>
            <span className="text-emerald-400 font-bold">{progressPercent}%</span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-500 via-violet-500 to-amber-500"
              initial={{ width: 0 }}
              animate={isInView ? { width: `${progressPercent}%` } : {}}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
            />
          </div>
        </motion.div>
      </motion.div>
      
      {/* Skill Tree Container */}
      <motion.div
        className="container mx-auto px-4 mb-12"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
      >
        <div className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-xl">
          <SkillTree />
        </div>
      </motion.div>
      
      {/* Achievements Section */}
      <motion.div
        className="container mx-auto px-4"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center justify-center gap-3 mb-6">
          <Trophy className="w-5 h-5 text-amber-400" />
          <h3 className="text-xl font-bold text-white">Achievements</h3>
          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-sm">
            {earnedCount}/{achievements.length}
          </span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4">
          {achievements.map((achievement, index) => (
            <AchievementBadge
              key={achievement.id}
              achievement={achievement}
              index={index}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default function SkillTreeSection() {
  return (
    <SkillTreeProvider>
      <SkillTreeContent />
    </SkillTreeProvider>
  );
}
