import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { TrendingUp, TrendingDown, DollarSign, BarChart3, PieChart, Shuffle, ShoppingCart, ArrowUpDown, Wallet } from 'lucide-react';

interface Stock {
  symbol: string;
  name: string;
  price: number;
  prevClose: number;
  change: number;
  changePercent: number;
  history: number[];
  color: string;
  sector: string;
}

const STOCK_DEFS = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 195.50, color: '#a3a3a3', sector: 'Tech' },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 178.30, color: '#34d399', sector: 'Tech' },
  { symbol: 'MSFT', name: 'Microsoft', price: 415.20, color: '#60a5fa', sector: 'Tech' },
  { symbol: 'AMZN', name: 'Amazon', price: 185.60, color: '#f59e0b', sector: 'Consumer' },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 248.90, color: '#ef4444', sector: 'Auto' },
  { symbol: 'NVDA', name: 'NVIDIA', price: 875.30, color: '#8b5cf6', sector: 'Tech' },
  { symbol: 'META', name: 'Meta Platforms', price: 505.75, color: '#3b82f6', sector: 'Tech' },
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 198.40, color: '#14b8a6', sector: 'Finance' },
  { symbol: 'V', name: 'Visa Inc.', price: 278.90, color: '#f97316', sector: 'Finance' },
  { symbol: 'BRK.B', name: 'Berkshire Hathaway', price: 412.50, color: '#ec4899', sector: 'Finance' },
  { symbol: 'JNJ', name: 'Johnson & Johnson', price: 157.30, color: '#06b6d4', sector: 'Healthcare' },
  { symbol: 'WMT', name: 'Walmart', price: 165.80, color: '#0ea5e9', sector: 'Consumer' },
  { symbol: 'XOM', name: 'Exxon Mobil', price: 108.50, color: '#84cc16', sector: 'Energy' },
  { symbol: 'KO', name: 'Coca-Cola', price: 62.40, color: '#dc2626', sector: 'Consumer' },
  { symbol: 'DIS', name: 'Walt Disney', price: 112.90, color: '#6366f1', sector: 'Media' },
];

type FeedStatus = 'loading' | 'live' | 'closed' | 'offline';
const POLL_MS = 20000; // 15 symbols every 20s stays inside the free 60 requests/minute limit

function useLiveStocks() {
  const [stocks, setStocks] = useState<Stock[]>(() =>
    STOCK_DEFS.map(s => ({ ...s, prevClose: s.price, change: 0, changePercent: 0, history: [s.price] }))
  );
  const [status, setStatus] = useState<FeedStatus>('loading');
  const [updatedAt, setUpdatedAt] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const { data, error } = await supabase.functions.invoke('stock-quotes', { body: { symbols: STOCK_DEFS.map(s => s.symbol) } });
        if (error || !data?.quotes) throw error ?? new Error('no data');
        if (cancelled) return;
        const bySym: Record<string, { price?: number; change?: number; changePercent?: number; prevClose?: number; time?: number }> = {};
        data.quotes.forEach((q: { symbol: string; price?: number }) => (bySym[q.symbol] = q));
        let newest = 0;
        setStocks(prev => prev.map(st => {
          const q = bySym[st.symbol];
          if (!q?.price) return st;
          newest = Math.max(newest, q.time ?? 0);
          const history = st.history.length === 1 && st.history[0] === st.price && st.prevClose === st.price ? [q.prevClose ?? q.price, q.price] : [...st.history, q.price].slice(-80);
          return { ...st, price: q.price, prevClose: q.prevClose ?? st.prevClose, change: q.change ?? 0, changePercent: q.changePercent ?? 0, history };
        }));
        setUpdatedAt(Date.now());
        // Quotes older than 20 minutes mean the US market is closed
        setStatus(newest && Date.now() / 1000 - newest > 1200 ? 'closed' : 'live');
      } catch (e) {
        console.error('stock-quotes failed', e);
        if (!cancelled) setStatus('offline');
      }
    };
    load();
    const id = setInterval(load, POLL_MS);
    return () => { cancelled = true; clearInterval(id); };
  }, []);

  return { stocks, status, updatedAt };
}

