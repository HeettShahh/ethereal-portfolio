import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import GlassButton from '@/components/effects/GlassButton';

const projects = [
  {
    title: 'C++ Object-Oriented Library & Inventory Engine',
    description: 'Architected a performative C++ linear algebra engine using Templates & STL, optimizing dynamic 3D tensor memory and slicing logic. Engineered quant simulation processing OHLC tensors for volatility indicators with strict exception safety.',
    tags: ['C++', 'STL', 'OOP', 'Linear Algebra', 'Quant'],
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-violet-500 to-purple-500',
    period: 'Aug 2025 – Dec 2025',
  },
  {
    title: 'Best B4 – iOS Expiry Tracker',
    description: 'Built a native Swift iOS app to reduce household waste by tracking expiry dates. Engineered with secure login, Core Data storage, color-coded dashboard, notifications, and receipt scanning for AI/OCR automation.',
    tags: ['Swift', 'iOS', 'Core Data', 'Xcode', 'Mobile'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-emerald-500 to-teal-500',
    period: 'May 2025 – Aug 2025',
  },
  {
    title: 'Sokoban Game in C',
    description: 'Developed a command-line Sokoban puzzle game entirely in C, applying core system programming concepts including precise memory management (malloc/free), robust file handling, and implementing all game logic from scratch.',
    tags: ['C', 'Systems Programming', 'Memory Management', 'File I/O'],
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-orange-500 to-red-500',
    period: 'Aug 2024 – Dec 2024',
  },
  {
    title: 'Fibonacci Sequence Generator',
    description: 'Implemented and benchmarked both iterative and recursive Fibonacci solutions in C, analyzing and demonstrating practical trade-offs in time complexity, speed, and memory usage for large computations.',
    tags: ['C', 'Algorithms', 'Performance', 'Benchmarking'],
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-amber-500 to-yellow-500',
    period: 'Aug 2024 – Dec 2024',
  },
  {
    title: 'Java Coffee Application',
    description: 'Built an interactive, console-based coffee ordering system in Java applying core OOP principles: distinct classes, Inheritance, Encapsulation, and Polymorphism for handling different order types.',
    tags: ['Java', 'OOP', 'Inheritance', 'Polymorphism'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-cyan-500 to-blue-500',
    period: 'Jan 2024 – Apr 2024',
  },
  {
    title: 'Numerical Visualization (MATLAB)',
    description: 'Used MATLAB in a practical lab to model, numerically simulate, and create 2D/3D visualizations of limits, derivatives, and integrals, analyzing their direct application in engineering and physics problems.',
    tags: ['MATLAB', 'Calculus', 'Visualization', 'Numerical Methods'],
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-pink-500 to-rose-500',
    period: 'Aug 2023 – Dec 2023',
  },
  {
    title: 'Interactive Game (CS50x – Harvard)',
    description: 'Designed and built an interactive game from scratch as the final project for Harvard\'s CS50x. Implemented core game logic including loops, conditionals, real-time user input handling, dynamic scoring, and basic object physics.',
    tags: ['Python', 'CS50', 'Game Dev', 'Harvard'],
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-red-500 to-pink-500',
    period: 'Oct 2020 – Mar 2021',
  },
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-50px' });

  return (
    <section id="projects" ref={containerRef} className="py-24 relative z-10">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/30 mb-4"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ type: 'spring', delay: 0.2 }}
          >
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">Showcase</span>
          </motion.div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of projects spanning systems programming, mobile development, algorithms, and quantitative computing.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="group"
            >
              <div className="h-full rounded-2xl glass border border-border/50 overflow-hidden hover:border-accent/40 transition-all duration-300">
                <div className="relative overflow-hidden aspect-video">
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-tr ${project.gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-300`} />
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-black/60 backdrop-blur-sm text-xs text-white/80">
                    {project.period}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2.5 py-1 rounded-full bg-accent/20 text-accent font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-lg font-bold group-hover:text-gradient transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3">{project.description}</p>
                  <div className="flex gap-3 pt-1">
                    <GlassButton variant="default" size="sm" onClick={() => window.open(project.githubUrl, '_blank')}>
                      <Github className="w-4 h-4" />
                      Code
                    </GlassButton>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
