import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Camera, Gamepad2, Music, Plane, Book, Coffee, Palette, Mountain } from 'lucide-react';

interface Hobby {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  gradient: string;
  details: string[];
  image?: string;
}

const hobbies: Hobby[] = [
  {
    id: 'photography',
    title: 'Photography',
    description: 'Capturing moments through the lens',
    icon: Camera,
    color: 'text-rose-500',
    gradient: 'from-rose-500 to-pink-500',
    details: [
      'Landscape & Nature Photography',
      'Street Photography',
      'Portrait Sessions',
      'Photo Editing in Lightroom',
    ],
  },
  {
    id: 'gaming',
    title: 'Gaming',
    description: 'Exploring virtual worlds and stories',
    icon: Gamepad2,
    color: 'text-violet-500',
    gradient: 'from-violet-500 to-purple-500',
    details: [
      'RPGs & Story-driven Games',
      'Competitive FPS',
      'Indie Game Exploration',
      'Game Design Appreciation',
    ],
  },
  {
    id: 'music',
    title: 'Music',
    description: 'Creating and enjoying melodies',
    icon: Music,
    color: 'text-cyan-500',
    gradient: 'from-cyan-500 to-blue-500',
    details: [
      'Guitar & Piano',
      'Electronic Music Production',
      'Vinyl Collection',
      'Live Concert Experiences',
    ],
  },
  {
    id: 'travel',
    title: 'Travel',
    description: 'Discovering new places and cultures',
    icon: Plane,
    color: 'text-amber-500',
    gradient: 'from-amber-500 to-orange-500',
    details: [
      'Cultural Immersion',
      'Adventure Tourism',
      'Food Exploration',
      'Travel Photography',
    ],
  },
  {
    id: 'reading',
    title: 'Reading',
    description: 'Endless learning through books',
    icon: Book,
    color: 'text-emerald-500',
    gradient: 'from-emerald-500 to-teal-500',
    details: [
      'Science Fiction & Fantasy',
      'Technical Literature',
      'Philosophy',
      'Biographies',
    ],
  },
  {
    id: 'coffee',
    title: 'Coffee',
    description: 'The art of brewing perfection',
    icon: Coffee,
    color: 'text-orange-600',
    gradient: 'from-orange-600 to-amber-600',
    details: [
      'Home Brewing Methods',
      'Single Origin Exploration',
      'Latte Art Practice',
      'Coffee Shop Adventures',
    ],
  },
  {
    id: 'art',
    title: 'Digital Art',
    description: 'Creative expression through pixels',
    icon: Palette,
    color: 'text-pink-500',
    gradient: 'from-pink-500 to-rose-500',
    details: [
      'UI/UX Design',
      'Digital Illustrations',
      '3D Modeling',
      'Generative Art',
    ],
  },
  {
    id: 'hiking',
    title: 'Hiking',
    description: 'Finding peace in nature',
    icon: Mountain,
    color: 'text-green-500',
    gradient: 'from-green-500 to-emerald-500',
    details: [
      'Mountain Trails',
      'Nature Reserves',
      'Camping Adventures',
      'Wildlife Spotting',
    ],
  },
];

const HobbyCard = ({ 
  hobby, 
  index, 
  isInView,
  isExpanded,
  onToggle,
}: { 
  hobby: Hobby; 
  index: number; 
  isInView: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}) => {
  const Icon = hobby.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: 'spring',
        stiffness: 100,
      }}
      className="perspective-1000"
    >
      <motion.div
        whileHover={{ 
          scale: 1.05,
          rotateY: 5,
          z: 50,
        }}
        whileTap={{ scale: 0.98 }}
        onClick={onToggle}
        className={`
          relative cursor-pointer overflow-hidden rounded-2xl 
          glass border border-border/50 hover:border-accent/50 
          transition-all duration-300
          ${isExpanded ? 'row-span-2' : ''}
        `}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Background gradient */}
        <div 
          className={`
            absolute inset-0 opacity-0 hover:opacity-10 transition-opacity duration-300
            bg-gradient-to-br ${hobby.gradient}
          `}
        />
        
        {/* Animated background orb */}
        <motion.div
          className={`absolute w-32 h-32 rounded-full blur-3xl bg-gradient-to-r ${hobby.gradient} opacity-20`}
          animate={{
            x: [0, 20, 0],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ right: '-10%', top: '-10%' }}
        />

        <div className="relative p-6">
          {/* Icon */}
          <motion.div
            className={`
              w-14 h-14 rounded-xl mb-4 flex items-center justify-center
              bg-gradient-to-br ${hobby.gradient}
            `}
            whileHover={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.5 }}
          >
            <Icon className="w-7 h-7 text-white" />
          </motion.div>

          {/* Content */}
          <h3 className="text-xl font-bold mb-2">{hobby.title}</h3>
          <p className="text-muted-foreground text-sm mb-4">{hobby.description}</p>

          {/* Expanded details */}
          <motion.div
            initial={false}
            animate={{ 
              height: isExpanded ? 'auto' : 0,
              opacity: isExpanded ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-4 border-t border-border/50">
              <ul className="space-y-2">
                {hobby.details.map((detail, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isExpanded ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${hobby.gradient}`} />
                    {detail}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Expand indicator */}
          <motion.div
            className="absolute bottom-4 right-4"
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${hobby.gradient} flex items-center justify-center`}>
              <svg
                className="w-3 h-3 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function Hobbies() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="hobbies" className="py-24 relative z-10">
      <div ref={containerRef} className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Beyond <span className="text-gradient">Code</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            When I'm not building software, you'll find me exploring these passions that keep me creative and inspired.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {hobbies.map((hobby, index) => (
            <HobbyCard
              key={hobby.id}
              hobby={hobby}
              index={index}
              isInView={isInView}
              isExpanded={expandedId === hobby.id}
              onToggle={() => setExpandedId(expandedId === hobby.id ? null : hobby.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
