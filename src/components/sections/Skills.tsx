import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const skills = [
  { name: 'Python', level: 90, category: 'Language' },
  { name: 'TypeScript', level: 88, category: 'Language' },
  { name: 'C++', level: 85, category: 'Language' },
  { name: 'SQL', level: 85, category: 'Language' },
  { name: 'C', level: 80, category: 'Language' },
  { name: 'Swift / SwiftUI', level: 74, category: 'Mobile' },
  { name: 'Bash / Shell', level: 72, category: 'Language' },
  { name: 'MATLAB', level: 78, category: 'Language' },
  { name: 'React 18', level: 90, category: 'Frontend' },
  { name: 'Tailwind + shadcn/ui', level: 88, category: 'Frontend' },
  { name: 'Vite', level: 85, category: 'Frontend' },
  { name: 'Framer Motion', level: 82, category: 'Frontend' },
  { name: 'Accessibility (WCAG)', level: 78, category: 'Frontend' },
  { name: 'Node.js / Express', level: 88, category: 'Backend' },
  { name: 'FastAPI', level: 84, category: 'Backend' },
  { name: 'REST API Design', level: 88, category: 'Backend' },
  { name: 'Microservices (DDD)', level: 82, category: 'Backend' },
  { name: 'Socket.io / WebSockets', level: 85, category: 'Backend' },
  { name: 'Auth (JWT, OAuth, RBAC)', level: 82, category: 'Backend' },
  { name: 'PostgreSQL', level: 85, category: 'Data' },
  { name: 'MongoDB', level: 84, category: 'Data' },
  { name: 'Firestore', level: 86, category: 'Data' },
  { name: 'Query Optimization', level: 82, category: 'Data' },
  { name: 'Firebase Platform', level: 88, category: 'Cloud' },
  { name: 'Docker', level: 78, category: 'Cloud' },
  { name: 'AWS (EC2, S3, Lambda)', level: 72, category: 'Cloud' },
  { name: 'CI/CD (GitHub Actions)', level: 82, category: 'Cloud' },
  { name: 'YOLOv8', level: 85, category: 'ML/CV' },
  { name: 'OpenCV', level: 80, category: 'ML/CV' },
  { name: 'PyTorch', level: 74, category: 'ML/CV' },
  { name: 'NumPy / Pandas', level: 88, category: 'ML/CV' },
  { name: 'A/B Testing', level: 84, category: 'Analytics' },
  { name: 'Tableau', level: 86, category: 'Analytics' },
  { name: 'Google Analytics 4', level: 85, category: 'Analytics' },
  { name: 'Excel (Advanced)', level: 85, category: 'Analytics' },
  { name: 'TDD (Jest, Pytest)', level: 84, category: 'Engineering' },
  { name: 'Design Patterns', level: 84, category: 'Engineering' },
  { name: 'Linear Algebra', level: 92, category: 'Math' },
  { name: 'Calculus I-III', level: 95, category: 'Math' },
  { name: 'Probability & Stats', level: 88, category: 'Math' },
  { name: 'Optimization Theory', level: 80, category: 'Math' },
];

const row1Skills = [...skills, ...skills];
const row2Skills = [...[...skills].reverse(), ...[...skills].reverse()];

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="skills" className="py-24 relative z-10 overflow-hidden">
      <div ref={containerRef} className="container mx-auto px-4 mb-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit spanning mathematics, computer science, and software development
          </p>
        </motion.div>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <motion.div className="flex gap-6 mb-6" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}>
          {row1Skills.map((skill, index) => (
            <SkillCard key={`row1-${index}`} skill={skill} isHovered={hoveredCard === index} onHover={() => setHoveredCard(index)} onLeave={() => setHoveredCard(null)} />
          ))}
        </motion.div>

        <motion.div className="flex gap-6" animate={{ x: ['-50%', '0%'] }} transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}>
          {row2Skills.map((skill, index) => (
            <SkillCard key={`row2-${index}`} skill={skill} isHovered={hoveredCard === index + 100} onHover={() => setHoveredCard(index + 100)} onLeave={() => setHoveredCard(null)} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SkillCard({ skill, isHovered, onHover, onLeave }: { skill: typeof skills[0]; isHovered?: boolean; onHover?: () => void; onLeave?: () => void }) {
  return (
    <motion.div onMouseEnter={onHover} onMouseLeave={onLeave} whileHover={{ scale: 1.05, y: -5 }} className="flex-shrink-0 w-64 p-6 rounded-2xl glass border border-border/50 cursor-default relative overflow-hidden">
      <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent" initial={{ x: '-100%' }} animate={isHovered ? { x: '100%' } : { x: '-100%' }} transition={{ duration: 0.6 }} />
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">{skill.name}</h3>
          <span className="text-xs px-2 py-1 rounded-full bg-accent/20 text-accent">{skill.category}</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div className="h-full bg-gradient-primary rounded-full" initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} transition={{ duration: 1, ease: 'easeOut' }} />
        </div>
        <div className="flex justify-between mt-2 text-sm text-muted-foreground">
          <span>Proficiency</span>
          <span className="font-medium text-foreground">{skill.level}%</span>
        </div>
      </div>
    </motion.div>
  );
}
