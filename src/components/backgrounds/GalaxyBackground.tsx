import { motion } from 'framer-motion';
import { useMemo } from 'react';

const Stars = ({ count }: { count: number }) => {
  const stars = useMemo(() => 
    Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 2,
      duration: 2 + Math.random() * 3,
      delay: Math.random() * 2,
    })),
    [count]
  );

  return (
    <div className="absolute inset-0">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute bg-white rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
          }}
        />
      ))}
    </div>
  );
};

const RotatingNebula = ({ 
  size, 
  position, 
  colors, 
  duration,
  direction = 1 
}: { 
  size: number; 
  position: { x: string; y: string }; 
  colors: string[];
  duration: number;
  direction?: number;
}) => (
  <motion.div
    className="absolute rounded-full blur-3xl"
    style={{
      width: size,
      height: size,
      left: position.x,
      top: position.y,
      background: `conic-gradient(from 0deg, ${colors.join(', ')})`,
    }}
    animate={{
      rotate: [0, 360 * direction],
      scale: [1, 1.1, 1],
    }}
    transition={{
      rotate: { duration, repeat: Infinity, ease: 'linear' },
      scale: { duration: duration / 3, repeat: Infinity, ease: 'easeInOut' },
    }}
  />
);

const Planet = ({ 
  size, 
  position, 
  color, 
  orbitRadius,
  orbitDuration 
}: { 
  size: number; 
  position: { x: string; y: string }; 
  color: string;
  orbitRadius: number;
  orbitDuration: number;
}) => (
  <motion.div
    className="absolute"
    style={{
      left: position.x,
      top: position.y,
    }}
    animate={{
      x: [0, orbitRadius, 0, -orbitRadius, 0],
      y: [-orbitRadius / 2, 0, orbitRadius / 2, 0, -orbitRadius / 2],
    }}
    transition={{
      duration: orbitDuration,
      repeat: Infinity,
      ease: 'linear',
    }}
  >
    <div
      className="rounded-full shadow-lg"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 30%, ${color}, ${color}88, ${color}44)`,
        boxShadow: `0 0 ${size / 2}px ${color}66`,
      }}
    />
  </motion.div>
);

const BlackHole = () => (
  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
    {/* Accretion disk */}
    <motion.div
      className="absolute -inset-20 rounded-full"
      style={{
        background: 'conic-gradient(from 0deg, #8b5cf6, #ec4899, #f59e0b, #8b5cf6)',
        filter: 'blur(20px)',
      }}
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
    />
    
    {/* Event horizon */}
    <motion.div
      className="relative w-32 h-32 rounded-full"
      style={{
        background: 'radial-gradient(circle, #000 0%, #000 40%, transparent 70%)',
        boxShadow: '0 0 60px 20px rgba(0, 0, 0, 0.8), inset 0 0 60px rgba(139, 92, 246, 0.3)',
      }}
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    />
    
    {/* Light bending effect */}
    <motion.div
      className="absolute inset-0 rounded-full"
      style={{
        background: 'radial-gradient(circle, transparent 30%, rgba(139, 92, 246, 0.2) 50%, transparent 70%)',
      }}
      animate={{ rotate: [0, -360] }}
      transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
    />
  </div>
);

const ShootingStar = ({ delay }: { delay: number }) => {
  const startX = Math.random() * 100;
  const startY = Math.random() * 50;
  
  return (
    <motion.div
      className="absolute w-1 h-1 bg-white rounded-full"
      style={{
        left: `${startX}%`,
        top: `${startY}%`,
        boxShadow: '0 0 10px #fff, 0 0 20px #fff',
      }}
      initial={{ opacity: 0, x: 0, y: 0 }}
      animate={{
        opacity: [0, 1, 0],
        x: [0, 200],
        y: [0, 100],
      }}
      transition={{
        duration: 1.5,
        delay,
        repeat: Infinity,
        repeatDelay: 8 + Math.random() * 10,
      }}
    />
  );
};

export default function GalaxyBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-purple-950 via-slate-950 to-indigo-950">
      {/* Deep space background */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(88, 28, 135, 0.3) 0%, transparent 50%)',
        }}
      />
      
      {/* Stars */}
      <Stars count={150} />
      
      {/* Shooting stars */}
      {[0, 3, 7, 12].map((delay, i) => (
        <ShootingStar key={i} delay={delay} />
      ))}
      
      {/* Rotating nebulae */}
      <RotatingNebula
        size={800}
        position={{ x: '-20%', y: '-20%' }}
        colors={['rgba(139, 92, 246, 0.4)', 'rgba(236, 72, 153, 0.3)', 'rgba(139, 92, 246, 0.4)']}
        duration={60}
      />
      <RotatingNebula
        size={600}
        position={{ x: '60%', y: '50%' }}
        colors={['rgba(59, 130, 246, 0.3)', 'rgba(6, 182, 212, 0.2)', 'rgba(59, 130, 246, 0.3)']}
        duration={45}
        direction={-1}
      />
      <RotatingNebula
        size={400}
        position={{ x: '10%', y: '70%' }}
        colors={['rgba(236, 72, 153, 0.25)', 'rgba(245, 158, 11, 0.2)', 'rgba(236, 72, 153, 0.25)']}
        duration={50}
      />
      
      {/* Planets */}
      <Planet
        size={20}
        position={{ x: '20%', y: '30%' }}
        color="#ec4899"
        orbitRadius={30}
        orbitDuration={25}
      />
      <Planet
        size={15}
        position={{ x: '75%', y: '25%' }}
        color="#8b5cf6"
        orbitRadius={20}
        orbitDuration={18}
      />
      <Planet
        size={25}
        position={{ x: '80%', y: '70%' }}
        color="#06b6d4"
        orbitRadius={40}
        orbitDuration={35}
      />
      
      {/* Central black hole */}
      <BlackHole />
      
      {/* Cosmic dust particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: ['#c084fc', '#f472b6', '#22d3ee'][i % 3],
              boxShadow: `0 0 8px ${['#c084fc', '#f472b6', '#22d3ee'][i % 3]}`,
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
