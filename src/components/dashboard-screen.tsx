
"use client";

import * as React from "react";
import { 
  TrendingUp, 
  Flame, 
  History, 
  TrendingDown, 
  Trash2, 
  LogOut, 
  User as UserIcon,
  HelpCircle,
  Info,
  FileText,
  ChevronDown,
  Smartphone,
  Paperclip
} from "lucide-react";
import { useTrades } from "@/hooks/use-trades";
import { TradeEntryDialog } from "./trade-entry-dialog";
import { SmartWarningPanel } from "./smart-warning-panel";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useAuth } from "@/firebase";
import { signOut } from "firebase/auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface DashboardScreenProps {
  profile: any;
}

const ForgeLogoSmall = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={cn("rounded-xl shadow-lg", className)} xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="24" fill="#3b82f6" />
    <path 
      d="M58.5 25C52.1 25 47.3 27.5 44.1 32.5C40.9 37.5 39.3 44.2 39.3 52.6V57.1H31V65.6H39.3V85H50.5V65.6H60.2L61.8 57.1H50.5V52.6C50.5 49.3 51.1 46.8 52.3 45.1C53.5 43.4 55.3 42.5 57.7 42.5C59.5 42.5 61.3 42.8 63 43.4V34.5C61.3 33.9 59.8 33.6 58.5 33.6L58.5 25Z" 
      fill="white" 
      transform="translate(5, 0) scale(0.9)"
    />
  </svg>
);

