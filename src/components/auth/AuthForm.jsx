"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import Flori from "@/components/flori/Flori";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import PasswordChecklist from "@/components/auth/PasswordChecklist";
import { controllaEmail, normalizzaEmail } from "@/lib/email";
import { passwordValida } from "@/lib/password";

const TESTI = {
  login: {
    titolo: "Bentornato!",
    florì: "Che bello rivederti! Le tue piante ti aspettano.",
    bottone: "Entra",
    attesa: "Entro...",
    altroTesto: "Non hai ancora un account?",
    altroLink: "Registrati",
    altroHref: "/registrati",
    autocompleta: "current-password",
  },
  register: {
    titolo: "Crea il tuo account",
    florì: "Piacere, sono Florì! Ti aiuto a prenderti cura delle tue piante.",
    bottone: "Registrati",
    attesa: "Creo l'account...",
    altroTesto: "Hai già un account?",
    altroLink: "Entra",
    altroHref: "/accedi",
    autocompleta: "new-password",
  },
};

export default function AuthForm({ mode }) {
  const t = TESTI[mode];
  const router = useRouter();
  const { user, loading, login, register } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mostra, setMostra] = useState(false);
  const [errore, setErrore] = useState("");
  const [invio, setInvio] = useState(false);

  const passwordOk = passwordValida(password, email);
  const bloccato = invio || (mode === "register" && !passwordOk);

  useEffect(() => {
    if (!loading && user) router.replace("/");
  }, [loading, user, router]);

  async function onSubmit(e) {
    e.preventDefault();
    if (invio) return;
    if (mode === "register") {
      const erroreEmail = controllaEmail(email);
      if (erroreEmail) {
        setErrore(erroreEmail);
        return;
      }
    }
    if (mode === "register" && !passwordOk) {
      setErrore("La password non è abbastanza sicura: controlla i requisiti qui sotto");
      return;
    }
    setErrore("");
    setInvio(true);
    try {
      if (mode === "login") await login(normalizzaEmail(email), password);
      else await register(normalizzaEmail(email), password);
      router.replace("/");
    } catch (err) {
      setErrore(err.message);
      setInvio(false);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-5 p-4">
      <div className="flex items-center gap-3 rounded-2xl bg-flori-soft p-3">
        <Flori mood="happy" size={64} />
        <p className="font-bold text-flori-ink">{t.florì}</p>
      </div>

      <h1 className="text-3xl font-semibold">{t.titolo}</h1>

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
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

        <div className="flex flex-col gap-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type={mostra ? "text" : "password"}
            autoComplete={t.autocompleta}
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
          {mode === "register" && <PasswordChecklist password={password} email={email} />}
          {mode === "login" && (
            <Link
              href="/password-dimenticata"
              className="self-start text-sm font-semibold text-primary underline"
            >
              Password dimenticata?
            </Link>
          )}
        </div>

        {errore && (
          <p role="alert" className="rounded-xl bg-flori-soft p-3 font-bold text-flori-ink">
            {errore}
          </p>
        )}

        <Button type="submit" disabled={bloccato} className="h-12 text-base font-bold">
          {invio ? t.attesa : t.bottone}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        {t.altroTesto}{" "}
        <Link href={t.altroHref} className="font-bold text-primary underline">
          {t.altroLink}
        </Link>
      </p>
    </main>
  );
}
