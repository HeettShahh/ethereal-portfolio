import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useState, useRef, useEffect, ReactNode } from 'react';
import { Code, Calculator, TrendingUp, Cpu, Brain, Database, BarChart3, PieChart, Wallet } from 'lucide-react';
import SolarSystem from './SolarSystem';

interface GalaxyNavigatorProps {
  children?: ReactNode;
  className?: string;
}

const SOLAR_SYSTEMS = [
  {
    id: 'cs',
    name: 'Computer Science',
    description: 'Algorithms, Systems, and Software Engineering',
    centerColor: '#10b981',
    position: { x: 30, y: 35 },
    planets: [
      { id: 'algorithms', name: 'Algorithms', color: '#22c55e', size: 24, orbitRadius: 80, orbitDuration: 20 },
      { id: 'systems', name: 'Systems', color: '#14b8a6', size: 20, orbitRadius: 120, orbitDuration: 30 },
      { id: 'ml', name: 'Machine Learning', color: '#06b6d4', size: 28, orbitRadius: 160, orbitDuration: 40 },
    ],
  },
  {
    id: 'math',
    name: 'Mathematics',
    description: 'Pure & Applied Mathematics, Statistics',
    centerColor: '#f59e0b',
    position: { x: 70, y: 30 },
    planets: [
      { id: 'calculus', name: 'Calculus', color: '#fbbf24', size: 22, orbitRadius: 70, orbitDuration: 18 },
      { id: 'linear-algebra', name: 'Linear Algebra', color: '#f97316', size: 26, orbitRadius: 110, orbitDuration: 28 },
      { id: 'statistics', name: 'Statistics', color: '#ef4444', size: 20, orbitRadius: 150, orbitDuration: 38 },
    ],
  },
  {
    id: 'finance',
    name: 'Finance',
    description: 'Quantitative Finance & Market Analysis',
    centerColor: '#6366f1',
    position: { x: 50, y: 70 },
    planets: [
      { id: 'quant', name: 'Quantitative', color: '#8b5cf6', size: 26, orbitRadius: 90, orbitDuration: 22 },
      { id: 'markets', name: 'Markets', color: '#a855f7', size: 22, orbitRadius: 130, orbitDuration: 32 },
      { id: 'risk', name: 'Risk Analysis', color: '#ec4899', size: 18, orbitRadius: 170, orbitDuration: 42 },
    ],
  },
];

export default function GalaxyNavigator({ children, className = '' }: GalaxyNavigatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  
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

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ perspective: '1000px' }}
    >
      {/* Galaxy background gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-purple-900/20 via-transparent to-transparent" />
      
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
          />
        ))}
        
        {/* Connection lines between systems */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#6366f1" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="lineGradient3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0.3" />
            </linearGradient>
          </defs>
          
          {/* CS to Math */}
          <motion.line
            x1="30%" y1="35%" x2="70%" y2="30%"
            stroke="url(#lineGradient1)"
            strokeWidth="1"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
          />
          
          {/* Math to Finance */}
          <motion.line
            x1="70%" y1="30%" x2="50%" y2="70%"
            stroke="url(#lineGradient2)"
            strokeWidth="1"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 1 }}
          />
          
          {/* Finance to CS */}
          <motion.line
            x1="50%" y1="70%" x2="30%" y2="35%"
            stroke="url(#lineGradient3)"
            strokeWidth="1"
            strokeDasharray="5,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 1.5 }}
          />
        </svg>
      </motion.div>
      
      {/* Navigation hint */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 text-white/70 text-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isDragging ? 0 : 1, y: isDragging ? 20 : 0 }}
        transition={{ delay: 1 }}
      >
        Drag to rotate • Scroll to zoom • Hover planets to explore
      </motion.div>
      
      {/* Zoom indicator */}
      <motion.div
        className="absolute top-4 right-4 px-3 py-1 rounded bg-black/50 backdrop-blur-sm text-white/70 text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Zoom: {Math.round(zoomLevel * 100)}%
      </motion.div>
      
      {children}
    </div>
  );
}
