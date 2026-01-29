import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useEffect, useState, useCallback } from 'react';

interface FunctionGraphProps {
  className?: string;
  functions?: Array<{
    fn: (x: number) => number;
    color: string;
    label: string;
  }>;
}

const DEFAULT_FUNCTIONS = [
  { fn: (x: number) => Math.sin(x), color: '#8b5cf6', label: 'sin(x)' },
  { fn: (x: number) => Math.cos(x), color: '#10b981', label: 'cos(x)' },
  { fn: (x: number) => x * x / 10, color: '#f59e0b', label: 'x²/10' },
];

export default function FunctionGraph({ 
  className = '',
  functions = DEFAULT_FUNCTIONS,
}: FunctionGraphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredX, setHoveredX] = useState<number | null>(null);
  const [activeFunction, setActiveFunction] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const springProgress = useSpring(progress, { stiffness: 50, damping: 20 });
  
  const width = 400;
  const height = 200;
  const padding = 40;
  const xRange = [-Math.PI * 2, Math.PI * 2];
  const yRange = [-2, 2];
  
  const toSvgX = (x: number) => 
    padding + ((x - xRange[0]) / (xRange[1] - xRange[0])) * (width - 2 * padding);
  
  const toSvgY = (y: number) => 
    height - padding - ((y - yRange[0]) / (yRange[1] - yRange[0])) * (height - 2 * padding);
  
  const toMathX = (svgX: number) => 
    xRange[0] + ((svgX - padding) / (width - 2 * padding)) * (xRange[1] - xRange[0]);
  
  const generatePath = useCallback((fn: (x: number) => number, drawProgress: number = 1) => {
    const points: string[] = [];
    const steps = 200;
    const maxSteps = Math.floor(steps * drawProgress);
    
    for (let i = 0; i <= maxSteps; i++) {
      const x = xRange[0] + (i / steps) * (xRange[1] - xRange[0]);
      const y = fn(x);
      if (y >= yRange[0] && y <= yRange[1]) {
        const svgX = toSvgX(x);
        const svgY = toSvgY(y);
        points.push(`${points.length === 0 ? 'M' : 'L'} ${svgX} ${svgY}`);
      }
    }
    return points.join(' ');
  }, []);
  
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
        className="w-full h-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoveredX(null)}
      >
        {/* Grid */}
        <g opacity={0.1}>
          {Array.from({ length: 9 }).map((_, i) => {
            const x = padding + (i / 8) * (width - 2 * padding);
            return (
              <line
                key={`v-${i}`}
                x1={x}
                y1={padding}
                x2={x}
                y2={height - padding}
                stroke="white"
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
                stroke="white"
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
          stroke="white"
          strokeWidth="1"
          strokeOpacity={0.5}
        />
        <line
          x1={toSvgX(0)}
          y1={padding}
          x2={toSvgX(0)}
          y2={height - padding}
          stroke="white"
          strokeWidth="1"
          strokeOpacity={0.5}
        />
        
        {/* Function paths */}
        {functions.map((func, i) => (
          <motion.path
            key={i}
            d={generatePath(func.fn)}
            fill="none"
            stroke={func.color}
            strokeWidth={i === activeFunction ? 3 : 1.5}
            strokeOpacity={i === activeFunction ? 1 : 0.4}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: i * 0.3 }}
          />
        ))}
        
        {/* Hover indicator */}
        {hoveredX !== null && (
          <>
            <line
              x1={toSvgX(hoveredX)}
              y1={padding}
              x2={toSvgX(hoveredX)}
              y2={height - padding}
              stroke="white"
              strokeWidth="1"
              strokeDasharray="4 4"
              strokeOpacity={0.5}
            />
            {functions.map((func, i) => {
              const y = func.fn(hoveredX);
              if (y >= yRange[0] && y <= yRange[1]) {
                return (
                  <circle
                    key={i}
                    cx={toSvgX(hoveredX)}
                    cy={toSvgY(y)}
                    r={i === activeFunction ? 6 : 4}
                    fill={func.color}
                  />
                );
              }
              return null;
            })}
          </>
        )}
        
        {/* Axis labels */}
        <text x={width - padding + 10} y={toSvgY(0) + 4} fill="white" opacity={0.5} fontSize="12">x</text>
        <text x={toSvgX(0) + 6} y={padding - 5} fill="white" opacity={0.5} fontSize="12">y</text>
      </svg>
      
      {/* Function selector */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        {functions.map((func, i) => (
          <button
            key={i}
            onClick={() => setActiveFunction(i)}
            className={`px-3 py-1 rounded text-xs font-mono transition-all ${
              i === activeFunction 
                ? 'scale-105' 
                : 'opacity-60 hover:opacity-100'
            }`}
            style={{ 
              backgroundColor: i === activeFunction ? func.color : 'transparent',
              color: i === activeFunction ? 'black' : func.color,
              border: `1px solid ${func.color}`,
            }}
          >
            {func.label}
          </button>
        ))}
      </div>
      
      {/* Hover tooltip */}
      {hoveredX !== null && (
        <motion.div
          className="absolute pointer-events-none bg-slate-900/90 backdrop-blur-sm rounded px-2 py-1 text-xs font-mono"
          style={{
            left: `${(toSvgX(hoveredX) / width) * 100}%`,
            top: '10px',
            transform: 'translateX(-50%)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="text-white/60">x = </span>
          <span className="text-white">{hoveredX.toFixed(2)}</span>
          <span className="text-white/60 ml-2">y = </span>
          <span style={{ color: functions[activeFunction].color }}>
            {functions[activeFunction].fn(hoveredX).toFixed(2)}
          </span>
        </motion.div>
      )}
    </div>
  );
}
