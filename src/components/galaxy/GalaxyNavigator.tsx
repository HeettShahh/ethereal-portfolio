import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useState, useRef, useEffect, ReactNode } from 'react';
import SolarSystem from './SolarSystem';

interface GalaxyNavigatorProps {
  children?: ReactNode;
  className?: string;
}

const SOLAR_SYSTEMS = [
  {
    id: 'cs',
    name: 'Computer Science Nebula',
    description: 'Algorithms, Systems, and Software Engineering',
    centerColor: '#10b981',
    position: { x: 30, y: 35 },
    destination: 'projects',
    planets: [
      { id: 'algorithms', name: 'Algorithms', color: '#22c55e', size: 24, orbitRadius: 80, orbitDuration: 20, destination: 'skill-tree' },
      { id: 'systems', name: 'Systems Design', color: '#14b8a6', size: 20, orbitRadius: 120, orbitDuration: 30, destination: 'experience' },
      { id: 'ml', name: 'Machine Learning', color: '#06b6d4', size: 28, orbitRadius: 160, orbitDuration: 40, destination: 'projects' },
    ],
  },
  {
    id: 'math',
    name: 'Mathematics Galaxy',
    description: 'Pure & Applied Mathematics, Statistics',
    centerColor: '#f59e0b',
    position: { x: 70, y: 30 },
    destination: 'living-math',
    planets: [
      { id: 'calculus', name: 'Calculus', color: '#fbbf24', size: 22, orbitRadius: 70, orbitDuration: 18, destination: 'living-math' },
      { id: 'linear-algebra', name: 'Linear Algebra', color: '#f97316', size: 26, orbitRadius: 110, orbitDuration: 28, destination: 'living-math' },
      { id: 'statistics', name: 'Statistics', color: '#ef4444', size: 20, orbitRadius: 150, orbitDuration: 38, destination: 'skills' },
    ],
  },
  {
    id: 'finance',
    name: 'Finance Universe',
    description: 'Quantitative Finance & Market Analysis',
    centerColor: '#6366f1',
    position: { x: 50, y: 70 },
    destination: 'finance-simulation',
    planets: [
      { id: 'quant', name: 'Quantitative', color: '#8b5cf6', size: 26, orbitRadius: 90, orbitDuration: 22, destination: 'finance-simulation' },
      { id: 'markets', name: 'Markets', color: '#a855f7', size: 22, orbitRadius: 130, orbitDuration: 32, destination: 'finance-simulation' },
      { id: 'risk', name: 'Risk Analysis', color: '#ec4899', size: 18, orbitRadius: 170, orbitDuration: 42, destination: 'certificates' },
    ],
  },
];

// Asteroid belt component
const AsteroidBelt = ({ count = 50 }: { count?: number }) => {
  const asteroids = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 1 + Math.random() * 2,
    duration: 20 + Math.random() * 40,
    delay: Math.random() * 10,
  }));

  return (
    <>
      {asteroids.map((asteroid) => (
        <motion.div
          key={asteroid.id}
          className="absolute rounded-full bg-white/40"
          style={{
            left: `${asteroid.x}%`,
            top: `${asteroid.y}%`,
            width: asteroid.size,
            height: asteroid.size,
          }}
          animate={{
            x: [0, Math.random() * 50 - 25],
            y: [0, Math.random() * 50 - 25],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: asteroid.duration,
            repeat: Infinity,
            delay: asteroid.delay,
          }}
        />
      ))}
    </>
  );
};

// Wormhole component for navigation
const Wormhole = ({ 
  position, 
  destination, 
  label 
}: { 
  position: { x: number; y: number }; 
  destination: string;
  label: string;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    const element = document.getElementById(destination);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{ left: `${position.x}%`, top: `${position.y}%` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* Wormhole rings */}
      {[0, 1, 2].map((ring) => (
        <motion.div
          key={ring}
          className="absolute -inset-4 rounded-full border border-cyan-400/30"
          style={{ scale: 1 + ring * 0.3 }}
          animate={{
            rotate: 360 * (ring % 2 === 0 ? 1 : -1),
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            rotate: { duration: 10 + ring * 5, repeat: Infinity, ease: 'linear' },
            opacity: { duration: 2, repeat: Infinity },
          }}
        />
      ))}
      
      {/* Core */}
      <motion.div
        className="relative w-8 h-8 rounded-full bg-gradient-radial from-cyan-400 via-purple-500 to-transparent"
        animate={{
          scale: isHovered ? [1, 1.3, 1] : [1, 1.1, 1],
          boxShadow: isHovered 
            ? ['0 0 20px #22d3ee', '0 0 40px #22d3ee', '0 0 20px #22d3ee']
            : ['0 0 10px #22d3ee', '0 0 20px #22d3ee', '0 0 10px #22d3ee'],
        }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />
      
      {/* Label */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 top-12 whitespace-nowrap px-2 py-1 rounded bg-black/80 text-cyan-300 text-xs"
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : -5 }}
      >
        {label} →
      </motion.div>
    </motion.div>
  );
};

