import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Sparkles } from 'lucide-react';
import GlassButton from '@/components/effects/GlassButton';

const projects = [
  {
    title: 'Anthem AI – Drone-Based Traffic Monitoring',
    description: 'AI drone fleet replacing $500k+ of roadside sensors with ~$10k of hardware. FastAPI microservices ingest video, YOLOv8 detects vehicles at 95%+ accuracy, PostgreSQL stores raw detections plus 2-second aggregated snapshots, and a JavaFX MVP dashboard renders live congestion, charts, and CSV reports at <200ms latency.',
    tags: ['Python', 'FastAPI', 'YOLOv8', 'OpenCV', 'PostgreSQL', 'JavaFX', 'Socket.io'],
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-violet-500 to-fuchsia-500',
    period: 'May 2026 • Group Project',
  },
  {
    title: 'Portal – Full-Stack Logistics Marketplace',
    description: 'Two-sided same-day delivery marketplace matching users with local drivers. Feature-driven React 18 + TypeScript SPA with shadcn/ui (WCAG 2.1 AA), Zustand state, and Google Maps tracking; custom Socket.io matching engine with zone broadcasting, optimistic-locking accept handshake, live status propagation, and encrypted in-app chat on Firebase Auth/Firestore/Functions/Storage.',
    tags: ['React 18', 'TypeScript', 'Node.js', 'Socket.io', 'Firebase', 'Google Maps', 'Zustand'],
    image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-emerald-500 to-lime-500',
    period: 'In Development • Solo',
  },
  {
    title: 'Chat-Native Local Logistics Platform',
    description: 'Venture in progress: one backend fulfilling food delivery, parcel delivery, and point-to-point rides, exposed through a conversational bot on iMessage and WhatsApp (flagship), plus a responsive web app and PWA. Go-to-market wedge is university campuses using student e-bike couriers for dense, short-distance supply.',
    tags: ['iMessage', 'WhatsApp Bot', 'Node.js', 'Logistics', 'Startup'],
    image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh',
    gradient: 'from-blue-500 to-indigo-500',
    period: 'Building Now',
  },
  {
    title: 'C++ Tensor & Matrix Library',
    description: 'Architected a performative C++ linear algebra engine using Templates & STL, optimizing dynamic 3D tensor memory and slicing logic. Engineered quant simulation processing OHLC tensors for volatility indicators with strict exception safety.',
    tags: ['C++', 'STL', 'OOP', 'Linear Algebra', 'Quant'],
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh/OOP-Cpp-Tensor-Matrix-Library',
    gradient: 'from-violet-500 to-purple-500',
    period: 'Aug 2025 – Dec 2025',
  },
  {
    title: 'Best B4 – iOS Expiry Tracker',
    description: 'Built a native Swift iOS app to reduce household waste by tracking expiry dates. Engineered with secure login, Core Data storage, color-coded dashboard, notifications, and receipt scanning for AI/OCR automation.',
    tags: ['Swift', 'iOS', 'Core Data', 'Xcode', 'Mobile'],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh/Best_B4_CS422',
    gradient: 'from-emerald-500 to-teal-500',
    period: 'May 2025 – Aug 2025',
  },
  {
    title: 'Sokoban Game in C',
    description: 'Developed a command-line Sokoban puzzle game entirely in C, applying core system programming concepts including precise memory management (malloc/free), robust file handling, and implementing all game logic from scratch.',
    tags: ['C', 'Systems Programming', 'Memory Management', 'File I/O'],
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh/CS332_system_programming',
    gradient: 'from-orange-500 to-red-500',
    period: 'Aug 2024 – Dec 2024',
  },
  {
    title: 'Student Info AI',
    description: 'AI-assisted student information tool exploring practical LLM workflows, structured data retrieval, and clean Python service design.',
    tags: ['Python', 'AI', 'Automation'],
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh/student-info-ai',
    gradient: 'from-amber-500 to-yellow-500',
    period: '2025',
  },
  {
    title: 'Academic C++ OOP Portfolio',
    description: 'Collection of C++ coursework projects applying inheritance, encapsulation, polymorphism, templates, and RAII across console applications and data-structure implementations.',
    tags: ['C++', 'OOP', 'Data Structures'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh/Academic-Cpp-OOP',
    gradient: 'from-cyan-500 to-blue-500',
    period: 'Jan 2024 – Apr 2024',
  },
  {
    title: 'Computer Networking Projects',
    description: 'Socket-level networking coursework implementing client/server protocols, reliable data transfer, and packet-level analysis.',
    tags: ['C', 'Networking', 'Sockets', 'Protocols'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh/CS334_Networking',
    gradient: 'from-teal-500 to-cyan-500',
    period: '2025',
  },
  {
    title: 'Probability & Statistics Computation',
    description: 'Statistical modeling and simulation work covering distributions, hypothesis testing, and Monte Carlo estimation with reproducible analysis scripts.',
    tags: ['Statistics', 'Python', 'Simulation'],
    image: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=800&h=500&fit=crop',
    githubUrl: 'https://github.com/HeettShahh/CS355_Probability_Statistics',
    gradient: 'from-purple-500 to-indigo-500',
    period: '2025',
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
