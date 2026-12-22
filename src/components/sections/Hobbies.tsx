import { profile } from '@/data/profile';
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

const hobbies: Hobby[] = profile.interests.map((title, i) => ({
  id: title, title, description: 'Outside of engineering and research',
  icon: i < 2 ? Book : title === 'Travelling' ? Plane : title === 'Chess' ? Calculator : Dumbbell,
  gradient: 'from-primary to-accent', details: [title],
}));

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
