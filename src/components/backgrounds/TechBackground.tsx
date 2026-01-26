import { motion } from 'framer-motion';
import { useMemo } from 'react';

interface NeuralNodeProps {
  x: number;
  y: number;
  connections: { x: number; y: number }[];
  delay: number;
  isDark: boolean;
}

const NeuralNode = ({ x, y, connections, delay, isDark }: NeuralNodeProps) => (
  <g>
    {/* Connections */}
    {connections.map((target, i) => (
      <motion.line
        key={i}
        x1={x}
        y1={y}
        x2={target.x}
        y2={target.y}
        stroke={isDark ? 'rgba(52, 211, 153, 0.3)' : 'rgba(16, 185, 129, 0.2)'}
        strokeWidth="1"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ 
          pathLength: [0, 1, 1, 0],
          opacity: [0, 0.5, 0.5, 0],
        }}
        transition={{
          duration: 3,
          delay: delay + i * 0.2,
          repeat: Infinity,
          repeatDelay: 2,
        }}
      />
    ))}
    
    {/* Node */}
    <motion.circle
      cx={x}
      cy={y}
      r="4"
      fill={isDark ? '#34d399' : '#10b981'}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: [0, 1.5, 1],
        opacity: [0, 1, 0.7],
      }}
      transition={{
        duration: 1,
        delay,
        repeat: Infinity,
        repeatDelay: 4,
      }}
    />
    
    {/* Glow */}
    <motion.circle
      cx={x}
      cy={y}
      r="8"
      fill="none"
      stroke={isDark ? 'rgba(52, 211, 153, 0.5)' : 'rgba(16, 185, 129, 0.3)'}
      strokeWidth="2"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: [0, 2, 2.5],
        opacity: [0, 0.5, 0],
      }}
      transition={{
        duration: 2,
        delay,
        repeat: Infinity,
        repeatDelay: 3,
      }}
    />
  </g>
);

const NeuralNetwork = ({ isDark }: { isDark: boolean }) => {
  const nodes = useMemo(() => {
    const nodeList: { x: number; y: number; connections: { x: number; y: number }[] }[] = [];
    const gridSize = 6;
    const spacing = 100;
    
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x = 100 + i * spacing + (Math.random() - 0.5) * 40;
        const y = 100 + j * spacing + (Math.random() - 0.5) * 40;
        nodeList.push({ x, y, connections: [] });
      }
    }
    
    // Create connections
    nodeList.forEach((node, i) => {
      const nearby = nodeList
        .filter((_, j) => j !== i)
        .filter(n => Math.hypot(n.x - node.x, n.y - node.y) < spacing * 1.5)
        .slice(0, 3);
      node.connections = nearby;
    });
    
    return nodeList;
  }, []);

  return (
    <svg className="absolute inset-0 w-full h-full opacity-60">
      {nodes.map((node, i) => (
        <NeuralNode
          key={i}
          x={node.x}
          y={node.y}
          connections={node.connections}
          delay={i * 0.1}
          isDark={isDark}
        />
      ))}
    </svg>
  );
};

