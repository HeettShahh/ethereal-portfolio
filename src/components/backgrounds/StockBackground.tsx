import { motion } from 'framer-motion';
import { useMemo } from 'react';

interface CandlestickProps {
  x: number;
  high: number;
  low: number;
  open: number;
  close: number;
  width: number;
  delay: number;
  isDark: boolean;
}

const Candlestick = ({ x, high, low, open, close, width, delay, isDark }: CandlestickProps) => {
  const isGreen = close > open;
  const bodyTop = Math.min(open, close);
  const bodyHeight = Math.abs(close - open);
  const color = isGreen 
    ? (isDark ? '#22c55e' : '#16a34a')
    : (isDark ? '#ef4444' : '#dc2626');

  return (
    <motion.g
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: [0, 0.6, 0.6, 0], y: 0 }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        repeatDelay: 4,
      }}
    >
      {/* Wick */}
      <line
        x1={x + width / 2}
        y1={high}
        x2={x + width / 2}
        y2={low}
        stroke={color}
        strokeWidth="1"
      />
      {/* Body */}
      <rect
        x={x}
        y={bodyTop}
        width={width}
        height={Math.max(bodyHeight, 2)}
        fill={isGreen ? color : 'transparent'}
        stroke={color}
        strokeWidth="1"
      />
    </motion.g>
  );
};

const CandlestickChart = ({ isDark }: { isDark: boolean }) => {
  const candles = useMemo(() => {
    const data: CandlestickProps[] = [];
    let lastClose = 300;
    
    for (let i = 0; i < 30; i++) {
      const volatility = 20 + Math.random() * 30;
      const trend = Math.random() > 0.5 ? 1 : -1;
      const open = lastClose;
      const close = open + trend * volatility * Math.random();
      const high = Math.max(open, close) + Math.random() * 15;
      const low = Math.min(open, close) - Math.random() * 15;
      
      data.push({
        x: 50 + i * 25,
        high,
        low,
        open,
        close,
        width: 15,
        delay: i * 0.1,
        isDark,
      });
      
      lastClose = close;
    }
    
    return data;
  }, [isDark]);

  return (
    <svg className="absolute left-0 top-1/4 w-full h-96 opacity-40">
      {candles.map((candle, i) => (
        <Candlestick key={i} {...candle} />
      ))}
    </svg>
  );
};

const PriceLine = ({ isDark }: { isDark: boolean }) => {
  const points = useMemo(() => {
    let y = 200;
    return Array.from({ length: 50 }).map((_, i) => {
      y += (Math.random() - 0.5) * 30;
      y = Math.max(100, Math.min(300, y));
      return { x: i * 30, y };
    });
  }, []);

  const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;

  return (
    <svg className="absolute inset-0 w-full h-full opacity-30">
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={isDark ? '#22d3d1' : '#0d9488'} stopOpacity="0" />
          <stop offset="50%" stopColor={isDark ? '#22d3d1' : '#0d9488'} stopOpacity="1" />
          <stop offset="100%" stopColor={isDark ? '#22d3d1' : '#0d9488'} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={isDark ? '#22d3d1' : '#0d9488'} stopOpacity="0.3" />
          <stop offset="100%" stopColor={isDark ? '#22d3d1' : '#0d9488'} stopOpacity="0" />
        </linearGradient>
      </defs>
      
      {/* Area fill */}
      <motion.path
        d={`${pathD} L 1500,400 L 0,400 Z`}
        fill="url(#areaGradient)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      />
      
      {/* Line */}
      <motion.path
        d={pathD}
        fill="none"
        stroke="url(#lineGradient)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 4, repeat: Infinity, repeatDelay: 3 }}
      />
    </svg>
  );
};

const Ticker = ({ text, speed, top, isDark }: { text: string; speed: number; top: string; isDark: boolean }) => (
  <motion.div
    className="absolute whitespace-nowrap text-sm font-mono"
    style={{ 
      top,
      color: isDark ? 'rgba(45, 212, 191, 0.5)' : 'rgba(20, 184, 166, 0.4)',
    }}
    initial={{ x: '100%' }}
    animate={{ x: '-100%' }}
    transition={{
      duration: speed,
      repeat: Infinity,
      ease: 'linear',
    }}
  >
    {text}
  </motion.div>
);

