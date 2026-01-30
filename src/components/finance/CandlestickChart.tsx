import { motion } from 'framer-motion';
import { useFinance, MarketData } from '@/contexts/FinanceContext';
import { cn } from '@/lib/utils';

export default function CandlestickChart() {
  const { marketData, marketPhase } = useFinance();

  // Take last 30 candles for display
  const displayData = marketData.slice(-30);
  
  if (displayData.length < 2) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          Loading market data...
        </motion.div>
      </div>
    );
  }

  // Calculate price range
  const allPrices = displayData.flatMap(d => [d.high, d.low]);
  const minPrice = Math.min(...allPrices);
  const maxPrice = Math.max(...allPrices);
  const priceRange = maxPrice - minPrice || 1;
  const padding = priceRange * 0.1;

  const chartHeight = 200;
  const chartWidth = 100; // percentage
  const candleWidth = chartWidth / displayData.length * 0.6;
  const candleGap = chartWidth / displayData.length * 0.4;

  const priceToY = (price: number) => {
    return chartHeight - ((price - minPrice + padding) / (priceRange + padding * 2)) * chartHeight;
  };

  const phaseColors = {
    boom: 'from-emerald-500/20 to-emerald-500/5',
    stable: 'from-blue-500/20 to-blue-500/5',
    bust: 'from-red-500/20 to-red-500/5',
    recovery: 'from-amber-500/20 to-amber-500/5',
  };

  return (
    <div className="relative h-64 w-full">
      {/* Phase indicator background */}
      <motion.div
        className={cn('absolute inset-0 rounded-xl bg-gradient-to-b', phaseColors[marketPhase])}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />

      {/* Grid lines */}
      <svg className="absolute inset-0 w-full h-full">
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => (
          <line
            key={ratio}
            x1="0"
            y1={`${ratio * 100}%`}
            x2="100%"
            y2={`${ratio * 100}%`}
            stroke="currentColor"
            strokeOpacity={0.1}
            strokeDasharray="4 4"
          />
        ))}
      </svg>

      {/* Candlesticks */}
      <svg className="relative w-full h-full" viewBox={`0 0 100 ${chartHeight}`} preserveAspectRatio="none">
        {displayData.map((candle, index) => {
          const isGreen = candle.close >= candle.open;
          const x = (index / displayData.length) * 100 + candleGap / 2;
          const bodyTop = priceToY(Math.max(candle.open, candle.close));
          const bodyBottom = priceToY(Math.min(candle.open, candle.close));
          const bodyHeight = Math.max(1, bodyBottom - bodyTop);
          const wickTop = priceToY(candle.high);
          const wickBottom = priceToY(candle.low);

          return (
            <motion.g
              key={candle.timestamp}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Wick */}
              <line
                x1={x + candleWidth / 2}
                y1={wickTop}
                x2={x + candleWidth / 2}
                y2={wickBottom}
                stroke={isGreen ? '#22c55e' : '#ef4444'}
                strokeWidth="0.3"
              />
              
              {/* Body */}
              <motion.rect
                x={x}
                y={bodyTop}
                width={candleWidth}
                height={bodyHeight}
                fill={isGreen ? '#22c55e' : '#ef4444'}
                rx="0.5"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                style={{ transformOrigin: 'center' }}
              />

              {/* Glow effect for recent candles */}
              {index === displayData.length - 1 && (
                <motion.rect
                  x={x - 1}
                  y={bodyTop - 1}
                  width={candleWidth + 2}
                  height={bodyHeight + 2}
                  fill="none"
                  stroke={isGreen ? '#22c55e' : '#ef4444'}
                  strokeWidth="0.5"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                />
              )}
            </motion.g>
          );
        })}
      </svg>

      {/* Price labels */}
      <div className="absolute right-2 top-0 bottom-0 flex flex-col justify-between text-xs text-muted-foreground">
        <span>${(maxPrice + padding).toFixed(2)}</span>
        <span>${((maxPrice + minPrice) / 2).toFixed(2)}</span>
        <span>${(minPrice - padding).toFixed(2)}</span>
      </div>
    </div>
  );
}
