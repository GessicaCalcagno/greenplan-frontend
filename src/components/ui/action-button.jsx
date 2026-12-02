import { Button } from "@/components/ui/button";

// Colori dei bottoni di GreenPlan:
//   danger = elimina / rimuovi (rosso)
//   save   = salva / aggiungi / imposta (verde acceso)
//   edit   = modifica / registra (rosa di Florì)
//   soft   = azioni secondarie, per esempio "Vedi la scheda" (verde chiaro)
// Il verde scuro (Button normale) resta per le azioni principali, come "Cerca piante".
// Button unisce già le classi con cn(): queste sostituiscono i colori di default.
const TONES = {
  danger: "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-300",
  save: "bg-green-600 text-white hover:bg-green-700 focus-visible:ring-green-300",
  edit: "bg-[#ff8fab] text-[#4a3b36] hover:bg-[#ff7a9b] focus-visible:ring-pink-300",
  soft: "bg-secondary text-primary hover:bg-secondary/70",
};

export function ActionButton({ tone, className, ...props }) {
  return (
    <Button
      className={`${TONES[tone] ?? ""} ${className ?? ""}`.trim()}
      {...props}
    />
  );
}