const MarketIndicator = ({ 
  label, 
  value, 
  change, 
  position,
  isDark 
}: { 
  label: string; 
  value: string; 
  change: number;
  position: { x: string; y: string };
  isDark: boolean;
}) => {
  const isPositive = change >= 0;
  
  return (
    <motion.div
      className="absolute glass rounded-lg p-3 border border-border/30"
      style={{ left: position.x, top: position.y }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ 
        opacity: [0, 0.7, 0.7, 0],
        scale: [0.8, 1, 1, 0.8],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        repeatDelay: 2,
      }}
    >
      <div className={`text-xs ${isDark ? 'text-teal-400/60' : 'text-teal-600/60'}`}>{label}</div>
      <div className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{value}</div>
      <div className={`text-xs ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {isPositive ? '↑' : '↓'} {Math.abs(change).toFixed(2)}%
      </div>
    </motion.div>
  );
};

const GridLines = ({ isDark }: { isDark: boolean }) => (
  <svg className="absolute inset-0 w-full h-full opacity-10">
    <defs>
      <pattern id="stock-grid" width="50" height="50" patternUnits="userSpaceOnUse">
        <path 
          d="M 50 0 L 0 0 0 50" 
          fill="none" 
          stroke={isDark ? '#2dd4bf' : '#14b8a6'} 
          strokeWidth="0.5" 
        />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#stock-grid)" />
  </svg>
);

export default function StockBackground({ isDark }: { isDark: boolean }) {
  const tickerText = "AAPL +2.34%  •  GOOGL -0.87%  •  MSFT +1.23%  •  AMZN +3.45%  •  TSLA -2.11%  •  META +0.99%  •  NVDA +4.56%  •  ";
  
  return (
    <div className={`absolute inset-0 overflow-hidden ${isDark 
      ? 'bg-gradient-to-br from-teal-950 via-slate-950 to-cyan-950' 
      : 'bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50'}`}>
      
      {/* Grid */}
      <GridLines isDark={isDark} />
      
      {/* Price line chart */}
      <PriceLine isDark={isDark} />
      
      {/* Candlestick chart */}
      <CandlestickChart isDark={isDark} />
      
      {/* Tickers */}
      <Ticker text={tickerText} speed={30} top="5%" isDark={isDark} />
      <Ticker text={tickerText} speed={25} top="95%" isDark={isDark} />
      
      {/* Market indicators */}
      <MarketIndicator 
        label="S&P 500" 
        value="4,892.45" 
        change={1.23}
        position={{ x: '10%', y: '20%' }}
        isDark={isDark}
      />
      <MarketIndicator 
        label="NASDAQ" 
        value="15,234.67" 
        change={-0.45}
        position={{ x: '75%', y: '30%' }}
        isDark={isDark}
      />
      <MarketIndicator 
        label="BTC/USD" 
        value="67,890.12" 
        change={2.87}
        position={{ x: '60%', y: '70%' }}
        isDark={isDark}
      />

      {/* Glowing orbs */}
      <motion.div
        className={`absolute w-[500px] h-[500px] rounded-full blur-3xl ${isDark 
          ? 'bg-teal-500/20' 
          : 'bg-teal-400/30'}`}
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        style={{ left: '5%', top: '30%' }}
      />
      <motion.div
        className={`absolute w-[400px] h-[400px] rounded-full blur-3xl ${isDark 
          ? 'bg-green-500/15' 
          : 'bg-green-400/20'}`}
        animate={{
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        style={{ right: '10%', bottom: '20%' }}
      />

      {/* Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 2 + Math.random() * 4,
              height: 2 + Math.random() * 4,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: isDark ? 'rgba(45, 212, 191, 0.5)' : 'rgba(20, 184, 166, 0.4)',
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 15 + Math.random() * 20,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>
    </div>
  );
}
