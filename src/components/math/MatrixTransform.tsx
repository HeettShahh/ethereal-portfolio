import { motion, useScroll, useMotionValue } from 'framer-motion';
import { useRef, useState, useEffect, useMemo } from 'react';

interface MatrixTransformProps {
  className?: string;
}

interface Point {
  x: number;
  y: number;
}

// Transformation matrices
const IDENTITY: number[][] = [[1, 0], [0, 1]];
const ROTATE_45: number[][] = [[0.707, -0.707], [0.707, 0.707]];
const ROTATE_90: number[][] = [[0, -1], [1, 0]];
const SCALE_2: number[][] = [[1.5, 0], [0, 1.5]];
const SHEAR: number[][] = [[1, 0.5], [0, 1]];
const REFLECT: number[][] = [[-1, 0], [0, 1]];

const TRANSFORMS = [
  { matrix: IDENTITY, name: 'Identity', icon: '⊡' },
  { matrix: ROTATE_45, name: 'Rotate 45°', icon: '↻' },
  { matrix: ROTATE_90, name: 'Rotate 90°', icon: '⟳' },
  { matrix: SCALE_2, name: 'Scale 1.5x', icon: '⤢' },
  { matrix: SHEAR, name: 'Shear', icon: '⟁' },
  { matrix: REFLECT, name: 'Reflect', icon: '⟷' },
];

function applyMatrix(point: Point, matrix: number[][]): Point {
  return {
    x: point.x * matrix[0][0] + point.y * matrix[0][1],
    y: point.x * matrix[1][0] + point.y * matrix[1][1],
  };
}

function interpolateMatrix(m1: number[][], m2: number[][], t: number): number[][] {
  return [
    [m1[0][0] + (m2[0][0] - m1[0][0]) * t, m1[0][1] + (m2[0][1] - m1[0][1]) * t],
    [m1[1][0] + (m2[1][0] - m1[1][0]) * t, m1[1][1] + (m2[1][1] - m1[1][1]) * t],
  ];
}

