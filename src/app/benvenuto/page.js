"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import RequireAuth from "@/components/auth/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import Flori from "@/components/flori/Flori";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";

const STEPS = [
  {
    mood: "happy",
    title: "Ciao, sono Florì!",
    text: "Sarò la tua compagna di giardino. Anche se finora le piante ti sono sempre morte, qui si cambia: ci penso io!",
  },
  {
    mood: "happy",
    title: "Cosa facciamo insieme",
    text: "Mi racconti il tuo spazio (balcone, terrazzo, giardino o casa) e ti dico quali piante ci stanno bene e come prendertene cura.",
  },
  {
    mood: "thirsty",
    title: "Ti ricordo io di annaffiare",
    text: "Dai un nome alle tue piante e scegli ogni quanti giorni controllarle. Quando hanno sete te lo dico io. Iniziamo?",
  },
];

function Onboarding() {
  const { user, setUser } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user?.onboarding_completed) router.replace("/");
  }, [user, router]);

  async function finish() {
    setSaving(true);
    setError("");
    try {
      const me = await api("/auth/me", {
        method: "PATCH",
        body: { onboarding_completed: true },
      });
      setUser(me);
      router.replace("/");
    } catch (err) {
      setError(err.message || "Qualcosa è andato storto, riprova");
      setSaving(false);
    }
  }

  const current = STEPS[step];
  const last = step === STEPS.length - 1;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-6 px-6 text-center">
      <Flori mood={current.mood} size={140} />
      <h1 className="text-2xl">{current.title}</h1>
      <p className="text-muted-foreground">{current.text}</p>

      <div className="flex gap-2" aria-hidden="true">
        {STEPS.map((_, i) => (
          <span
            key={i}
            className={`h-2 w-2 rounded-full ${
              i === step ? "bg-primary" : "bg-border"
            }`}
          />
        ))}
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}

      <div className="flex w-full flex-col gap-2">
        {last ? (
          <Button onClick={finish} disabled={saving}>
            {saving ? "Un attimo..." : "Iniziamo!"}
          </Button>
        ) : (
          <Button onClick={() => setStep(step + 1)}>Avanti</Button>
        )}
        {!last && (
          <Button variant="ghost" onClick={finish} disabled={saving}>
            Salta
          </Button>
        )}
      </div>
    </main>
  );
}

export default function BenvenutoPage() {
  return (
    <RequireAuth>
      <Onboarding />
    </RequireAuth>
  );
}