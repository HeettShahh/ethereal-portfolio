import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { useState, useRef, useEffect, ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Carousel3DProps {
  items: {
    id: string;
    content: ReactNode;
    gradient?: string;
  }[];
  className?: string;
  autoRotate?: boolean;
  rotateSpeed?: number;
}

export default function Carousel3D({
  items,
  className,
  autoRotate = false,
  rotateSpeed = 5000,
}: Carousel3DProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);
  const springX = useSpring(dragX, { stiffness: 200, damping: 30 });

  const itemCount = items.length;
  const angleStep = 360 / itemCount;
  const radius = 280;

  useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % itemCount);
    }, rotateSpeed);
    return () => clearInterval(interval);
  }, [autoRotate, itemCount, rotateSpeed]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + itemCount) % itemCount);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % itemCount);
  };

  return (
    <div className={cn('relative w-full h-[400px] perspective-[1000px]', className)}>
      {/* 3D Carousel Container */}
      <motion.div
        ref={containerRef}
        className="absolute inset-0 flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <motion.div
          className="relative w-[300px] h-[300px]"
          animate={{ rotateY: -activeIndex * angleStep }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          style={{ transformStyle: 'preserve-3d' }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.1}
          onDragEnd={(_, info) => {
            if (info.offset.x > 50) handlePrev();
            else if (info.offset.x < -50) handleNext();
          }}
        >
          {items.map((item, index) => {
            const angle = index * angleStep;
            const isActive = index === activeIndex;

            return (
              <motion.div
                key={item.id}
                className={cn(
                  'absolute w-[280px] h-[280px] rounded-2xl cursor-pointer',
                  'glass border border-white/20 overflow-hidden',
                  'transition-all duration-300'
                )}
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                }}
                whileHover={{ scale: 1.05 }}
                onClick={() => setActiveIndex(index)}
              >
                {/* Glow effect for active */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/20"
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}

                {/* Gradient overlay */}
                <div
                  className={cn(
                    'absolute inset-0 opacity-20',
                    item.gradient || 'bg-gradient-to-br from-accent to-primary'
                  )}
                />

                {/* Content */}
                <div className="relative z-10 h-full p-6 flex flex-col">
                  {item.content}
                </div>

                {/* Reflection */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/50 to-transparent" />
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>

      {/* Navigation */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handlePrev}
          className="w-10 h-10 rounded-full glass border border-white/20 flex items-center justify-center"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>

        <div className="flex gap-2">
          {items.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={cn(
                'w-2 h-2 rounded-full transition-all duration-300',
                index === activeIndex
                  ? 'w-6 bg-accent'
                  : 'bg-white/30 hover:bg-white/50'
              )}
            />
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleNext}
          className="w-10 h-10 rounded-full glass border border-white/20 flex items-center justify-center"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  );
}
