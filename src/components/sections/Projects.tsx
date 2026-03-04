import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import GlassButton from '@/components/effects/GlassButton';

const projects = [
  {
    title: 'Quantitative Linear Algebra Library',
    description: 'Architected a performative C++ linear algebra engine using Templates & STL, optimizing dynamic 3D tensor memory and slicing logic. Engineered quant simulation processing OHLC tensors for volatility indicators with strict exception safety.',
    tags: ['C++', 'STL', 'OOP', 'Linear Algebra', 'Quant'],
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    title: 'Best B4 – iOS Expiry Tracker',
    description: 'Built a native Swift iOS app to reduce household waste by tracking expiry dates. Engineered with secure login, Core Data storage, color-coded dashboard, notifications, and receipt scanning for AI/OCR automation.',
    tags: ['Swift', 'iOS', 'Core Data', 'Xcode', 'Mobile'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Sokoban Game in C',
    description: 'Developed a command-line Sokoban puzzle game entirely in C, applying core system programming concepts including precise memory management (malloc/free), robust file handling, and implementing all game logic from scratch.',
    tags: ['C', 'Systems Programming', 'Memory Management', 'File I/O'],
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: 'Fibonacci Sequence Generator',
    description: 'Implemented and benchmarked both iterative and recursive Fibonacci solutions in C, analyzing and demonstrating practical trade-offs in time complexity, speed, and memory usage for large computations.',
    tags: ['C', 'Algorithms', 'Performance', 'Benchmarking'],
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-amber-500 to-yellow-500',
  },
  {
    title: 'Java Coffee Application',
    description: 'Built an interactive, console-based coffee ordering system in Java applying core OOP principles: distinct classes, Inheritance, Encapsulation, and Polymorphism for handling different order types.',
    tags: ['Java', 'OOP', 'Inheritance', 'Polymorphism'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Numerical Visualization (MATLAB)',
    description: 'Used MATLAB in a practical lab to model, numerically simulate, and create 2D/3D visualizations of limits, derivatives, and integrals, analyzing their direct application in engineering and physics problems.',
    tags: ['MATLAB', 'Calculus', 'Visualization', 'Numerical Methods'],
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-pink-500 to-rose-500',
  },
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section id="projects" ref={containerRef} className="relative z-10" style={{ height: `${(projects.length + 1) * 100}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="container mx-auto px-4 pt-24 pb-8 h-full flex flex-col">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-8">
            <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/30 mb-4" initial={{ scale: 0 }} whileInView={{ scale: 1 }} transition={{ type: 'spring', delay: 0.2 }}>
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm text-muted-foreground">Showcase</span>
            </motion.div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-2">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-sm text-muted-foreground">Scroll down to reveal each project</p>
          </motion.div>

          <div className="relative flex-1 max-w-5xl mx-auto w-full">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} totalProjects={projects.length} scrollYProgress={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, totalProjects, scrollYProgress }: { project: typeof projects[0]; index: number; totalProjects: number; scrollYProgress: any }) {
  // Each card gets a scroll segment. Cards start off-screen below and slide up into the stack.
  const segmentSize = 1 / (totalProjects + 1);
  const entryStart = index * segmentSize;
  const entryEnd = (index + 0.7) * segmentSize;
  const exitStart = (totalProjects - 0.5) * segmentSize;
  const exitEnd = (totalProjects + 1) * segmentSize;

  // Card enters from bottom, stacks with slight offset
  const stackOffset = index * 8;
  const yPos = useTransform(scrollYProgress, [entryStart, entryEnd], [600, stackOffset]);
  const cardOpacity = useTransform(scrollYProgress, [entryStart, entryStart + segmentSize * 0.2, exitStart, exitEnd], [0, 1, 1, 0.6]);
  const scale = useTransform(scrollYProgress, [entryEnd, exitStart, exitEnd], [1, 1, 0.92 - index * 0.02]);

  return (
    <motion.div
      style={{
        y: yPos,
        opacity: cardOpacity,
        scale,
        zIndex: totalProjects - index,
      }}
      className="absolute inset-x-0 top-0"
    >
      <div className="grid md:grid-cols-2 gap-6 p-6 sm:p-8 rounded-3xl glass border border-border/50 overflow-hidden group">
        <div className="relative overflow-hidden rounded-2xl aspect-video">
          <motion.img src={project.image} alt={project.title} className="w-full h-full object-cover" whileHover={{ scale: 1.08 }} transition={{ duration: 0.5 }} />
          <motion.div className={`absolute inset-0 bg-gradient-to-tr ${project.gradient} opacity-20`} whileHover={{ opacity: 0.4 }} transition={{ duration: 0.3 }} />
        </div>

        <div className="flex flex-col justify-center space-y-4">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, i) => (
              <span key={tag} className="text-xs px-3 py-1 rounded-full bg-accent/20 text-accent font-medium">
                {tag}
              </span>
            ))}
          </div>
          <h3 className="text-2xl font-bold group-hover:text-gradient transition-colors duration-300">{project.title}</h3>
          <p className="text-muted-foreground">{project.description}</p>
          <div className="flex gap-4 pt-2">
            <GlassButton variant="default" size="sm" onClick={() => window.open(project.githubUrl, '_blank')}>
              <Github className="w-4 h-4" />
              Code
            </GlassButton>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
