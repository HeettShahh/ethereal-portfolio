import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Award, BookOpen, Star } from 'lucide-react';
import Carousel3D from '@/components/effects/Carousel3D';
import GlassButton from '@/components/effects/GlassButton';

const education = [
  {
    degree: 'Master of Science in Computer Science',
    school: 'Stanford University',
    year: '2018',
    description: 'Specialized in Machine Learning and Distributed Systems',
    icon: GraduationCap,
    gradient: 'from-violet-500 to-purple-500',
  },
  {
    degree: 'Bachelor of Science in Software Engineering',
    school: 'MIT',
    year: '2016',
    description: 'Graduated with Honors, Dean\'s List',
    icon: BookOpen,
    gradient: 'from-cyan-500 to-blue-500',
  },
];

const certifications = [
  { id: '1', name: 'AWS Solutions Architect', issuer: 'Amazon', year: '2023', gradient: 'from-orange-500 to-amber-500' },
  { id: '2', name: 'Google Cloud Professional', issuer: 'Google', year: '2023', gradient: 'from-blue-500 to-cyan-500' },
  { id: '3', name: 'React Developer Certification', issuer: 'Meta', year: '2022', gradient: 'from-sky-500 to-blue-500' },
  { id: '4', name: 'Kubernetes Administrator', issuer: 'CNCF', year: '2022', gradient: 'from-violet-500 to-purple-500' },
];

export default function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section id="education" className="py-24 relative z-10 overflow-hidden">
      <div ref={containerRef} className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Education & <span className="text-gradient">Certifications</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Continuous learning is at the core of my professional growth
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Education Cards */}
          <div>
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-accent" />
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: -30, rotateY: -15 }}
                  animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  whileHover={{ 
                    scale: 1.03, 
                    rotateY: 5,
                    boxShadow: '0 20px 40px -20px rgba(0,0,0,0.3)',
                  }}
                  className="p-6 rounded-2xl glass border border-border/50 cursor-default relative overflow-hidden group"
                  style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
                >
                  {/* Animated gradient background */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${edu.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  />
                  
                  {/* Floating particles on hover */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`absolute w-2 h-2 rounded-full bg-gradient-to-r ${edu.gradient} opacity-0 group-hover:opacity-60`}
                      initial={{ x: '50%', y: '50%' }}
                      whileHover={{
                        x: [null, `${Math.random() * 100}%`],
                        y: [null, `${Math.random() * 100}%`],
                        transition: { duration: 2, repeat: Infinity, repeatType: 'reverse' }
                      }}
                    />
                  ))}
                  
                  <div className="flex items-start gap-4 relative">
                    <motion.div 
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${edu.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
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
          </div>

          {/* 3D Certification Carousel */}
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
                    <motion.div
                      className={`w-16 h-16 rounded-full bg-gradient-to-br ${cert.gradient} flex items-center justify-center mb-4 shadow-lg`}
                      animate={{ 
                        boxShadow: [
                          '0 0 20px rgba(255,255,255,0.2)',
                          '0 0 40px rgba(255,255,255,0.4)',
                          '0 0 20px rgba(255,255,255,0.2)',
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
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
          </div>
        </div>
      </div>
    </section>
  );
}
