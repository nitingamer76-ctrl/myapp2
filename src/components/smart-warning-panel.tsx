"use client";

import * as React from "react";
import { BrainCircuit, AlertTriangle, Lightbulb, Loader2 } from "lucide-react";
import { getSmartTradeWarning, SmartTradeWarningOutput } from "@/ai/flows/smart-trade-warning-flow";
import { Trade } from "@/hooks/use-trades";
import { cn } from "@/lib/utils";

interface SmartWarningPanelProps {
  trades: Trade[];
}

export function SmartWarningPanel({ trades }: SmartWarningPanelProps) {
  const [insight, setInsight] = React.useState<SmartTradeWarningOutput | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (trades.length < 3) return;

    const fetchInsight = async () => {
      setLoading(true);
      try {
        const result = await getSmartTradeWarning({
          recentTrades: trades.slice(0, 10).map(t => ({
            date: t.date,
            instrument: t.instrument,
            result: t.result,
            amount: t.amount,
            tags: t.tags,
            notes: t.notes
          }))
        });
        setInsight(result);
      } catch (error) {
        console.error("AI Insight failed", error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchInsight, 1000);
    return () => clearTimeout(timer);
  }, [trades]);

  if (trades.length < 3) return null;

  return (
    <div className="px-4 animate-fade-in">
      <div className={cn(
        "relative overflow-hidden rounded-3xl p-5 border",
        insight?.hasWarning 
          ? "bg-destructive/10 border-destructive/20" 
          : "bg-primary/10 border-primary/20"
      )}>
        <div className="flex items-start gap-4">
          <div className={cn(
            "p-2.5 rounded-2xl",
            insight?.hasWarning ? "bg-destructive/20 text-destructive" : "bg-primary/20 text-primary"
          )}>
            {loading ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : insight?.hasWarning ? (
              <AlertTriangle className="h-6 w-6" />
            ) : (
              <BrainCircuit className="h-6 w-6" />
            )}
          </div>
          
          <div className="flex-1 space-y-1">
            <h3 className="font-bold text-sm tracking-tight flex items-center gap-2">
              {loading ? "Analyzing patterns..." : insight?.hasWarning ? "Behavioral Alert" : "Trading Insights"}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {loading 
                ? "Running behavioral analysis on your recent trades..." 
                : insight?.message || "Keep logging trades to receive personalized AI coaching feedback."}
            </p>
            {insight?.suggestedAction && !loading && (
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-accent">
                <Lightbulb className="h-3 w-3" />
                {insight.suggestedAction}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}