
'use client';

import { useAuth } from "@/firebase";
import { GoogleAuthProvider, signInWithPopup, signInAnonymously } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { LogIn, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const ForgeLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={cn("rounded-[2rem] shadow-2xl shadow-primary/40", className)} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
    </defs>
    <rect width="100" height="100" rx="24" fill="url(#logoGradient)" />
    <path 
      d="M58.5 25C52.1 25 47.3 27.5 44.1 32.5C40.9 37.5 39.3 44.2 39.3 52.6V57.1H31V65.6H39.3V85H50.5V65.6H60.2L61.8 57.1H50.5V52.6C50.5 49.3 51.1 46.8 52.3 45.1C53.5 43.4 55.3 42.5 57.7 42.5C59.5 42.5 61.3 42.8 63 43.4V34.5C61.3 33.9 59.8 33.6 58.5 33.6L58.5 25Z" 
      fill="white" 
      transform="translate(5, 0) scale(0.9)"
    />
  </svg>
);

export function AuthScreen() {
  const auth = useAuth();

  const handleGoogleSignIn = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider).catch(console.error);
  };

  const handleGuestSignIn = () => {
    signInAnonymously(auth).catch(console.error);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-background animate-fade-in">
      <div className="space-y-10 w-full max-w-sm text-center">
        <div className="flex flex-col items-center gap-6">
          <ForgeLogo className="h-28 w-28" />
          <div className="space-y-1">
            <h1 className="text-5xl font-black font-headline tracking-tighter text-white">FORGE</h1>
            <p className="text-muted-foreground text-xs font-bold tracking-[0.3em] uppercase opacity-70">Trading Journal</p>
          </div>
        </div>

        <div className="space-y-4 pt-4">
          <Button 
            onClick={handleGoogleSignIn}
            className="w-full h-14 rounded-2xl text-lg font-bold bg-white text-black hover:bg-white/90 transition-all flex items-center justify-center gap-3 shadow-xl shadow-white/5"
          >
            <Globe className="h-5 w-5" />
            Continue with Google
          </Button>
          
          <Button 
            variant="ghost"
            onClick={handleGuestSignIn}
            className="w-full h-14 rounded-2xl text-sm font-semibold text-muted-foreground hover:text-white transition-all flex items-center justify-center gap-2"
          >
            <LogIn className="h-4 w-4" />
            Try as Guest
          </Button>
        </div>

        <div className="pt-10">
          <p className="text-[10px] text-muted-foreground/40 uppercase font-bold tracking-widest">
            Forge your discipline. Master the markets.
          </p>
        </div>
      </div>
    </div>
  );
}
