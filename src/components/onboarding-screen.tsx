
'use client';

import { useFirestore } from "@/firebase";
import { doc, serverTimestamp } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { Button } from "@/components/ui/button";
import { User } from "firebase/auth";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Trophy, Rocket, ShieldCheck } from "lucide-react";

interface OnboardingScreenProps {
  user: User;
}

export function OnboardingScreen({ user }: OnboardingScreenProps) {
  const firestore = useFirestore();
  const [level, setLevel] = useState<string | null>(null);

  const levels = [
    { 
      id: 'Beginner', 
      label: 'Beginner', 
      desc: 'Learning the basics & rules', 
      icon: ShieldCheck,
      color: 'text-blue-400',
      bg: 'bg-blue-400/10'
    },
    { 
      id: 'Intermediate', 
      label: 'Intermediate', 
      desc: 'Refining setup & strategy', 
      icon: Rocket,
      color: 'text-accent',
      bg: 'bg-accent/10'
    },
    { 
      id: 'Pro', 
      label: 'Pro', 
      desc: 'Scaling & full discipline', 
      icon: Trophy,
      color: 'text-primary',
      bg: 'bg-primary/10'
    },
  ];

  const handleComplete = () => {
    if (!level) return;
    
    const profileRef = doc(firestore, 'users', user.uid);
    setDocumentNonBlocking(profileRef, {
      id: user.uid,
      email: user.email || 'guest@forgetrades.app',
      displayName: user.displayName || 'Traded Guy',
      experienceLevel: level,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }, { merge: true });
  };

  return (
    <div className="flex-1 flex flex-col p-8 bg-background animate-fade-in">
      <div className="flex-1 flex flex-col justify-center space-y-12">
        <div className="space-y-2 text-center">
          <h2 className="text-3xl font-black text-white tracking-tight">Select your rank</h2>
          <p className="text-muted-foreground text-sm font-medium">Customize your journal experience.</p>
        </div>

        <div className="space-y-4">
          {levels.map((l) => {
            const Icon = l.icon;
            return (
              <button
                key={l.id}
                onClick={() => setLevel(l.id)}
                className={cn( l.bg,
                  "w-full p-6 rounded-[2rem] border-2 text-left transition-all active:scale-[0.98]",
                  level === l.id 
                    ? "border-primary ring-4 ring-primary/20" 
                    : "border-white/5 opacity-60 hover:opacity-100"
                )}
              >
                <div className="flex items-center gap-5">
                  <div className={cn("h-14 w-14 rounded-2xl flex items-center justify-center shrink-0", l.bg)}>
                    <Icon className={cn("h-7 w-7", l.color)} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{l.label}</h3>
                    <p className="text-xs text-muted-foreground font-medium">{l.desc}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-8">
        <Button 
          onClick={handleComplete}
          disabled={!level}
          className="w-full h-16 rounded-2xl text-lg font-bold bg-primary hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 disabled:opacity-50"
        >
          Begin Journey
        </Button>
      </div>
    </div>
  );
}
