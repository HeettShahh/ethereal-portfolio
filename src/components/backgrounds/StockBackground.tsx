import { motion } from 'framer-motion';
import { useMemo, useEffect, useRef } from 'react';

const LiveTickerCanvas = ({ isDark }: { isDark: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const lines: { points: number[]; speed: number; color: string; width: number }[] = [];
    
    for (let i = 0; i < 5; i++) {
      const points: number[] = [];
      let y = canvas.height * (0.2 + i * 0.15);
      for (let x = 0; x < canvas.width + 100; x += 3) {
        y += (Math.random() - 0.5) * 4;
        y = Math.max(50, Math.min(canvas.height - 50, y));
        points.push(y);
      }
      lines.push({
        points,
        speed: 0.5 + Math.random() * 1.5,
        color: isDark 
          ? [`rgba(34,211,191,${0.2 + i * 0.1})`, `rgba(16,185,129,${0.2 + i * 0.1})`, `rgba(6,182,212,${0.15 + i * 0.08})`][i % 3]
          : [`rgba(20,184,166,${0.15 + i * 0.08})`, `rgba(16,185,129,${0.15 + i * 0.08})`, `rgba(6,182,212,${0.1 + i * 0.06})`][i % 3],
        width: 1 + Math.random(),
      });
    }
    
    let offset = 0;
    let animId: number;
    
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      lines.forEach((line) => {
        ctx.beginPath();
        ctx.strokeStyle = line.color;
        ctx.lineWidth = line.width;
        
        const startIdx = Math.floor(offset * line.speed) % line.points.length;
        for (let x = 0; x < canvas.width; x += 3) {
          const idx = (startIdx + Math.floor(x / 3)) % line.points.length;
          if (x === 0) ctx.moveTo(x, line.points[idx]);
          else ctx.lineTo(x, line.points[idx]);
        }
        ctx.stroke();
        
        // Area fill
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();
        ctx.fillStyle = line.color.replace(/[\d.]+\)$/, '0.05)');
        ctx.fill();
      });
      
      offset += 0.5;
      animId = requestAnimationFrame(draw);
    };
    
    draw();
    return () => cancelAnimationFrame(animId);
  }, [isDark]);
  
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
};

const CandlestickBg = ({ isDark }: { isDark: boolean }) => {
  const candles = useMemo(() => {
    const data: { x: number; high: number; low: number; open: number; close: number }[] = [];
    let lastClose = 300;
    for (let i = 0; i < 40; i++) {
      const volatility = 15 + Math.random() * 25;
      const trend = Math.random() > 0.5 ? 1 : -1;
      const open = lastClose;
      const close = open + trend * volatility * Math.random();
      const high = Math.max(open, close) + Math.random() * 10;
      const low = Math.min(open, close) - Math.random() * 10;
      data.push({ x: 30 + i * 22, high, low, open, close });
      lastClose = close;
    }
    return data;
  }, []);

  return (
    <svg className="absolute left-0 top-1/4 w-full h-96 opacity-30">
      {candles.map((c, i) => {
        const isGreen = c.close > c.open;
        const color = isGreen ? (isDark ? '#22c55e' : '#16a34a') : (isDark ? '#ef4444' : '#dc2626');
        const bodyTop = Math.min(c.open, c.close);
        const bodyH = Math.max(Math.abs(c.close - c.open), 2);
        return (
          <motion.g
            key={i}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: [0, 0.7, 0.7, 0], y: 0 }}
            transition={{ duration: 6, delay: i * 0.08, repeat: Infinity, repeatDelay: 3 }}
          >
            <line x1={c.x + 7} y1={c.high} x2={c.x + 7} y2={c.low} stroke={color} strokeWidth="1" />
            <rect x={c.x} y={bodyTop} width={14} height={bodyH} fill={isGreen ? color : 'transparent'} stroke={color} strokeWidth="1" />
          </motion.g>
        );
      })}
    </svg>
  );
};

const Ticker = ({ text, speed, top, isDark }: { text: string; speed: number; top: string; isDark: boolean }) => (
  <motion.div
    className="absolute whitespace-nowrap text-sm font-mono"
    style={{ top, color: isDark ? 'rgba(45,212,191,0.6)' : 'rgba(20,184,166,0.5)' }}
    initial={{ x: '100%' }}
    animate={{ x: '-100%' }}
    transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
  >
    {text}
  </motion.div>
);

