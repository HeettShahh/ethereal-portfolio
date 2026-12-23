import { motion, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { useRef, useState, useCallback, useMemo, useEffect } from 'react';

interface FunctionGraphProps {
  className?: string;
  functions?: Array<{
    fn: (x: number) => number;
    color: string;
    label: string;
  }>;
}

const DEFAULT_FUNCTIONS = [
  { fn: (x: number) => Math.sin(x), color: 'hsl(var(--accent))', label: 'sin(x)' },
  { fn: (x: number) => Math.cos(x), color: '#10b981', label: 'cos(x)' },
  { fn: (x: number) => Math.tan(x) / 5, color: '#f59e0b', label: 'tan(x)/5' },
  { fn: (x: number) => x * x / 10, color: '#ec4899', label: 'x²/10' },
];

export default function FunctionGraph({ 
  className = '',
  functions = DEFAULT_FUNCTIONS,
}: FunctionGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredX, setHoveredX] = useState<number | null>(null);
  const [activeFunction, setActiveFunction] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const [animationPhase, setAnimationPhase] = useState(0);
  const reducedMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const springProgress = useSpring(progress, { stiffness: 50, damping: 20 });
  
  // Animation loop
  useEffect(() => {
    if (isAnimating && !reducedMotion) {
      let animationFrame: number;
      const animate = () => {
        setAnimationPhase(prev => (prev + 0.02) % (Math.PI * 2));
        animationFrame = requestAnimationFrame(animate);
      };
      animationFrame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(animationFrame);
    }
  }, [isAnimating, reducedMotion]);
  
  const width = 400;
  const height = 200;
  const padding = 40;
  const xRange = useMemo(() => [-Math.PI * 2, Math.PI * 2], []);
  const yRange = useMemo(() => [-2, 2], []);
  
  const toSvgX = useCallback((x: number) => 
    padding + ((x - xRange[0]) / (xRange[1] - xRange[0])) * (width - 2 * padding),
  [xRange]);
  
  const toSvgY = useCallback((y: number) => 
    height - padding - ((y - yRange[0]) / (yRange[1] - yRange[0])) * (height - 2 * padding),
  [yRange]);
  
  const toMathX = useCallback((svgX: number) => 
    xRange[0] + ((svgX - padding) / (width - 2 * padding)) * (xRange[1] - xRange[0]),
  [xRange]);
  
  const generatePath = useCallback((fn: (x: number) => number, phaseShift: number = 0) => {
    const points: string[] = [];
    const steps = 200;
    
    for (let i = 0; i <= steps; i++) {
      const x = xRange[0] + (i / steps) * (xRange[1] - xRange[0]);
      let y: number;
      
      try {
        y = fn(x + phaseShift);
        if (!isFinite(y)) continue;
      } catch {
        continue;
      }
      
      if (y >= yRange[0] - 1 && y <= yRange[1] + 1) {
        const clampedY = Math.max(yRange[0], Math.min(yRange[1], y));
        const svgX = toSvgX(x);
        const svgY = toSvgY(clampedY);
        points.push(`${points.length === 0 ? 'M' : 'L'} ${svgX} ${svgY}`);
      }
    }
    return points.join(' ');
  }, [xRange, yRange, toSvgX, toSvgY]);
  
  const handleMouseMove = (e: React.MouseEvent<SVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const svgX = ((e.clientX - rect.left) / rect.width) * width;
    if (svgX >= padding && svgX <= width - padding) {
      setHoveredX(toMathX(svgX));
    } else {
      setHoveredX(null);
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-full cursor-crosshair"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredX(null)}
      >
        {/* Grid */}
        <g opacity={0.15}>
          {Array.from({ length: 9 }).map((_, i) => {
            const x = padding + (i / 8) * (width - 2 * padding);
            return (
              <line
                key={`v-${i}`}
                x1={x}
                y1={padding}
                x2={x}
                y2={height - padding}
                stroke="currentColor"
                strokeWidth="1"
              />
            );
          })}
          {Array.from({ length: 5 }).map((_, i) => {
            const y = padding + (i / 4) * (height - 2 * padding);
            return (
              <line
                key={`h-${i}`}
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="currentColor"
                strokeWidth="1"
              />
            );
          })}
        </g>
        
        {/* Axes */}
        <line
          x1={padding}
          y1={toSvgY(0)}
          x2={width - padding}
          y2={toSvgY(0)}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity={0.5}
        />
        <line
          x1={toSvgX(0)}
          y1={padding}
          x2={toSvgX(0)}
          y2={height - padding}
          stroke="currentColor"
          strokeWidth="1.5"
          strokeOpacity={0.5}
        />
        
        {/* Axis markers */}
        <text x={width - padding + 5} y={toSvgY(0) + 4} fill="currentColor" opacity={0.6} fontSize="10">x</text>
        <text x={toSvgX(0) + 6} y={padding - 3} fill="currentColor" opacity={0.6} fontSize="10">y</text>
        
        {/* Pi markers */}
        <text x={toSvgX(Math.PI)} y={toSvgY(0) + 14} fill="currentColor" opacity={0.4} fontSize="8" textAnchor="middle">π</text>
        <text x={toSvgX(-Math.PI)} y={toSvgY(0) + 14} fill="currentColor" opacity={0.4} fontSize="8" textAnchor="middle">-π</text>
        
        {/* Function paths */}
        {functions.map((func, i) => (
          <g key={i}>
            {/* Glow effect for active function */}
            {i === activeFunction && (
              <motion.path
                d={generatePath(func.fn, isAnimating ? animationPhase : 0)}
                fill="none"
                stroke={func.color}
                strokeWidth={8}
                strokeOpacity={0.1}
                filter="url(#graphGlow)"
              />
            )}
            
            <motion.path
              d={generatePath(func.fn, isAnimating ? animationPhase : 0)}
              fill="none"
              stroke={func.color}
              strokeWidth={i === activeFunction ? 3 : 1.5}
              strokeOpacity={i === activeFunction ? 1 : 0.4}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, delay: i * 0.3 }}
            />
          </g>
        ))}
        
        {/* Glow filter */}
        <defs>
          <filter id="graphGlow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Hover indicator */}
        {hoveredX !== null && (
          <>
            <motion.line
              x1={toSvgX(hoveredX)}
              y1={padding}
              x2={toSvgX(hoveredX)}
              y2={height - padding}
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="4 4"
              strokeOpacity={0.5}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            />
            {functions.map((func, i) => {
              let y: number;
              try {
                y = func.fn(hoveredX + (isAnimating ? animationPhase : 0));
                if (!isFinite(y)) return null;
              } catch {
                return null;
              }
              
              if (y >= yRange[0] && y <= yRange[1]) {
                return (
                  <motion.g key={i}>
                    {/* Outer glow */}
                    <circle
                      cx={toSvgX(hoveredX)}
                      cy={toSvgY(y)}
                      r={i === activeFunction ? 10 : 6}
                      fill={func.color}
                      opacity={0.2}
                    />
                    {/* Inner dot */}
                    <circle
                      cx={toSvgX(hoveredX)}
                      cy={toSvgY(y)}
                      r={i === activeFunction ? 5 : 3}
                      fill={func.color}
                    />
                  </motion.g>
                );
              }
              return null;
            })}
          </>
        )}
      </svg>
      
      {/* Function selector */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        {functions.map((func, i) => (
          <motion.button
            key={i}
            onClick={() => setActiveFunction(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
              i === activeFunction 
                ? 'scale-105 shadow-lg' 
                : 'opacity-60 hover:opacity-100'
            }`}
            style={{ 
              backgroundColor: i === activeFunction ? func.color : 'transparent',
              color: i === activeFunction ? 'white' : func.color,
              borderColor: func.color,
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {func.label}
          </motion.button>
        ))}
      </div>
      
      {/* Animation toggle */}
      <motion.button
        className={`absolute top-4 left-4 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
          isAnimating ? 'bg-accent/20 border-accent text-accent' : 'border-muted text-muted-foreground'
        }`}
        onClick={() => setIsAnimating(!isAnimating)}
        whileHover={{ scale: 1.05 }}
      >
        {isAnimating ? '⏸ Pause' : '▶ Animate'}
      </motion.button>
      
      {/* Hover tooltip */}
      {hoveredX !== null && (
        <motion.div
          className="absolute pointer-events-none bg-background/95 backdrop-blur-sm rounded-lg px-3 py-2 text-xs font-mono border border-border shadow-lg"
          style={{
            left: `${(toSvgX(hoveredX) / width) * 100}%`,
            top: '12px',
            transform: 'translateX(-50%)',
          }}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-muted-foreground">x = {hoveredX.toFixed(2)}</div>
          <div style={{ color: functions[activeFunction].color }}>
            y = {(() => {
              try {
                const val = functions[activeFunction].fn(hoveredX + (isAnimating ? animationPhase : 0));
                return isFinite(val) ? val.toFixed(3) : 'undefined';
              } catch {
                return 'undefined';
              }
            })()}
          </div>
        </motion.div>
      )}
    </div>
  );
}