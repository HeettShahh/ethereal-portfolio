import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useMemo, useEffect } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';

interface GoldenSpiralProps {
  className?: string;
  size?: number;
  color?: string;
}

const PHI = 1.618033988749895;

export default function GoldenSpiral({ 
  className = '',
  size = 300,
  color = 'hsl(var(--accent))',
}: GoldenSpiralProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [manualRotation, setManualRotation] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showFibonacci, setShowFibonacci] = useState(true);
  const lastMouseRef = useRef<{ x: number; y: number } | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  
  const scrollRotation = useTransform(scrollYProgress, [0, 1], [0, 720]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 0.8]);
  
  // Combined rotation from scroll + manual drag
  const [totalRotation, setTotalRotation] = useState(0);
  
  useEffect(() => {
    const unsubscribe = scrollRotation.on('change', (v) => {
      if (!isDragging) {
        setTotalRotation(v + manualRotation);
      }
    });
    return unsubscribe;
  }, [scrollRotation, manualRotation, isDragging]);
  
  // Drag handlers
  const handleMouseDown = (e: ReactMouseEvent<HTMLDivElement>) => {
    setIsDragging(true);
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
  };
  
  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (!isDragging || !lastMouseRef.current || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate angle change
    const prevAngle = Math.atan2(
      lastMouseRef.current.y - centerY,
      lastMouseRef.current.x - centerX
    );
    const currAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
    const deltaAngle = (currAngle - prevAngle) * (180 / Math.PI);
    
    setManualRotation(prev => prev + deltaAngle);
    setTotalRotation(prev => prev + deltaAngle);
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
  };
  
  const handleMouseUp = () => {
    setIsDragging(false);
    lastMouseRef.current = null;
  };
  
  // Generate Fibonacci spiral path
  const spiralPath = useMemo(() => {
    const points: string[] = [];
    const x = size / 2;
    const y = size / 2;
    let angle = 0;
    let radius = 2;
    
    for (let i = 0; i < 300; i++) {
      const px = x + Math.cos(angle) * radius;
      const py = y + Math.sin(angle) * radius;
      points.push(`${i === 0 ? 'M' : 'L'} ${px} ${py}`);
      angle += 0.08;
      radius *= 1.008;
    }
    
    return points.join(' ');
  }, [size]);
  
  // Generate golden rectangles
  const rectangles = useMemo(() => {
    const rects: { x: number; y: number; w: number; h: number; delay: number }[] = [];
    let x = size * 0.15;
    let y = size * 0.15;
    let w = size * 0.5;
    let h = w / PHI;
    let direction = 0;
    
    for (let i = 0; i < 10; i++) {
      rects.push({ x, y, w, h, delay: i * 0.15 });
      
      const prevW = w;
      const prevH = h;
      switch (direction % 4) {
        case 0:
          x += prevW;
          w = prevH;
          h = prevH / PHI;
          break;
        case 1:
          y += prevH;
          x += prevW - prevH;
          w = prevH / PHI;
          h = prevH;
          break;
        case 2:
          x -= prevW;
          y += prevH - prevW;
          w = prevW;
          h = prevW / PHI;
          break;
        case 3:
          y -= prevH;
          w = prevW / PHI;
          h = prevW;
          break;
      }
      direction++;
    }
    
    return rects;
  }, [size]);
  
  // Fibonacci sequence for display
  const fibonacci = useMemo(() => {
    const seq = [1, 1];
    for (let i = 2; i < 12; i++) {
      seq.push(seq[i - 1] + seq[i - 2]);
    }
    return seq;
  }, []);

  return (
    <div 
      ref={containerRef} 
      className={`relative cursor-grab active:cursor-grabbing ${className}`}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <motion.svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full h-full"
        style={{ rotate: totalRotation, scale }}
      >
        <defs>
          <linearGradient id="spiralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={color} />
            <stop offset="50%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
          <filter id="spiralGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Golden rectangles */}
        {showFibonacci && rectangles.map((rect, i) => (
          <motion.rect
            key={i}
            x={rect.x}
            y={rect.y}
            width={rect.w}
            height={rect.h}
            fill="none"
            stroke={color}
            strokeOpacity={0.4 - i * 0.03}
            strokeWidth={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: rect.delay, duration: 0.5 }}
          />
        ))}
        
        {/* Arc segments in each rectangle */}
        {showFibonacci && rectangles.slice(0, 8).map((rect, i) => {
          const radius = Math.min(rect.w, rect.h);
          const startAngle = (i * 90) * (Math.PI / 180);
          const endAngle = ((i + 1) * 90) * (Math.PI / 180);
          const cx = rect.x + (i % 4 === 0 ? 0 : i % 4 === 1 ? rect.w : i % 4 === 2 ? rect.w : 0);
          const cy = rect.y + (i % 4 === 0 ? rect.h : i % 4 === 1 ? rect.h : i % 4 === 2 ? 0 : 0);
          
          return (
            <motion.circle
              key={`arc-${i}`}
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth={2}
              strokeOpacity={0.3}
              strokeDasharray={`${radius * Math.PI / 2} ${radius * 2 * Math.PI}`}
              strokeDashoffset={-radius * Math.PI * i / 2}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
            />
          );
        })}
        
        {/* Glow layer */}
        <motion.path
          d={spiralPath}
          fill="none"
          stroke="url(#spiralGradient)"
          strokeWidth={6}
          strokeLinecap="round"
          strokeOpacity={0.3}
          filter="url(#spiralGlow)"
        />
        
        {/* Main spiral path */}
        <motion.path
          d={spiralPath}
          fill="none"
          stroke="url(#spiralGradient)"
          strokeWidth={2.5}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, ease: 'easeOut' }}
        />
        
        {/* Center point */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={6}
          fill={color}
          initial={{ scale: 0 }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Fibonacci number labels */}
        {showFibonacci && rectangles.slice(0, 6).map((rect, i) => (
          <motion.text
            key={`fib-${i}`}
            x={rect.x + rect.w / 2}
            y={rect.y + rect.h / 2}
            fill="currentColor"
            fontSize={Math.max(8, rect.w / 4)}
            textAnchor="middle"
            dominantBaseline="middle"
            opacity={0.3}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: i * 0.2 }}
          >
            {fibonacci[i]}
          </motion.text>
        ))}
      </motion.svg>
      
      {/* Controls */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
        {/* Phi value */}
        <motion.div
          className="p-2 rounded-lg bg-background/80 backdrop-blur-sm border border-border text-accent font-mono text-sm"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
        >
          <div className="text-xs text-muted-foreground mb-1">Golden Ratio</div>
          φ = {PHI.toFixed(10)}...
        </motion.div>
        
        {/* Toggle button */}
        <motion.button
          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
            showFibonacci 
              ? 'bg-accent/20 border-accent text-accent' 
              : 'bg-background/50 border-border text-muted-foreground'
          }`}
          onClick={() => setShowFibonacci(!showFibonacci)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {showFibonacci ? '📐 Hide Rectangles' : '📐 Show Rectangles'}
        </motion.button>
      </div>
      
      {/* Rotation indicator */}
      <motion.div
        className="absolute bottom-4 left-4 text-xs text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        Rotation: {Math.round(totalRotation % 360)}° | Drag to rotate
      </motion.div>
      
      {/* Fibonacci sequence */}
      <motion.div
        className="absolute bottom-4 right-4 p-2 rounded-lg bg-background/80 backdrop-blur-sm border border-border"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 2.5 }}
      >
        <div className="text-xs text-muted-foreground mb-1">Fibonacci Sequence</div>
        <div className="font-mono text-xs text-accent">
          {fibonacci.slice(0, 8).join(', ')}...
        </div>
      </motion.div>
    </div>
  );
}