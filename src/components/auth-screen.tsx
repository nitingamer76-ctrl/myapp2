
'use client';

import { useAuth } from "@/firebase";
import { GoogleAuthProvider, signInWithPopup, signInAnonymously } from "firebase/auth";
import { Button } from "@/components/ui/button";
import { BarChart3, LogIn, Globe } from "lucide-react";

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
      <div className="space-y-6 w-full max-w-sm text-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-20 w-20 rounded-[2.5rem] bg-primary flex items-center justify-center shadow-2xl shadow-primary/20 rotate-12">
            <BarChart3 className="h-10 w-10 text-white -rotate-12" />
          </div>
          <div>
            <h1 className="text-5xl font-black font-headline tracking-tighter text-white">FORGE</h1>
            <p className="text-muted-foreground text-sm font-bold tracking-widest uppercase opacity-70">Trading Journal</p>
          </div>
        </div>

        <div className="space-y-4 pt-8">
          <Button 
            onClick={handleGoogleSignIn}
            className="w-full h-14 rounded-2xl text-lg font-bold bg-white text-black hover:bg-white/90 transition-all flex items-center justify-center gap-3"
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

        <p className="text-[10px] text-muted-foreground/60 uppercase font-bold pt-8">
          Forge your discipline. Master the markets.
        </p>
      </div>
    </div>
  );
}
