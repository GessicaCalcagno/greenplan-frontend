"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import Flori from "@/components/flori/Flori";

export default function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const needsOnboarding = user && !user.onboarding_completed;
  const onOnboarding = pathname === "/benvenuto";

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/accedi");
    } else if (needsOnboarding && !onOnboarding) {
      router.replace("/benvenuto");
    }
  }, [loading, user, needsOnboarding, onOnboarding, router]);

  if (loading || !user || (needsOnboarding && !onOnboarding)) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3">
        <Flori size={96} />
        <p className="text-muted-foreground">Un attimo...</p>
      </div>
    );
  }

  return children;
}