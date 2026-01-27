import { motion, useTransform, MotionValue } from 'framer-motion';
import { ReactNode } from 'react';
import { useScrollContext } from '@/contexts/ScrollContext';

interface ParallaxLayerProps {
  children: ReactNode;
  speed?: number; // Parallax speed multiplier (1 = normal, 0.5 = half speed, 2 = double)
  direction?: 'vertical' | 'horizontal' | 'both';
  className?: string;
  offset?: number; // Initial offset
  rotateOnScroll?: number; // Degrees to rotate per full scroll
  scaleRange?: [number, number]; // Scale range [start, end]
  opacityRange?: [number, number]; // Opacity range [start, end]
}

export default function ParallaxLayer({
  children,
  speed = 0.5,
  direction = 'vertical',
  className = '',
  offset = 0,
  rotateOnScroll,
  scaleRange,
  opacityRange,
}: ParallaxLayerProps) {
  const { scrollYProgress } = useScrollContext();
  
  // Calculate transforms based on scroll progress
  const yRange = direction === 'vertical' || direction === 'both' 
    ? [offset, offset - (speed * 500)] 
    : [0, 0];
  const xRange = direction === 'horizontal' || direction === 'both'
    ? [offset, offset - (speed * 300)]
    : [0, 0];
    
  const y = useTransform(scrollYProgress, [0, 1], yRange);
  const x = useTransform(scrollYProgress, [0, 1], xRange);
  
  const rotate = rotateOnScroll 
    ? useTransform(scrollYProgress, [0, 1], [0, rotateOnScroll])
    : 0;
    
  const scale = scaleRange
    ? useTransform(scrollYProgress, [0, 1], scaleRange)
    : 1;
    
  const opacity = opacityRange
    ? useTransform(scrollYProgress, [0, 1], opacityRange)
    : 1;

  return (
    <motion.div
      className={className}
      style={{ x, y, rotate, scale, opacity }}
    >
      {children}
    </motion.div>
  );
}

// Specialized parallax components
export function ParallaxBackground({ 
  children, 
  className = '' 
}: { 
  children: ReactNode; 
  className?: string;
}) {
  return (
    <ParallaxLayer
      speed={0.3}
      direction="vertical"
      className={`absolute inset-0 ${className}`}
      scaleRange={[1, 1.1]}
    >
      {children}
    </ParallaxLayer>
  );
}

export function ParallaxForeground({ 
  children, 
  className = '' 
}: { 
  children: ReactNode; 
  className?: string;
}) {
  return (
    <ParallaxLayer
      speed={1.5}
      direction="vertical"
      className={className}
    >
      {children}
    </ParallaxLayer>
  );
}

export function ParallaxFloat({
  children,
  index = 0,
  className = '',
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  const speeds = [0.2, 0.4, 0.6, 0.8, 1.0];
  const rotations = [15, -20, 30, -15, 25];
  
  return (
    <ParallaxLayer
      speed={speeds[index % speeds.length]}
      direction="both"
      rotateOnScroll={rotations[index % rotations.length]}
      className={className}
      opacityRange={[1, 0.6]}
    >
      {children}
    </ParallaxLayer>
  );
}
