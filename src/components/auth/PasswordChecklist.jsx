"use client";

import { REGOLE_PASSWORD, robustezza } from "@/lib/password";

// Barra di robustezza + elenco dei requisiti, con ✓ quando sono soddisfatti.
export default function PasswordChecklist({ password, email = "" }) {
  const forza = robustezza(password, email);

  return (
    <>
      <div className="flex gap-1" aria-hidden="true">
        {[1, 2, 3, 4].map((n) => (
          <span
            key={n}
            className={`h-2 flex-1 rounded-full ${
              forza >= n
                ? forza <= 1
                  ? "bg-red-500"
                  : forza === 2
                    ? "bg-amber-400"
                    : "bg-primary"
                : "bg-muted"
            }`}
          />
        ))}
      </div>
      <ul className="flex flex-col gap-1 text-sm" aria-live="polite">
        {REGOLE_PASSWORD.map((r) => {
          const ok = r.ok(password, email);
          return (
            <li
              key={r.id}
              className={ok ? "font-semibold text-primary" : "text-muted-foreground"}
            >
              {ok ? "✓" : "○"} {r.testo}
            </li>
          );
        })}
      </ul>
    </>
  );
}
