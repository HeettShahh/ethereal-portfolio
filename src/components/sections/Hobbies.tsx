import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Gamepad2, Music, Plane, Book, Coffee, TrendingUp, Calculator, Dumbbell } from 'lucide-react';

interface Hobby {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  gradient: string;
  details: string[];
}

const hobbies: Hobby[] = [
  {
    id: 'finance',
    title: 'Quantitative Finance',
    description: 'Exploring market dynamics and portfolio theory',
    icon: TrendingUp,
    gradient: 'from-emerald-500 to-teal-500',
    details: ['Options Pricing Models', 'Portfolio Optimization', 'Risk Analysis', 'Algorithmic Trading Concepts'],
  },
  {
    id: 'math',
    title: 'Mathematics',
    description: 'Finding beauty in patterns and proofs',
    icon: Calculator,
    gradient: 'from-amber-500 to-orange-500',
    details: ['Number Theory', 'Topology', 'Optimization Problems', 'Mathematical Modeling'],
  },
  {
    id: 'gaming',
    title: 'Gaming',
    description: 'Exploring virtual worlds and strategies',
    icon: Gamepad2,
    gradient: 'from-violet-500 to-purple-500',
    details: ['Strategy Games', 'RPGs', 'Competitive Esports', 'Game Theory Analysis'],
  },
  {
    id: 'fitness',
    title: 'Fitness',
    description: 'Discipline through physical training',
    icon: Dumbbell,
    gradient: 'from-red-500 to-rose-500',
    details: ['Weightlifting', 'Cricket', 'Swimming', 'Track & Field'],
  },
  {
    id: 'music',
    title: 'Music',
    description: 'Rhythm and creative expression',
    icon: Music,
    gradient: 'from-cyan-500 to-blue-500',
    details: ['Bollywood & Indian Classical', 'Hip-Hop', 'Electronic Music', 'Live Concerts'],
  },
  {
    id: 'travel',
    title: 'Travel',
    description: 'Discovering new places and cultures',
    icon: Plane,
    gradient: 'from-sky-500 to-indigo-500',
    details: ['Cultural Immersion', 'Food Exploration', 'India ↔ USA', 'Road Trips'],
  },
  {
    id: 'reading',
    title: 'Reading',
    description: 'Continuous learning beyond the classroom',
    icon: Book,
    gradient: 'from-emerald-500 to-green-500',
    details: ['Technical Literature', 'Finance Books', 'Self-Improvement', 'Biographies'],
  },
  {
    id: 'coffee',
    title: 'Coffee',
    description: 'Fuel for late-night coding sessions',
    icon: Coffee,
    gradient: 'from-orange-600 to-amber-600',
    details: ['Espresso Enthusiast', 'Café Explorer', 'Cold Brew Lover', 'Study Companion'],
  },
];

export default function Hobbies() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="hobbies" className="py-24 relative z-10">
      <div ref={containerRef} className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Beyond <span className="text-gradient">Code</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">When I'm not studying or building software, you'll find me exploring these passions.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {hobbies.map((hobby, index) => {
            const Icon = hobby.icon;
            const isExpanded = expandedId === hobby.id;
            return (
              <motion.div key={hobby.id} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.1, type: 'spring', stiffness: 100 }}>
                <motion.div whileHover={{ scale: 1.05, rotateY: 5 }} whileTap={{ scale: 0.98 }} onClick={() => setExpandedId(isExpanded ? null : hobby.id)} className="relative cursor-pointer overflow-hidden rounded-2xl glass border border-border/50 hover:border-accent/50 transition-all duration-300" style={{ transformStyle: 'preserve-3d' }}>
                  <div className={`absolute inset-0 opacity-0 hover:opacity-10 transition-opacity duration-300 bg-gradient-to-br ${hobby.gradient}`} />
                  <motion.div className={`absolute w-32 h-32 rounded-full blur-3xl bg-gradient-to-r ${hobby.gradient} opacity-20`} animate={{ x: [0, 20, 0], y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} style={{ right: '-10%', top: '-10%' }} />
                  <div className="relative p-6">
                    <motion.div className={`w-14 h-14 rounded-xl mb-4 flex items-center justify-center bg-gradient-to-br ${hobby.gradient}`} whileHover={{ rotate: [0, -10, 10, 0] }} transition={{ duration: 0.5 }}>
                      <Icon className="w-7 h-7 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-bold mb-2">{hobby.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{hobby.description}</p>
                    <motion.div initial={false} animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                      <div className="pt-4 border-t border-border/50">
                        <ul className="space-y-2">
                          {hobby.details.map((detail, i) => (
                            <motion.li key={i} initial={{ opacity: 0, x: -10 }} animate={isExpanded ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.1 }} className="flex items-center gap-2 text-sm">
                              <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${hobby.gradient}`} />
                              {detail}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                    <motion.div className="absolute bottom-4 right-4" animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${hobby.gradient} flex items-center justify-center`}>
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
