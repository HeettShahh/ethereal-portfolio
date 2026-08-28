import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code2, Calculator, TrendingUp, Users } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: 'Full Stack Engineering',
    description: 'React 18 + TypeScript front ends on Node/Express, FastAPI, MongoDB, PostgreSQL and Firebase, shipped with Docker and CI/CD.',
  },
  {
    icon: Calculator,
    title: 'Applied Mathematics',
    description: 'Strong foundation in Calculus I–III, Linear Algebra, Differential Equations & Optimization.',
  },
  {
    icon: TrendingUp,
    title: 'Data, Analytics & Finance',
    description: 'GA4 + SQL ETL pipelines, Tableau dashboards, A/B testing, plus a Finance minor in portfolio theory and risk.',
  },
  {
    icon: Users,
    title: 'Teaching & Leadership',
    description: 'Mathematics tutor for Division I student-athletes, Dean\'s Office assistant, and mentor to junior developers.',
  },
];


export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 relative z-10">
      <div ref={containerRef} className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A result-driven student with a unique convergence of algorithmic precision, financial insight, and technical expertise.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }} className="space-y-6">
            <p className="text-lg leading-relaxed">
              Pursuing dual bachelor's degrees in <strong className="text-gradient">Applied Mathematics</strong> and{' '}
              <strong className="text-gradient">Computer Science</strong> with a minor in Finance at the University of Alabama at Birmingham.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Academic strengths include Multivariable Calculus (I–III), Linear Algebra, Probability & Statistics,
              and engineering in Python, TypeScript, C++, and Swift. Currently maintaining a 3.46 GPA with multiple Dean's List honors.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Currently a <strong className="text-accent">Junior Full Stack Engineer at Y Stem and Chess</strong>, building
              domain-driven microservices and Socket.io realtime features for a chess education platform, and a{' '}
              <strong className="text-accent">Data Analytics & Research Intern at The International Sibling Society</strong>,
              owning analytics across 190+ countries and 50,000+ users. Also tutoring Division I student-athletes through SASS
              and supporting the School of Engineering Dean's Office.
            </p>
            <div className="flex flex-wrap gap-3">
              {['TypeScript', 'React 18', 'Node.js', 'Python', 'FastAPI', 'MongoDB', 'PostgreSQL', 'Firebase', 'Docker', 'C++', 'Swift', 'SQL'].map(lang => (
                <span key={lang} className="px-3 py-1 text-xs rounded-full bg-accent/20 text-accent font-medium">{lang}</span>
              ))}
            </div>

          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="p-6 rounded-2xl glass border border-border/50 cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
