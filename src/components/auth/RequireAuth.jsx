"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import Flori from "@/components/flori/Flori";

export default function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace("/accedi");
  }, [loading, user, router]);

  if (loading || !user) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-4">
        <Flori size={72} />
        <p className="font-bold text-muted-foreground">Un attimo...</p>
      </div>
    );
  }

  return children;
}