const MarketIndicator = ({ label, value, change, position, isDark }: { 
  label: string; value: string; change: number; position: { x: string; y: string }; isDark: boolean;
}) => {
  const isPositive = change >= 0;
  return (
    <motion.div
      className="absolute glass rounded-lg p-3 border border-border/30"
      style={{ left: position.x, top: position.y }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: [0, 0.8, 0.8, 0], scale: [0.8, 1, 1, 0.8], y: [0, -10, 0] }}
      transition={{ duration: 8, repeat: Infinity, repeatDelay: 1 }}
    >
      <div className={`text-xs ${isDark ? 'text-teal-400/60' : 'text-teal-600/60'}`}>{label}</div>
      <div className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{value}</div>
      <div className={`text-xs ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {isPositive ? '▲' : '▼'} {Math.abs(change).toFixed(2)}%
      </div>
    </motion.div>
  );
};

const GridLines = ({ isDark }: { isDark: boolean }) => (
  <svg className="absolute inset-0 w-full h-full opacity-10">
    <defs>
      <pattern id="stock-grid-v2" width="50" height="50" patternUnits="userSpaceOnUse">
        <path d="M 50 0 L 0 0 0 50" fill="none" stroke={isDark ? '#2dd4bf' : '#14b8a6'} strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#stock-grid-v2)" />
  </svg>
);

export default function StockBackground({ isDark }: { isDark: boolean }) {
  const tickerText = "AAPL +2.34%  •  GOOGL -0.87%  •  MSFT +1.23%  •  AMZN +3.45%  •  TSLA -2.11%  •  META +0.99%  •  NVDA +4.56%  •  BTC +5.12%  •  ETH +3.21%  •  ";
  
  return (
    <div className={`absolute inset-0 overflow-hidden ${isDark 
      ? 'bg-gradient-to-br from-teal-950 via-slate-950 to-cyan-950' 
      : 'bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50'}`}>
      
      <GridLines isDark={isDark} />
      <LiveTickerCanvas isDark={isDark} />
      <CandlestickBg isDark={isDark} />
      
      {/* Tickers */}
      <Ticker text={tickerText} speed={25} top="3%" isDark={isDark} />
      <Ticker text={tickerText} speed={20} top="97%" isDark={isDark} />
      
      {/* Market indicators with animation */}
      <MarketIndicator label="S&P 500" value="5,234.67" change={1.45} position={{ x: '8%', y: '18%' }} isDark={isDark} />
      <MarketIndicator label="NASDAQ" value="16,892.45" change={-0.32} position={{ x: '78%', y: '28%' }} isDark={isDark} />
      <MarketIndicator label="BTC/USD" value="72,345.89" change={3.21} position={{ x: '62%', y: '68%' }} isDark={isDark} />
      <MarketIndicator label="DOW" value="39,876.12" change={0.87} position={{ x: '15%', y: '72%' }} isDark={isDark} />

      {/* Glowing orbs */}
      <motion.div
        className={`absolute w-[600px] h-[600px] rounded-full blur-3xl ${isDark ? 'bg-teal-500/20' : 'bg-teal-400/30'}`}
        animate={{ x: [0, 80, 0], y: [0, -50, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        style={{ left: '5%', top: '25%' }}
      />
      <motion.div
        className={`absolute w-[500px] h-[500px] rounded-full blur-3xl ${isDark ? 'bg-emerald-500/15' : 'bg-emerald-400/20'}`}
        animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        style={{ right: '10%', bottom: '15%' }}
      />

      {/* Floating price particles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 2 + Math.random() * 5,
              height: 2 + Math.random() * 5,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              backgroundColor: isDark 
                ? [i % 2 === 0 ? 'rgba(34,211,191,0.6)' : 'rgba(34,197,94,0.5)'][0]
                : [i % 2 === 0 ? 'rgba(20,184,166,0.5)' : 'rgba(22,163,74,0.4)'][0],
              boxShadow: `0 0 8px ${isDark ? 'rgba(34,211,191,0.3)' : 'rgba(20,184,166,0.2)'}`,
            }}
            animate={{
              y: [0, -(80 + Math.random() * 60), 0],
              opacity: [0.2, 0.9, 0.2],
            }}
            transition={{
              duration: 12 + Math.random() * 15,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>
    </div>
  );
}