// ─── Mini Trading App ───
function TradingApp({ stocks }: { stocks: Stock[] }) {
  const [cash, setCash] = useState(100000);
  const [holdings, setHoldings] = useState<Record<string, number>>({});
  const [selectedStock, setSelectedStock] = useState<string>('AAPL');
  const [qty, setQty] = useState(1);
  const [orderHistory, setOrderHistory] = useState<{ sym: string; action: string; qty: number; price: number; time: string }[]>([]);
  const [filter, setFilter] = useState<'all' | 'Tech' | 'Finance' | 'Consumer' | 'Healthcare' | 'Energy' | 'Auto' | 'Media'>('all');

  const selected = stocks.find(s => s.symbol === selectedStock) || stocks[0];
  const filtered = filter === 'all' ? stocks : stocks.filter(s => s.sector === filter);

  const totalHoldingsValue = Object.entries(holdings).reduce((sum, [sym, q]) => {
    const s = stocks.find(st => st.symbol === sym);
    return sum + (s ? s.price * q : 0);
  }, 0);
  const totalValue = cash + totalHoldingsValue;

  const buy = () => {
    const cost = selected.price * qty;
    if (cost > cash) return;
    setCash(c => c - cost);
    setHoldings(h => ({ ...h, [selected.symbol]: (h[selected.symbol] || 0) + qty }));
    setOrderHistory(prev => [{ sym: selected.symbol, action: 'BUY', qty, price: selected.price, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 20));
  };

  const sell = () => {
    if ((holdings[selected.symbol] || 0) < qty) return;
    setCash(c => c + selected.price * qty);
    setHoldings(h => {
      const newH = { ...h, [selected.symbol]: h[selected.symbol] - qty };
      if (newH[selected.symbol] <= 0) delete newH[selected.symbol];
      return newH;
    });
    setOrderHistory(prev => [{ sym: selected.symbol, action: 'SELL', qty, price: selected.price, time: new Date().toLocaleTimeString() }, ...prev].slice(0, 20));
  };

  const sparkline = selected.history;
  const min = Math.min(...sparkline);
  const max = Math.max(...sparkline);
  const range = max - min || 1;
  const isUp = selected.change >= 0;

  return (
    <div className="space-y-4">
      {/* Portfolio Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <p className="text-[10px] text-white/40 uppercase">Portfolio</p>
          <p className="text-lg font-mono font-bold text-white">${totalValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <p className="text-[10px] text-white/40 uppercase">Cash</p>
          <p className="text-lg font-mono font-bold text-emerald-400">${cash.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
          <p className="text-[10px] text-white/40 uppercase">Holdings</p>
          <p className="text-lg font-mono font-bold text-cyan-400">${totalHoldingsValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
      </div>

      {/* Sector Filters */}
      <div className="flex gap-1.5 overflow-x-auto pb-1">
        {['all', 'Tech', 'Finance', 'Consumer', 'Healthcare', 'Energy', 'Auto', 'Media'].map(f => (
          <button key={f} onClick={() => setFilter(f as any)}
            className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition-all ${filter === f ? 'bg-cyan-500/30 text-cyan-300 border border-cyan-500/40' : 'bg-white/5 text-white/40 hover:bg-white/10'}`}>
            {f === 'all' ? 'All' : f}
          </button>
        ))}
      </div>

      {/* Stock List */}
      <div className="grid grid-cols-1 gap-1.5 max-h-48 overflow-y-auto pr-1">
        {filtered.map(stock => {
          const up = stock.change >= 0;
          const held = holdings[stock.symbol] || 0;
          return (
            <div key={stock.symbol}
              onClick={() => setSelectedStock(stock.symbol)}
              className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-all ${selectedStock === stock.symbol ? 'bg-white/10 border border-cyan-500/30' : 'bg-white/[0.03] hover:bg-white/[0.06] border border-transparent'}`}>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs" style={{ color: stock.color }}>{stock.symbol}</span>
                  <span className="text-[10px] text-white/30 truncate">{stock.name}</span>
                  {held > 0 && <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300">{held} shares</span>}
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-xs font-bold">${stock.price.toFixed(2)}</p>
                <p className={`text-[10px] font-mono ${up ? 'text-emerald-400' : 'text-red-400'}`}>
                  {up ? '+' : ''}{stock.changePercent.toFixed(2)}%
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Stock Chart */}
      <div className="p-4 rounded-xl bg-white/5 border border-white/10">
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="text-lg font-bold" style={{ color: selected.color }}>{selected.symbol}</p>
            <p className="text-xs text-white/40">{selected.name}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-mono font-bold">${selected.price.toFixed(2)}</p>
            <p className={`text-sm font-mono flex items-center gap-1 justify-end ${isUp ? 'text-emerald-400' : 'text-red-400'}`}>
              {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {isUp ? '+' : ''}{selected.change.toFixed(2)} ({isUp ? '+' : ''}{selected.changePercent.toFixed(2)}%)
            </p>
          </div>
        </div>
        <svg viewBox="0 0 300 80" className="w-full h-20">
          <defs>
            <linearGradient id={`grad-${selected.symbol}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isUp ? '#22c55e' : '#ef4444'} stopOpacity="0.3" />
              <stop offset="100%" stopColor={isUp ? '#22c55e' : '#ef4444'} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`M0,${80 - ((sparkline[0] - min) / range) * 75} ${sparkline.map((p, i) => `L${(i / (sparkline.length - 1)) * 300},${80 - ((p - min) / range) * 75}`).join(' ')} L300,80 L0,80 Z`}
            fill={`url(#grad-${selected.symbol})`} />
          <polyline fill="none" stroke={isUp ? '#22c55e' : '#ef4444'} strokeWidth="1.5"
            points={sparkline.map((p, i) => `${(i / (sparkline.length - 1)) * 300},${80 - ((p - min) / range) * 75}`).join(' ')} />
        </svg>
      </div>

      {/* Trade Controls */}
      <div className="flex items-center gap-2">
        <input type="number" min={1} max={1000} value={qty} onChange={e => setQty(Math.max(1, Number(e.target.value)))}
          className="w-20 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white text-sm font-mono focus:outline-none focus:border-cyan-500/50" />
        <button onClick={buy}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-sm hover:bg-emerald-500/30 transition-colors border border-emerald-500/30">
          <ShoppingCart className="w-4 h-4" /> Buy ${(selected.price * qty).toFixed(0)}
        </button>
        <button onClick={sell}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 font-bold text-sm hover:bg-red-500/30 transition-colors border border-red-500/30">
          <ArrowUpDown className="w-4 h-4" /> Sell
        </button>
      </div>

      {/* Order History */}
      {orderHistory.length > 0 && (
        <div className="space-y-1 max-h-24 overflow-y-auto">
          <p className="text-[10px] text-white/30 uppercase tracking-wider">Recent Orders</p>
          {orderHistory.map((o, i) => (
            <div key={i} className="flex justify-between text-[11px] py-1 border-b border-white/5">
              <span className={o.action === 'BUY' ? 'text-emerald-400' : 'text-red-400'}>{o.action} {o.qty}x {o.sym}</span>
              <span className="text-white/40">${o.price.toFixed(2)} • {o.time}</span>
            </div>
          ))}
        </div>
      )}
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
              onChange={e => setAllocations(prev => ({ ...prev, [sym]: Number(e.target.value) }))}
              className="w-full accent-cyan-500 h-1" />
          </div>
        );
      })}
      <div className={`text-center text-sm font-mono ${total === 100 ? 'text-emerald-400' : 'text-red-400'}`}>
        Total: {total}% {total !== 100 && `(${total > 100 ? 'over' : 'under'} by ${Math.abs(100 - total)}%)`}
      </div>
      <div className="flex justify-center">
        <svg width="140" height="140" viewBox="0 0 140 140">
          {(() => {
            let cumAngle = 0;
            return Object.entries(allocations).map(([sym, pct]) => {
              const stock = stocks.find(s => s.symbol === sym);
              const angle = (pct / (total || 1)) * 360;
              const startAngle = cumAngle;
              cumAngle += angle;
              if (pct === 0) return null;
              const startRad = (startAngle - 90) * Math.PI / 180;
              const endRad = (startAngle + angle - 90) * Math.PI / 180;
              const large = angle > 180 ? 1 : 0;
              const x1 = 70 + 60 * Math.cos(startRad);
              const y1 = 70 + 60 * Math.sin(startRad);
              const x2 = 70 + 60 * Math.cos(endRad);
              const y2 = 70 + 60 * Math.sin(endRad);
              return (
                <path key={sym}
                  d={`M 70 70 L ${x1} ${y1} A 60 60 0 ${large} 1 ${x2} ${y2} Z`}
                  fill={stock?.color || '#666'} opacity={0.7} />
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
  const [targetIdx, setTargetIdx] = useState(0);
  const [prediction, setPrediction] = useState<'up' | 'down' | null>(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
  const priceAtPrediction = useRef(0);
  const target = stocks[targetIdx];

  const makePrediction = (dir: 'up' | 'down') => {
    setPrediction(dir);
    priceAtPrediction.current = target.price;
    setResult(null);
  };

  useEffect(() => {
    if (prediction === null) return;
    const timer = setTimeout(() => {
      const currentStock = stocks[targetIdx];
      if (!currentStock) return;
      const actualDir = currentStock.price > priceAtPrediction.current ? 'up' : 'down';
      const isCorrect = actualDir === prediction;
      setResult(isCorrect ? 'correct' : 'wrong');
      setScore(prev => ({ correct: prev.correct + (isCorrect ? 1 : 0), total: prev.total + 1 }));
      setPrediction(null);
    }, 5000);
    return () => clearTimeout(timer);
  }, [prediction, targetIdx, stocks]);

  const nextStock = () => {
    setTargetIdx(i => (i + 1) % stocks.length);
    setResult(null);
    setPrediction(null);
  };

  return (
    <div className="space-y-4">
      <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
        <p className="text-xs text-white/40 mb-1">Will this stock go UP or DOWN in 5 seconds?</p>
        <p className="text-2xl font-bold" style={{ color: target.color }}>{target.symbol}</p>
        <p className="text-xs text-white/30">{target.name}</p>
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
  const { stocks, status, updatedAt } = useLiveStocks();
  const [tab, setTab] = useState<'trade' | 'predict' | 'rebalance'>('trade');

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
            Mini Trading Platform
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Trade 15 real US stocks at live market prices with $100K of virtual cash, predict price movements, and practice portfolio allocation.
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            {status === 'loading' && 'Loading market prices…'}
            {status === 'live' && `Live prices from Finnhub · updated ${updatedAt ? new Date(updatedAt).toLocaleTimeString() : ''} · refreshes every 20s`}
            {status === 'closed' && 'Market closed · showing last traded prices from Finnhub'}
            {status === 'offline' && 'Live prices unavailable right now · showing reference prices'}
          </p>
        </div>

        {/* Live scrolling marquee */}
        <div className="overflow-hidden mb-6 rounded-lg bg-white/5 border border-white/10 py-2">
          <motion.div className="flex gap-6 whitespace-nowrap"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}>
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
            { id: 'trade' as const, label: 'Trade Stocks', icon: Wallet },
            { id: 'predict' as const, label: 'Predict Market', icon: BarChart3 },
            { id: 'rebalance' as const, label: 'Rebalance', icon: PieChart },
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
          {tab === 'trade' && <TradingApp stocks={stocks} />}
          {tab === 'predict' && <PredictionChallenge stocks={stocks} />}
          {tab === 'rebalance' && <PortfolioRebalancer stocks={stocks} />}
        </div>
      </motion.div>
    </section>
  );
}
