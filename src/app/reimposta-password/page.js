"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { passwordValida } from "@/lib/password";
import Flori from "@/components/flori/Flori";
import PasswordChecklist from "@/components/auth/PasswordChecklist";
import { ActionButton } from "@/components/ui/action-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function ReimpostaForm() {
  const router = useRouter();
  const token = useSearchParams().get("token") ?? "";
  const [password, setPassword] = useState("");
  const [mostra, setMostra] = useState(false);
  const [errore, setErrore] = useState("");
  const [invio, setInvio] = useState(false);

  const ok = passwordValida(password, "");

  async function onSubmit(e) {
    e.preventDefault();
    if (invio || !ok) return;
    setErrore("");
    setInvio(true);
    try {
      await api("/auth/reset-password", {
        method: "POST",
        body: { token, new_password: password },
        auth: false,
      });
      toast("Password cambiata! Ora puoi accedere");
      router.replace("/accedi");
    } catch (err) {
      setErrore(err.message);
      setInvio(false);
    }
  }

  if (!token) {
    return (
      <div className="flex flex-col gap-4">
        <p>Questo link non è completo. Chiedine uno nuovo.</p>
        <Link href="/password-dimenticata" className="font-bold text-primary underline">
          Richiedi un nuovo link
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Nuova password</Label>
        <Input
          id="password"
          type={mostra ? "text" : "password"}
          autoComplete="new-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-12"
        />
        <button
          type="button"
          onClick={() => setMostra((m) => !m)}
          className="self-start text-sm font-semibold text-primary underline"
        >
          {mostra ? "Nascondi password" : "Mostra password"}
        </button>
        <PasswordChecklist password={password} />
      </div>

      {errore && (
        <p role="alert" className="rounded-xl bg-flori-soft p-3 font-bold text-flori-ink">
          {errore}
        </p>
      )}

      {errore.includes("link") && (
        <Link href="/password-dimenticata" className="font-bold text-primary underline">
          Richiedi un nuovo link
        </Link>
      )}

      <ActionButton tone="save" type="submit" disabled={invio || !ok} className="h-12 text-base font-bold">
        {invio ? "Salvo..." : "Salva la nuova password"}
      </ActionButton>
    </form>
  );
}

export default function ReimpostaPasswordPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-5 p-4">
      <div className="flex items-center gap-3 rounded-2xl bg-flori-soft p-3">
        <Flori mood="happy" size={64} />
        <p className="font-bold text-flori-ink">Scegli una password nuova e sicura.</p>
      </div>
      <h1 className="text-3xl font-semibold">Nuova password</h1>
      <Suspense fallback={<p className="text-muted-foreground">Carico...</p>}>
        <ReimpostaForm />
      </Suspense>
    </main>
  );
}
