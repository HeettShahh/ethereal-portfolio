export const RESUME_URL = '/downloads/Heet_Shah_Resume.pdf';

export const profile = {
  name: 'Heet Shah',
  title: 'Software Engineer · Applied Mathematics · Finance',
  email: 'Heet2023shah@gmail.com',
  phone: '205-962-2226',
  linkedin: 'https://linkedin.com/in/heetshahh',
  github: 'https://github.com/HeettShahh',
  location: 'Birmingham, AL',
  interests: ['Painting', 'Drawing', 'Tennis', 'Soccer', 'Pickleball', 'Badminton', 'Chess', 'Travelling', 'Adrenaline-rush activities'],
  availability: 'Open to work: full-time software, data, and quantitative roles anywhere in the USA.',
  summary:
    'Full-stack engineer and dual-degree student in Computer Science and Applied Mathematics at UAB, with a minor in Finance. I build production web systems, scientific image-analysis workflows, data pipelines, and quantitative tools, and I measure the impact of my work in latency, coverage, and dollars saved.',
};

export const experience = [
  {
    role: 'Undergraduate Research Assistant',
    company: 'Banaszak Holl Lab, UAB School of Engineering',
    period: 'Nov 2026 – Present',
    points: [
      'Develop and maintain Python-based image-analysis workflows, adapting existing MATLAB/Mountains methods to analyze O-PTIR microscopy images of Advair Diskus and Wixela Inhub inhaler samples.',
      'Analyze and classify particle composition across fluticasone propionate (FP), salmeterol xinafoate (SX), and lactose monohydrate (LH) channels, measuring particle counts and size distributions using D10, D50, D90, SPAN, and GSD.',
      'Reproduced all 24 values in the F1 reference table using Python, matching the saved Mountains measurements at the reported precision.',
      'Compare Python segmentation of raw microscopy images against Mountains results; investigate thresholding and aggregate-channel differences, improving median particle diameter across seven test fields from 3.58 to 5.35 µm, compared with 5.70 µm in Mountains.',
      'Develop and refine image-classification methods using pixel hue and saturation to improve small-particle identification and reduce unclassified results; validate changes using experimental microscopy datasets.',
    ],
    stack: ['Python', 'Image Analysis', 'O-PTIR', 'MATLAB', 'Mountains', 'Particle Classification'],
  },
  {
    role: 'Associate Software Engineer',
    company: 'Kolossos Capital Management & Meridian Creative Group',
    period: 'Sep 2026',
    points: [
      'Engineered full-stack React/TypeScript applications and RESTful APIs for financial and creative management dashboards.',
      'Architected databases and deployed CI/CD workflows across AWS and GCP.',
    ],
    stack: ['React', 'TypeScript', 'REST', 'AWS', 'GCP', 'CI/CD'],
  },
  {
    role: 'Junior Full Stack Engineer',
    company: 'Y STEM and CHESS',
    period: 'May 2026 – Aug 2026',
    points: [
      'Architected Node.js and MongoDB microservices using Domain-Driven Design for course content and progression across thousands of users.',
      'Eliminated N+1 query bottlenecks with aggregation pipelines and caching, cutting median page load 30% (800ms to 560ms).',
      'Built a Socket.io real-time notification system with custom reconnection and error recovery.',
      'Maintained 90%+ test coverage with Jest and Supertest, CI/CD via GitHub Actions, and 5+ open-source PRs.',
    ],
    stack: ['Node.js', 'MongoDB', 'Socket.io', 'Jest', 'GitHub Actions'],
  },
  {
    role: 'Data & Research Analyst',
    company: 'The International Sibling Society',
    period: 'Jun 2026 – Aug 2026',
    points: [
      'Designed a four-module data architecture with GA4 event tracking and SQL ETL, monitoring 15+ KPIs across 50,000+ users in 190+ countries.',
      'Built daily-refreshing Tableau and Data Studio executive dashboards with anomaly alerts for 20+ stakeholders.',
      'Ran A/B tests (t-tests, chi-square, 80% power) and surveys of 2,000+ users that guided localized rollouts.',
      'Enforced GDPR, CCPA, and PDPA compliance with anonymization, access controls, and audit logging.',
    ],
    stack: ['SQL', 'GA4', 'Tableau', 'Statistics'],
  },
  {
    role: 'Academic Tutor (Math & Statistics)',
    company: 'UAB Student Athlete Support Services',
    period: 'Aug 2025 – Dec 2026',
    points: [
      'Taught Calculus I–III, Linear Algebra, Differential Equations, and Optimization to 10–15 student-athletes weekly.',
      'Raised average grades by 1.5 letter grades with a 95% eligibility retention rate. CRLA certified.',
    ],
    stack: ['Calculus', 'Linear Algebra', 'Pedagogy'],
  },
  {
    role: 'Student Assistant',
    company: "UAB School of Engineering – Dean's Office",
    period: 'Apr 2025 – Present',
    points: [
      'Developed Python scripts to automate 8 administrative workflows, reducing transcript processing from 10 hours to 20 minutes per week and reporting from 3 hours to 5 minutes.',
      'Maintain 500+ confidential records at 99.8% accuracy under FERPA with role-based audit trails.',
    ],
    stack: ['Python', 'Automation'],
  },
  {
    role: 'Campus Brand Ambassador',
    company: 'Fizz Mobile',
    period: 'Feb 2024',
    points: ['Promoted the Fizz app through on-campus outreach, engaging 150+ students and driving brand awareness in a single day.'],
    stack: ['Outreach', 'Communication'],
  },
  {
    role: "Teacher's Assistant",
    company: 'H.B.Kapadia Sports Academy',
    period: 'Aug 2021 – Oct 2022',
    points: ['Assisted in 3+ weekly training sessions for 30+ students per class, delivering individualized coaching and improving participation.'],
    stack: ['Coaching', 'Leadership'],
  },
];

