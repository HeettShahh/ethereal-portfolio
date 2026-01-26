import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Building2, Calendar, MapPin } from 'lucide-react';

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

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.title} experience={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({
  experience,
  index,
}: {
  experience: typeof experiences[0];
  index: number;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative"
    >
      {/* Timeline connector */}
      {index < experiences.length - 1 && (
        <div className="absolute left-8 top-20 bottom-0 w-0.5 bg-border hidden md:block" />
      )}

      <motion.div
        animate={{
          scale: isHovered ? 1.02 : 1,
          y: isHovered ? -5 : 0,
          boxShadow: isHovered 
            ? '0 25px 50px -12px rgba(0, 0, 0, 0.25)' 
            : '0 0 0 0 rgba(0, 0, 0, 0)',
        }}
        transition={{ duration: 0.15, ease: 'easeOut' }}
        className="p-6 sm:p-8 rounded-2xl glass border border-border/50 relative overflow-hidden cursor-default"
      >
        {/* Hover glow effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-primary opacity-0 pointer-events-none"
          animate={{ opacity: isHovered ? 0.05 : 0 }}
          transition={{ duration: 0.15 }}
        />

        <div className="flex flex-col md:flex-row md:items-start gap-6 relative">
          {/* Timeline dot */}
          <div className="hidden md:flex w-16 h-16 rounded-2xl bg-gradient-primary items-center justify-center flex-shrink-0">
            <Building2 className="w-8 h-8 text-white" />
          </div>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <div>
                <h3 className="text-xl font-bold">{experience.title}</h3>
                <p className="text-accent font-medium">{experience.company}</p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {experience.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {experience.period}
                </span>
              </div>
            </div>

            <p className="text-muted-foreground mb-4">{experience.description}</p>

            <ul className="space-y-2">
              {experience.achievements.map((achievement, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: isHovered ? 1 : 0.8, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-2 text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <span>{achievement}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
