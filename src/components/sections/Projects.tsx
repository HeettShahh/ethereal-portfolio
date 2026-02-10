import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import GlassButton from '@/components/effects/GlassButton';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with real-time inventory management, secure payments, and an intuitive admin dashboard.',
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    gradient: 'from-blue-500 to-purple-500',
  },
  {
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates, drag-and-drop interface, and team analytics.',
    tags: ['React', 'Socket.io', 'MongoDB', 'Express'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=500&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'AI Content Generator',
    description: 'Machine learning-powered platform for generating marketing copy, blog posts, and social media content.',
    tags: ['Python', 'GPT-4', 'React', 'FastAPI'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: 'Financial Dashboard',
    description: 'Real-time financial analytics dashboard with interactive charts, portfolio tracking, and market insights.',
    tags: ['TypeScript', 'D3.js', 'Node.js', 'Redis'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    gradient: 'from-cyan-500 to-blue-500',
  },
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section id="projects" ref={containerRef} className="relative z-10" style={{ height: `${(projects.length) * 60}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="container mx-auto px-4 pt-24 pb-8 h-full flex flex-col">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/30 mb-4"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
            >
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-sm text-muted-foreground">Showcase</span>
            </motion.div>
            
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h2>
          </motion.div>

          {/* Stacked Cards */}
          <div className="relative flex-1 max-w-5xl mx-auto w-full">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                totalProjects={projects.length}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  totalProjects,
  scrollYProgress,
}: {
  project: typeof projects[0];
  index: number;
  totalProjects: number;
  scrollYProgress: MotionValue<number>;
}) {
  // Each card animates within its portion of the scroll
  const cardStart = index / totalProjects;
  const cardEnd = (index + 1) / totalProjects;
  
  // Card stays at full scale while it's the "active" card
  const scale = useTransform(
    scrollYProgress,
    [cardStart, cardEnd - 0.05, cardEnd],
    [1, 1, 0.92]
  );
  
  // Cards slide up and shrink when scrolled past
  const y = useTransform(
    scrollYProgress,
    [cardStart, cardEnd],
    [0, -30]
  );
  
  // Cards becoming background get dimmed
  const opacity = useTransform(
    scrollYProgress,
    [cardStart, cardEnd - 0.1, cardEnd],
    [1, 1, 0.6]
  );

  return (
    <motion.div
      style={{ 
        scale, 
        opacity,
        y,
        zIndex: totalProjects - index,
        top: `${index * 12}px`,
      }}
      className="absolute inset-x-0"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="grid md:grid-cols-2 gap-6 p-6 sm:p-8 rounded-3xl glass border border-border/50 overflow-hidden group"
      >
        {/* Image */}
        <div className="relative overflow-hidden rounded-2xl aspect-video">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.5 }}
          />
          <motion.div 
            className={`absolute inset-0 bg-gradient-to-tr ${project.gradient} opacity-20`}
            whileHover={{ opacity: 0.4 }}
            transition={{ duration: 0.3 }}
          />
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full"
            whileHover={{ translateX: '200%' }}
            transition={{ duration: 0.8 }}
          />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center space-y-4">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, i) => (
              <motion.span
                key={tag}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className="text-xs px-3 py-1 rounded-full bg-accent/20 text-accent font-medium"
              >
                {tag}
              </motion.span>
            ))}
          </div>

          <h3 className="text-2xl font-bold group-hover:text-gradient transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-muted-foreground">{project.description}</p>

          <div className="flex gap-4 pt-2">
            <GlassButton variant="shimmer" size="sm">
              <ExternalLink className="w-4 h-4" />
              Live Demo
            </GlassButton>
            <GlassButton variant="default" size="sm">
              <Github className="w-4 h-4" />
              Code
            </GlassButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
