import { motion } from 'framer-motion';
import { useTheme, ThemeName } from '@/contexts/ThemeContext';
import { useMemo, lazy, Suspense } from 'react';

// Lazy load enhanced backgrounds
const GalaxyBackground = lazy(() => import('./GalaxyBackground'));
const TechBackground = lazy(() => import('./TechBackground'));
const StockBackground = lazy(() => import('./StockBackground'));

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

const ProfessionalBackground = ({ isDark }: { isDark: boolean }) => (
  <div className="absolute inset-0 overflow-hidden">
    <div className={`absolute inset-0 ${isDark 
      ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900' 
      : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'}`} 
    />
    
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

    <Particles count={25} color={isDark ? 'rgba(96, 165, 250, 0.6)' : 'rgba(59, 130, 246, 0.4)'} />
  </div>
);

const MinimalistBackground = ({ isDark }: { isDark: boolean }) => (
  <div className={`absolute inset-0 overflow-hidden ${isDark ? 'bg-black' : 'bg-white'}`}>
    <div className={`absolute inset-0 ${isDark 
      ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900' 
      : 'bg-gradient-to-br from-gray-50 via-white to-gray-100'}`} 
    />
    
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

const GlassBackground = ({ isDark }: { isDark: boolean }) => (
  <div className={`absolute inset-0 overflow-hidden ${isDark 
    ? 'bg-gradient-to-br from-slate-900 via-indigo-950 to-purple-950' 
    : 'bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100'}`}>
    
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

// Wrapper for lazy-loaded backgrounds
const GalaxyWrapper = () => (
  <Suspense fallback={<div className="absolute inset-0 bg-purple-950" />}>
    <GalaxyBackground />
  </Suspense>
);

const TechWrapper = ({ isDark }: { isDark: boolean }) => (
  <Suspense fallback={<div className={`absolute inset-0 ${isDark ? 'bg-emerald-950' : 'bg-emerald-50'}`} />}>
    <TechBackground isDark={isDark} />
  </Suspense>
);

const StockWrapper = ({ isDark }: { isDark: boolean }) => (
  <Suspense fallback={<div className={`absolute inset-0 ${isDark ? 'bg-teal-950' : 'bg-teal-50'}`} />}>
    <StockBackground isDark={isDark} />
  </Suspense>
);

const backgroundComponents: Record<ThemeName, React.FC<{ isDark: boolean }>> = {
  professional: ProfessionalBackground,
  galaxy: () => <GalaxyWrapper />,
  tech: TechWrapper,
  minimalist: MinimalistBackground,
  math: MathBackground,
  stock: StockWrapper,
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
