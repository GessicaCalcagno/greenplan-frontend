"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const [stato, setStato] = useState("Controllo in corso...");
  const [errore, setErrore] = useState(false);

  useEffect(() => {
    api("/health", { auth: false })
      .then((data) => setStato(JSON.stringify(data)))
      .catch((e) => {
        setErrore(true);
        setStato(e.message);
      });
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 p-4">
      <h1 className="text-3xl font-semibold">GreenPlan</h1>
      <Card>
        <CardHeader>
          <CardTitle>Connessione al backend</CardTitle>
        </CardHeader>
        <CardContent>
          <p className={errore ? "font-bold text-destructive" : "font-bold text-primary"}>
            {stato}
          </p>
        </CardContent>
      </Card>
    </main>
  );
}