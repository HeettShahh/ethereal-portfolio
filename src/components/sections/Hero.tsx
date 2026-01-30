import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Sparkles, Gamepad2, Terminal } from 'lucide-react';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { ParallaxFloat } from '@/components/scroll';
import { RollingText } from '@/components/effects/TypewriterText';
import GlassButton from '@/components/effects/GlassButton';
import EyeFollowCursor from '@/components/effects/EyeFollowCursor';

const heroText = "Building Digital Experiences That Matter";
const words = heroText.split(' ');

const roles = [
  'Full-Stack Developer',
  'UI/UX Enthusiast',
  'Open Source Contributor',
  'Problem Solver',
  'Creative Technologist',
];

// Floating geometric shapes for parallax effect
const shapes = [
  { type: 'circle', size: 80, x: '10%', y: '20%', color: 'accent' },
  { type: 'square', size: 60, x: '85%', y: '30%', color: 'primary', rotate: 45 },
  { type: 'triangle', size: 70, x: '15%', y: '70%', color: 'accent' },
  { type: 'circle', size: 40, x: '80%', y: '75%', color: 'primary' },
  { type: 'square', size: 50, x: '5%', y: '45%', color: 'accent', rotate: 15 },
  { type: 'circle', size: 30, x: '90%', y: '50%', color: 'primary' },
];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Parallax Floating Shapes */}
      {shapes.map((shape, index) => (
        <ParallaxFloat key={index} index={index} className="absolute pointer-events-none">
          <motion.div
            className="absolute opacity-20"
            style={{ 
              left: shape.x, 
              top: shape.y,
              width: shape.size,
              height: shape.size,
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.2, scale: 1 }}
            transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
          >
            {shape.type === 'circle' && (
              <div className="w-full h-full rounded-full border-2 border-accent/30 bg-accent/5" />
            )}
            {shape.type === 'square' && (
              <div 
                className="w-full h-full border-2 border-accent/30 bg-accent/5"
                style={{ transform: `rotate(${shape.rotate || 0}deg)` }}
              />
            )}
            {shape.type === 'triangle' && (
              <div 
                className="w-0 h-0"
                style={{
                  borderLeft: `${shape.size / 2}px solid transparent`,
                  borderRight: `${shape.size / 2}px solid transparent`,
                  borderBottom: `${shape.size}px solid hsl(var(--accent) / 0.1)`,
                }}
              />
            )}
          </motion.div>
        </ParallaxFloat>
      ))}

      <motion.div
        style={{ y, opacity, scale }}
        className="container mx-auto px-4 text-center relative z-10"
      >
        {/* Eye Follow Cursor (Optional - top corner) */}
        <motion.div
          className="absolute top-0 right-0 hidden lg:block"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 0.5 }}
        >
          <EyeFollowCursor size={40} />
        </motion.div>

        {/* Scroll Controller Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/30 mb-4"
        >
          <Gamepad2 className="w-4 h-4 text-accent" />
          <span className="text-xs font-medium text-muted-foreground">Scroll to explore the universe</span>
        </motion.div>

        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-accent/30 mb-8 ml-4"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-sm font-medium">Open to Opportunities</span>
          <Sparkles className="w-4 h-4 text-accent" />
        </motion.div>

        {/* Main Heading with Word Animation */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          {words.map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 30, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.3 + index * 0.1,
                ease: 'easeOut',
              }}
              className="inline-block mr-[0.25em]"
              style={{ perspective: '1000px' }}
            >
              <span className={index % 2 === 0 ? 'text-gradient' : ''}>
                {word}
              </span>
            </motion.span>
          ))}
        </h1>

        {/* Rolling Text Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex items-center justify-center gap-2 text-xl sm:text-2xl mb-6"
        >
          <span className="text-muted-foreground">I'm a</span>
          <RollingText phrases={roles} className="min-w-[280px]" interval={2500} />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Passionate about clean code, beautiful design, and creating 
          user-centric digital solutions that make a difference.
        </motion.p>

        {/* CTA Buttons with Glass Effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <GlassButton variant="glow" size="lg" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            <Sparkles className="w-5 h-5" />
            View My Work
          </GlassButton>
          
          <GlassButton variant="shimmer" size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Get in Touch
          </GlassButton>
          
          <GlassButton variant="pulse" size="lg" onClick={() => {
            // Dispatch keyboard event to open terminal
            window.dispatchEvent(new KeyboardEvent('keydown', { key: '`', ctrlKey: true }));
          }}>
            <Terminal className="w-5 h-5" />
            Open Terminal
          </GlassButton>
        </motion.div>

        {/* Scroll Indicator - Enhanced */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-sm font-medium">Use scroll as your controller</span>
            <motion.div
              className="w-6 h-10 rounded-full border-2 border-accent/50 flex justify-center pt-2"
            >
              <motion.div
                className="w-1.5 h-1.5 rounded-full bg-accent"
                animate={{ y: [0, 16, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Decorative Elements with Parallax */}
      <motion.div
        className="absolute left-10 top-1/3 w-20 h-20 rounded-full bg-accent/20 blur-xl"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -100]) }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-10 bottom-1/3 w-32 h-32 rounded-full bg-primary/10 blur-xl"
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -150]) }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 5, repeat: Infinity }}
      />
    </section>
  );
}
