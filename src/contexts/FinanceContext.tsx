import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';

export interface MarketData {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface PortfolioPosition {
  symbol: string;
  shares: number;
  avgPrice: number;
  currentPrice: number;
}

interface FinanceContextType {
  marketData: MarketData[];
  currentPrice: number;
  priceChange: number;
  priceChangePercent: number;
  marketPhase: 'boom' | 'stable' | 'bust' | 'recovery';
  volatility: number;
  portfolio: PortfolioPosition[];
  cash: number;
  totalValue: number;
  isPlaying: boolean;
  setVolatility: (v: number) => void;
  togglePlay: () => void;
  buyStock: (shares: number) => void;
  sellStock: (shares: number) => void;
  resetSimulation: () => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

const INITIAL_PRICE = 100;
const INITIAL_CASH = 10000;
const TICK_INTERVAL = 100;

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [currentPrice, setCurrentPrice] = useState(INITIAL_PRICE);
  const [volatility, setVolatility] = useState(0.02);
  const [marketPhase, setMarketPhase] = useState<'boom' | 'stable' | 'bust' | 'recovery'>('stable');
  const [isPlaying, setIsPlaying] = useState(true);
  const [portfolio, setPortfolio] = useState<PortfolioPosition[]>([]);
  const [cash, setCash] = useState(INITIAL_CASH);
  
  const tickRef = useRef(0);
  const phaseTickRef = useRef(0);

  // Calculate derived values
  const priceChange = marketData.length > 1 
    ? currentPrice - marketData[marketData.length - 2]?.close || 0 
    : 0;
  const priceChangePercent = marketData.length > 1 
    ? (priceChange / (marketData[marketData.length - 2]?.close || 1)) * 100 
    : 0;
  
  const position = portfolio.find(p => p.symbol === 'TECH');
  const totalValue = cash + (position ? position.shares * currentPrice : 0);

  // Market simulation tick
  const simulateTick = useCallback(() => {
    tickRef.current++;
    phaseTickRef.current++;

    // Phase transitions every ~50-100 ticks
    if (phaseTickRef.current > 50 + Math.random() * 50) {
      phaseTickRef.current = 0;
      const phases: typeof marketPhase[] = ['boom', 'stable', 'bust', 'recovery'];
      const currentIdx = phases.indexOf(marketPhase);
      const nextIdx = (currentIdx + 1) % phases.length;
      setMarketPhase(phases[nextIdx]);
    }

    setCurrentPrice(prev => {
      // Phase-based drift
      let drift = 0;
      switch (marketPhase) {
        case 'boom': drift = 0.001; break;
        case 'stable': drift = 0; break;
        case 'bust': drift = -0.002; break;
        case 'recovery': drift = 0.0015; break;
      }

      // Random walk with volatility
      const noise = (Math.random() - 0.5) * 2 * volatility;
      const change = prev * (drift + noise);
      const newPrice = Math.max(10, prev + change);

      // Update market data (keep last 100 candles)
      setMarketData(data => {
        const now = Date.now();
        const candle: MarketData = {
          timestamp: now,
          open: prev,
          high: Math.max(prev, newPrice),
          low: Math.min(prev, newPrice),
          close: newPrice,
          volume: Math.floor(Math.random() * 10000) + 1000,
        };
        
        const newData = [...data, candle];
        return newData.slice(-100);
      });

      return newPrice;
    });

    // Update portfolio position with current price
    setPortfolio(prev => prev.map(p => 
      p.symbol === 'TECH' ? { ...p, currentPrice } : p
    ));
  }, [marketPhase, volatility, currentPrice]);

  // Main simulation loop
  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(simulateTick, TICK_INTERVAL);
    return () => clearInterval(interval);
  }, [isPlaying, simulateTick]);

  const togglePlay = () => setIsPlaying(prev => !prev);

  const buyStock = useCallback((shares: number) => {
    const cost = shares * currentPrice;
    if (cost > cash) return;

    setCash(prev => prev - cost);
    setPortfolio(prev => {
      const existing = prev.find(p => p.symbol === 'TECH');
      if (existing) {
        const newShares = existing.shares + shares;
        const newAvgPrice = (existing.shares * existing.avgPrice + shares * currentPrice) / newShares;
        return prev.map(p => 
          p.symbol === 'TECH' 
            ? { ...p, shares: newShares, avgPrice: newAvgPrice, currentPrice }
            : p
        );
      }
      return [...prev, { 
        symbol: 'TECH', 
        shares, 
        avgPrice: currentPrice, 
        currentPrice 
      }];
    });
  }, [cash, currentPrice]);

  const sellStock = useCallback((shares: number) => {
    const position = portfolio.find(p => p.symbol === 'TECH');
    if (!position || position.shares < shares) return;

    const proceeds = shares * currentPrice;
    setCash(prev => prev + proceeds);
    setPortfolio(prev => 
      prev.map(p => 
        p.symbol === 'TECH' 
          ? { ...p, shares: p.shares - shares, currentPrice }
          : p
      ).filter(p => p.shares > 0)
    );
  }, [portfolio, currentPrice]);

  const resetSimulation = useCallback(() => {
    setMarketData([]);
    setCurrentPrice(INITIAL_PRICE);
    setPortfolio([]);
    setCash(INITIAL_CASH);
    setMarketPhase('stable');
    tickRef.current = 0;
    phaseTickRef.current = 0;
  }, []);

  return (
    <FinanceContext.Provider value={{
      marketData,
      currentPrice,
      priceChange,
      priceChangePercent,
      marketPhase,
      volatility,
      portfolio,
      cash,
      totalValue,
      isPlaying,
      setVolatility,
      togglePlay,
      buyStock,
      sellStock,
      resetSimulation,
    }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return context;
}
