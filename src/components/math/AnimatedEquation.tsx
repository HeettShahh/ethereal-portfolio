import { motion, useInView, Variants } from 'framer-motion';
import { useRef } from 'react';

interface AnimatedEquationProps {
  equation: string;
  description?: string;
  className?: string;
  delay?: number;
}

const charVariants: Variants = {
  hidden: { opacity: 0, y: 20, rotateX: -90 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      delay: i * 0.05,
      type: 'spring',
      stiffness: 100,
      damping: 10,
    },
  }),
};

export default function AnimatedEquation({
  equation,
  description,
  className = '',
  delay = 0,
}: AnimatedEquationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  
  // Parse equation into parts for special styling
  const parts = equation.split(/([=+\-×÷∫∑∏√πθφ∞])/g);

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ delay }}
    >
      <div className="flex items-center justify-center flex-wrap gap-1 font-mono text-2xl md:text-4xl">
        {parts.map((part, partIndex) => (
          <span key={partIndex} className="inline-flex">
            {part.split('').map((char, charIndex) => {
              const isOperator = '=+-×÷'.includes(char);
              const isSpecial = '∫∑∏√πθφ∞'.includes(char);
              const isNumber = /\d/.test(char);
              
              return (
                <motion.span
                  key={`${partIndex}-${charIndex}`}
                  custom={partIndex * 10 + charIndex}
                  variants={charVariants}
                  initial="hidden"
                  animate={isInView ? 'visible' : 'hidden'}
                  className={`inline-block ${
                    isOperator 
                      ? 'text-violet-400 mx-2' 
                      : isSpecial 
                        ? 'text-amber-400' 
                        : isNumber 
                          ? 'text-emerald-400'
                          : 'text-white'
                  }`}
                  style={{ perspective: '500px' }}
                >
                  {char === ' ' ? '\u00A0' : char}
                </motion.span>
              );
            })}
          </span>
        ))}
      </div>
      
      {description && (
        <motion.p
          className="text-center text-white/50 text-sm mt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: delay + 0.5 }}
        >
          {description}
        </motion.p>
      )}
      
      {/* Decorative underline */}
      <motion.div
        className="absolute -bottom-2 left-1/2 h-0.5 bg-gradient-to-r from-transparent via-violet-500 to-transparent"
        initial={{ width: 0, x: '-50%' }}
        animate={isInView ? { width: '80%', x: '-50%' } : {}}
        transition={{ delay: delay + 0.3, duration: 0.8 }}
      />
    </motion.div>
  );
}

// Pre-built famous equations
export function EulerIdentity({ className = '' }: { className?: string }) {
  return (
    <AnimatedEquation
      equation="e^iπ + 1 = 0"
      description="Euler's Identity - The most beautiful equation"
      className={className}
    />
  );
}

export function QuadraticFormula({ className = '' }: { className?: string }) {
  return (
    <AnimatedEquation
      equation="x = (-b ± √(b²-4ac)) ÷ 2a"
      description="The Quadratic Formula"
      className={className}
    />
  );
}

export function PythagoreanTheorem({ className = '' }: { className?: string }) {
  return (
    <AnimatedEquation
      equation="a² + b² = c²"
      description="Pythagorean Theorem"
      className={className}
    />
  );
}
