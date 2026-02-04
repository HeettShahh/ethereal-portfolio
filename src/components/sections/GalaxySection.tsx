import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Code, Calculator, TrendingUp, ChevronDown, Orbit, Sparkles } from 'lucide-react';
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
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/30 mb-4"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
        >
          <Orbit className="w-4 h-4 text-accent" />
          <span className="text-sm text-muted-foreground">Black Hole Navigator</span>
        </motion.div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
          My Universe of Knowledge
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Three interconnected domains forming a galaxy of expertise. 
          Drag to explore, zoom to discover, click to travel through space.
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
              className="relative p-6 rounded-2xl bg-card/50 backdrop-blur-lg border border-white/10 overflow-hidden group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              onClick={() => setShowExplorer(true)}
            >
              {/* Animated gradient background */}
              <motion.div
                className={`absolute inset-0 bg-gradient-to-br ${domain.color} opacity-0 group-hover:opacity-15 transition-opacity duration-500`}
              />
              
              {/* Sparkle effects on hover */}
              <motion.div
                className="absolute top-4 right-4"
                initial={{ opacity: 0, rotate: 0 }}
                whileHover={{ opacity: 1, rotate: 180 }}
                transition={{ duration: 0.3 }}
              >
                <Sparkles className="w-5 h-5 text-white/50" />
              </motion.div>
              
              <div className="relative z-10">
                <motion.div 
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${domain.color} flex items-center justify-center mb-4 shadow-lg`}
                  whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </motion.div>
                
                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-gradient transition-colors duration-300">
                  {domain.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{domain.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {domain.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="px-2 py-1 text-xs rounded-full bg-white/10 text-foreground/80 group-hover:bg-white/20 transition-colors"
                    >
                      {skill}
                    </motion.span>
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
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 text-white font-medium shadow-lg hover:shadow-purple-500/25 transition-shadow relative overflow-hidden group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"
          />
          
          <Orbit className="w-5 h-5" />
          {showExplorer ? 'Hide' : 'Launch'} Black Hole Explorer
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
        <div className="relative h-[600px] rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-xl shadow-2xl">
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