"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import Flori from "@/components/flori/Flori";

function displayName(email) {
  const local = (email ?? "").split("@")[0].split(/[._-]/)[0];
  return local ? local.charAt(0).toUpperCase() + local.slice(1) : "";
}

function Chevron({ open }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="16"
      height="16"
      aria-hidden="true"
      className={`text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
    >
      <path
        d="M5 8l5 5 5-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccountIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <circle cx="10" cy="7" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M3.5 16.5c.8-3 3.3-4.5 6.5-4.5s5.7 1.5 6.5 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function LogoutIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
      <path
        d="M8 4H5a1 1 0 00-1 1v10a1 1 0 001 1h3M12 6l4 4-4 4M16 10H8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AppHeader() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const name = displayName(user?.email);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex w-full max-w-3xl items-center gap-2 px-4 py-2">
        <Link href="/" className="flex items-center gap-2">
          <Flori size={32} />
          <span className="font-heading text-lg font-medium">GreenPlan</span>
        </Link>

        <div ref={wrapRef} className="relative ml-auto">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-label={`Menu di ${name}`}
            className="flex items-center gap-2 rounded-full border-2 border-border bg-background py-1 pl-1 pr-3 transition-colors hover:bg-muted"
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary font-heading font-semibold text-primary"
            >
              {name.charAt(0)}
            </span>
            <span className="hidden max-w-[9rem] truncate font-semibold sm:block">
              {name}
            </span>
            <Chevron open={open} />
          </button>

          {open && (
            <div
              role="menu"
              className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl border-2 border-border bg-card shadow-lg"
            >
              <div className="border-b border-border px-4 py-3">
                <p className="font-heading font-medium">Ciao, {name}!</p>
                <p className="truncate text-sm text-muted-foreground">
                  {user?.email}
                </p>
              </div>
              <Link
                href="/account"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex w-full items-center gap-2 px-4 py-3 text-left font-semibold transition-colors hover:bg-muted"
              >
                <AccountIcon />
                Il mio account
              </Link>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  logout();
                }}
                className="flex w-full items-center gap-2 border-t border-border px-4 py-3 text-left font-semibold transition-colors hover:bg-muted"
              >
                <LogoutIcon />
                Esci
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
