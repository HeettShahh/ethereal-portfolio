import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef, useState } from 'react';

interface ScrollMorphTextProps {
  texts: string[];
  className?: string;
}

export default function ScrollMorphText({ texts, className = '' }: ScrollMorphTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  // Calculate which text index to show based on scroll progress
  const textIndex = useTransform(scrollYProgress, (progress) => {
    const index = Math.floor(progress * texts.length);
    return Math.min(index, texts.length - 1);
  });

  // Subscribe to MotionValue changes so React re-renders.
  useMotionValueEvent(textIndex, 'change', (latest) => {
    const next = Math.max(0, Math.min(texts.length - 1, Math.round(latest)));
    setActiveIndex(next);
  });

  return (
    <div
      ref={containerRef}
      className={`relative min-h-[300vh] ${className}`}
    >
      <div className="sticky top-0 h-screen flex items-center justify-center">
        {texts.map((text, index) => (
          <motion.h2
            key={index}
            className="absolute text-4xl sm:text-6xl md:text-7xl font-bold text-center text-gradient"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{
              opacity: activeIndex === index ? 1 : 0,
              y: activeIndex === index ? 0 : activeIndex > index ? -50 : 50,
              scale: activeIndex === index ? 1 : 0.9,
            }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            {text}
          </motion.h2>
        ))}
      </div>
    </div>
  );
}

// Word-by-word reveal on scroll
export function ScrollRevealWords({ 
  text, 
  className = '' 
}: { 
  text: string; 
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = text.split(' ');
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <p className="text-2xl sm:text-3xl md:text-4xl font-medium leading-relaxed">
        {words.map((word, index) => {
          const start = index / words.length;
          const end = (index + 1) / words.length;
          
          return (
            <Word 
              key={index} 
              word={word} 
              scrollProgress={scrollYProgress}
              start={start}
              end={end}
            />
          );
        })}
      </p>
    </div>
  );
}

function Word({ 
  word, 
  scrollProgress, 
  start, 
  end 
}: { 
  word: string; 
  scrollProgress: MotionValue<number>;
  start: number;
  end: number;
}) {
  const opacity = useTransform(scrollProgress, [start, end], [0.2, 1]);
  const y = useTransform(scrollProgress, [start, end], [10, 0]);
  const color = useTransform(
    scrollProgress,
    [start, start + (end - start) / 2, end],
    [
      'hsl(var(--muted-foreground))',
      'hsl(var(--foreground))',
      'hsl(var(--foreground))'
    ]
  );

  return (
    <motion.span
      style={{ opacity, y, color }}
      className="inline-block mr-[0.25em]"
    >
      {word}
    </motion.span>
  );
}

// Character-by-character reveal (typewriter effect on scroll)
export function ScrollTypewriter({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.9', 'end 0.3'],
  });

  return (
    <div ref={containerRef} className={`relative min-h-[50vh] ${className}`}>
      <div className="sticky top-1/2 -translate-y-1/2">
        <motion.p className="font-mono text-lg sm:text-xl text-accent">
          <motion.span>
            {text.split('').map((char, index) => (
              <TypewriterChar
                key={index}
                char={char}
                index={index}
                length={text.length}
                scrollProgress={scrollYProgress}
              />
            ))}
          </motion.span>
          <motion.span
            className="inline-block w-2 h-5 bg-accent ml-1"
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.p>
      </div>
    </div>
  );
}

function TypewriterChar({
  char,
  index,
  length,
  scrollProgress,
}: {
  char: string;
  index: number;
  length: number;
  scrollProgress: MotionValue<number>;
}) {
  const opacity = useTransform(
    scrollProgress,
    [index / length, (index + 1) / length],
    [0, 1]
  );

  return (
    <motion.span style={{ opacity }}>
      {char}
    </motion.span>
  );
}
