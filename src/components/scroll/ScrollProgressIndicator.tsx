import { motion, useTransform } from 'framer-motion';
import { useScrollContext } from '@/contexts/ScrollContext';

export default function ScrollProgressIndicator() {
  const { scrollProgress, currentStage, stages, scrollToStage, direction, velocity } = useScrollContext();
  
  return (
    <>
      {/* Top Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 z-[60] overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          className="h-full bg-gradient-primary origin-left"
          style={{ scaleX: scrollProgress }}
        />
        {/* Velocity indicator - glows brighter when scrolling fast */}
        <motion.div
          className="absolute inset-0 bg-gradient-primary"
          style={{ 
            scaleX: scrollProgress,
            opacity: Math.min(velocity / 50, 0.8),
          }}
          animate={{
            filter: velocity > 20 ? 'blur(4px)' : 'blur(0px)',
          }}
        />
      </motion.div>

      {/* Direction Indicator */}
      <motion.div
        className="fixed bottom-6 right-6 z-50 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ 
          opacity: velocity > 10 ? 1 : 0,
          y: direction === 'down' ? 0 : direction === 'up' ? -10 : 0,
        }}
      >
        <motion.div
          className="w-8 h-8 rounded-full glass border border-accent/30 flex items-center justify-center"
          animate={{
            rotate: direction === 'down' ? 180 : 0,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" className="text-accent">
            <path
              d="M6 2L6 10M6 10L2 6M6 10L10 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </>
  );
}
