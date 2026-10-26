import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="relative z-10 py-24 scroll-mt-20">
      <div className="container mx-auto max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="mb-12"
        >
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent mb-3">{eyebrow}</p>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 text-xs text-muted-foreground">{children}</span>;
}
