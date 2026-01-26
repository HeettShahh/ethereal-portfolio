import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with real-time inventory management, secure payments, and an intuitive admin dashboard.',
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-blue-500 to-purple-500',
  },
  {
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates, drag-and-drop interface, and team analytics.',
    tags: ['React', 'Socket.io', 'MongoDB', 'Express'],
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=500&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'AI Content Generator',
    description: 'Machine learning-powered platform for generating marketing copy, blog posts, and social media content.',
    tags: ['Python', 'GPT-4', 'React', 'FastAPI'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Financial Dashboard',
    description: 'Real-time financial analytics dashboard with interactive charts, portfolio tracking, and market insights.',
    tags: ['TypeScript', 'D3.js', 'Node.js', 'Redis'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    liveUrl: '#',
    githubUrl: '#',
    color: 'from-cyan-500 to-blue-500',
  },
];

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section id="projects" ref={containerRef} className="relative z-10">
      <div className="container mx-auto px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A selection of my recent work showcasing technical skills and creative problem-solving
          </p>
        </motion.div>

        {/* Sticky Card Stack */}
        <div className="space-y-8">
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
  scrollYProgress: any;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const start = index / totalProjects;
  const end = (index + 1) / totalProjects;
  
  const scale = useTransform(
    scrollYProgress,
    [start, end],
    [1, 0.95]
  );
  
  const opacity = useTransform(
    scrollYProgress,
    [start, end - 0.05, end],
    [1, 1, 0.5]
  );

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity }}
      className="sticky top-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        whileHover={{ y: -10 }}
        className="grid md:grid-cols-2 gap-8 p-6 sm:p-8 rounded-3xl glass border border-border/50 overflow-hidden"
      >
        {/* Image */}
        <div className="relative overflow-hidden rounded-2xl aspect-video">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.4 }}
          />
          <div className={`absolute inset-0 bg-gradient-to-tr ${project.color} opacity-20`} />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center space-y-4">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full bg-accent/20 text-accent font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="text-2xl font-bold">{project.title}</h3>
          <p className="text-muted-foreground">{project.description}</p>

          <div className="flex gap-4 pt-4">
            <Button variant="outline" size="sm" asChild>
              <a href={project.liveUrl} className="flex items-center gap-2">
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
            </Button>
            <Button variant="ghost" size="sm" asChild>
              <a href={project.githubUrl} className="flex items-center gap-2">
                <Github className="w-4 h-4" />
                Code
              </a>
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
