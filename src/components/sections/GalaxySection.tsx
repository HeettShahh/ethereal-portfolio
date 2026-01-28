import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Code, Calculator, TrendingUp, ChevronDown } from 'lucide-react';
import { GalaxyNavigator } from '@/components/galaxy';

const domainInfo = [
  {
    id: 'cs',
    title: 'Computer Science',
    description: 'From algorithms to systems architecture, building solutions that scale.',
    icon: Code,
    color: 'from-emerald-500 to-teal-500',
    skills: ['Algorithms', 'Data Structures', 'System Design', 'Machine Learning'],
  },
  {
    id: 'math',
    title: 'Mathematics',
    description: 'The language of logic, patterns, and the universe itself.',
    icon: Calculator,
    color: 'from-amber-500 to-orange-500',
    skills: ['Calculus', 'Linear Algebra', 'Statistics', 'Optimization'],
  },
  {
    id: 'finance',
    title: 'Finance',
    description: 'Quantitative analysis and market dynamics at the intersection of math and code.',
    icon: TrendingUp,
    color: 'from-violet-500 to-purple-500',
    skills: ['Quantitative Analysis', 'Risk Management', 'Market Modeling', 'Portfolio Theory'],
  },
];

export default function GalaxySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-20%' });
  const [showExplorer, setShowExplorer] = useState(false);

  return (
    <section
      ref={sectionRef}
      id="galaxy"
      className="relative min-h-[200vh] py-20"
    >
      {/* Section header */}
      <motion.div
        className="container mx-auto px-4 text-center mb-12"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
          My Universe of Knowledge
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Three interconnected domains forming a galaxy of expertise. 
          Drag to explore, zoom to discover, hover to learn.
        </p>
      </motion.div>

      {/* Domain cards */}
      <motion.div
        className="container mx-auto px-4 grid md:grid-cols-3 gap-6 mb-12"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        {domainInfo.map((domain, index) => {
          const Icon = domain.icon;
          return (
            <motion.div
              key={domain.id}
              className="relative p-6 rounded-2xl bg-card/50 backdrop-blur-lg border border-white/10 overflow-hidden group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              {/* Gradient background on hover */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${domain.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
              />
              
              <div className="relative z-10">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${domain.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-2">{domain.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{domain.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {domain.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 text-xs rounded-full bg-white/10 text-foreground/80"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Toggle explorer button */}
      <motion.div
        className="container mx-auto px-4 text-center mb-8"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <motion.button
          onClick={() => setShowExplorer(!showExplorer)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium shadow-lg hover:shadow-purple-500/25 transition-shadow"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {showExplorer ? 'Hide' : 'Launch'} Galaxy Explorer
          <motion.span
            animate={{ rotate: showExplorer ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </motion.button>
      </motion.div>

      {/* Galaxy Navigator */}
      <motion.div
        className="container mx-auto px-4"
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: showExplorer ? 600 : 0,
          opacity: showExplorer ? 1 : 0,
        }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        <div className="relative h-[600px] rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-xl">
          {showExplorer && <GalaxyNavigator />}
        </div>
      </motion.div>

      {/* Scroll hint for sticky section */}
      <motion.div
        className="sticky bottom-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 0.6 : 0 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          className="inline-flex flex-col items-center text-muted-foreground text-sm"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span>Keep scrolling to explore more</span>
          <ChevronDown className="w-4 h-4 mt-1" />
        </motion.div>
      </motion.div>
    </section>
  );
}
