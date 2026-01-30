import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface MotionLayerProps {
  children: ReactNode;
  className?: string;
  depth?: number; // 0-10, higher = more parallax
  direction?: 'up' | 'down' | 'left' | 'right';
  offset?: number;
}

export function MotionLayer({
  children,
  className,
  depth = 5,
  direction = 'up',
  offset = 100,
}: MotionLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const multiplier = depth / 10;
  const distance = offset * multiplier;

  const transforms: Record<string, MotionValue<string>> = {
    up: useTransform(scrollYProgress, [0, 1], [`${distance}px`, `-${distance}px`]),
    down: useTransform(scrollYProgress, [0, 1], [`-${distance}px`, `${distance}px`]),
    left: useTransform(scrollYProgress, [0, 1], [`${distance}px`, `-${distance}px`]),
    right: useTransform(scrollYProgress, [0, 1], [`-${distance}px`, `${distance}px`]),
  };

  const isVertical = direction === 'up' || direction === 'down';

  return (
    <motion.div
      ref={ref}
      className={cn('will-change-transform', className)}
      style={{
        [isVertical ? 'y' : 'x']: transforms[direction],
      }}
    >
      {children}
    </motion.div>
  );
}

// Stacked layers with different parallax speeds
interface LayeredParallaxProps {
  layers: {
    content: ReactNode;
    depth: number;
    className?: string;
  }[];
  className?: string;
}

export function LayeredParallax({ layers, className }: LayeredParallaxProps) {
  return (
    <div className={cn('relative', className)}>
      {layers.map((layer, index) => (
        <MotionLayer
          key={index}
          depth={layer.depth}
          className={cn('absolute inset-0', layer.className)}
        >
          {layer.content}
        </MotionLayer>
      ))}
    </div>
  );
}

// Floating elements with mouse parallax
interface MouseParallaxProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

export function MouseParallax({ children, className, intensity = 20 }: MouseParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={ref}
      className={cn('relative', className)}
      whileHover="hover"
    >
      <motion.div
        variants={{
          hover: {
            x: [-intensity, intensity],
            y: [-intensity, intensity],
            transition: {
              x: { repeat: Infinity, repeatType: 'mirror', duration: 2 },
              y: { repeat: Infinity, repeatType: 'mirror', duration: 2.5 },
            },
          },
        }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
