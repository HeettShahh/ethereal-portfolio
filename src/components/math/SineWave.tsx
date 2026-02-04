import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useEffect, useState, useCallback } from 'react';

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
  color = 'hsl(var(--accent))',
  strokeWidth = 2,
  className = '',
  animated = true,
  interactive = true,
}: SineWaveProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouseY, setMouseY] = useState(0);
  const [mouseX, setMouseX] = useState(0.5);
  const [phase, setPhase] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  
  const springPhase = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  
  // Animation loop for continuous wave motion
  useEffect(() => {
    if (!animated) return;
    
    let animationFrame: number;
    const animate = () => {
      setPhase(prev => (prev + 0.03) % (Math.PI * 2));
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
        const normalizedX = (e.clientX - rect.left) / rect.width;
        setMouseY(normalizedY * 2);
        setMouseX(normalizedX);
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [interactive]);
  
  // Generate wave path with mouse interaction
  const generatePath = useCallback((phaseOffset: number, amplitudeMultiplier: number = 1) => {
    const points: string[] = [];
    const width = 400;
    const height = 150;
    const centerY = height / 2;
    
    for (let x = 0; x <= width; x += 2) {
      const normalizedX = x / width;
      
      // Distance from mouse affects amplitude locally
      const distFromMouse = Math.abs(normalizedX - mouseX);
      const mouseInfluence = Math.max(0, 1 - distFromMouse * 2);
      
      const y = centerY + Math.sin(normalizedX * frequency * Math.PI * 2 + phaseOffset) 
        * amplitude * amplitudeMultiplier 
        * (1 + mouseY * 0.5 * mouseInfluence);
      points.push(`${x === 0 ? 'M' : 'L'} ${x} ${y}`);
    }
    
    return points.join(' ');
  }, [amplitude, frequency, mouseX, mouseY]);

  return (
    <div 
      ref={containerRef} 
      className={`relative overflow-hidden cursor-crosshair ${className}`}
    >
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
          strokeOpacity={0.15}
          filter="url(#glow)"
        />
        
        {/* Secondary trailing wave */}
        <motion.path
          d={generatePath(phase - 1, 0.5)}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth * 0.5}
          strokeOpacity={0.3}
          strokeDasharray="6 12"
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
        
        {/* Tertiary wave */}
        <motion.path
          d={generatePath(phase + 0.5, 0.6)}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth * 0.3}
          strokeOpacity={0.4}
        />
        
        {/* Interactive cursor indicator */}
        {interactive && (
          <motion.circle
            cx={mouseX * 400}
            cy={75 + mouseY * 30}
            r={4}
            fill={color}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </svg>
      
      {/* Equation overlay with values */}
      <motion.div
        className="absolute bottom-2 left-4 right-4 flex justify-between text-xs font-mono text-foreground/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span>y = A·sin(ωx + φ)</span>
        <span>A={amplitude} | ω={frequency} | φ={phase.toFixed(2)}</span>
      </motion.div>
      
      {/* Interactive hint */}
      {interactive && (
        <motion.div
          className="absolute top-2 right-4 text-xs text-foreground/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          Move mouse to interact
        </motion.div>
      )}
    </div>
  );
}