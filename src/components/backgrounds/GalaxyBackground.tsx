import { motion } from 'framer-motion';
import { useMemo, useEffect, useRef } from 'react';

const Stars = ({ count }: { count: number }) => {
  const stars = useMemo(() => 
    Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 3,
      duration: 1.5 + Math.random() * 3,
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
            opacity: [0.1, 1, 0.1],
            scale: [1, 1.8, 1],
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

const WarpStars = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const stars: { x: number; y: number; z: number; px: number; py: number }[] = [];
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: (Math.random() - 0.5) * canvas.width,
        y: (Math.random() - 0.5) * canvas.height,
        z: Math.random() * canvas.width,
        px: 0, py: 0,
      });
    }
    
    let animId: number;
    const draw = () => {
      ctx.fillStyle = 'rgba(0,0,0,0.15)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      stars.forEach((star) => {
        star.z -= 2;
        if (star.z <= 0) {
          star.x = (Math.random() - 0.5) * canvas.width;
          star.y = (Math.random() - 0.5) * canvas.height;
          star.z = canvas.width;
          star.px = cx + (star.x / star.z) * canvas.width;
          star.py = cy + (star.y / star.z) * canvas.height;
        }
        
        const sx = cx + (star.x / star.z) * canvas.width;
        const sy = cy + (star.y / star.z) * canvas.height;
        const size = (1 - star.z / canvas.width) * 3;
        
        ctx.beginPath();
        ctx.moveTo(star.px, star.py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = `rgba(200, 180, 255, ${1 - star.z / canvas.width})`;
        ctx.lineWidth = size;
        ctx.stroke();
        
        star.px = sx;
        star.py = sy;
      });
      
      animId = requestAnimationFrame(draw);
    };
    
    draw();
    return () => cancelAnimationFrame(animId);
  }, []);
  
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />;
};

const RotatingNebula = ({ 
  size, position, colors, duration, direction = 1 
}: { 
  size: number; position: { x: string; y: string }; colors: string[];
  duration: number; direction?: number;
}) => (
  <motion.div
    className="absolute rounded-full blur-3xl"
    style={{
      width: size, height: size,
      left: position.x, top: position.y,
      background: `conic-gradient(from 0deg, ${colors.join(', ')})`,
    }}
    animate={{
      rotate: [0, 360 * direction],
      scale: [1, 1.15, 0.9, 1],
    }}
    transition={{
      rotate: { duration, repeat: Infinity, ease: 'linear' },
      scale: { duration: duration / 2, repeat: Infinity, ease: 'easeInOut' },
    }}
  />
);

const BlackHole = () => (
  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
    {/* Outer accretion disk */}
    <motion.div
      className="absolute -inset-32 rounded-full"
      style={{
        background: 'conic-gradient(from 0deg, #8b5cf6, #ec4899, #f59e0b, #06b6d4, #8b5cf6)',
        filter: 'blur(25px)',
      }}
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
    />
    {/* Inner accretion disk */}
    <motion.div
      className="absolute -inset-20 rounded-full"
      style={{
        background: 'conic-gradient(from 180deg, #c084fc, #f472b6, #fbbf24, #22d3ee, #c084fc)',
        filter: 'blur(15px)',
      }}
      animate={{ rotate: [360, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
    />
    
    {/* Event horizon */}
    <motion.div
      className="relative w-40 h-40 rounded-full"
      style={{
        background: 'radial-gradient(circle, #000 0%, #000 40%, transparent 70%)',
        boxShadow: '0 0 80px 30px rgba(0,0,0,0.9), inset 0 0 60px rgba(139,92,246,0.4)',
      }}
      animate={{ scale: [1, 1.08, 1] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    />
    
    {/* Gravitational lensing ring */}
    <motion.div
      className="absolute -inset-6 rounded-full border-2 border-purple-400/30"
      animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 3, repeat: Infinity }}
    />
    <motion.div
      className="absolute -inset-10 rounded-full border border-pink-400/20"
      animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.5, 0.2] }}
      transition={{ duration: 4, repeat: Infinity }}
    />
  </div>
);

const ShootingStar = ({ delay }: { delay: number }) => {
  const startX = Math.random() * 80;
  const startY = Math.random() * 40;
  
  return (
    <motion.div
      className="absolute"
      style={{ left: `${startX}%`, top: `${startY}%` }}
      initial={{ opacity: 0, x: 0, y: 0 }}
      animate={{ opacity: [0, 1, 0], x: [0, 250], y: [0, 120] }}
      transition={{ duration: 1.2, delay, repeat: Infinity, repeatDelay: 6 + Math.random() * 8 }}
    >
      <div className="w-1 h-1 bg-white rounded-full" style={{ boxShadow: '0 0 10px #fff, -20px 0 15px #fff, -40px 0 10px rgba(255,255,255,0.5)' }} />
    </motion.div>
  );
};

export default function GalaxyBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-purple-950 via-slate-950 to-indigo-950">
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(88,28,135,0.4) 0%, transparent 60%)' }} />
      
      {/* Warp speed stars */}
      <WarpStars />
      
      {/* Static stars */}
      <Stars count={200} />
      
      {/* Shooting stars */}
      {[0, 2.5, 5, 8, 11, 14].map((delay, i) => (
        <ShootingStar key={i} delay={delay} />
      ))}
      
      {/* Rotating nebulae */}
      <RotatingNebula
        size={900}
        position={{ x: '-25%', y: '-25%' }}
        colors={['rgba(139,92,246,0.5)', 'rgba(236,72,153,0.4)', 'rgba(6,182,212,0.3)', 'rgba(139,92,246,0.5)']}
        duration={50}
      />
      <RotatingNebula
        size={700}
        position={{ x: '55%', y: '45%' }}
        colors={['rgba(59,130,246,0.4)', 'rgba(6,182,212,0.3)', 'rgba(236,72,153,0.3)', 'rgba(59,130,246,0.4)']}
        duration={40}
        direction={-1}
      />
      <RotatingNebula
        size={500}
        position={{ x: '5%', y: '65%' }}
        colors={['rgba(236,72,153,0.35)', 'rgba(245,158,11,0.3)', 'rgba(139,92,246,0.3)', 'rgba(236,72,153,0.35)']}
        duration={55}
      />
      
      {/* Central black hole */}
      <BlackHole />
      
      {/* Cosmic dust */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: ['#c084fc', '#f472b6', '#22d3ee', '#fbbf24'][i % 4],
              boxShadow: `0 0 10px ${['#c084fc', '#f472b6', '#22d3ee', '#fbbf24'][i % 4]}`,
            }}
            animate={{
              y: [0, -150, 0],
              x: [0, (Math.random() - 0.5) * 60, 0],
              opacity: [0.2, 0.9, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 10 + Math.random() * 15,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>
    </div>
  );
}
