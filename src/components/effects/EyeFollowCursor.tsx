import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface EyeFollowCursorProps {
  className?: string;
  size?: number;
}

export default function EyeFollowCursor({ className, size = 80 }: EyeFollowCursorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 15 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  // Transform mouse position to pupil movement (limited range)
  const pupilX = useTransform(springX, [-200, 200], [-8, 8]);
  const pupilY = useTransform(springY, [-200, 200], [-8, 8]);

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
    <div
      ref={containerRef}
      className={cn('flex gap-4', className)}
    >
      {/* Left Eye */}
      <Eye size={size} pupilX={pupilX} pupilY={pupilY} />
      {/* Right Eye */}
      <Eye size={size} pupilX={pupilX} pupilY={pupilY} />
    </div>
  );
}

function Eye({
  size,
  pupilX,
  pupilY,
}: {
  size: number;
  pupilX: MotionValue<number>;
  pupilY: MotionValue<number>;
}) {
  return (
    <motion.div
      className="relative rounded-full bg-white shadow-lg"
      style={{ width: size, height: size }}
      animate={{
        boxShadow: [
          '0 0 20px rgba(255,255,255,0.3)',
          '0 0 40px rgba(255,255,255,0.5)',
          '0 0 20px rgba(255,255,255,0.3)',
        ],
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      {/* Iris */}
      <motion.div
        className="absolute rounded-full bg-gradient-to-br from-sky-400 to-violet-600"
        style={{
          width: size * 0.5,
          height: size * 0.5,
          left: '50%',
          top: '50%',
          x: pupilX,
          y: pupilY,
          marginLeft: -(size * 0.25),
          marginTop: -(size * 0.25),
        }}
      >
        {/* Pupil */}
        <motion.div
          className="absolute rounded-full bg-black"
          style={{
            width: size * 0.25,
            height: size * 0.25,
            left: '50%',
            top: '50%',
            marginLeft: -(size * 0.125),
            marginTop: -(size * 0.125),
          }}
        >
          {/* Highlight */}
          <div
            className="absolute rounded-full bg-white"
            style={{
              width: size * 0.08,
              height: size * 0.08,
              left: '25%',
              top: '25%',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Eyelid blink animation */}
      <motion.div
        className="absolute inset-0 rounded-full bg-background origin-top"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: [0, 1, 0] }}
        transition={{
          duration: 0.2,
          repeat: Infinity,
          repeatDelay: 4,
          times: [0, 0.5, 1],
        }}
      />
    </motion.div>
  );
}
