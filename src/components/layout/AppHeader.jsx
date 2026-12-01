"use client";

import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import Flori from "@/components/flori/Flori";
import { Button } from "@/components/ui/button";

export default function AppHeader() {
  const { logout } = useAuth();

  return (
    <header className="flex items-center gap-2 border-b bg-card px-4 py-2">
      <Link href="/" className="flex items-center gap-2">
        <Flori size={32} />
        <span className="font-heading text-lg font-medium">GreenPlan</span>
      </Link>
      <Button variant="ghost" className="ml-auto" onClick={logout}>
        Esci
      </Button>
    </header>
  );
}