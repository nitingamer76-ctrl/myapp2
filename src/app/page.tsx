
'use client';

import { useUser, useDoc, useFirestore } from "@/firebase";
import { DashboardScreen } from "@/components/dashboard-screen";
import { AuthScreen } from "@/components/auth-screen";
import { OnboardingScreen } from "@/components/onboarding-screen";
import { doc } from "firebase/firestore";
import { Loader2 } from "lucide-react";
import { useMemoFirebase } from "@/firebase/provider";

export default function Home() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const userProfileRef = useMemoFirebase(() => {
    if (!firestore || !user?.uid) return null;
    return doc(firestore, 'users', user.uid);
  }, [firestore, user?.uid]);

  const { data: profile, isLoading: isProfileLoading } = useDoc(userProfileRef);

  if (isUserLoading || (user && isProfileLoading)) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  if (!profile || !profile.experienceLevel) {
    return <OnboardingScreen user={user} />;
  }

  return (
    <div className="flex-1 overflow-y-auto scroll-smooth">
      <DashboardScreen profile={profile} />
    </div>
  );
}