// Constellation lines between stars
const ConstellationLines = () => (
  <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
    <defs>
      <linearGradient id="starLine" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="white" stopOpacity="0" />
        <stop offset="50%" stopColor="white" stopOpacity="0.5" />
        <stop offset="100%" stopColor="white" stopOpacity="0" />
      </linearGradient>
    </defs>
    
    <motion.line
      x1="30%" y1="35%" x2="70%" y2="30%"
      stroke="url(#starLine)"
      strokeWidth="1"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 3, delay: 1 }}
    />
    <motion.line
      x1="70%" y1="30%" x2="50%" y2="70%"
      stroke="url(#starLine)"
      strokeWidth="1"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 3, delay: 2 }}
    />
    <motion.line
      x1="50%" y1="70%" x2="30%" y2="35%"
      stroke="url(#starLine)"
      strokeWidth="1"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 3, delay: 3 }}
    />
  </svg>
);

export default function GalaxyNavigator({ children, className = '' }: GalaxyNavigatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedSystem, setSelectedSystem] = useState<string | null>(null);
  
  // Drag motion values
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);
  
  // Smooth spring physics for dragging
  const springX = useSpring(dragX, { stiffness: 100, damping: 20 });
  const springY = useSpring(dragY, { stiffness: 100, damping: 20 });
  
  // Mouse position for gravitational effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Rotation based on drag
  const rotateX = useTransform(springY, [-500, 500], [15, -15]);
  const rotateY = useTransform(springX, [-500, 500], [-15, 15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        mouseX.set(x);
        mouseY.set(y);
      }
    };

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      setZoomLevel(prev => Math.max(0.5, Math.min(2, prev - e.deltaY * 0.001)));
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('wheel', handleWheel);
      }
    };
  }, [mouseX, mouseY]);

  const handleSystemClick = (systemId: string, destination: string) => {
    setSelectedSystem(systemId);
    setTimeout(() => {
      const element = document.getElementById(destination);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 500);
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ perspective: '1000px' }}
    >
      {/* Deep space background */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-900/20 via-transparent to-transparent" />
      
      {/* Asteroid belt */}
      <AsteroidBelt count={80} />
      
      {/* Constellation lines */}
      <ConstellationLines />
      
      {/* 3D transformed galaxy container */}
      <motion.div
        className="absolute inset-0"
        style={{
          rotateX,
          rotateY,
          scale: zoomLevel,
          x: springX,
          y: springY,
          transformStyle: 'preserve-3d',
        }}
        drag
        dragConstraints={{ left: -300, right: 300, top: -300, bottom: 300 }}
        dragElastic={0.1}
        onDragStart={() => setIsDragging(true)}
        onDragEnd={() => setIsDragging(false)}
        whileDrag={{ cursor: 'grabbing' }}
      >
        {/* Solar systems */}
        {SOLAR_SYSTEMS.map((system) => (
          <SolarSystem
            key={system.id}
            {...system}
            scale={0.6}
            onCenterClick={() => handleSystemClick(system.id, system.destination)}
            isSelected={selectedSystem === system.id}
          />
        ))}
        
        {/* Wormholes for quick navigation */}
        <Wormhole 
          position={{ x: 15, y: 60 }} 
          destination="projects" 
          label="Projects"
        />
        <Wormhole 
          position={{ x: 85, y: 55 }} 
          destination="contact" 
          label="Contact"
        />
        <Wormhole 
          position={{ x: 50, y: 15 }} 
          destination="about" 
          label="About"
        />
      </motion.div>
      
      {/* Navigation hint */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 text-white/70 text-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isDragging ? 0 : 1, y: isDragging ? 20 : 0 }}
        transition={{ delay: 1 }}
      >
        🌌 Drag to explore • Scroll to zoom • Click stars to travel
      </motion.div>
      
      {/* Zoom indicator */}
      <motion.div
        className="absolute top-4 right-4 px-3 py-1 rounded bg-black/50 backdrop-blur-sm text-white/70 text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        🔭 Zoom: {Math.round(zoomLevel * 100)}%
      </motion.div>

      {/* Selected system indicator */}
      {selectedSystem && (
        <motion.div
          className="absolute top-4 left-4 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500/30 to-pink-500/30 backdrop-blur-sm border border-white/20 text-white text-sm"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
        >
          ✨ Traveling to {SOLAR_SYSTEMS.find(s => s.id === selectedSystem)?.name}...
        </motion.div>
      )}
      
      {children}
    </div>
  );
}