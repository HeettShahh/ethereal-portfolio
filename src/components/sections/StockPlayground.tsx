import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { TrendingUp, TrendingDown, DollarSign, BarChart3, PieChart, Shuffle } from 'lucide-react';

interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  history: number[];
  color: string;
}

const INITIAL_STOCKS: Omit<Stock, 'history' | 'change' | 'changePercent'>[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 195.50, color: '#a3a3a3' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 141.80, color: '#34d399' },
  { symbol: 'MSFT', name: 'Microsoft', price: 415.20, color: '#60a5fa' },
  { symbol: 'AMZN', name: 'Amazon', price: 185.60, color: '#f59e0b' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.90, color: '#ef4444' },
  { symbol: 'NVDA', name: 'NVIDIA', price: 875.30, color: '#8b5cf6' },
  { symbol: 'META', name: 'Meta Platforms', price: 505.75, color: '#3b82f6' },
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 198.40, color: '#14b8a6' },
  { symbol: 'V', name: 'Visa Inc.', price: 278.90, color: '#f97316' },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway', price: 412.50, color: '#ec4899' },
];

function useSimulatedStocks() {
  const [stocks, setStocks] = useState<Stock[]>(() =>
    INITIAL_STOCKS.map(s => ({ ...s, change: 0, changePercent: 0, history: [s.price] }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev => prev.map(stock => {
        const volatility = 0.003 + Math.random() * 0.007;
        const drift = (Math.random() - 0.48) * volatility;
        const newPrice = Math.max(1, stock.price * (1 + drift));
        const change = newPrice - stock.history[0];
        const history = [...stock.history, newPrice].slice(-60);
        return { ...stock, price: newPrice, change, changePercent: (change / stock.history[0]) * 100, history };
      }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return stocks;
}

// ─── Live Ticker ───
function LiveTicker({ stocks }: { stocks: Stock[] }) {
  return (
    <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
      {stocks.map(stock => {
        const isUp = stock.change >= 0;
        const sparkline = stock.history;
        const min = Math.min(...sparkline);
        const max = Math.max(...sparkline);
        const range = max - min || 1;

        return (
          <motion.div key={stock.symbol}
            className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            layout>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm" style={{ color: stock.color }}>{stock.symbol}</span>
                <span className="text-xs text-white/40 truncate">{stock.name}</span>
              </div>
            </div>
            {/* Mini sparkline */}
            <svg width="60" height="24" className="flex-shrink-0">
              <polyline
                fill="none"
                stroke={isUp ? '#22c55e' : '#ef4444'}
                strokeWidth="1.5"
                points={sparkline.map((p, i) =>
                  `${(i / (sparkline.length - 1)) * 60},${24 - ((p - min) / range) * 22}`
                ).join(' ')}
              />
            </svg>
            <div className="text-right flex-shrink-0 w-20">
              <p className="font-mono text-sm font-bold">${stock.price.toFixed(2)}</p>
              <p className={`text-xs font-mono flex items-center justify-end gap-0.5 ${isUp ? 'text-emerald-400' : 'text-red-400'}`}>
                {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {isUp ? '+' : ''}{stock.changePercent.toFixed(2)}%
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// ─── Portfolio Rebalancer ───
function PortfolioRebalancer({ stocks }: { stocks: Stock[] }) {
  const [allocations, setAllocations] = useState<Record<string, number>>(() => {
    const top5 = stocks.slice(0, 5);
    const alloc: Record<string, number> = {};
    top5.forEach(s => alloc[s.symbol] = 20);
    return alloc;
  });

  const total = Object.values(allocations).reduce((a, b) => a + b, 0);
  const portfolioValue = 100000;

  const updateAlloc = (sym: string, val: number) => {
    setAllocations(prev => ({ ...prev, [sym]: val }));
  };

  const rebalanceEqual = () => {
    const keys = Object.keys(allocations);
    const each = Math.floor(100 / keys.length);
    const updated: Record<string, number> = {};
    keys.forEach((k, i) => updated[k] = i === 0 ? 100 - each * (keys.length - 1) : each);
    setAllocations(updated);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h4 className="text-sm font-semibold text-white/70">Portfolio: ${portfolioValue.toLocaleString()}</h4>
        <button onClick={rebalanceEqual}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 text-xs hover:bg-cyan-500/30 transition-colors">
          <Shuffle className="w-3 h-3" /> Equal Weight
        </button>
      </div>
      {Object.entries(allocations).map(([sym, pct]) => {
        const stock = stocks.find(s => s.symbol === sym);
        if (!stock) return null;
        const value = (pct / 100) * portfolioValue;
        return (
          <div key={sym} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span style={{ color: stock.color }} className="font-bold">{sym}</span>
              <span className="text-white/40">{pct}% · ${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
            <input type="range" min={0} max={100} value={pct}
              onChange={e => updateAlloc(sym, Number(e.target.value))}
              className="w-full accent-cyan-500 h-1" />
          </div>
        );
      })}
      <div className={`text-center text-sm font-mono ${total === 100 ? 'text-emerald-400' : 'text-red-400'}`}>
        Total: {total}% {total !== 100 && `(${total > 100 ? 'over' : 'under'} by ${Math.abs(100 - total)}%)`}
      </div>
      {/* Pie chart visual */}
      <div className="flex justify-center">
        <svg width="120" height="120" viewBox="0 0 120 120">
          {(() => {
            let cumAngle = 0;
            return Object.entries(allocations).map(([sym, pct]) => {
              const stock = stocks.find(s => s.symbol === sym);
              const angle = (pct / (total || 1)) * 360;
              const startAngle = cumAngle;
              cumAngle += angle;
              const startRad = (startAngle - 90) * Math.PI / 180;
              const endRad = (startAngle + angle - 90) * Math.PI / 180;
              const large = angle > 180 ? 1 : 0;
              const x1 = 60 + 50 * Math.cos(startRad);
              const y1 = 60 + 50 * Math.sin(startRad);
              const x2 = 60 + 50 * Math.cos(endRad);
              const y2 = 60 + 50 * Math.sin(endRad);
              return (
                <motion.path key={sym}
                  d={`M 60 60 L ${x1} ${y1} A 50 50 0 ${large} 1 ${x2} ${y2} Z`}
                  fill={stock?.color || '#666'}
                  opacity={0.7}
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  whileHover={{ scale: 1.05, opacity: 1 }}
                  style={{ transformOrigin: '60px 60px' }}
                />
              );
            });
          })()}
        </svg>
      </div>
    </div>
  );
}

// ─── Market Prediction Challenge ───
function PredictionChallenge({ stocks }: { stocks: Stock[] }) {
  const [target, setTarget] = useState(stocks[0]);
  const [prediction, setPrediction] = useState<'up' | 'down' | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
  const priceAtPrediction = useRef(0);

  const makePrediction = (dir: 'up' | 'down') => {
    setPrediction(dir);
    priceAtPrediction.current = target.price;
    setResult(null);
  };

  useEffect(() => {
    if (prediction === null) return;
    const timer = setTimeout(() => {
      const currentStock = stocks.find(s => s.symbol === target.symbol);
      if (!currentStock) return;
      const actualDir = currentStock.price > priceAtPrediction.current ? 'up' : 'down';
      const isCorrect = actualDir === prediction;
      setResult(isCorrect ? 'correct' : 'wrong');
      setScore(prev => ({ correct: prev.correct + (isCorrect ? 1 : 0), total: prev.total + 1 }));
      setPrediction(null);
    }, 5000);
    return () => clearTimeout(timer);
  }, [prediction, stocks, target.symbol]);

  const nextStock = () => {
    const idx = stocks.findIndex(s => s.symbol === target.symbol);
    setTarget(stocks[(idx + 1) % stocks.length]);
    setResult(null);
    setPrediction(null);
  };

  return (
    <div className="space-y-4">
      <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
        <p className="text-xs text-white/40 mb-1">Will this stock go UP or DOWN in 5 seconds?</p>
        <p className="text-2xl font-bold" style={{ color: target.color }}>{target.symbol}</p>
        <p className="text-3xl font-mono font-bold mt-2">${target.price.toFixed(2)}</p>
      </div>

      {prediction === null && result === null && (
        <div className="grid grid-cols-2 gap-3">
          <motion.button onClick={() => makePrediction('up')}
            className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 font-bold flex flex-col items-center gap-1 hover:bg-emerald-500/30 transition-colors"
            whileTap={{ scale: 0.95 }}>
            <TrendingUp className="w-6 h-6" /> UP 📈
          </motion.button>
          <motion.button onClick={() => makePrediction('down')}
            className="p-4 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 font-bold flex flex-col items-center gap-1 hover:bg-red-500/30 transition-colors"
            whileTap={{ scale: 0.95 }}>
            <TrendingDown className="w-6 h-6" /> DOWN 📉
          </motion.button>
        </div>
      )}

      {prediction !== null && (
        <motion.div className="text-center p-4 rounded-xl bg-white/5 border border-white/10"
          animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1, repeat: Infinity }}>
          <p className="text-white/60">Waiting 5 seconds...</p>
          <p className="text-lg mt-1">You predicted: <strong className={prediction === 'up' ? 'text-emerald-400' : 'text-red-400'}>{prediction.toUpperCase()}</strong></p>
        </motion.div>
      )}

      {result && (
        <motion.div className={`text-center p-4 rounded-xl border ${result === 'correct' ? 'bg-emerald-500/20 border-emerald-500/30' : 'bg-red-500/20 border-red-500/30'}`}
          initial={{ scale: 0.8 }} animate={{ scale: 1 }}>
          <p className="text-2xl">{result === 'correct' ? '✅ Correct!' : '❌ Wrong!'}</p>
        </motion.div>
      )}

      <div className="flex justify-between items-center text-sm">
        <span className="text-white/40">Score: {score.correct}/{score.total} ({score.total > 0 ? Math.round(score.correct / score.total * 100) : 0}%)</span>
        <button onClick={nextStock} className="px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30 transition-colors text-sm">Next Stock →</button>
      </div>
    </div>
  );
}

export default function StockPlayground() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });
  const stocks = useSimulatedStocks();
  const [tab, setTab] = useState<'ticker' | 'predict' | 'rebalance'>('ticker');

  return (
    <section ref={ref} id="stock-playground" className="relative py-20">
      <motion.div className="container mx-auto px-4"
        initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}>
        <div className="text-center mb-8">
          <motion.div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-teal-500/20 border border-cyan-500/30 mb-4"
            initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.2, type: 'spring' }}>
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-300">Trading Floor</span>
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 bg-clip-text text-transparent">
            Stock Market Simulator
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Track 10 simulated stocks in real-time, predict price movements, and practice portfolio allocation.
          </p>
        </div>

        {/* Live scrolling marquee */}
        <div className="overflow-hidden mb-6 rounded-lg bg-white/5 border border-white/10 py-2">
          <motion.div className="flex gap-6 whitespace-nowrap"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
            {[...stocks, ...stocks].map((s, i) => (
              <span key={i} className="flex items-center gap-2 text-sm font-mono">
                <span style={{ color: s.color }} className="font-bold">{s.symbol}</span>
                <span className="text-white/60">${s.price.toFixed(2)}</span>
                <span className={s.change >= 0 ? 'text-emerald-400' : 'text-red-400'}>
                  {s.change >= 0 ? '+' : ''}{s.changePercent.toFixed(2)}%
                </span>
              </span>
            ))}
          </motion.div>
        </div>

        <div className="flex justify-center gap-2 mb-6 flex-wrap">
          {([
            { id: 'ticker' as const, label: 'Live Stocks', icon: TrendingUp },
            { id: 'predict' as const, label: 'Predict Market', icon: BarChart3 },
            { id: 'rebalance' as const, label: 'Rebalance Portfolio', icon: PieChart },
          ]).map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                tab === t.id ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-black font-medium scale-105' : 'bg-white/5 text-white/70 hover:bg-white/10'
              }`}>
              <t.icon className="w-4 h-4" /><span className="hidden md:inline">{t.label}</span>
            </button>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-950/80 backdrop-blur-xl p-6 max-w-2xl mx-auto">
          {tab === 'ticker' && <LiveTicker stocks={stocks} />}
          {tab === 'predict' && <PredictionChallenge stocks={stocks} />}
          {tab === 'rebalance' && <PortfolioRebalancer stocks={stocks} />}
        </div>
      </motion.div>
    </section>
  );
}