export default function MatrixTransform({ className = '' }: MatrixTransformProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTransform, setActiveTransform] = useState(0);
  const [targetTransform, setTargetTransform] = useState(0);
  const [animationProgress, setAnimationProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [mousePos, setMousePos] = useState<Point>({ x: 0, y: 0 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  
  // Grid configuration
  const gridSize = 5;
  const spacing = 25;
  const offset = 100;
  
  // Original grid points - memoized to prevent recreation
  const originalPoints = useMemo(() => {
    const points: Point[] = [];
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        points.push({
          x: (i - gridSize / 2 + 0.5) * spacing,
          y: (j - gridSize / 2 + 0.5) * spacing,
        });
      }
    }
    return points;
  }, []);
  
  // Get current matrix based on animation
  const currentMatrix = useMemo(() => {
    const m1 = TRANSFORMS[activeTransform].matrix;
    const m2 = TRANSFORMS[targetTransform].matrix;
    return interpolateMatrix(m1, m2, animationProgress);
  }, [activeTransform, targetTransform, animationProgress]);
  
  // Transformed points
  const transformedPoints = useMemo(() => 
    originalPoints.map(p => applyMatrix(p, currentMatrix)),
  [originalPoints, currentMatrix]);
  
  // Animation loop
  useEffect(() => {
    if (!isAnimating) return;
    
    let animationFrame: number;
    const animate = () => {
      setAnimationProgress(prev => {
        const next = prev + 0.03;
        if (next >= 1) {
          setIsAnimating(false);
          setActiveTransform(targetTransform);
          return 0;
        }
        return next;
      });
      animationFrame = requestAnimationFrame(animate);
    };
    animationFrame = requestAnimationFrame(animate);
    
    return () => cancelAnimationFrame(animationFrame);
  }, [isAnimating, targetTransform]);
  
  // Handle transform selection
  const selectTransform = (index: number) => {
    if (isAnimating) return;
    setTargetTransform(index);
    setAnimationProgress(0);
    setIsAnimating(true);
  };
  
  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        });
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className={`relative cursor-crosshair ${className}`}>
      <motion.svg
        viewBox="0 0 200 200"
        className="w-full h-full"
      >
        <defs>
          <radialGradient id="pointGradient">
            <stop offset="0%" stopColor="hsl(var(--accent))" />
            <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0" />
          </radialGradient>
          <filter id="matrixGlow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Background grid */}
        <g opacity={0.15}>
          {Array.from({ length: 9 }).map((_, i) => (
            <g key={`grid-${i}`}>
              <line
                x1={offset + (i - 4) * 20}
                y1={20}
                x2={offset + (i - 4) * 20}
                y2={180}
                stroke="currentColor"
                strokeWidth="0.5"
              />
              <line
                x1={20}
                y1={offset + (i - 4) * 20}
                x2={180}
                y2={offset + (i - 4) * 20}
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </g>
          ))}
        </g>
        
        {/* Axes */}
        <line x1={20} y1={offset} x2={180} y2={offset} stroke="currentColor" strokeWidth="1" opacity="0.4" />
        <line x1={offset} y1={20} x2={offset} y2={180} stroke="currentColor" strokeWidth="1" opacity="0.4" />
        
        {/* Connection lines between original and transformed */}
        {originalPoints.map((original, index) => (
          <motion.line
            key={`connection-${index}`}
            x1={offset + original.x}
            y1={offset + original.y}
            x2={offset + transformedPoints[index].x}
            y2={offset + transformedPoints[index].y}
            stroke="hsl(var(--accent))"
            strokeWidth="0.5"
            strokeOpacity={0.2}
            strokeDasharray="2 2"
          />
        ))}
        
        {/* Original points (ghost) */}
        {originalPoints.map((point, index) => (
          <motion.circle
            key={`original-${index}`}
            cx={offset + point.x}
            cy={offset + point.y}
            r={3}
            fill="currentColor"
            opacity={0.2}
          />
        ))}
        
        {/* Transformed points */}
        {transformedPoints.map((point, index) => {
          const distFromMouse = Math.hypot(
            point.x / 50 - mousePos.x,
            point.y / 50 - mousePos.y
          );
          const hoverScale = Math.max(0, 1 - distFromMouse * 0.5);
          
          return (
            <motion.g key={`transformed-${index}`}>
              {/* Glow effect */}
              <motion.circle
                cx={offset + point.x}
                cy={offset + point.y}
                r={6 + hoverScale * 4}
                fill="hsl(var(--accent))"
                opacity={0.2 + hoverScale * 0.3}
              />
              {/* Point */}
              <motion.circle
                cx={offset + point.x}
                cy={offset + point.y}
                r={3 + hoverScale * 2}
                fill="hsl(var(--accent))"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.02 }}
              />
            </motion.g>
          );
        })}
        
        {/* Unit vectors */}
        <motion.g filter="url(#matrixGlow)">
          {/* X unit vector (î) */}
          <motion.line
            x1={offset}
            y1={offset}
            x2={offset + currentMatrix[0][0] * 35}
            y2={offset + currentMatrix[1][0] * 35}
            stroke="#10b981"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <motion.polygon
            points={`${offset + currentMatrix[0][0] * 35},${offset + currentMatrix[1][0] * 35} ${offset + currentMatrix[0][0] * 30 - currentMatrix[1][0] * 3},${offset + currentMatrix[1][0] * 30 + currentMatrix[0][0] * 3} ${offset + currentMatrix[0][0] * 30 + currentMatrix[1][0] * 3},${offset + currentMatrix[1][0] * 30 - currentMatrix[0][0] * 3}`}
            fill="#10b981"
          />
          
          {/* Y unit vector (ĵ) */}
          <motion.line
            x1={offset}
            y1={offset}
            x2={offset + currentMatrix[0][1] * 35}
            y2={offset + currentMatrix[1][1] * 35}
            stroke="#6366f1"
            strokeWidth={3}
            strokeLinecap="round"
          />
          <motion.polygon
            points={`${offset + currentMatrix[0][1] * 35},${offset + currentMatrix[1][1] * 35} ${offset + currentMatrix[0][1] * 30 - currentMatrix[1][1] * 3},${offset + currentMatrix[1][1] * 30 + currentMatrix[0][1] * 3} ${offset + currentMatrix[0][1] * 30 + currentMatrix[1][1] * 3},${offset + currentMatrix[1][1] * 30 - currentMatrix[0][1] * 3}`}
            fill="#6366f1"
          />
        </motion.g>
        
        {/* Origin point */}
        <motion.circle 
          cx={offset} 
          cy={offset} 
          r={4} 
          fill="white"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Vector labels */}
        <text x={offset + currentMatrix[0][0] * 40} y={offset + currentMatrix[1][0] * 40} fill="#10b981" fontSize="10" fontWeight="bold">î</text>
        <text x={offset + currentMatrix[0][1] * 40} y={offset + currentMatrix[1][1] * 40} fill="#6366f1" fontSize="10" fontWeight="bold">ĵ</text>
      </motion.svg>
      
      {/* Matrix display */}
      <motion.div
        className="absolute top-4 left-4 p-3 rounded-lg bg-background/80 backdrop-blur-sm border border-border"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="text-xs text-muted-foreground mb-2">Transformation Matrix</div>
        <div className="font-mono text-sm text-accent flex gap-1">
          <span className="text-muted-foreground">[</span>
          <div>
            <div>{currentMatrix[0][0].toFixed(2)}</div>
            <div>{currentMatrix[1][0].toFixed(2)}</div>
          </div>
          <div>
            <div>{currentMatrix[0][1].toFixed(2)}</div>
            <div>{currentMatrix[1][1].toFixed(2)}</div>
          </div>
          <span className="text-muted-foreground">]</span>
        </div>
        <div className="text-xs text-muted-foreground mt-2">
          det = {(currentMatrix[0][0] * currentMatrix[1][1] - currentMatrix[0][1] * currentMatrix[1][0]).toFixed(2)}
        </div>
      </motion.div>
      
      {/* Transform buttons */}
      <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2 justify-center">
        {TRANSFORMS.map((transform, i) => (
          <motion.button
            key={transform.name}
            onClick={() => selectTransform(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
              activeTransform === i 
                ? 'bg-accent text-accent-foreground border-accent' 
                : 'bg-background/50 border-border text-muted-foreground hover:bg-accent/20 hover:text-foreground'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isAnimating}
          >
            <span className="mr-1">{transform.icon}</span>
            {transform.name}
          </motion.button>
        ))}
      </div>
    </div>
  );
}