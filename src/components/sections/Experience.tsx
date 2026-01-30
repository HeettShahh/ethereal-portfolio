import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Building2, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { MotionLayer } from '@/components/effects/MotionLayers';
import TypewriterText from '@/components/effects/TypewriterText';

const experiences = [
  {
    title: 'Senior Frontend Developer',
    company: 'Tech Innovators Inc.',
    location: 'San Francisco, CA',
    period: '2022 - Present',
    description: 'Leading frontend development for enterprise SaaS applications. Architecting scalable solutions and mentoring junior developers.',
    achievements: [
      'Reduced page load time by 40% through optimization',
      'Led migration from legacy codebase to modern React',
      'Established component library used across 5 products',
    ],
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    title: 'Full Stack Developer',
    company: 'Digital Solutions Co.',
    location: 'New York, NY',
    period: '2020 - 2022',
    description: 'Developed and maintained multiple client projects using React, Node.js, and PostgreSQL.',
    achievements: [
      'Built e-commerce platform serving 100k+ users',
      'Implemented CI/CD pipeline reducing deploy time by 60%',
      'Created automated testing suite with 85% coverage',
    ],
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Junior Developer',
    company: 'StartupXYZ',
    location: 'Austin, TX',
    period: '2018 - 2020',
    description: 'Started my professional journey building web applications and learning industry best practices.',
    achievements: [
      'Developed customer-facing dashboard from scratch',
      'Integrated third-party APIs for payment processing',
      'Contributed to open-source projects',
    ],
    gradient: 'from-emerald-500 to-teal-500',
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-24 relative z-10">
      <div ref={containerRef} className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My professional journey and the impact I've made along the way
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-1/2 md:left-[calc(50%-400px+2rem)] top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent via-primary to-accent/20 hidden md:block" />
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <ExperienceCard key={exp.title} experience={exp} index={index} isInView={isInView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({
  experience,
  index,
  isInView,
}: {
  experience: typeof experiences[0];
  index: number;
  isInView: boolean;
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <MotionLayer depth={2} direction={index % 2 === 0 ? 'left' : 'right'}>
      <motion.div
        initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, delay: index * 0.2 }}
        className="relative"
      >
        {/* Timeline dot */}
        <motion.div
          className={`hidden md:block absolute left-0 w-4 h-4 rounded-full bg-gradient-to-r ${experience.gradient}`}
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ delay: index * 0.2 + 0.3, type: 'spring' }}
          style={{ left: 'calc(-2rem + 8px)', top: '2rem' }}
        >
          <motion.div
            className="absolute inset-0 rounded-full bg-inherit"
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        <motion.div
          whileHover={{ y: -5, scale: 1.02 }}
          transition={{ duration: 0.2 }}
          onClick={() => setIsExpanded(!isExpanded)}
          className="p-6 sm:p-8 rounded-2xl glass border border-border/50 cursor-pointer relative overflow-hidden group"
        >
          {/* Gradient overlay on hover */}
          <motion.div
            className={`absolute inset-0 bg-gradient-to-r ${experience.gradient} opacity-0 group-hover:opacity-5 transition-opacity`}
          />

          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
          />

          <div className="flex flex-col md:flex-row md:items-start gap-6 relative">
            {/* Icon with gradient */}
            <motion.div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${experience.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
              whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <Building2 className="w-8 h-8 text-white" />
            </motion.div>

            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    {experience.title}
                    <ChevronRight 
                      className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} 
                    />
                  </h3>
                  <p className="text-accent font-medium">{experience.company}</p>
                </div>
                <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-accent/10">
                    <MapPin className="w-3 h-3" />
                    {experience.location}
                  </span>
                  <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-accent/10">
                    <Calendar className="w-3 h-3" />
                    {experience.period}
                  </span>
                </div>
              </div>

              <p className="text-muted-foreground mb-4">{experience.description}</p>

              {/* Expandable achievements with typewriter effect */}
              <motion.ul
                initial={false}
                animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-2 overflow-hidden"
              >
                {experience.achievements.map((achievement, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isExpanded ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-2 text-sm"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${experience.gradient} mt-2 flex-shrink-0`} />
                    <span>{achievement}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </MotionLayer>
  );
}
