import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { ReactNode, useRef } from 'react';
import { useScrollContext } from '@/contexts/ScrollContext';

interface ScrollStageProps {
  id: string;
  children: ReactNode;
  className?: string;
  sticky?: boolean; // Makes content sticky during its scroll phase
  unlockEffect?: 'fade' | 'scale' | 'slide' | 'reveal' | 'morph';
  staggerChildren?: boolean;
  transformOnProgress?: {
    property: 'scale' | 'rotate' | 'x' | 'y' | 'opacity';
    range: [number, number];
  }[];
}

export default function ScrollStage({
  id,
  children,
  className = '',
  sticky = false,
  unlockEffect = 'fade',
  staggerChildren = false,
  transformOnProgress = [],
}: ScrollStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { stages, currentStage } = useScrollContext();
  const isInView = useInView(containerRef, { margin: '-20% 0px -20% 0px' });
  
  const stage = stages.find(s => s.id === id);
  const isUnlocked = stage?.unlocked ?? true;
  const isActive = currentStage === id;
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Calculate transforms based on scroll progress within this section.
  // Hooks must be called unconditionally; fall back to identity transforms when unset.
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    transformOnProgress.find(t => t.property === 'scale')?.range ?? [1, 1]
  );
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    transformOnProgress.find(t => t.property === 'rotate')?.range ?? [0, 0]
  );
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    transformOnProgress.find(t => t.property === 'x')?.range ?? [0, 0]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    transformOnProgress.find(t => t.property === 'y')?.range ?? [0, 0]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 1],
    transformOnProgress.find(t => t.property === 'opacity')?.range ?? [1, 1]
  );

  // Unlock animation variants
  const unlockVariants = {
    fade: {
      hidden: { opacity: 0, y: 30 },
      visible: { opacity: 1, y: 0 },
    },
    scale: {
      hidden: { opacity: 0, scale: 0.8 },
      visible: { opacity: 1, scale: 1 },
    },
    slide: {
      hidden: { opacity: 0, x: -100 },
      visible: { opacity: 1, x: 0 },
    },
    reveal: {
      hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
      visible: { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
    },
    morph: {
      hidden: { opacity: 0, scale: 0.9, borderRadius: '50%' },
      visible: { opacity: 1, scale: 1, borderRadius: '0%' },
    },
  };

  const contentVariants = staggerChildren ? {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  } : undefined;

  return (
    <motion.section
      ref={containerRef}
      id={id}
      className={`relative ${sticky ? 'min-h-[200vh]' : ''} ${className}`}
      style={{ scale, rotate, x, y, opacity }}
      data-stage={id}
      data-active={isActive}
      data-unlocked={isUnlocked}
    >
      {sticky ? (
        <div className="sticky top-0 min-h-screen flex items-center justify-center overflow-hidden">
          <motion.div
            initial="hidden"
            animate={isInView && isUnlocked ? 'visible' : 'hidden'}
            variants={unlockVariants[unlockEffect]}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {children}
          </motion.div>
        </div>
      ) : (
        <motion.div
          initial="hidden"
          animate={isInView && isUnlocked ? 'visible' : 'hidden'}
          variants={unlockVariants[unlockEffect]}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {staggerChildren ? (
            <motion.div variants={contentVariants}>
              {children}
            </motion.div>
          ) : (
            children
          )}
        </motion.div>
      )}

      {/* Stage unlock effect overlay */}
      {!isUnlocked && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none"
          initial={{ opacity: 1 }}
          animate={{ opacity: isUnlocked ? 0 : 1 }}
          transition={{ duration: 0.5 }}
        />
      )}
      
      {/* Active stage glow */}
      {isActive && (
        <motion.div
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          exit={{ opacity: 0, scaleX: 0 }}
          transition={{ duration: 0.4 }}
        />
      )}
    </motion.section>
  );
}

// Child component for staggered animations within a stage
export function ScrollStageItem({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <motion.div className={className} variants={itemVariants}>
      {children}
    </motion.div>
  );
}
