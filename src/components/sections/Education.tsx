import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, BookOpen, Star, TrendingUp } from 'lucide-react';
import Carousel3D from '@/components/effects/Carousel3D';

const education = [
  {
    degree: 'Bachelor of Science – Applied Mathematics',
    school: 'University of Alabama at Birmingham',
    year: '2025 – 2027',
    description: 'Concentration: Applied Mathematics & Scientific Computation. Coursework: Calculus I–III, Linear Algebra, Differential Equations, Probability & Statistics, Optimization.',
    icon: GraduationCap,
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    degree: 'Bachelor of Arts – Computer Science',
    school: 'University of Alabama at Birmingham',
    year: '2023 – 2027',
    description: 'Coursework: Data Structures & Algorithms, Systems Programming, Networking, OOP in C++, Mobile App Development, Software Engineering.',
    icon: BookOpen,
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    degree: 'Minor – Finance',
    school: 'UAB Collat School of Business',
    year: '2025 – 2027',
    description: 'Coursework: Principles of Microeconomics, Business Foundations. Building quantitative finance foundations.',
    icon: TrendingUp,
    gradient: 'from-emerald-500 to-teal-500',
  },
];

const certifications = [
  { id: '1', name: 'CRLA International Tutoring', issuer: 'CRLA', year: '2025', gradient: 'from-violet-500 to-purple-500' },
  { id: '2', name: 'CS50 – Harvard', issuer: 'Harvard University', year: '2020', gradient: 'from-red-500 to-rose-500' },
  { id: '3', name: 'Introduction to AI', issuer: 'Great Learning', year: '2022', gradient: 'from-blue-500 to-cyan-500' },
  { id: '4', name: 'JavaScript – Grasshopper', issuer: 'Google', year: '2021', gradient: 'from-emerald-500 to-green-500' },
  { id: '5', name: 'Python Programming', issuer: 'Programming Hero', year: '2021', gradient: 'from-amber-500 to-orange-500' },
];

export default function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="education" className="py-24 relative z-10 overflow-hidden">
      <div ref={containerRef} className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Education & <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Dual degrees, Dean's List honors, and a commitment to continuous learning
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div>
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-accent" />
              Education
              <span className="ml-2 text-sm text-accent font-normal">GPA: 3.46</span>
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -30, rotateY: -15 }}
                  animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ scale: 1.03, rotateY: 5, boxShadow: '0 20px 40px -20px rgba(0,0,0,0.3)' }}
                  className="p-6 rounded-2xl glass border border-border/50 cursor-default relative overflow-hidden group"
                  style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
                >
                  <motion.div className={`absolute inset-0 bg-gradient-to-br ${edu.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  <div className="flex items-start gap-4 relative">
                    <motion.div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${edu.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`} whileHover={{ rotate: 360 }} transition={{ duration: 0.8 }}>
                      <edu.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-lg">{edu.degree}</h4>
                      <p className="text-accent">{edu.school}</p>
                      <p className="text-sm text-muted-foreground mt-1">{edu.year}</p>
                      <p className="text-sm text-muted-foreground mt-2">{edu.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Honors */}
            <div className="mt-6 p-4 rounded-xl glass border border-amber-500/20">
              <h4 className="text-sm font-semibold text-amber-400 mb-2 flex items-center gap-2">
                <Star className="w-4 h-4 fill-amber-400" /> Honors & Awards
              </h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Dean's List – Fall 2023, Spring 2025, Fall 2025</li>
                <li>• UAB International Scholarship Recipient</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-accent" />
              Certifications
            </h3>
            <Carousel3D
              items={certifications.map(cert => ({
                id: cert.id,
                gradient: `bg-gradient-to-br ${cert.gradient}`,
                content: (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <motion.div className={`w-16 h-16 rounded-full bg-gradient-to-br ${cert.gradient} flex items-center justify-center mb-4 shadow-lg`} animate={{ boxShadow: ['0 0 20px rgba(255,255,255,0.2)', '0 0 40px rgba(255,255,255,0.4)', '0 0 20px rgba(255,255,255,0.2)'] }} transition={{ duration: 2, repeat: Infinity }}>
                      <Award className="w-8 h-8 text-white" />
                    </motion.div>
                    <h4 className="font-bold text-lg mb-2">{cert.name}</h4>
                    <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                    <div className="flex items-center gap-1 mt-2">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="text-sm text-amber-400">{cert.year}</span>
                    </div>
                  </div>
                ),
              }))}
              autoRotate
              rotateSpeed={4000}
            />

            {/* Languages */}
            <div className="mt-8 p-4 rounded-xl glass border border-border/50">
              <h4 className="text-sm font-semibold mb-3">Languages</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { lang: 'English', level: 'Full Professional' },
                  { lang: 'Hindi', level: 'Native' },
                  { lang: 'Gujarati', level: 'Native' },
                  { lang: 'French', level: 'Elementary' },
                ].map(l => (
                  <div key={l.lang} className="text-sm">
                    <span className="font-medium">{l.lang}</span>
                    <span className="text-muted-foreground text-xs ml-2">({l.level})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
