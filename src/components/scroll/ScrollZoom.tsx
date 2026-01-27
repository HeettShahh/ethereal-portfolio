import { motion, useScroll, useTransform } from 'framer-motion';
import { ReactNode, useRef } from 'react';

interface ScrollZoomProps {
  children: ReactNode;
  className?: string;
  startScale?: number;
  endScale?: number;
  startOpacity?: number;
  endOpacity?: number;
  perspective?: boolean;
}

export default function ScrollZoom({
  children,
  className = '',
  startScale = 0.8,
  endScale = 1,
  startOpacity = 0.5,
  endOpacity = 1,
  perspective = false,
}: ScrollZoomProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [startScale, endScale]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [startOpacity, endOpacity, endOpacity]);
  const z = useTransform(scrollYProgress, [0, 1], [-200, 0]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [15, 0]);

  return (
    <div
      ref={containerRef}
      className={`relative ${perspective ? 'perspective-[1000px]' : ''} ${className}`}
    >
      <motion.div
        style={perspective ? { 
          scale, 
          opacity, 
          z,
          rotateX,
          transformStyle: 'preserve-3d',
        } : {
          scale,
          opacity,
        }}
        className="origin-center"
      >
        {children}
      </motion.div>
    </div>
  );
}

// Zoom into content as you scroll
export function ScrollZoomIn({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <ScrollZoom
      className={className}
      startScale={0.7}
      endScale={1}
      startOpacity={0}
      endOpacity={1}
      perspective
    >
      {children}
    </ScrollZoom>
  );
}

// Zoom out of content as you scroll past
export function ScrollZoomThrough({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(
    scrollYProgress, 
    [0, 0.3, 0.5, 0.7, 1], 
    [0.5, 1, 1.2, 1.5, 2]
  );
  const opacity = useTransform(
    scrollYProgress, 
    [0, 0.3, 0.5, 0.7, 1], 
    [0, 1, 1, 0.5, 0]
  );
  const blur = useTransform(
    scrollYProgress,
    [0, 0.3, 0.5, 0.7, 1],
    ['blur(10px)', 'blur(0px)', 'blur(0px)', 'blur(5px)', 'blur(20px)']
  );

  return (
    <div ref={containerRef} className={`relative min-h-[150vh] ${className}`}>
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{ scale, opacity, filter: blur }}
          className="origin-center"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
