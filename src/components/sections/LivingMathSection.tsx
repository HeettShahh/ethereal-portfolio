import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Sigma, TrendingUp, Grid3X3, Infinity as InfinityIcon } from 'lucide-react';
import { 
  SineWave, 
  MatrixTransform, 
  AnimatedEquation, 
  GoldenSpiral, 
  FunctionGraph 
} from '@/components/math';

const MATH_DEMOS = [
  { id: 'waves', name: 'Waves', icon: TrendingUp },
  { id: 'matrices', name: 'Matrices', icon: Grid3X3 },
  { id: 'equations', name: 'Equations', icon: Sigma },
  { id: 'spiral', name: 'Golden Ratio', icon: InfinityIcon },
];

export default function LivingMathSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-10%' });
  const [activeDemo, setActiveDemo] = useState('waves');

  return (
    <section
      ref={sectionRef}
      id="living-math"
      className="relative py-20 min-h-screen"
    >
      {/* Section header */}
      <motion.div
        className="container mx-auto px-4 text-center mb-12"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 mb-4"
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          <Sigma className="w-4 h-4 text-amber-400" />
          <span className="text-sm text-amber-300">Interactive Mathematics</span>
        </motion.div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
          Living Mathematics
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Mathematics isn't static—it's a dynamic language of patterns. 
          Scroll to transform, hover to explore, click to interact.
        </p>
      </motion.div>
      
      {/* Demo selector */}
      <motion.div
        className="container mx-auto px-4 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4 }}
      >
        <div className="flex justify-center gap-2 md:gap-4 flex-wrap">
          {MATH_DEMOS.map((demo) => {
            const Icon = demo.icon;
            return (
              <button
                key={demo.id}
                onClick={() => setActiveDemo(demo.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                  activeDemo === demo.id
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-black font-medium scale-105'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden md:inline">{demo.name}</span>
              </button>
            );
          })}
        </div>
      </motion.div>
      
      {/* Demo container */}
      <motion.div
        className="container mx-auto px-4"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.6 }}
      >
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-xl">
          {/* Waves demo */}
          {activeDemo === 'waves' && (
            <motion.div
              key="waves"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8"
            >
              <div className="grid md:grid-cols-2 gap-8">
                <div className="h-48">
                  <SineWave 
                    amplitude={40} 
                    frequency={2} 
                    color="#8b5cf6" 
                    animated 
                    interactive 
                    className="h-full"
                  />
                </div>
                <div className="h-64">
                  <FunctionGraph className="h-full" />
                </div>
              </div>
              <p className="text-center text-white/50 text-sm mt-6">
                Move your mouse to interact with the waves • Scroll to animate the graphs
              </p>
            </motion.div>
          )}
          
          {/* Matrices demo */}
          {activeDemo === 'matrices' && (
            <motion.div
              key="matrices"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8"
            >
              <div className="h-80 max-w-lg mx-auto">
                <MatrixTransform className="h-full" />
              </div>
              <p className="text-center text-white/50 text-sm mt-6">
                Scroll to morph through transformations • Click buttons to jump to specific matrices
              </p>
            </motion.div>
          )}
          
          {/* Equations demo */}
          {activeDemo === 'equations' && (
            <motion.div
              key="equations"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8 space-y-12"
            >
              <AnimatedEquation
                equation="e^iπ + 1 = 0"
                description="Euler's Identity — The most beautiful equation in mathematics"
                className="py-4"
              />
              <AnimatedEquation
                equation="E = mc²"
                description="Einstein's Mass-Energy Equivalence"
                delay={0.3}
                className="py-4"
              />
              <AnimatedEquation
                equation="∇ × E = -∂B/∂t"
                description="Maxwell's Equation — Faraday's Law of Induction"
                delay={0.6}
                className="py-4"
              />
            </motion.div>
          )}
          
          {/* Spiral demo */}
          {activeDemo === 'spiral' && (
            <motion.div
              key="spiral"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-8"
            >
              <div className="h-80 max-w-md mx-auto">
                <GoldenSpiral size={300} className="h-full" />
              </div>
              <p className="text-center text-white/50 text-sm mt-6">
                The Golden Ratio appears everywhere in nature • Scroll to rotate the spiral
              </p>
            </motion.div>
          )}
        </div>
      </motion.div>
      
      {/* Mathematical quotes */}
      <motion.div
        className="container mx-auto px-4 mt-12 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 1 }}
      >
        <blockquote className="text-xl md:text-2xl text-white/40 italic max-w-3xl mx-auto">
          "Mathematics is not about numbers, equations, computations, or algorithms: 
          it is about <span className="text-amber-400">understanding</span>."
        </blockquote>
        <cite className="block mt-4 text-white/30 text-sm">— William Paul Thurston</cite>
      </motion.div>
    </section>
  );
}
