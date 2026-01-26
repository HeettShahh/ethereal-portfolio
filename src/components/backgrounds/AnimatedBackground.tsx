import { motion } from 'framer-motion';
import { useTheme, ThemeName } from '@/contexts/ThemeContext';
import { useMemo } from 'react';

const ProfessionalBackground = ({ isDark }: { isDark: boolean }) => (
  <div className="absolute inset-0 overflow-hidden">
    {/* Base gradient */}
    <div className={`absolute inset-0 ${isDark 
      ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900' 
      : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'}`} 
    />
    
    {/* Animated orbs */}
    <motion.div
      className={`absolute w-[600px] h-[600px] rounded-full blur-3xl ${isDark 
        ? 'bg-blue-600/20' 
        : 'bg-blue-400/40'}`}
      animate={{
        x: [0, 100, 0],
        y: [0, -50, 0],
        scale: [1, 1.1, 1],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      style={{ left: '-10%', top: '-10%' }}
    />
    <motion.div
      className={`absolute w-[500px] h-[500px] rounded-full blur-3xl ${isDark 
        ? 'bg-indigo-600/20' 
        : 'bg-indigo-400/30'}`}
      animate={{
        x: [0, -80, 0],
        y: [0, 80, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      style={{ right: '-5%', top: '30%' }}
    />
    <motion.div
      className={`absolute w-[400px] h-[400px] rounded-full blur-3xl ${isDark 
        ? 'bg-purple-600/15' 
        : 'bg-purple-400/25'}`}
      animate={{
        x: [0, 60, 0],
        y: [0, -40, 0],
      }}
      transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      style={{ left: '30%', bottom: '-10%' }}
    />

    {/* Floating particles */}
    <Particles count={25} color={isDark ? 'rgba(96, 165, 250, 0.6)' : 'rgba(59, 130, 246, 0.4)'} />
  </div>
);

const GalaxyBackground = () => (
  <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-purple-950 via-slate-950 to-indigo-950">
    {/* Stars */}
    <div className="absolute inset-0">
      {Array.from({ length: 100 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>

    {/* Nebula orbs */}
    <motion.div
      className="absolute w-[800px] h-[800px] rounded-full blur-3xl bg-gradient-to-r from-purple-600/30 to-pink-600/30"
      animate={{
        rotate: [0, 360],
        scale: [1, 1.1, 1],
      }}
      transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      style={{ left: '-20%', top: '-20%' }}
    />
    <motion.div
      className="absolute w-[600px] h-[600px] rounded-full blur-3xl bg-gradient-to-r from-blue-600/25 to-cyan-600/25"
      animate={{
        rotate: [360, 0],
        scale: [1, 1.2, 1],
      }}
      transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      style={{ right: '-15%', bottom: '-15%' }}
    />

    {/* Black hole effect in center */}
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full"
      style={{
        background: 'radial-gradient(circle, transparent 20%, rgba(0,0,0,0.8) 70%)',
      }}
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
    />

    <Particles count={30} color="rgba(192, 132, 252, 0.7)" glow />
  </div>
);

const TechBackground = ({ isDark }: { isDark: boolean }) => (
  <div className={`absolute inset-0 overflow-hidden ${isDark 
    ? 'bg-gradient-to-br from-emerald-950 via-slate-950 to-teal-950' 
    : 'bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50'}`}>
    
    {/* Circuit grid */}
    <svg className="absolute inset-0 w-full h-full opacity-10">
      <defs>
        <pattern id="circuit-grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="0" cy="0" r="2" fill="currentColor" />
          <circle cx="60" cy="0" r="2" fill="currentColor" />
          <circle cx="0" cy="60" r="2" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuit-grid)" className="text-emerald-500" />
    </svg>

    {/* Glowing nodes */}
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

    <Particles count={25} color={isDark ? 'rgba(52, 211, 153, 0.6)' : 'rgba(16, 185, 129, 0.5)'} />
  </div>
);

const MinimalistBackground = ({ isDark }: { isDark: boolean }) => (
  <div className={`absolute inset-0 overflow-hidden ${isDark ? 'bg-black' : 'bg-white'}`}>
    {/* Subtle gradient */}
    <div className={`absolute inset-0 ${isDark 
      ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900' 
      : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'}`} 
    />
    
    {/* Geometric shapes */}
    <motion.div
      className={`absolute w-[400px] h-[400px] border ${isDark ? 'border-gray-800' : 'border-gray-200'}`}
      animate={{ rotate: [0, 90, 180, 270, 360] }}
      transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      style={{ left: '10%', top: '20%' }}
    />
    <motion.div
      className={`absolute w-[300px] h-[300px] border ${isDark ? 'border-gray-800' : 'border-gray-200'} rounded-full`}
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      style={{ right: '15%', bottom: '25%' }}
    />

    <Particles count={15} color={isDark ? 'rgba(255, 255, 255, 0.3)' : 'rgba(0, 0, 0, 0.2)'} />
  </div>
);

const MathBackground = ({ isDark }: { isDark: boolean }) => (
  <div className={`absolute inset-0 overflow-hidden ${isDark 
    ? 'bg-gradient-to-br from-amber-950 via-slate-950 to-yellow-950' 
    : 'bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50'}`}>
    
    {/* Math equations floating */}
    <div className="absolute inset-0 overflow-hidden opacity-10">
      {['π', '∑', '∫', 'φ', '∞', 'Δ', '√', 'θ', 'λ'].map((symbol, i) => (
        <motion.div
          key={i}
          className={`absolute text-6xl font-serif ${isDark ? 'text-amber-400' : 'text-amber-600'}`}
          style={{
            left: `${10 + (i % 3) * 30}%`,
            top: `${10 + Math.floor(i / 3) * 30}%`,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        >
          {symbol}
        </motion.div>
      ))}
    </div>

    {/* Golden ratio spiral hint */}
    <motion.div
      className={`absolute w-[500px] h-[500px] rounded-full blur-3xl ${isDark 
        ? 'bg-amber-500/15' 
        : 'bg-amber-400/25'}`}
      animate={{
        scale: [1, 1.618, 1],
        rotate: [0, 137.5, 0],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}
    />

    <Particles count={20} color={isDark ? 'rgba(251, 191, 36, 0.5)' : 'rgba(245, 158, 11, 0.4)'} />
  </div>
);

const StockBackground = ({ isDark }: { isDark: boolean }) => (
  <div className={`absolute inset-0 overflow-hidden ${isDark 
    ? 'bg-gradient-to-br from-teal-950 via-slate-950 to-cyan-950' 
    : 'bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50'}`}>
    
    {/* Chart line pattern */}
    <svg className="absolute inset-0 w-full h-full opacity-10">
      <motion.path
        d="M 0 300 Q 100 200 200 280 T 400 220 T 600 260 T 800 180 T 1000 220 T 1200 140 T 1400 200"
        fill="none"
        stroke={isDark ? '#22d3d1' : '#0d9488'}
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </svg>

    {/* Glowing orbs */}
    <motion.div
      className={`absolute w-[500px] h-[500px] rounded-full blur-3xl ${isDark 
        ? 'bg-teal-500/20' 
        : 'bg-teal-400/30'}`}
      animate={{
        x: [0, 60, 0],
        y: [0, -40, 0],
      }}
      transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      style={{ left: '5%', top: '30%' }}
    />
    <motion.div
      className={`absolute w-[400px] h-[400px] rounded-full blur-3xl ${isDark 
        ? 'bg-green-500/15' 
        : 'bg-green-400/20'}`}
      animate={{
        x: [0, -50, 0],
        y: [0, 30, 0],
      }}
      transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      style={{ right: '10%', bottom: '20%' }}
    />

    <Particles count={25} color={isDark ? 'rgba(45, 212, 191, 0.5)' : 'rgba(20, 184, 166, 0.4)'} />
  </div>
);

const GlassBackground = ({ isDark }: { isDark: boolean }) => (
  <div className={`absolute inset-0 overflow-hidden ${isDark 
    ? 'bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950' 
    : 'bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100'}`}>
    
    {/* Frosted bubbles */}
    {[...Array(6)].map((_, i) => (
      <motion.div
        key={i}
        className={`absolute rounded-full backdrop-blur-xl ${isDark 
          ? 'bg-white/5 border border-white/10' 
          : 'bg-white/40 border border-white/60'}`}
        style={{
          width: 150 + i * 50,
          height: 150 + i * 50,
          left: `${10 + i * 15}%`,
          top: `${20 + (i % 3) * 20}%`,
        }}
        animate={{
          y: [0, -30, 0],
          x: [0, 20 * (i % 2 === 0 ? 1 : -1), 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 8 + i * 2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: i * 0.5,
        }}
      />
    ))}

    {/* Gradient orbs behind glass */}
    <motion.div
      className="absolute w-[600px] h-[600px] rounded-full blur-3xl bg-gradient-to-r from-blue-500/30 to-purple-500/30"
      animate={{
        x: [0, 80, 0],
        y: [0, -60, 0],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      style={{ left: '-10%', top: '10%' }}
    />
    <motion.div
      className="absolute w-[500px] h-[500px] rounded-full blur-3xl bg-gradient-to-r from-pink-500/25 to-orange-500/25"
      animate={{
        x: [0, -60, 0],
        y: [0, 50, 0],
      }}
      transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      style={{ right: '-5%', bottom: '10%' }}
    />

    <Particles count={20} color={isDark ? 'rgba(167, 139, 250, 0.5)' : 'rgba(139, 92, 246, 0.3)'} glow />
  </div>
);

const Particles = ({ count, color, glow = false }: { count: number; color: string; glow?: boolean }) => {
  const particles = useMemo(() => 
    Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 2 + Math.random() * 4,
      duration: 15 + Math.random() * 20,
      delay: Math.random() * 5,
    })),
    [count]
  );

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            width: particle.size,
            height: particle.size,
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: color,
            boxShadow: glow ? `0 0 10px ${color}` : 'none',
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

const backgroundComponents: Record<ThemeName, React.FC<{ isDark: boolean }>> = {
  professional: ProfessionalBackground,
  galaxy: () => <GalaxyBackground />,
  tech: TechBackground,
  minimalist: MinimalistBackground,
  math: MathBackground,
  stock: StockBackground,
  glass: GlassBackground,
};

export default function AnimatedBackground() {
  const { theme, colorMode } = useTheme();
  const isDark = colorMode === 'dark';
  const BackgroundComponent = backgroundComponents[theme];

  return (
    <motion.div
      key={theme}
      className="fixed inset-0 z-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <BackgroundComponent isDark={isDark} />
    </motion.div>
  );
}