const CircuitPath = ({ isDark }: { isDark: boolean }) => {
  const paths = useMemo(() => [
    { d: 'M0,200 L200,200 L200,100 L400,100 L400,300 L600,300', delay: 0 },
    { d: 'M100,0 L100,150 L300,150 L300,250 L500,250 L500,400', delay: 0.5 },
    { d: 'M700,100 L700,200 L500,200 L500,350 L300,350 L300,500', delay: 1 },
    { d: 'M200,400 L400,400 L400,500 L600,500 L600,600', delay: 1.5 },
  ], []);

  return (
    <svg className="absolute inset-0 w-full h-full opacity-30">
      {paths.map((path, i) => (
        <g key={i}>
          <path
            d={path.d}
            fill="none"
            stroke={isDark ? 'rgba(52, 211, 153, 0.3)' : 'rgba(16, 185, 129, 0.2)'}
            strokeWidth="2"
          />
          <motion.circle
            r="4"
            fill={isDark ? '#34d399' : '#10b981'}
            filter={`drop-shadow(0 0 6px ${isDark ? '#34d399' : '#10b981'})`}
            initial={{ offsetDistance: '0%' }}
            animate={{ offsetDistance: '100%' }}
            transition={{
              duration: 4,
              delay: path.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{ offsetPath: `path('${path.d}')` }}
          />
        </g>
      ))}
    </svg>
  );
};

const BinaryStream = ({ x, isDark }: { x: number; isDark: boolean }) => {
  const chars = useMemo(() => 
    Array.from({ length: 20 }).map(() => (Math.random() > 0.5 ? '1' : '0')),
    []
  );

  return (
    <motion.div
      className="absolute flex flex-col text-xs font-mono"
      style={{ 
        left: `${x}%`,
        color: isDark ? 'rgba(52, 211, 153, 0.4)' : 'rgba(16, 185, 129, 0.3)',
      }}
      initial={{ y: '-100%', opacity: 0 }}
      animate={{ y: '100vh', opacity: [0, 0.7, 0.7, 0] }}
      transition={{
        duration: 8 + Math.random() * 4,
        repeat: Infinity,
        delay: Math.random() * 5,
        ease: 'linear',
      }}
    >
      {chars.map((char, i) => (
        <span key={i} className="leading-tight">{char}</span>
      ))}
    </motion.div>
  );
};

const DataPacket = ({ isDark }: { isDark: boolean }) => {
  const startX = Math.random() * 100;
  
  return (
    <motion.div
      className="absolute w-3 h-3 rounded-sm"
      style={{
        left: `${startX}%`,
        background: isDark 
          ? 'linear-gradient(135deg, #34d399, #22d3ee)'
          : 'linear-gradient(135deg, #10b981, #06b6d4)',
        boxShadow: `0 0 10px ${isDark ? '#34d399' : '#10b981'}`,
      }}
      initial={{ y: '-5%', opacity: 0, rotate: 0 }}
      animate={{ 
        y: '105vh', 
        opacity: [0, 1, 1, 0],
        rotate: 720,
      }}
      transition={{
        duration: 6 + Math.random() * 3,
        repeat: Infinity,
        delay: Math.random() * 8,
        ease: 'linear',
      }}
    />
  );
};

export default function TechBackground({ isDark }: { isDark: boolean }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${isDark 
      ? 'bg-gradient-to-br from-emerald-950 via-slate-950 to-teal-950' 
      : 'bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50'}`}>
      
      {/* Circuit grid base */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <pattern id="circuit-grid-enhanced" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="0" cy="0" r="2" fill="currentColor" />
            <circle cx="60" cy="0" r="2" fill="currentColor" />
            <circle cx="0" cy="60" r="2" fill="currentColor" />
          </pattern>
        </defs>
        <rect 
          width="100%" 
          height="100%" 
          fill="url(#circuit-grid-enhanced)" 
          className={isDark ? 'text-emerald-400' : 'text-emerald-600'} 
        />
      </svg>

      {/* Animated circuit paths */}
      <CircuitPath isDark={isDark} />

      {/* Neural network */}
      <NeuralNetwork isDark={isDark} />

      {/* Binary streams */}
      {[10, 25, 45, 65, 80, 92].map((x, i) => (
        <BinaryStream key={i} x={x} isDark={isDark} />
      ))}

      {/* Data packets */}
      {Array.from({ length: 8 }).map((_, i) => (
        <DataPacket key={i} isDark={isDark} />
      ))}

      {/* Glowing orbs */}
      <motion.div
        className={`absolute w-[500px] h-[500px] rounded-full blur-3xl ${isDark 
          ? 'bg-emerald-500/20' 
          : 'bg-emerald-400/30'}`}
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{ left: '10%', top: '20%' }}
      />
      <motion.div
        className={`absolute w-[400px] h-[400px] rounded-full blur-3xl ${isDark 
          ? 'bg-cyan-500/20' 
          : 'bg-cyan-400/25'}`}
        animate={{
          x: [0, -40, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        style={{ right: '20%', bottom: '20%' }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 2 + Math.random() * 4,
              height: 2 + Math.random() * 4,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: isDark ? 'rgba(52, 211, 153, 0.6)' : 'rgba(16, 185, 129, 0.5)',
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 15 + Math.random() * 20,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>
    </div>
  );
}