export const projects = [
  {
    name: 'Anthem AI',
    subtitle: 'Drone-based traffic monitoring',
    stack: ['Python', 'FastAPI', 'YOLOv8', 'PostgreSQL', 'JavaFX'],
    points: [
      'FastAPI microservices and a YOLOv8 vision pipeline with 95%+ detection accuracy.',
      'PostgreSQL pipeline tracks traffic conditions over 5-, 15-, and 60-minute intervals; explored drone-based monitoring as a lower-cost alternative to stationary sensors.',
      'Multithreaded JavaFX dashboard with sub-200ms latency from frame to UI.',
    ],
    link: 'https://github.com/HeettShahh/Best_B4_CS422',
    demo: '/anthem',
  },
  {
    name: 'PORTAL',
    subtitle: 'Full-stack logistics marketplace',
    stack: ['React', 'TypeScript', 'Node.js', 'Socket.io', 'Firebase'],
    points: [
      'Two-sided marketplace connecting customers with drivers for same-day delivery.',
      'Custom Socket.io server for job broadcasting, status propagation, and encrypted chat.',
      'Optimistic locking and atomic Firestore transactions resolve acceptance race conditions.',
    ],
  },
  {
    name: 'Best B4',
    subtitle: 'iOS expiry tracker',
    stack: ['Swift', 'SwiftUI', 'Core Data', 'CloudKit', 'Vision'],
    points: [
      'Tracks food expiration with biometric authentication and expiration reminders.',
      'Offline Core Data storage with CloudKit sync and OCR receipt scanning.',
    ],
    link: 'https://github.com/HeettShahh/Best_B4_CS422',
  },
  {
    name: 'Tensor Engine',
    subtitle: 'Quantitative linear algebra in C++',
    stack: ['C++', 'STL', 'Templates'],
    points: [
      '3D tensor engine with 15+ operations on a single contiguous row-major buffer with move semantics.',
      'Benchmarked cache behavior against hand-optimized algorithms such as Strassen.',
    ],
    link: 'https://github.com/HeettShahh/OOP-Cpp-Tensor-Matrix-Library',
  },
  {
    name: 'iMessage Automation Service',
    subtitle: 'Messaging workflows',
    stack: ['TypeScript', 'Node.js', 'Supabase'],
    points: ['Webhook-driven intent parsing that triggers real-time automated responses.'],
  },
  {
    name: 'Sokoban',
    subtitle: 'Systems-level puzzle game',
    stack: ['C'],
    points: ['Low-level memory management and efficient collision detection under strict constraints.'],
    link: 'https://github.com/HeettShahh/CS332_system_programming',
  },
  {
    name: 'Numerical Visualization',
    subtitle: 'Computational mathematics and physics',
    stack: ['MATLAB', 'Numerical Methods', 'Visualization'],
    points: ['Developed 30+ MATLAB simulations of limits, derivatives, and integrals, alongside 10+ physics applications.'],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'C++', 'TypeScript', 'JavaScript', 'SQL', 'Swift', 'Java', 'Bash'] },
  { group: 'Frontend & Mobile', items: ['React', 'Next.js', 'Vite', 'Tailwind CSS', 'Framer Motion', 'SwiftUI'] },
  { group: 'Backend & APIs', items: ['Node.js', 'Express', 'FastAPI', 'REST', 'Socket.io', 'JWT/OAuth'] },
  { group: 'Data & Cloud', items: ['PostgreSQL', 'MongoDB', 'Firebase', 'Supabase', 'AWS', 'GCP', 'Docker', 'CI/CD'] },
  { group: 'AI/ML & Analytics', items: ['YOLOv8', 'PyTorch', 'OpenCV', 'O-PTIR Image Analysis', 'MountainsSPIP', 'Matplotlib', 'NumPy', 'Pandas', 'scikit-learn', 'Tableau', 'GA4'] },
  { group: 'Mathematics', items: ['Linear Algebra', 'Differential Equations', 'Optimization', 'Probability & Statistics', 'MATLAB'] },
];

export const education = [
  { degree: 'B.S. Mathematics', detail: 'Concentration: Applied Mathematics & Scientific Computation', period: 'Expected May 2027' },
  { degree: 'B.A. Computer Science', detail: 'Minor: Finance', period: 'Expected May 2027' },
];
export const honors = ["UAB Dean's List", 'UAB International Scholarship Recipient'];

export const certifications = [
  { name: 'Financial Engineering and Risk Management', issuer: 'Columbia University' },
  { name: 'Finance and Quantitative Modeling for Analysts', issuer: 'University of Pennsylvania' },
  { name: 'Azure Fundamentals', issuer: 'Microsoft' },
  { name: 'CRLA International Tutoring', issuer: 'CRLA' },
  { name: 'Python', issuer: 'Programming Hero' },
  { name: 'Introduction to AI', issuer: 'Great Learning' },
  { name: 'JavaScript', issuer: 'Google (Grasshopper)' },
  { name: 'Fundamentals of Computer Science', issuer: 'Hour of Code' },
];
