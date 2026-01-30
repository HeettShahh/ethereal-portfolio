import { motion } from 'framer-motion';
import { useState } from 'react';
import { useFinance } from '@/contexts/FinanceContext';
import { Play, Pause, RotateCcw, TrendingUp, TrendingDown, Zap } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function TradingControls() {
  const { 
    isPlaying, 
    togglePlay, 
    resetSimulation,
    volatility,
    setVolatility,
    buyStock,
    sellStock,
    currentPrice,
    cash,
    portfolio,
  } = useFinance();

  const [tradeAmount, setTradeAmount] = useState(10);
  const position = portfolio.find(p => p.symbol === 'TECH');
  const maxBuyShares = Math.floor(cash / currentPrice);
  const maxSellShares = position?.shares || 0;

  return (
    <div className="space-y-4">
      {/* Playback Controls */}
      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={togglePlay}
          className={cn(
            'w-12 h-12 rounded-full flex items-center justify-center',
            'glass border border-white/20',
            isPlaying ? 'bg-accent/20' : 'bg-emerald-500/20'
          )}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5" />
          ) : (
            <Play className="w-5 h-5 ml-0.5" />
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={resetSimulation}
          className="w-12 h-12 rounded-full glass border border-white/20 flex items-center justify-center"
        >
          <RotateCcw className="w-5 h-5" />
        </motion.button>

        <div className="flex-1 text-sm text-muted-foreground text-center">
          {isPlaying ? 'Market Active' : 'Market Paused'}
        </div>
      </div>

      {/* Volatility Slider */}
      <div className="p-4 rounded-xl glass border border-white/10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-medium">Volatility</span>
          </div>
          <span className="text-sm text-accent">{(volatility * 100).toFixed(1)}%</span>
        </div>
        <Slider
          value={[volatility * 100]}
          onValueChange={([v]) => setVolatility(v / 100)}
          min={0.5}
          max={10}
          step={0.5}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>Calm</span>
          <span>Wild</span>
        </div>
      </div>

      {/* Trade Amount */}
      <div className="p-4 rounded-xl glass border border-white/10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium">Trade Shares</span>
          <span className="text-lg font-bold">{tradeAmount}</span>
        </div>
        <Slider
          value={[tradeAmount]}
          onValueChange={([v]) => setTradeAmount(v)}
          min={1}
          max={100}
          step={1}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>1 share</span>
          <span>100 shares</span>
        </div>
      </div>

      {/* Buy/Sell Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => buyStock(tradeAmount)}
          disabled={tradeAmount > maxBuyShares}
          className={cn(
            'p-4 rounded-xl flex flex-col items-center gap-2',
            'bg-emerald-500/20 border border-emerald-500/30',
            'hover:bg-emerald-500/30 transition-colors',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
        >
          <TrendingUp className="w-6 h-6 text-emerald-500" />
          <span className="font-medium">BUY</span>
          <span className="text-xs text-muted-foreground">
            ${(tradeAmount * currentPrice).toFixed(2)}
          </span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => sellStock(tradeAmount)}
          disabled={tradeAmount > maxSellShares}
          className={cn(
            'p-4 rounded-xl flex flex-col items-center gap-2',
            'bg-red-500/20 border border-red-500/30',
            'hover:bg-red-500/30 transition-colors',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
        >
          <TrendingDown className="w-6 h-6 text-red-500" />
          <span className="font-medium">SELL</span>
          <span className="text-xs text-muted-foreground">
            +${(tradeAmount * currentPrice).toFixed(2)}
          </span>
        </motion.button>
      </div>

      {/* Quick trade buttons */}
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => buyStock(maxBuyShares)}
          disabled={maxBuyShares === 0}
          className="flex-1 text-emerald-500 border-emerald-500/30"
        >
          Buy Max ({maxBuyShares})
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => sellStock(maxSellShares)}
          disabled={maxSellShares === 0}
          className="flex-1 text-red-500 border-red-500/30"
        >
          Sell All ({maxSellShares})
        </Button>
      </div>
    </div>
  );
}
