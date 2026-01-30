import { motion } from 'framer-motion';
import { useFinance } from '@/contexts/FinanceContext';
import { TrendingUp, TrendingDown, Wallet, PiggyBank, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PortfolioTracker() {
  const { 
    currentPrice, 
    priceChange, 
    priceChangePercent, 
    portfolio, 
    cash, 
    totalValue,
    marketPhase,
  } = useFinance();

  const position = portfolio.find(p => p.symbol === 'TECH');
  const positionValue = position ? position.shares * currentPrice : 0;
  const positionPnL = position ? (currentPrice - position.avgPrice) * position.shares : 0;
  const positionPnLPercent = position ? ((currentPrice - position.avgPrice) / position.avgPrice) * 100 : 0;

  const isPositive = priceChange >= 0;
  const isPnLPositive = positionPnL >= 0;

  const phaseEmoji = {
    boom: '🚀',
    stable: '📊',
    bust: '📉',
    recovery: '🌱',
  };

  return (
    <div className="space-y-4">
      {/* Current Price Display */}
      <motion.div
        className="p-4 rounded-xl glass border border-white/10"
        animate={{ 
          borderColor: isPositive 
            ? 'rgba(34, 197, 94, 0.3)' 
            : 'rgba(239, 68, 68, 0.3)' 
        }}
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-accent" />
            <span className="text-sm text-muted-foreground">TECH Stock</span>
          </div>
          <span className="text-sm px-2 py-0.5 rounded-full bg-accent/20 text-accent">
            {phaseEmoji[marketPhase]} {marketPhase.toUpperCase()}
          </span>
        </div>
        
        <div className="flex items-end gap-3">
          <motion.span
            className="text-3xl font-bold"
            key={Math.floor(currentPrice)}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
          >
            ${currentPrice.toFixed(2)}
          </motion.span>
          
          <div className={cn(
            'flex items-center gap-1 text-sm font-medium',
            isPositive ? 'text-emerald-500' : 'text-red-500'
          )}>
            {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
            <span>{isPositive ? '+' : ''}{priceChange.toFixed(2)}</span>
            <span>({isPositive ? '+' : ''}{priceChangePercent.toFixed(2)}%)</span>
          </div>
        </div>
      </motion.div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-2 gap-3">
        {/* Cash */}
        <motion.div
          className="p-3 rounded-lg glass border border-white/10"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <Wallet className="w-4 h-4" />
            <span className="text-xs">Cash</span>
          </div>
          <span className="text-lg font-semibold">${cash.toFixed(2)}</span>
        </motion.div>

        {/* Total Value */}
        <motion.div
          className="p-3 rounded-lg glass border border-white/10"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center gap-2 text-muted-foreground mb-1">
            <PiggyBank className="w-4 h-4" />
            <span className="text-xs">Total Value</span>
          </div>
          <motion.span
            className="text-lg font-semibold"
            animate={{ color: totalValue >= 10000 ? '#22c55e' : '#ef4444' }}
          >
            ${totalValue.toFixed(2)}
          </motion.span>
        </motion.div>
      </div>

      {/* Position Details */}
      {position && (
        <motion.div
          className="p-4 rounded-xl glass border border-white/10"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-medium">Your Position</span>
            <span className={cn(
              'text-sm font-medium',
              isPnLPositive ? 'text-emerald-500' : 'text-red-500'
            )}>
              {isPnLPositive ? '+' : ''}{positionPnLPercent.toFixed(2)}%
            </span>
          </div>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Shares</span>
              <span>{position.shares}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Price</span>
              <span>${position.avgPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Value</span>
              <span>${positionValue.toFixed(2)}</span>
            </div>
            <div className="flex justify-between border-t border-white/10 pt-2">
              <span className="text-muted-foreground">P&L</span>
              <span className={isPnLPositive ? 'text-emerald-500' : 'text-red-500'}>
                {isPnLPositive ? '+' : ''}${positionPnL.toFixed(2)}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
