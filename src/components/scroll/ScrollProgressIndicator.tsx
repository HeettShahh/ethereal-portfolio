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

      {/* Side Stage Navigator */}
      <motion.div
        className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.6 }}
      >
        {stages.map((stage, index) => {
          const isActive = currentStage === stage.id;
          const isPast = scrollProgress > stage.progress;
          
          return (
            <motion.button
              key={stage.id}
              onClick={() => scrollToStage(stage.id)}
              className="group relative flex items-center justify-end gap-3"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* Label */}
              <motion.span
                className="text-xs font-medium text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap"
                initial={false}
                animate={{ 
                  opacity: isActive ? 1 : 0,
                  x: isActive ? 0 : 10 
                }}
              >
                {stage.name}
              </motion.span>
              
              {/* Dot */}
              <motion.div
                className="relative"
                initial={false}
                animate={{
                  scale: isActive ? 1.3 : 1,
                }}
              >
                {/* Unlocked ring */}
                {stage.unlocked && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-accent"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1.8, opacity: 0 }}
                    transition={{ duration: 0.6 }}
                  />
                )}
                
                <motion.div
                  className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                    isActive 
                      ? 'bg-accent glow' 
                      : isPast 
                        ? 'bg-accent/60' 
                        : stage.unlocked 
                          ? 'bg-muted-foreground/40'
                          : 'bg-muted-foreground/20'
                  }`}
                  whileHover={{ 
                    backgroundColor: 'hsl(var(--accent))',
                    boxShadow: '0 0 20px hsl(var(--accent) / 0.5)'
                  }}
                />
                
                {/* Active pulse */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-accent"
                    animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>
              
              {/* Connection line */}
              {index < stages.length - 1 && (
                <motion.div
                  className="absolute top-full right-[5px] w-0.5 h-3 bg-muted-foreground/20"
                  initial={false}
                  animate={{
                    backgroundColor: isPast 
                      ? 'hsl(var(--accent) / 0.4)' 
                      : 'hsl(var(--muted-foreground) / 0.2)'
                  }}
                />
              )}
            </motion.button>
          );
        })}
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
