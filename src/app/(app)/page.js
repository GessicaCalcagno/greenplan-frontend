"use client";

import { useAuth } from "@/components/AuthProvider";

export default function Home() {
  const { user } = useAuth();

  return (
    <main className="flex flex-1 flex-col gap-4 p-4">
      <h1 className="text-3xl font-semibold">I tuoi progetti</h1>
      <p className="text-muted-foreground">
        Ciao {user.email}! Qui compariranno i tuoi spazi verdi.
      </p>
    </main>
  );
}