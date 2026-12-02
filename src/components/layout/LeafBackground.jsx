"use client";

import { usePathname } from "next/navigation";

// Home (elenco progetti) e onboarding: tessera di foglie e fiorellini rosa.
// Tutte le altre pagine: solo foglie sparse.
// Su telefono le tessere sono più piccole.
function usaTessera(pathname) {
  return pathname === "/" || pathname.startsWith("/benvenuto");
}

export default function LeafBackground() {
  const pathname = usePathname() ?? "";
  const tessera = usaTessera(pathname);

  return (
    <div
      aria-hidden="true"
      className={
        "pointer-events-none fixed inset-0 -z-10 bg-repeat " +
        (tessera
          ? "bg-[url(/sfondi/foglie-pattern.svg)] bg-[length:360px_360px] md:bg-[length:540px_540px]"
          : "bg-[url(/sfondi/foglie-sparse.svg)] bg-[length:600px_600px] md:bg-[length:900px_900px]")
      }
    />
  );
}