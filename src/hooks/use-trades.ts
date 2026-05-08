
"use client";

import * as React from "react";
import { useFirestore, useUser, useCollection } from "@/firebase";
import { collection, query, orderBy, limit, doc, serverTimestamp } from "firebase/firestore";
import { addDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useMemoFirebase } from "@/firebase/provider";

export type TradeResult = 'profit' | 'loss' | 'breakeven';

export interface Trade {
  id: string;
  date: string;
  instrument: string;
  result: TradeResult;
  amount?: number;
  tags: string[];
  attachments?: string[];
  notes?: string;
  createdAt?: any;
}

export function useTrades() {
  const { user } = useUser();
  const firestore = useFirestore();

  const tradesQuery = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return query(
      collection(firestore, 'users', user.uid, 'trades'),
      orderBy('tradeDate', 'desc'),
      limit(50)
    );
  }, [firestore, user?.uid]);

  const { data: trades, isLoading } = useCollection<Trade>(tradesQuery);

  const addTrade = React.useCallback((tradeData: Omit<Trade, 'id'>) => {
    if (!firestore || !user?.uid) return;
    const tradesRef = collection(firestore, 'users', user.uid, 'trades');
    addDocumentNonBlocking(tradesRef, {
      ...tradeData,
      userId: user.uid,
      createdAt: serverTimestamp(),
    });
  }, [firestore, user?.uid]);

  const deleteTrade = React.useCallback((id: string) => {
    if (!firestore || !user?.uid) return;
    const tradeRef = doc(firestore, 'users', user.uid, 'trades', id);
    deleteDocumentNonBlocking(tradeRef);
  }, [firestore, user?.uid]);

  const stats = React.useMemo(() => {
    const list = trades || [];
    const totalTrades = list.length;
    if (totalTrades === 0) return { totalTrades: 0, winRate: 0, streak: 0, streakType: 'none' as const };

    const wins = list.filter(t => t.result === 'profit').length;
    const winRate = Math.round((wins / totalTrades) * 100);

    let streak = 0;
    let streakType: 'profit' | 'loss' | 'none' = 'none';

    if (list.length > 0) {
      const firstResult = list[0].result;
      if (firstResult !== 'breakeven') {
        streakType = firstResult as 'profit' | 'loss';
        for (const trade of list) {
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
  }, [trades]);

  return React.useMemo(() => ({ 
    trades: trades || [], 
    addTrade, 
    deleteTrade, 
    stats, 
    isLoaded: !isLoading 
  }), [trades, addTrade, deleteTrade, stats, isLoading]);
}
