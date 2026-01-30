import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { LineChart, Coins, TrendingUp } from 'lucide-react';
import { FinanceProvider } from '@/contexts/FinanceContext';
import { CandlestickChart, PortfolioTracker, TradingControls } from '@/components/finance';
import GlassButton from '@/components/effects/GlassButton';

function FinanceContent() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-10%' });
  const [isActive, setIsActive] = useState(false);

  return (
    <section
      ref={sectionRef}
      id="finance-simulation"
      className="relative py-20 min-h-screen"
    >
      <motion.div
        className="container mx-auto px-4"
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-emerald-500/30 mb-4"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            <Coins className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-emerald-300">Phase 5: Finance Simulation</span>
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent">
            Market Playground
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the thrill of market dynamics. Trade virtual stocks, 
            watch candlesticks form, and ride through boom and bust cycles.
          </p>
        </div>

        {!isActive ? (
          // Launch Button
          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <div className="relative w-64 h-64 flex items-center justify-center">
              {/* Animated chart preview */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500/20 to-cyan-500/20"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.div
                className="absolute inset-4 rounded-full bg-gradient-to-r from-cyan-500/20 to-blue-500/20"
                animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              />
              <LineChart className="w-24 h-24 text-emerald-400" />
            </div>

            <GlassButton
              variant="glow"
              size="lg"
              onClick={() => setIsActive(true)}
            >
              <TrendingUp className="w-5 h-5 mr-2" />
              Start Trading
            </GlassButton>
          </motion.div>
        ) : (
          // Trading Interface
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid lg:grid-cols-3 gap-6"
          >
            {/* Chart */}
            <div className="lg:col-span-2 p-6 rounded-2xl glass border border-white/10">
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <LineChart className="w-5 h-5 text-accent" />
                Live Chart
              </h3>
              <CandlestickChart />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl glass border border-white/10">
                <PortfolioTracker />
              </div>
              <div className="p-6 rounded-2xl glass border border-white/10">
                <TradingControls />
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}

export default function FinanceSection() {
  return (
    <FinanceProvider>
      <FinanceContent />
    </FinanceProvider>
  );
}
