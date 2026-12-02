"use client";

import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { controllaEmail, normalizzaEmail } from "@/lib/email";
import Flori from "@/components/flori/Flori";
import { ActionButton } from "@/components/ui/action-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function PasswordDimenticataPage() {
  const [email, setEmail] = useState("");
  const [errore, setErrore] = useState("");
  const [invio, setInvio] = useState(false);
  const [inviata, setInviata] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    if (invio) return;
    const problema = controllaEmail(email);
    if (problema) {
      setErrore(problema);
      return;
    }
    setErrore("");
    setInvio(true);
    try {
      await api("/auth/forgot-password", {
        method: "POST",
        body: { email: normalizzaEmail(email) },
        auth: false,
      });
      setInviata(true);
    } catch (err) {
      setErrore(err.message);
    } finally {
      setInvio(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-5 p-4">
      <div className="flex items-center gap-3 rounded-2xl bg-flori-soft p-3">
        <Flori mood={inviata ? "happy" : "thirsty"} size={64} />
        <p className="font-bold text-flori-ink">
          {inviata
            ? "Fatto! Controlla la tua posta."
            : "Capita a tutti! Ti aiuto a scegliere una nuova password."}
        </p>
      </div>

      <h1 className="text-3xl font-semibold">Password dimenticata</h1>

      {inviata ? (
        <div className="flex flex-col gap-3">
          <p>
            Se l&apos;email è registrata, ti abbiamo mandato un link per scegliere
            una nuova password. Il link vale 30 minuti e si può usare una volta sola.
          </p>
          <p className="rounded-xl bg-secondary p-3 text-sm text-primary">
            Modalità demo: invece della email, il link compare nel terminale del
            backend.
          </p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
          <div className="flex flex-col gap-2">
            <Label htmlFor="email">La tua email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12"
            />
          </div>

          {errore && (
            <p role="alert" className="rounded-xl bg-flori-soft p-3 font-bold text-flori-ink">
              {errore}
            </p>
          )}

          <ActionButton tone="save" type="submit" disabled={invio} className="h-12 text-base font-bold">
            {invio ? "Invio..." : "Mandami il link"}
          </ActionButton>
        </form>
      )}

      <p className="text-center text-sm text-muted-foreground">
        <Link href="/accedi" className="font-bold text-primary underline">
          Torna all&apos;accesso
        </Link>
      </p>
    </main>
  );
}
