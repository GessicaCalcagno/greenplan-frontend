"use client";

import { useAuth } from "@/lib/../components/AuthProvider";
import { Button } from "@/components/ui/button";
import Flori from "@/components/flori/Flori";

export default function Home() {
  const { user, loading, login, logout } = useAuth();

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 p-4">
      <h1 className="text-3xl font-semibold">Prova accesso</h1>
      <div className="flex items-center gap-3 rounded-2xl bg-flori-soft p-3">
        <Flori mood={user ? "happy" : "ignored"} size={56} />
        <p className="font-bold text-flori-ink">
          {loading ? "Controllo..." : user ? `Ciao ${user.email}` : "Non sei entrata"}
        </p>
      </div>
      {!loading && !user && (
        <Button onClick={() => login("gessy@example.com", "password1234")}>
          Entra con l`utente di prova
        </Button>
      )}
      {user && <Button onClick={logout}>Esci</Button>}
    </main>
  );
}