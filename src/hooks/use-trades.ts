"use client";

import { useState, useEffect } from 'react';

export type TradeResult = 'profit' | 'loss' | 'breakeven';

export interface Trade {
  id: string;
  date: string;
  instrument: string;
  result: TradeResult;
  amount?: number;
  tags: string[];
  notes?: string;
}

export function useTrades() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedTrades = localStorage.getItem('forge_trades');
    if (savedTrades) {
      try {
        setTrades(JSON.parse(savedTrades));
      } catch (e) {
        console.error('Failed to parse trades', e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('forge_trades', JSON.stringify(trades));
    }
  }, [trades, isLoaded]);

  const addTrade = (trade: Omit<Trade, 'id'>) => {
    const newTrade = { ...trade, id: crypto.randomUUID() };
    setTrades(prev => [newTrade, ...prev]);
  };

  const deleteTrade = (id: string) => {
    setTrades(prev => prev.filter(t => t.id !== id));
  };

  const getStats = () => {
    const totalTrades = trades.length;
    if (totalTrades === 0) return { totalTrades: 0, winRate: 0, streak: 0, streakType: 'none' };

    const wins = trades.filter(t => t.result === 'profit').length;
    const winRate = Math.round((wins / totalTrades) * 100);

    let streak = 0;
    let streakType: 'profit' | 'loss' | 'none' = 'none';

    if (trades.length > 0) {
      const firstResult = trades[0].result;
      if (firstResult !== 'breakeven') {
        streakType = firstResult;
        for (const trade of trades) {
          if (trade.result === streakType) {
            streak++;
          } else if (trade.result === 'breakeven') {
            continue;
          } else {
            break;
          }
        }
      }
    }

    return { totalTrades, winRate, streak, streakType };
  };

  return { trades, addTrade, deleteTrade, stats: getStats(), isLoaded };
}