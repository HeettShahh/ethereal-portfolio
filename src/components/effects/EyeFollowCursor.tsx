import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface EyeFollowCursorProps {
  className?: string;
  size?: number;
}

export default function EyeFollowCursor({ className, size = 24 }: EyeFollowCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 200, damping: 20 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const pupilX = useTransform(springX, [-600, 600], [-size * 0.18, size * 0.18]);
  const pupilY = useTransform(springY, [-600, 600], [-size * 0.18, size * 0.18]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set(e.clientX - centerX);
      mouseY.set(e.clientY - centerY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div ref={containerRef} className={cn('flex items-center gap-3', className)}>
      <Eye size={size} pupilX={pupilX} pupilY={pupilY} />
      <Eye size={size} pupilX={pupilX} pupilY={pupilY} />
    </div>
  );
}

function Eye({ size, pupilX, pupilY }: { size: number; pupilX: any; pupilY: any }) {
  const irisSize = size * 0.5;
  const pupilSize = size * 0.26;
  const highlightSize = size * 0.1;

  return (
    <motion.div
      className="relative rounded-full overflow-hidden"
      style={{ width: size, height: size }}
    >
      {/* Outer shell — futuristic ring */}
      <div
        className="absolute inset-0 rounded-full border border-accent/40"
        style={{
          background: `radial-gradient(circle at 40% 35%, hsl(var(--accent) / 0.08), transparent 60%), 
                       radial-gradient(circle, hsl(var(--background) / 0.9) 0%, hsl(var(--muted) / 0.5) 100%)`,
          boxShadow: `0 0 ${size * 0.3}px hsl(var(--accent) / 0.15), inset 0 0 ${size * 0.15}px hsl(var(--accent) / 0.05)`,
        }}
      />

      {/* Tech ring detail */}
      <motion.div
        className="absolute inset-[2px] rounded-full border border-accent/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{
          borderStyle: 'dashed',
          borderWidth: '0.5px',
        }}
      />

      {/* Iris */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: irisSize,
          height: irisSize,
          left: '50%',
          top: '50%',
          x: pupilX,
          y: pupilY,
          marginLeft: -(irisSize / 2),
          marginTop: -(irisSize / 2),
          background: `radial-gradient(circle at 35% 35%, hsl(var(--accent)), hsl(var(--accent) / 0.6) 60%, hsl(var(--accent) / 0.3))`,
          boxShadow: `0 0 ${size * 0.2}px hsl(var(--accent) / 0.4)`,
        }}
      >
        {/* Pupil */}
        <div
          className="absolute rounded-full"
          style={{
            width: pupilSize,
            height: pupilSize,
            left: '50%',
            top: '50%',
            marginLeft: -(pupilSize / 2),
            marginTop: -(pupilSize / 2),
            background: 'radial-gradient(circle, hsl(0 0% 5%), hsl(0 0% 15%))',
          }}
        >
          {/* Highlight */}
          <div
            className="absolute rounded-full"
            style={{
              width: highlightSize,
              height: highlightSize,
              left: '22%',
              top: '20%',
              background: 'hsl(0 0% 100% / 0.85)',
            }}
          />
        </div>
      </motion.div>

      {/* Blink */}
      <motion.div
        className="absolute inset-0 rounded-full bg-background origin-top"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: [0, 1, 0] }}
        transition={{ duration: 0.15, repeat: Infinity, repeatDelay: 5, times: [0, 0.5, 1] }}
      />
    </motion.div>
  );
}
