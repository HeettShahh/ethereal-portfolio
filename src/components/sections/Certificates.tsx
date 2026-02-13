import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Award, ExternalLink, Calendar, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  skills: string[];
}

const certificates: Certificate[] = [
  {
    id: 'crla',
    title: 'International Tutor Training',
    issuer: 'College Reading & Learning Association',
    date: 'November 2025',
    description: 'Certified in international tutoring standards, demonstrating expertise in academic support methodologies.',
    skills: ['Tutoring', 'Academic Support', 'Communication', 'Pedagogy'],
  },
  {
    id: 'cs50',
    title: 'CS50 – Introduction to Computer Science',
    issuer: 'Harvard University',
    date: 'October 2020',
    description: 'Completed Harvard\'s rigorous introduction to computer science covering algorithms, data structures, and software engineering.',
    skills: ['C', 'Python', 'Algorithms', 'Data Structures'],
  },
  {
    id: 'ai-intro',
    title: 'Introduction to Artificial Intelligence',
    issuer: 'Great Learning',
    date: 'March 2022',
    description: 'Foundations of AI including machine learning concepts, neural networks, and practical applications.',
    skills: ['AI Fundamentals', 'Machine Learning', 'Neural Networks'],
  },
  {
    id: 'js-google',
    title: 'Programming Using JavaScript',
    issuer: 'Google (Grasshopper)',
    date: 'August 2021',
    description: 'JavaScript programming fundamentals certified by Google\'s Grasshopper platform.',
    skills: ['JavaScript', 'Web Development', 'Programming'],
  },
  {
    id: 'python-hero',
    title: 'Programming Using Python',
    issuer: 'Programming Hero',
    date: '2021',
    description: 'Python programming proficiency covering data types, control structures, and practical application development.',
    skills: ['Python', 'Scripting', 'Automation'],
  },
  {
    id: 'cs-fundamentals',
    title: 'Fundamentals of Computer Science',
    issuer: 'Code.org / Hour of Code',
    date: '2020',
    description: 'Foundational computer science concepts including computational thinking and problem-solving.',
    skills: ['CS Fundamentals', 'Computational Thinking', 'Logic'],
  },
];

export default function Certificates() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="py-24 relative z-10">
      <div ref={containerRef} className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Professional <span className="text-gradient">Certificates</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Certifications demonstrating commitment to continuous learning across CS, AI, and academic support.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certificates.map((certificate, index) => (
            <motion.div
              key={certificate.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative"
            >
              <div className="relative p-6 rounded-2xl glass border border-border/50 hover:border-accent/50 transition-all duration-300 overflow-hidden cursor-pointer" onClick={() => setSelectedCertificate(certificate)}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative mb-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center">
                    <Award className="w-7 h-7 text-white" />
                  </div>
                </div>
                <div className="relative space-y-3">
                  <h3 className="text-lg font-bold group-hover:text-gradient transition-all duration-300">{certificate.title}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Building className="w-4 h-4" />
                    <span className="text-sm">{certificate.issuer}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{certificate.date}</span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {certificate.skills.slice(0, 3).map(skill => (
                      <span key={skill} className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary">{skill}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={!!selectedCertificate} onOpenChange={() => setSelectedCertificate(null)}>
        <DialogContent className="max-w-md glass">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              {selectedCertificate?.title}
            </DialogTitle>
          </DialogHeader>
          {selectedCertificate && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Issuer</p>
                  <p className="font-medium">{selectedCertificate.issuer}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Date</p>
                  <p className="font-medium">{selectedCertificate.date}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Description</p>
                <p>{selectedCertificate.description}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Skills</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCertificate.skills.map(skill => (
                    <span key={skill} className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
