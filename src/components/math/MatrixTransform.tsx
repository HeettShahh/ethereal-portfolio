import { motion, useScroll } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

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
const SCALE_2: number[][] = [[1.5, 0], [0, 1.5]];
const SHEAR: number[][] = [[1, 0.5], [0, 1]];

const TRANSFORMS = [IDENTITY, ROTATE_45, SCALE_2, SHEAR];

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
  const [transformedPoints, setTransformedPoints] = useState<Point[]>([]);
  const [currentMatrix, setCurrentMatrix] = useState(IDENTITY);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  
  // Grid configuration
  const gridSize = 5;
  const spacing = 30;
  const offset = 100;
  
  // Original grid points
  const originalPoints: Point[] = [];
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      originalPoints.push({
        x: (i - gridSize / 2) * spacing,
        y: (j - gridSize / 2) * spacing,
      });
    }
  }
  
  // Get current matrix based on progress
  const getCurrentMatrix = (progress: number) => {
    const scaledProgress = progress * 3;
    const index = Math.floor(scaledProgress);
    const t = scaledProgress - index;
    const m1 = TRANSFORMS[index % TRANSFORMS.length];
    const m2 = TRANSFORMS[(index + 1) % TRANSFORMS.length];
    return interpolateMatrix(m1, m2, t);
  };
  
  // Update points based on scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (value) => {
      const matrix = getCurrentMatrix(value);
      setCurrentMatrix(matrix);
      setTransformedPoints(originalPoints.map(p => applyMatrix(p, matrix)));
    });
    
    return unsubscribe;
  }, [scrollYProgress]);
  
  // Initialize transformed points
  useEffect(() => {
    setTransformedPoints(originalPoints.map(p => applyMatrix(p, IDENTITY)));
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <motion.svg
        viewBox="0 0 200 200"
        className="w-full h-full"
      >
        <defs>
          <radialGradient id="pointGradient">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </radialGradient>
        </defs>
        
        {/* Grid lines (original) */}
        <g opacity={0.2}>
          {Array.from({ length: gridSize }).map((_, i) => (
            <g key={`gridline-${i}`}>
              <line
                x1={offset + (i - gridSize / 2) * spacing}
                y1={offset - (gridSize / 2) * spacing}
                x2={offset + (i - gridSize / 2) * spacing}
                y2={offset + (gridSize / 2) * spacing}
                stroke="white"
                strokeWidth="0.5"
              />
              <line
                x1={offset - (gridSize / 2) * spacing}
                y1={offset + (i - gridSize / 2) * spacing}
                x2={offset + (gridSize / 2) * spacing}
                y2={offset + (i - gridSize / 2) * spacing}
                stroke="white"
                strokeWidth="0.5"
              />
            </g>
          ))}
        </g>
        
        {/* Transformed points */}
        {transformedPoints.map((point, index) => (
          <circle
            key={index}
            cx={offset + point.x}
            cy={offset + point.y}
            r={4}
            fill="#f59e0b"
          />
        ))}
        
        {/* Unit vectors */}
        <line
          x1={offset}
          y1={offset}
          x2={offset + currentMatrix[0][0] * 40}
          y2={offset + currentMatrix[1][0] * 40}
          stroke="#10b981"
          strokeWidth={2}
        />
        <line
          x1={offset}
          y1={offset}
          x2={offset + currentMatrix[0][1] * 40}
          y2={offset + currentMatrix[1][1] * 40}
          stroke="#6366f1"
          strokeWidth={2}
        />
        
        {/* Origin point */}
        <circle cx={offset} cy={offset} r={3} fill="white" />
      </motion.svg>
      
      {/* Matrix display */}
      <motion.div
        className="absolute top-4 left-4 p-3 rounded-lg bg-slate-900/80 backdrop-blur-sm border border-white/10"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <div className="text-xs text-white/60 mb-2">Transformation Matrix</div>
        <div className="font-mono text-sm text-amber-400">
          <div className="flex gap-2">
            [ {currentMatrix[0][0].toFixed(2)} {currentMatrix[0][1].toFixed(2)} ]
          </div>
          <div className="flex gap-2">
            [ {currentMatrix[1][0].toFixed(2)} {currentMatrix[1][1].toFixed(2)} ]
          </div>
        </div>
      </motion.div>
      
      {/* Transform buttons */}
      <div className="absolute bottom-4 left-4 flex gap-2">
        {['Identity', 'Rotate', 'Scale', 'Shear'].map((name, i) => (
          <button
            key={name}
            onClick={() => setActiveTransform(i)}
            className={`px-3 py-1 rounded text-xs transition-colors ${
              activeTransform === i 
                ? 'bg-amber-500 text-black' 
                : 'bg-white/10 text-white/70 hover:bg-white/20'
            }`}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
