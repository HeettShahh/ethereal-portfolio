import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Award, Download, ExternalLink, X, Calendar, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  skills: string[];
  pdfPath: string;
  credentialId?: string;
  verifyUrl?: string;
}

const certificates: Certificate[] = [
  {
    id: 'aws-solutions-architect',
    title: 'AWS Solutions Architect Associate',
    issuer: 'Amazon Web Services',
    date: 'January 2024',
    description: 'Demonstrated ability to design distributed systems, implement cost-optimized architectures, and architect secure applications on AWS.',
    skills: ['Cloud Architecture', 'AWS Services', 'Security', 'Cost Optimization'],
    pdfPath: '/certificates/aws-solutions-architect.pdf',
    credentialId: 'AWS-SAA-12345',
    verifyUrl: 'https://aws.amazon.com/verification',
  },
  {
    id: 'google-cloud-professional',
    title: 'Google Cloud Professional Developer',
    issuer: 'Google Cloud',
    date: 'November 2023',
    description: 'Certified in designing, building, and managing applications using Google Cloud technologies.',
    skills: ['GCP', 'Cloud Functions', 'BigQuery', 'Kubernetes'],
    pdfPath: '/certificates/gcp-professional.pdf',
    credentialId: 'GCP-PD-67890',
    verifyUrl: 'https://cloud.google.com/certification',
  },
  {
    id: 'react-advanced',
    title: 'Advanced React Development',
    issuer: 'Meta',
    date: 'September 2023',
    description: 'Mastery of advanced React patterns, performance optimization, and building scalable frontend applications.',
    skills: ['React', 'TypeScript', 'Performance', 'Testing'],
    pdfPath: '/certificates/react-advanced.pdf',
    credentialId: 'META-REACT-11111',
  },
  {
    id: 'cybersecurity-fundamentals',
    title: 'Cybersecurity Fundamentals',
    issuer: 'CompTIA',
    date: 'July 2023',
    description: 'Foundation in cybersecurity principles, threat detection, and security best practices.',
    skills: ['Security', 'Threat Analysis', 'Network Security', 'Compliance'],
    pdfPath: '/certificates/cybersecurity.pdf',
    credentialId: 'COMPTIA-SEC-22222',
    verifyUrl: 'https://www.comptia.org/certifications',
  },
];

const CertificateCard = ({ 
  certificate, 
  index, 
  isInView,
  onPreview 
}: { 
  certificate: Certificate; 
  index: number; 
  isInView: boolean;
  onPreview: (cert: Certificate) => void;
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative"
    >
      <div className="relative p-6 rounded-2xl glass border border-border/50 hover:border-accent/50 transition-all duration-300 overflow-hidden">
        {/* Background gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Icon */}
        <div className="relative mb-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center">
            <Award className="w-7 h-7 text-white" />
          </div>
        </div>

        {/* Content */}
        <div className="relative space-y-3">
          <h3 className="text-xl font-bold group-hover:text-gradient transition-all duration-300">
            {certificate.title}
          </h3>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <Building className="w-4 h-4" />
            <span className="text-sm">{certificate.issuer}</span>
          </div>
          
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">{certificate.date}</span>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2">
            {certificate.description}
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-2 pt-2">
            {certificate.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="px-2 py-1 text-xs rounded-full bg-primary/10 text-primary"
              >
                {skill}
              </span>
            ))}
            {certificate.skills.length > 3 && (
              <span className="px-2 py-1 text-xs rounded-full bg-muted text-muted-foreground">
                +{certificate.skills.length - 3}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2 pt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPreview(certificate)}
              className="flex-1"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button
              asChild
              size="sm"
              className="flex-1 bg-gradient-primary hover:opacity-90 text-white"
            >
              <a href={certificate.pdfPath} download>
                <Download className="w-4 h-4 mr-2" />
                Download
              </a>
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Certificates() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  return (
    <section id="certificates" className="py-24 relative z-10">
      <div ref={containerRef} className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Professional <span className="text-gradient">Certificates</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Industry-recognized certifications demonstrating expertise across various technologies and domains.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {certificates.map((certificate, index) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              index={index}
              isInView={isInView}
              onPreview={setSelectedCertificate}
            />
          ))}
        </div>
      </div>

      {/* Preview Modal */}
      <Dialog open={!!selectedCertificate} onOpenChange={() => setSelectedCertificate(null)}>
        <DialogContent className="max-w-2xl glass">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Award className="w-5 h-5 text-white" />
              </div>
              {selectedCertificate?.title}
            </DialogTitle>
          </DialogHeader>
          
          {selectedCertificate && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Issuing Organization</p>
                  <p className="font-medium">{selectedCertificate.issuer}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Issue Date</p>
                  <p className="font-medium">{selectedCertificate.date}</p>
                </div>
                {selectedCertificate.credentialId && (
                  <div className="col-span-2">
                    <p className="text-sm text-muted-foreground">Credential ID</p>
                    <p className="font-mono text-sm">{selectedCertificate.credentialId}</p>
                  </div>
                )}
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Description</p>
                <p className="text-foreground">{selectedCertificate.description}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Skills Covered</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCertificate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Certificate Preview (placeholder) */}
              <div className="aspect-[4/3] rounded-lg bg-muted/50 flex items-center justify-center border border-border/50">
                <div className="text-center">
                  <Award className="w-16 h-16 mx-auto text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">Certificate Preview</p>
                  <p className="text-sm text-muted-foreground">PDF will open in new tab</p>
                </div>
              </div>

              <div className="flex gap-3">
                {selectedCertificate.verifyUrl && (
                  <Button
                    variant="outline"
                    className="flex-1"
                    asChild
                  >
                    <a href={selectedCertificate.verifyUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Verify Credential
                    </a>
                  </Button>
                )}
                <Button
                  className="flex-1 bg-gradient-primary hover:opacity-90 text-white"
                  asChild
                >
                  <a href={selectedCertificate.pdfPath} download>
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
