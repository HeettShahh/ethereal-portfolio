import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface TypewriterTextProps {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
  cursor?: boolean;
  onComplete?: () => void;
}

export default function TypewriterText({
  text,
  className,
  delay = 0,
  speed = 50,
  cursor = true,
  onComplete,
}: TypewriterTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!isInView) return;

    let index = 0;
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(interval);
          setIsComplete(true);
          onComplete?.();
        }
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isInView, text, delay, speed, onComplete]);

  return (
    <span ref={ref} className={cn('inline-block', className)}>
      {displayText}
      {cursor && !isComplete && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="inline-block w-0.5 h-[1em] bg-accent ml-0.5 align-middle"
        />
      )}
    </span>
  );
}

// Rolling text that cycles through multiple phrases
interface RollingTextProps {
  phrases: string[];
  className?: string;
  interval?: number;
}

export function RollingText({ phrases, className, interval = 3000 }: RollingTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % phrases.length);
    }, interval);
    return () => clearInterval(timer);
  }, [phrases.length, interval]);

  return (
    <div className={cn('relative h-[1.5em] overflow-hidden', className)}>
      {phrases.map((phrase, index) => (
        <motion.div
          key={phrase}
          initial={{ y: '100%', opacity: 0 }}
          animate={{
            y: index === currentIndex ? '0%' : '-100%',
            opacity: index === currentIndex ? 1 : 0,
          }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center"
        >
          <span className="text-gradient font-bold">{phrase}</span>
        </motion.div>
      ))}
    </div>
  );
}
