import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface GoldenSpiralProps {
  className?: string;
  size?: number;
  color?: string;
}

const PHI = 1.618033988749895;

export default function GoldenSpiral({ 
  className = '',
  size = 300,
  color = '#f59e0b',
}: GoldenSpiralProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  
  const rotation = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);
  
  // Generate Fibonacci spiral path
  const generateSpiralPath = () => {
    const points: string[] = [];
    let x = size / 2;
    let y = size / 2;
    let angle = 0;
    let radius = 5;
    
    for (let i = 0; i < 200; i++) {
      const px = x + Math.cos(angle) * radius;
      const py = y + Math.sin(angle) * radius;
      points.push(`${i === 0 ? 'M' : 'L'} ${px} ${py}`);
      angle += 0.1;
      radius *= 1.01;
    }
    
    return points.join(' ');
  };
  
  // Generate golden rectangles
  const generateRectangles = () => {
    const rects: { x: number; y: number; w: number; h: number; delay: number }[] = [];
    let x = 0;
    let y = 0;
    let w = size * 0.6;
    let h = w / PHI;
    let direction = 0;
    
    for (let i = 0; i < 8; i++) {
      rects.push({ x, y, w, h, delay: i * 0.1 });
      
      // Calculate next rectangle
      const newSize = direction % 2 === 0 ? h : w;
      switch (direction % 4) {
        case 0: x += w; [w, h] = [h, h / PHI]; break;
        case 1: y += h; x += w - h; [w, h] = [h / PHI, h]; break;
        case 2: x -= w; y += h - w; [w, h] = [w, w / PHI]; break;
        case 3: y -= h; [w, h] = [w / PHI, w]; break;
      }
      direction++;
    }
    
    return rects;
  };

  const rectangles = generateRectangles();

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <motion.svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full h-full"
        style={{ rotate: rotation, scale }}
      >
        <defs>
          <linearGradient id="spiralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        
        {/* Golden rectangles */}
        {rectangles.map((rect, i) => (
          <motion.rect
            key={i}
            x={rect.x + size * 0.2}
            y={rect.y + size * 0.2}
            width={rect.w}
            height={rect.h}
            fill="none"
            stroke={color}
            strokeOpacity={0.3 - i * 0.03}
            strokeWidth={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: rect.delay, duration: 0.5 }}
          />
        ))}
        
        {/* Spiral path */}
        <motion.path
          d={generateSpiralPath()}
          fill="none"
          stroke="url(#spiralGradient)"
          strokeWidth={2}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, ease: 'easeOut' }}
        />
        
        {/* Center point */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={4}
          fill={color}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 2, type: 'spring' }}
        />
      </motion.svg>
      
      {/* Phi value */}
      <motion.div
        className="absolute bottom-4 right-4 text-amber-400 font-mono text-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        φ = {PHI.toFixed(6)}...
      </motion.div>
    </div>
  );
}
