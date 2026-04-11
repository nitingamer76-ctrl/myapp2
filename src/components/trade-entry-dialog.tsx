"use client";

import * as React from "react";
import { Plus, X, Calendar as CalendarIcon, Tag, DollarSign, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { TradeResult } from "@/hooks/use-trades";

const REASON_TAGS = [
  "FOMO",
  "Revenge Trading",
  "Proper Setup",
  "Early Entry",
  "Late Exit",
  "Overtrading",
  "Trend Following",
  "Counter Trend",
  "News Event",
];

interface TradeEntryDialogProps {
  onSave: (trade: {
    date: string;
    instrument: string;
    result: TradeResult;
    amount?: number;
    tags: string[];
    notes?: string;
  }) => void;
}

export function TradeEntryDialog({ onSave }: TradeEntryDialogProps) {
  const [open, setOpen] = React.useState(false);
  const [date, setDate] = React.useState(new Date().toISOString().split('T')[0]);
  const [instrument, setInstrument] = React.useState("");
  const [result, setResult] = React.useState<TradeResult>("profit");
  const [amount, setAmount] = React.useState("");
  const [selectedTags, setSelectedTags] = React.useState<string[]>([]);
  const [notes, setNotes] = React.useState("");

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSave = () => {
    if (!instrument) return;
    onSave({
      date: new Date(date).toISOString(),
      instrument: instrument.toUpperCase(),
      result,
      amount: amount ? parseFloat(amount) : undefined,
      tags: selectedTags,
      notes,
    });
    setOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setInstrument("");
    setAmount("");
    setSelectedTags([]);
    setNotes("");
    setResult("profit");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          size="icon"
          className="fixed bottom-8 right-8 h-14 w-14 rounded-full shadow-2xl bg-primary hover:bg-primary/90 transition-transform active:scale-95 z-50"
        >
          <Plus className="h-8 w-8 text-white" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-background border-border p-0 gap-0 rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-bold font-headline">New Entry</DialogTitle>
        </DialogHeader>
        <div className="p-6 space-y-6">
          <div className="space-y-2">
            <Label className="text-muted-foreground text-xs uppercase tracking-widest font-semibold">Instrument & Date</Label>
            <div className="grid grid-cols-2 gap-3">
              <Input
                placeholder="AAPL, BTC..."
                value={instrument}
                onChange={(e) => setInstrument(e.target.value)}
                className="bg-secondary/50 border-transparent focus:border-primary transition-all h-12 text-lg font-medium"
              />
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="bg-secondary/50 border-transparent focus:border-primary transition-all h-12"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-muted-foreground text-xs uppercase tracking-widest font-semibold">Outcome</Label>
            <div className="flex gap-2">
              {(['profit', 'loss', 'breakeven'] as TradeResult[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setResult(r)}
                  className={cn(
                    "flex-1 h-12 rounded-xl text-sm font-semibold capitalize transition-all border-2",
                    result === r 
                      ? r === 'profit' ? "bg-green-500/20 border-green-500 text-green-400" 
                        : r === 'loss' ? "bg-destructive/20 border-destructive text-destructive"
                        : "bg-muted border-white/20 text-white"
                      : "bg-secondary/50 border-transparent text-muted-foreground hover:bg-secondary"
                  )}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-muted-foreground text-xs uppercase tracking-widest font-semibold">Amount (Optional)</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-9 bg-secondary/50 border-transparent focus:border-primary transition-all h-12"
              />
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-muted-foreground text-xs uppercase tracking-widest font-semibold">Quick Tags</Label>
            <div className="flex flex-wrap gap-2">
              {REASON_TAGS.map((tag) => (
                <Badge
                  key={tag}
                  variant={selectedTags.includes(tag) ? "default" : "outline"}
                  className={cn(
                    "cursor-pointer px-3 py-1.5 rounded-full text-xs font-medium transition-all active:scale-95",
                    selectedTags.includes(tag) 
                      ? "bg-primary text-white border-primary" 
                      : "bg-secondary/30 border-white/10 text-muted-foreground hover:bg-secondary/50"
                  )}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-muted-foreground text-xs uppercase tracking-widest font-semibold">Notes</Label>
            <Textarea
              placeholder="What happened in this trade?"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="bg-secondary/50 border-transparent focus:border-primary min-h-[100px] rounded-xl"
            />
          </div>

          <Button 
            className="w-full h-14 rounded-2xl text-lg font-bold bg-primary hover:bg-primary/90 transition-all active:scale-[0.98] shadow-lg shadow-primary/20"
            onClick={handleSave}
            disabled={!instrument}
          >
            Log Trade
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}