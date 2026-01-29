import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

interface SineWaveProps {
  amplitude?: number;
  frequency?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
  animated?: boolean;
  interactive?: boolean;
}

export default function SineWave({
  amplitude = 50,
  frequency = 2,
  color = '#8b5cf6',
  strokeWidth = 2,
  className = '',
  animated = true,
  interactive = false,
}: SineWaveProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouseY, setMouseY] = useState(0);
  const [phase, setPhase] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  
  const springPhase = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  const scrollPhase = useTransform(springPhase, [0, 1], [0, Math.PI * 4]);
  
  // Animation loop for continuous wave motion
  useEffect(() => {
    if (!animated) return;
    
    let animationFrame: number;
    const animate = () => {
      setPhase(prev => (prev + 0.02) % (Math.PI * 2));
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    
    return () => cancelAnimationFrame(animationFrame);
  }, [animated]);
  
  // Interactive mouse tracking
  useEffect(() => {
    if (!interactive) return;
    
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const normalizedY = (e.clientY - rect.top) / rect.height - 0.5;
        setMouseY(normalizedY * 2);
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [interactive]);
  
  // Generate wave path
  const generatePath = (phaseOffset: number, amplitudeMultiplier: number = 1) => {
    const points: string[] = [];
    const width = 400;
    const height = 150;
    const centerY = height / 2;
    
    for (let x = 0; x <= width; x += 2) {
      const normalizedX = x / width;
      const y = centerY + Math.sin(normalizedX * frequency * Math.PI * 2 + phaseOffset) 
        * amplitude * amplitudeMultiplier 
        * (1 + mouseY * 0.3);
      points.push(`${x === 0 ? 'M' : 'L'} ${x} ${y}`);
    }
    
    return points.join(' ');
  };

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      <svg 
        viewBox="0 0 400 150" 
        className="w-full h-full"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={color} stopOpacity="0.2" />
            <stop offset="50%" stopColor={color} stopOpacity="1" />
            <stop offset="100%" stopColor={color} stopOpacity="0.2" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Background glow wave */}
        <motion.path
          d={generatePath(phase, 0.8)}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth * 4}
          strokeOpacity={0.1}
          filter="url(#glow)"
        />
        
        {/* Main wave */}
        <motion.path
          d={generatePath(phase)}
          fill="none"
          stroke="url(#waveGradient)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
        
        {/* Secondary trailing wave */}
        <motion.path
          d={generatePath(phase - 0.5, 0.6)}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth * 0.5}
          strokeOpacity={0.4}
          strokeDasharray="4 8"
        />
      </svg>
      
      {/* Equation overlay */}
      <motion.div
        className="absolute bottom-2 right-4 text-xs font-mono text-white/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        y = A·sin(ωx + φ)
      </motion.div>
    </div>
  );
}
