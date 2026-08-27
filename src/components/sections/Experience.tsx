import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Building2, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { MotionLayer } from '@/components/effects/MotionLayers';

const experiences = [
  {
    title: 'Junior Full Stack Engineer',
    company: 'Y Stem and Chess',
    location: 'Remote',
    period: 'May 2026 – Present',
    description: 'Building and maintaining mission-critical features for an online chess education platform serving thousands of active users globally.',
    achievements: [
      'Cut median page load 30% (800ms → 560ms) by killing N+1 queries with MongoDB aggregation pipelines and content caching',
      'Designed Domain-Driven microservices for users, course content, lesson progression, and analytics with hardened REST APIs',
      'Shipped Socket.io real-time notifications (lesson assignments, peer challenges, achievements) with reconnection + error recovery',
      'Maintain 90%+ test coverage (Jest, Supertest) and CI/CD via GitHub Actions; review code and mentor junior devs',
      'Contributed 5+ PRs to the open-source tutoring ecosystem; author API docs, schema references, and ADRs',
      'Stack: React 18, TypeScript, Node.js, Express, MongoDB, PostgreSQL, Firebase, Socket.io, Docker, AWS EC2, Redis',
    ],
    gradient: 'from-indigo-500 to-violet-500',
  },
  {
    title: 'Data Analytics & Research Intern',
    company: 'The International Sibling Society (ISS)',
    location: 'Remote',
    period: 'May 2026 – Present',
    description: 'Owning the analytics pipeline for an international platform across 190+ countries and 50,000+ users, tracking 15+ KPIs end to end.',
    achievements: [
      'Architected a four-module data collection system with GA4 custom events and SQL ETL consolidating web, mobile, and API logs',
      'Found East Africa users engage 45% more with key features, driving localized feature and onboarding recommendations',
      'Built Tableau + Looker Studio dashboards for 20+ stakeholders with daily refresh and anomaly alerts',
      'Surveyed 2,000+ users (NPS 62) and ran 15+ interviews plus regional focus groups synthesized into product recs',
      'Ensured GDPR / CCPA / PDPA compliance with anonymization, audit logging, and access controls',
      'Ran A/B tests at 80% statistical power using t-tests and chi-square analysis',
    ],
    gradient: 'from-sky-500 to-cyan-500',
  },
  {
    title: 'Mathematics Tutor (SASS)',
    company: 'University of Alabama at Birmingham',
    location: 'Birmingham, AL',
    period: 'Aug 2025 – Present',
    description: 'Empowering Division I student-athletes by providing personalized academic support in mathematics.',
    achievements: [
      'Tutor student-athletes 1-on-1 in Calculus I, II, Algebra, clarifying laws, content and applying active learning strategies',
      'Boosted confidence and independence for 10+ student-athletes, tracking progress toward higher grades',
      'Facilitated sessions emphasizing effective study techniques and critical thinking skills',
      'CRLA International Tutoring certified',
    ],
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    title: 'Student Assistant – Dean\'s Office',
    company: 'UAB School of Engineering',
    location: 'Birmingham, AL',
    period: 'Apr 2025 – Present',
    description: 'Maintaining operational efficiency of the Dean\'s Office through administrative excellence.',
    achievements: [
      'Process & maintain numerous academic files weekly with consistent accuracy',
      'Leveraged Excel data analysis to boost workflow efficiency and reduce report prep time for 20+ daily appointments',
      'Streamlined document management and departmental communication',
      'Delivered exceptional service to faculty, staff, students, and visitors',
    ],
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Campus Brand Ambassador',
    company: 'Fizz Mobile App',
    location: 'Birmingham, AL',
    period: 'Feb 2024',
    description: 'Promoted the Fizz mobile app to students across campus, enhancing brand visibility.',
    achievements: [
      'Reached 150+ students in a single day promoting the app',
      'Engaged directly with peers to foster app adoption and increase user engagement',
      'Developed strong communication and marketing skills representing a dynamic startup',
    ],
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Teacher\'s Assistant',
    company: 'H.B.K Sports Academy',
    location: 'Gujarat, India',
    period: 'Aug 2021 – Oct 2022',
    description: 'Supported lead instructors in training sessions, enhancing the learning experience for students.',
    achievements: [
      'Assisted in 3+ weekly training sessions for 30+ students per class',
      'Provided individualized coaching boosting participation and performance',
      'Ensured safe and effective instruction throughout all sessions',
    ],
    gradient: 'from-amber-500 to-orange-500',
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="experience" className="py-24 relative z-10">
      <div ref={containerRef} className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Work <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My professional journey and the impact I've made along the way
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <ExperienceCard key={exp.title + exp.company} experience={exp} index={index} isInView={isInView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({ experience, index, isInView }: { experience: typeof experiences[0]; index: number; isInView: boolean }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <MotionLayer depth={2} direction={index % 2 === 0 ? 'left' : 'right'}>
      <motion.div initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.2 }} className="relative">
        <motion.div whileHover={{ y: -5, scale: 1.02 }} transition={{ duration: 0.2 }} onClick={() => setIsExpanded(!isExpanded)} className="p-6 sm:p-8 rounded-2xl glass border border-border/50 cursor-pointer relative overflow-hidden group">
          <motion.div className={`absolute inset-0 bg-gradient-to-r ${experience.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />
          <motion.div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

          <div className="flex flex-col md:flex-row md:items-start gap-6 relative">
            <motion.div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${experience.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`} whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }} transition={{ duration: 0.5 }}>
              <Building2 className="w-8 h-8 text-white" />
            </motion.div>

            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    {experience.title}
                    <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                  </h3>
                  <p className="text-accent font-medium">{experience.company}</p>
                </div>
                <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-accent/10">
                    <MapPin className="w-3 h-3" />{experience.location}
                  </span>
                  <span className="flex items-center gap-1 px-2 py-1 rounded-full bg-accent/10">
                    <Calendar className="w-3 h-3" />{experience.period}
                  </span>
                </div>
              </div>

              <p className="text-muted-foreground mb-4">{experience.description}</p>

              <motion.ul initial={false} animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }} transition={{ duration: 0.3 }} className="space-y-2 overflow-hidden">
                {experience.achievements.map((achievement, i) => (
                  <motion.li key={i} initial={{ opacity: 0, x: -20 }} animate={isExpanded ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.1 }} className="flex items-start gap-2 text-sm">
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
