"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { passwordValida } from "@/lib/password";
import { useAuth } from "@/components/AuthProvider";
import PasswordChecklist from "@/components/auth/PasswordChecklist";
import { ActionButton } from "@/components/ui/action-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

function CambiaPassword({ email }) {
  const [attuale, setAttuale] = useState("");
  const [nuova, setNuova] = useState("");
  const [mostra, setMostra] = useState(false);
  const [errore, setErrore] = useState("");
  const [invio, setInvio] = useState(false);

  const pronta = attuale !== "" && passwordValida(nuova, email);

  async function onSubmit(e) {
    e.preventDefault();
    if (invio || !pronta) return;
    setErrore("");
    setInvio(true);
    try {
      await api("/auth/change-password", {
        method: "POST",
        body: { current_password: attuale, new_password: nuova },
      });
      toast("Password cambiata!");
      setAttuale("");
      setNuova("");
    } catch (err) {
      setErrore(err.message);
    } finally {
      setInvio(false);
    }
  }

  return (
    <Card>
      <CardContent>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <h2 className="text-lg">Cambia password</h2>

          <div className="flex flex-col gap-2">
            <Label htmlFor="attuale">Password attuale</Label>
            <Input
              id="attuale"
              type={mostra ? "text" : "password"}
              autoComplete="current-password"
              value={attuale}
              onChange={(e) => setAttuale(e.target.value)}
              className="h-12"
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="nuova">Nuova password</Label>
            <Input
              id="nuova"
              type={mostra ? "text" : "password"}
              autoComplete="new-password"
              value={nuova}
              onChange={(e) => setNuova(e.target.value)}
              className="h-12"
            />
            <button
              type="button"
              onClick={() => setMostra((m) => !m)}
              className="self-start text-sm font-semibold text-primary underline"
            >
              {mostra ? "Nascondi password" : "Mostra password"}
            </button>
            <PasswordChecklist password={nuova} email={email} />
          </div>

          {errore && (
            <p role="alert" className="rounded-xl bg-flori-soft p-3 font-bold text-flori-ink">
              {errore}
            </p>
          )}

          <ActionButton tone="save" type="submit" disabled={invio || !pronta}>
            {invio ? "Salvo..." : "Cambia password"}
          </ActionButton>
        </form>
      </CardContent>
    </Card>
  );
}

function EliminaAccount() {
  const { logout } = useAuth();
  const [aperto, setAperto] = useState(false);
  const [errore, setErrore] = useState("");
  const [invio, setInvio] = useState(false);

  function chiudi(open) {
    setAperto(open);
    if (!open) setErrore("");
  }

  async function elimina() {
    if (invio) return;
    setErrore("");
    setInvio(true);
    try {
      await api("/auth/me", { method: "DELETE" });
      toast("Account eliminato. Ci mancherai!");
      logout();
    } catch (err) {
      setErrore(err.message);
      setInvio(false);
    }
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-3">
        <h2 className="text-lg">Elimina account</h2>
        <p className="text-muted-foreground">
          Cancella per sempre il tuo account e tutto quello che hai creato: progetti,
          piante, diario e promemoria. Non si può tornare indietro.
        </p>
        <ActionButton tone="danger" onClick={() => setAperto(true)}>
          Elimina il mio account
        </ActionButton>

        <Dialog open={aperto} onOpenChange={chiudi}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Eliminare il tuo account?</DialogTitle>
              <DialogDescription>
                Verranno eliminati anche tutti i tuoi progetti, le piante, il diario e
                i promemoria. Non si può tornare indietro.
              </DialogDescription>
            </DialogHeader>

            {errore && (
              <p role="alert" className="text-sm font-bold text-red-600">
                {errore}
              </p>
            )}

            <DialogFooter>
              <Button variant="ghost" onClick={() => chiudi(false)} disabled={invio}>
                Annulla
              </Button>
              <ActionButton tone="danger" onClick={elimina} disabled={invio}>
                {invio ? "Elimino..." : "Sì, elimina il mio account"}
              </ActionButton>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}

export default function AccountPage() {
  const { user } = useAuth();

  return (
    <div className="flex flex-col gap-5 py-6">
      <Link href="/" className="text-sm text-muted-foreground hover:underline">
        ← I tuoi progetti
      </Link>

      <div>
        <h1 className="text-2xl">Il mio account</h1>
        <p className="text-muted-foreground">{user?.email}</p>
      </div>

      <CambiaPassword email={user?.email ?? ""} />
      <EliminaAccount />
    </div>
  );
}