export function DashboardScreen({ profile }: DashboardScreenProps) {
  const { trades, addTrade, deleteTrade, stats, isLoaded } = useTrades();
  const auth = useAuth();
  const [isMounted, setIsMounted] = React.useState(false);
  const [showPwaDialog, setShowPwaDialog] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleLogout = React.useCallback(() => {
    signOut(auth);
  }, [auth]);

  if (!isLoaded || !isMounted) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <ForgeLogoSmall className="h-12 w-12 opacity-50" />
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Forging...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-8 pb-24 pt-6 animate-fade-in">
      {/* Header */}
      <header className="px-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2 outline-none group">
                <Avatar className="h-10 w-10 border-2 border-primary/20 transition-all group-hover:border-primary/50">
                  <AvatarImage src={`https://picsum.photos/seed/${profile.id}/100/100`} />
                  <AvatarFallback className="bg-secondary text-white">
                    <UserIcon className="h-5 w-5" />
                  </AvatarFallback>
                </Avatar>
                <ChevronDown className="h-3 w-3 text-muted-foreground group-hover:text-white transition-colors" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-64 mt-2 rounded-2xl bg-card border-white/5 shadow-2xl">
              <DropdownMenuLabel className="flex flex-col gap-1 p-4">
                <span className="text-sm font-bold text-white leading-none">{profile.displayName || 'Trader'}</span>
                <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{profile.experienceLevel} Rank</span>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-white/5" />
              <DropdownMenuItem 
                onClick={() => setShowPwaDialog(true)}
                className="p-3 cursor-pointer gap-3 rounded-xl focus:bg-white/5"
              >
                <Smartphone className="h-4 w-4 text-primary" />
                <span className="font-medium">Install as Android App</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="p-3 cursor-pointer gap-3 rounded-xl focus:bg-white/5">
                <HelpCircle className="h-4 w-4 text-primary" />
                <span className="font-medium">Help Center</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="p-3 cursor-pointer gap-3 rounded-xl focus:bg-white/5">
                <Info className="h-4 w-4 text-primary" />
                <span className="font-medium">About ForgeTrades</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="p-3 cursor-pointer gap-3 rounded-xl focus:bg-white/5">
                <FileText className="h-4 w-4 text-primary" />
                <span className="font-medium">Terms & Conditions</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-white/5" />
              <DropdownMenuItem 
                onClick={handleLogout}
                className="p-3 cursor-pointer gap-3 rounded-xl focus:bg-destructive/10 text-destructive focus:text-destructive"
              >
                <LogOut className="h-4 w-4" />
                <span className="font-bold">Sign Out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="flex flex-col">
            <h1 className="text-xl font-black font-headline tracking-tighter text-white leading-none">FORGE</h1>
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Journal</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
           <div className="h-10 w-10 flex items-center justify-center">
            <ForgeLogoSmall className="h-8 w-8" />
          </div>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="px-6 grid grid-cols-2 gap-4">
        <div className="bg-card p-5 rounded-[2rem] border border-white/5 space-y-1">
          <div className="flex justify-between items-center mb-2">
            <div className="p-2 bg-primary/20 rounded-xl text-primary">
              <TrendingUp className="h-4 w-4" />
            </div>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Win Rate</span>
          </div>
          <div className="text-3xl font-black text-white">{stats.winRate}%</div>
          <div className="text-[10px] font-semibold text-muted-foreground">{stats.totalTrades} Total Trades</div>
        </div>

        <div className={cn(
          "bg-card p-5 rounded-[2rem] border border-white/5 space-y-1",
          stats.streakType === 'profit' && "bg-accent/5"
        )}>
          <div className="flex justify-between items-center mb-2">
            <div className={cn(
              "p-2 rounded-xl",
              stats.streakType === 'loss' ? "bg-destructive/20 text-destructive" : "bg-accent/20 text-accent"
            )}>
              <Flame className="h-4 w-4" />
            </div>
            <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Streak</span>
          </div>
          <div className="text-3xl font-black text-white">
            {stats.streak}
            <span className="text-xs ml-1 font-bold text-muted-foreground uppercase">
              {stats.streakType === 'profit' ? 'W' : stats.streakType === 'loss' ? 'L' : ''}
            </span>
          </div>
          <div className="text-[10px] font-semibold text-muted-foreground">Current Momentum</div>
        </div>
      </div>

      {/* AI Panel */}
      <SmartWarningPanel trades={trades} />

      {/* Recent Trades */}
      <div className="px-6 space-y-4">
        <div className="flex justify-between items-center px-1">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <History className="h-5 w-5 text-muted-foreground" />
            Recent History
          </h2>
          <span className="text-xs font-bold text-muted-foreground">Last 5</span>
        </div>

        <div className="space-y-3">
          {trades.length === 0 ? (
            <div className="bg-secondary/20 border-2 border-dashed border-white/5 rounded-[2rem] p-10 text-center space-y-2">
              <p className="text-muted-foreground text-sm font-medium">No trades recorded yet.</p>
              <p className="text-[10px] text-muted-foreground/60 uppercase font-bold">Forge your discipline below.</p>
            </div>
          ) : (
            trades.slice(0, 5).map((trade) => (
              <div 
                key={trade.id} 
                className="group relative bg-card p-4 rounded-[2rem] border border-white/5 flex items-center gap-4 transition-all hover:bg-secondary/40 animate-scale-in"
              >
                <div className={cn(
                  "h-12 w-12 rounded-2xl flex items-center justify-center shrink-0",
                  trade.result === 'profit' ? "bg-green-500/10 text-green-500" :
                  trade.result === 'loss' ? "bg-destructive/10 text-destructive" :
                  "bg-muted/30 text-muted-foreground"
                )}>
                  {trade.result === 'profit' ? <TrendingUp className="h-6 w-6" /> : 
                   trade.result === 'loss' ? <TrendingDown className="h-6 w-6" /> : 
                   <div className="h-2 w-2 rounded-full bg-current" />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-sm text-white truncate">{trade.instrument}</h4>
                    {trade.amount && (
                      <span className={cn(
                        "text-sm font-bold",
                        trade.result === 'profit' ? "text-green-400" : "text-destructive"
                      )}>
                        {trade.result === 'profit' ? '+' : '-'}${Math.abs(trade.amount).toLocaleString()}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[10px] text-muted-foreground font-semibold">
                      {trade.date ? format(new Date(trade.date), 'MMM d, HH:mm') : '...'}
                    </span>
                    {trade.attachments && trade.attachments.length > 0 && (
                      <div className="flex items-center gap-1">
                        <span className="h-1 w-1 rounded-full bg-muted" />
                        <Paperclip className="h-2.5 w-2.5 text-muted-foreground" />
                        <span className="text-[9px] text-muted-foreground font-bold">{trade.attachments.length}</span>
                      </div>
                    )}
                    {trade.tags.length > 0 && (
                      <>
                        <span className="h-1 w-1 rounded-full bg-muted" />
                        <span className="text-[10px] text-accent font-bold truncate">
                          {trade.tags[0]} {trade.tags.length > 1 && `+${trade.tags.length - 1}`}
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <button 
                  onClick={() => deleteTrade(trade.id)}
                  className="opacity-0 group-hover:opacity-100 p-2 hover:text-destructive transition-opacity"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* PWA Info Dialog */}
      <Dialog open={showPwaDialog} onOpenChange={setShowPwaDialog}>
        <DialogContent className="sm:max-w-md bg-card border-white/10 rounded-[2.5rem]">
          <DialogHeader>
            <DialogTitle className="text-2xl font-black text-white">Install ForgeTrades</DialogTitle>
            <DialogDescription className="text-muted-foreground font-medium pt-2 leading-relaxed">
              Experience ForgeTrades as a native Android app without downloading an APK.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-4">
            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="h-8 w-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold shrink-0">1</div>
                <p className="text-sm text-white font-medium">Open this site in Chrome on your Android device.</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="h-8 w-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold shrink-0">2</div>
                <p className="text-sm text-white font-medium">Tap the three dots (⋮) in the top-right corner.</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="h-8 w-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold shrink-0">3</div>
                <p className="text-sm text-white font-medium">Select <span className="text-primary font-bold">"Add to Home Screen"</span> or <span className="text-primary font-bold">"Install App"</span>.</p>
              </div>
            </div>
            <div className="bg-primary/10 p-4 rounded-2xl border border-primary/20">
              <p className="text-xs text-primary font-bold uppercase tracking-wider text-center">
                Forge your discipline, everywhere you go.
              </p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Floating Action Button */}
      <TradeEntryDialog 
        onSave={(data) => {
          addTrade({
            date: data.date,
            instrument: data.instrument,
            result: data.result,
            amount: data.amount,
            tags: data.tags,
            attachments: data.attachments,
            notes: data.notes
          });
        }} 
      />
    </div>
  );
}
